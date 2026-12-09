'use strict';
/* Sincronização em tempo real com o Supabase (projeto trilha-n2) */
const Sync = (() => {
  const URL_ = 'https://tvhpejyrjlhmczuvqydz.supabase.co';
  const KEY = 'sb_publishable_EPCv_OuRoqYVp2qC1A0ECw_aL2-HDXd';
  const QK = 'trilha-fila';
  let sb = null, cfg = null, online = false, timers = {}, flushing = false;
  let queue = []; try { queue = JSON.parse(localStorage.getItem(QK)) || []; } catch {}
  const saveQ = () => { try { localStorage.setItem(QK, JSON.stringify(queue)); } catch {} };
  const status = (ok, t) => cfg?.onStatus(ok, t);
  const row = i => ({ id: i.id, who: i.who, kind: i.kind, title: i.title || '', body: i.body || '', url: i.url || '', file: i.file || '', stage: i.stage == null ? '' : String(i.stage), status: i.status || '', ts: i.ts, upd: i.upd || null });

  function enqueue(op) {
    // mantém só a última operação de cada registro
    queue = queue.filter(q => q.k !== op.k); queue.push(op); saveQ(); flush();
  }
  async function run(op) {
    if (op.t === 'item') return sb.from('items').upsert(op.d);
    if (op.t === 'del') return sb.from('items').delete().eq('id', op.d);
    if (op.t === 'prog') return op.d.done_at ? sb.from('progress').upsert(op.d) : sb.from('progress').delete().eq('who', op.d.who).eq('topic', op.d.topic);
  }
  async function flush() {
    if (!sb || flushing || !queue.length) return;
    flushing = true;
    try {
      while (queue.length) {
        const op = queue[0];
        const { error } = await run(op);
        if (error) { status(false, 'Sem conexão, salvando aqui'); break; }
        queue.shift(); saveQ();
      }
      if (!queue.length) status(true, 'Sincronizado com a Yasmim e o Raul');
    } catch { status(false, 'Sem conexão, salvando aqui'); }
    flushing = false;
  }
  async function pull() {
    const [a, b] = await Promise.all([sb.from('items').select('*'), sb.from('progress').select('*')]);
    if (a.error || b.error) throw a.error || b.error;
    const st = { prog: { raul: {}, yasmim: {} }, items: a.data.map(r => ({ ...r, stage: r.stage ?? '' })) };
    for (const p of b.data) (st.prog[p.who] ||= {})[p.topic] = Number(p.done_at);
    return st;
  }
  function applyChange(table, ev) {
    const S = cfg.getState();
    if (table === 'items') {
      if (ev.eventType === 'DELETE') { if (!S.items.some(i => i.id === ev.old.id)) return; S.items = S.items.filter(i => i.id !== ev.old.id); }
      else {
        const r = { ...ev.new, stage: ev.new.stage ?? '' };
        if (timers[r.id]) return; // estou editando esse item agora
        const i = S.items.findIndex(x => x.id === r.id);
        if (i >= 0 && JSON.stringify(row(S.items[i])) === JSON.stringify(row(r))) return;
        i >= 0 ? S.items[i] = r : S.items.push(r);
      }
    } else {
      const p = ev.eventType === 'DELETE' ? ev.old : ev.new;
      const m = S.prog[p.who] ||= {};
      if (ev.eventType === 'DELETE') { if (!(p.topic in m)) return; delete m[p.topic]; }
      else { if (m[p.topic] === Number(p.done_at)) return; m[p.topic] = Number(p.done_at); }
    }
    cfg.onRemote(S);
  }

  return {
    async start(c) {
      cfg = c;
      if (!window.supabase) { status(false, 'Modo offline'); return; }
      sb = window.supabase.createClient(URL_, KEY, { auth: { persistSession: false } });
      status(false, 'Conectando…');
      try {
        await flush();
        let remote = await pull();
        const local = cfg.getState();
        // primeira vez: sobe o que já existe neste computador
        if (!remote.items.length && !Object.keys(remote.prog.raul).length && !Object.keys(remote.prog.yasmim).length && (local.items.length || Object.keys(local.prog.raul || {}).length || Object.keys(local.prog.yasmim || {}).length)) {
          this.pushAll(local); await flush(); remote = await pull();
        }
        cfg.onRemote(remote);
        online = true; status(true, 'Sincronizado com a Yasmim e o Raul');
      } catch { status(false, 'Sem conexão, salvando aqui'); }
      sb.channel('trilha')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'items' }, ev => applyChange('items', ev))
        .on('postgres_changes', { event: '*', schema: 'public', table: 'progress' }, ev => applyChange('progress', ev))
        .subscribe(s => {
          if (s === 'SUBSCRIBED') { flush(); if (!queue.length) status(true, 'Ao vivo com a Yasmim e o Raul'); pull().then(cfg.onRemote).catch(() => {}); }
          else if (s === 'CHANNEL_ERROR' || s === 'TIMED_OUT' || s === 'CLOSED') status(false, 'Reconectando…');
        });
      setInterval(flush, 15000);
      addEventListener('online', () => { flush(); pull().then(cfg.onRemote).catch(() => {}); });
    },
    item(i, delay) {
      const go = () => { delete timers[i.id]; enqueue({ k: 'i' + i.id, t: 'item', d: row(i) }); };
      clearTimeout(timers[i.id]);
      if (delay) timers[i.id] = setTimeout(go, delay); else go();
    },
    del(id) { clearTimeout(timers[id]); delete timers[id]; enqueue({ k: 'i' + id, t: 'del', d: id }); },
    prog(who, topic, ts) { enqueue({ k: 'p' + who + topic, t: 'prog', d: { who, topic, done_at: ts } }); },
    pushAll(S) {
      for (const i of S.items || []) enqueue({ k: 'i' + i.id, t: 'item', d: row(i) });
      for (const w of ['raul', 'yasmim']) for (const [t, ts] of Object.entries(S.prog?.[w] || {})) enqueue({ k: 'p' + w + t, t: 'prog', d: { who: w, topic: t, done_at: ts } });
    },
    async upload(who, f) {
      if (!sb) return null;
      try {
        const ext = ((f.name || '').match(/\.[a-z0-9]+$/i)?.[0] || '.png').toLowerCase();
        const path = `${who}/${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}${ext}`;
        const { error } = await sb.storage.from('imagens').upload(path, f, { contentType: f.type || 'image/png' });
        if (error) return null;
        return sb.storage.from('imagens').getPublicUrl(path).data.publicUrl;
      } catch { return null; }
    },
    removeFile(url) {
      if (!sb) return;
      const p = url.split('/object/public/imagens/')[1];
      if (p) sb.storage.from('imagens').remove([decodeURIComponent(p)]).catch(() => {});
    }
  };
})();
