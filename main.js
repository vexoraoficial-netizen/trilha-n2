const { app, BrowserWindow, ipcMain, shell, dialog } = require('electron');
const path = require('path');
const fs = require('fs');
const { pathToFileURL } = require('url');
const { autoUpdater } = require('electron-updater');

const DATA_DIR = app.getPath('userData');
const DATA_FILE = path.join(DATA_DIR, 'dados.json');
const IMG_DIR = path.join(DATA_DIR, 'imagens');
fs.mkdirSync(IMG_DIR, { recursive: true });

function createWindow() {
  const win = new BrowserWindow({
    width: 1360, height: 860, minWidth: 980, minHeight: 640,
    backgroundColor: '#0d0d10', title: 'Trilha N2', autoHideMenuBar: true,
    icon: path.join(__dirname, 'build', 'icon.png'),
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false }
  });
  win.loadFile(path.join(__dirname, 'src', 'index.html'));
  setupUpdater(win);
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:\/\//.test(url)) shell.openExternal(url); return { action: 'deny' }; });
}

ipcMain.handle('load', () => {
  try { return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')); } catch { return null; }
});
ipcMain.handle('save', (_e, data) => {
  const tmp = DATA_FILE + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(data));
  fs.renameSync(tmp, DATA_FILE);
  return true;
});
ipcMain.handle('saveImage', (_e, { name, bytes }) => {
  const ext = (path.extname(name || '') || '.png').toLowerCase().replace(/[^.a-z0-9]/g, '');
  const file = Date.now().toString(36) + Math.random().toString(36).slice(2, 6) + ext;
  fs.writeFileSync(path.join(IMG_DIR, file), Buffer.from(bytes));
  return file;
});
ipcMain.handle('deleteImage', (_e, file) => {
  try { fs.unlinkSync(path.join(IMG_DIR, path.basename(file))); } catch {}
  return true;
});
ipcMain.handle('imgDir', () => pathToFileURL(IMG_DIR).href + '/');
ipcMain.handle('open', (_e, url) => { if (/^https?:\/\//.test(url)) shell.openExternal(url); });
ipcMain.handle('openDataFolder', () => shell.openPath(DATA_DIR));
ipcMain.handle('exportBackup', async (_e, data) => {
  const { filePath, canceled } = await dialog.showSaveDialog({ defaultPath: 'trilha-n2-backup.json', filters: [{ name: 'Backup', extensions: ['json'] }] });
  if (canceled || !filePath) return false;
  const imgs = {};
  for (const f of fs.readdirSync(IMG_DIR)) imgs[f] = fs.readFileSync(path.join(IMG_DIR, f)).toString('base64');
  fs.writeFileSync(filePath, JSON.stringify({ data, imgs }));
  return true;
});
ipcMain.handle('importBackup', async () => {
  const { filePaths, canceled } = await dialog.showOpenDialog({ filters: [{ name: 'Backup', extensions: ['json'] }], properties: ['openFile'] });
  if (canceled || !filePaths[0]) return null;
  const b = JSON.parse(fs.readFileSync(filePaths[0], 'utf8'));
  for (const [f, b64] of Object.entries(b.imgs || {})) fs.writeFileSync(path.join(IMG_DIR, path.basename(f)), Buffer.from(b64, 'base64'));
  return b.data || null;
});

ipcMain.handle('cvPdf', async (e, nome) => {
  const win = BrowserWindow.fromWebContents(e.sender);
  const data = await e.sender.printToPDF({ preferCSSPageSize: true, printBackground: true });
  const limpo = String(nome || 'Currículo').replace(/[^\p{L}\p{N} ]/gu, '').trim() || 'Currículo';
  const { filePath, canceled } = await dialog.showSaveDialog(win, { defaultPath: `Curriculo ${limpo}.pdf`, filters: [{ name: 'PDF', extensions: ['pdf'] }] });
  if (canceled || !filePath) return false;
  fs.writeFileSync(filePath, data);
  shell.showItemInFolder(filePath);
  return true;
});

let winRef = null;
const send = (ch, v) => { try { winRef && !winRef.isDestroyed() && winRef.webContents.send(ch, v); } catch {} };
function setupUpdater(win) {
  winRef = win;
  if (!app.isPackaged) return;
  autoUpdater.autoDownload = false;
  autoUpdater.autoInstallOnAppQuit = true;
  autoUpdater.on('update-available', i => send('update', { s: 'available', v: i.version }));
  autoUpdater.on('update-not-available', () => send('update', { s: 'none' }));
  autoUpdater.on('download-progress', p => send('update', { s: 'progress', p: Math.round(p.percent) }));
  autoUpdater.on('update-downloaded', () => { send('update', { s: 'ready' }); setTimeout(() => autoUpdater.quitAndInstall(true, true), 1200); });
  autoUpdater.on('error', e => send('update', { s: 'error', m: String((e && e.message) || e).slice(0, 160) }));
  win.webContents.once('did-finish-load', () => setTimeout(() => autoUpdater.checkForUpdates().catch(() => {}), 3000));
  setInterval(() => autoUpdater.checkForUpdates().catch(() => {}), 30 * 60 * 1000);
}
ipcMain.handle('update:check', () => app.isPackaged ? autoUpdater.checkForUpdates().then(() => true).catch(() => false) : false);
ipcMain.handle('update:download', () => autoUpdater.downloadUpdate().catch(e => send('update', { s: 'error', m: String(e.message || e) })));
ipcMain.handle('version', () => app.getVersion());

app.whenReady().then(createWindow);
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
