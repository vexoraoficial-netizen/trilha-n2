const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('trilhaApi', {
  load: () => ipcRenderer.invoke('load'),
  save: d => ipcRenderer.invoke('save', d),
  saveImage: (name, bytes) => ipcRenderer.invoke('saveImage', { name, bytes }),
  deleteImage: f => ipcRenderer.invoke('deleteImage', f),
  imgDir: () => ipcRenderer.invoke('imgDir'),
  open: u => ipcRenderer.invoke('open', u),
  openDataFolder: () => ipcRenderer.invoke('openDataFolder'),
  exportBackup: d => ipcRenderer.invoke('exportBackup', d),
  importBackup: () => ipcRenderer.invoke('importBackup')
});
