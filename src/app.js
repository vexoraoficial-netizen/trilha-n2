'use strict';
/* ================= Dados fixos ================= */
const PEOPLE = {
  raul:   { n: 'Raul',   c: '#8b5cf6', l: '#c4b5fd' },
  yasmim: { n: 'Yasmim', c: '#e5484d', l: '#fca5a5' }
};
const LV = { b: 'Inicial', i: 'Intermediário', a: 'Avançado' };
const TRILHA = [
  { t: 'Currículo para Suporte', l: 'b', s: [
    ['cv1', 'Usar o modelo de currículo que ele mandou como base'],
    ['cv2', 'Escrever um objetivo focado em Suporte Técnico N2'],
    ['cv3', 'Criar a seção de Habilidades com as ferramentas', 'Banco de Dados, HubSpot, Zendesk, Teams e Slack'],
    ['cv4', 'Informar o nível de inglês'],
    ['cv5', 'Revisar: só o que eu sei ou consigo aprender o básico antes da entrevista'],
    ['cv6', 'Exportar em PDF e revisar a ortografia'] ] },
  { t: 'LinkedIn alinhado ao currículo', l: 'b', s: [
    ['li1', 'Foto profissional e capa'],
    ['li2', 'Título com Suporte Técnico e TI'],
    ['li3', 'Seção Sobre focada em TI e Suporte'],
    ['li4', 'Experiências iguais às do currículo'],
    ['li5', 'Competências com as mesmas palavras-chave das ferramentas'],
    ['li6', 'Formação e cursos atualizados', 'Análise e Desenvolvimento de Sistemas, UniCesumar'] ] },
  { t: 'Conexão e indicação', l: 'b', s: [
    ['co1', 'Adicionar ele no LinkedIn'],
    ['co2', 'Mandar mensagem avisando que o currículo e o LinkedIn estão prontos'],
    ['co3', 'Receber o contato da recrutadora e se conectar com ela'],
    ['co4', 'Acompanhar a abertura da vaga de N2 para a indicação interna'] ] },
  { t: 'Fundamentos de suporte e atendimento', l: 'b', s: [
    ['fs1', 'Diferença entre N1, N2 e N3 e quando escalonar'],
    ['fs2', 'Ciclo de vida de um chamado', 'abertura, triagem, atendimento, resolução e fechamento'],
    ['fs3', 'SLA, prioridade e severidade'],
    ['fs4', 'Comunicação com o cliente', 'escuta ativa, empatia e linguagem simples'],
    ['fs5', 'Escrever uma boa resposta ao cliente e uma boa nota interna'],
    ['fs6', 'Lidar com cliente irritado e dar notícias ruins'],
    ['fs7', 'Noções de ITIL', 'incidente, problema, requisição e mudança'] ] },
  { t: 'Ferramentas do dia a dia', l: 'i', s: [
    ['fe1', 'Microsoft Teams', 'chats, canais, reuniões e compartilhar tela'],
    ['fe2', 'Slack', 'canais, threads, menções e integrações'],
    ['fe3', 'Zendesk', 'tickets, status, macros, visualizações e base de conhecimento'],
    ['fe4', 'HubSpot', 'CRM, contatos, empresas e tickets no Service Hub'],
    ['fe5', 'Criar conta gratuita e praticar no Zendesk e no HubSpot'] ] },
  { t: 'Banco de dados e SQL', l: 'i', s: [
    ['bd1', 'Conceitos de tabela, linha, coluna, chave primária e chave estrangeira'],
    ['bd2', 'SELECT, WHERE, ORDER BY e LIMIT'],
    ['bd3', 'COUNT, SUM, AVG com GROUP BY e HAVING'],
    ['bd4', 'JOIN entre tabelas', 'INNER JOIN e LEFT JOIN'],
    ['bd5', 'INSERT, UPDATE e DELETE com segurança', 'sempre com WHERE e conferindo antes'],
    ['bd6', 'Índices, backup e noções de desempenho'],
    ['bd7', 'Investigar o problema de um cliente consultando o banco', 'exercício prático'] ] },
  { t: 'Infraestrutura e troubleshooting', l: 'i', s: [
    ['tr1', 'Redes básicas', 'IP, DNS, DHCP e gateway'],
    ['tr2', 'Comandos de rede', 'ping, ipconfig, tracert e nslookup'],
    ['tr3', 'Windows', 'Gerenciador de Tarefas, Visualizador de Eventos e permissões'],
    ['tr4', 'Navegador', 'cache, cookies, console F12 e erros HTTP 4xx e 5xx'],
    ['tr5', 'Método de troubleshooting', 'reproduzir, isolar, testar hipótese e documentar'],
    ['tr6', 'Noções de API e leitura de logs'] ] },
  { t: 'Inglês técnico', l: 'i', s: [
    ['en1', 'Vocabulário de suporte', 'issue, ticket, escalate, workaround, outage'],
    ['en2', 'Ler documentação técnica em inglês'],
    ['en3', 'Responder um chamado curto em inglês'] ] },
  { t: 'Preparação para a entrevista', l: 'a', s: [
    ['in1', 'Pesquisar a empresa e o produto'],
    ['in2', 'Apresentação pessoal em 1 minuto'],
    ['in3', 'Preparar 3 histórias de atendimento', 'problema, o que fiz e qual foi o resultado'],
    ['in4', 'Simular perguntas técnicas de SQL e troubleshooting'],
    ['in5', 'Simular o atendimento de um cliente difícil'],
    ['in6', 'Separar perguntas para fazer ao recrutador'] ] }
];
const ALL = TRILHA.flatMap(s => s.s.map(x => x[0]));
const SHORT = ['Currículo', 'LinkedIn', 'Conexão e indicação', 'Fundamentos', 'Ferramentas', 'SQL e banco', 'Infra e troubleshooting', 'Inglês técnico', 'Entrevista'];
const SECS = [
  ['trilha', 'Trilha', '<path d="M4 6h16M4 12h10M4 18h6"/>'],
  ['study', 'Estudos', '<path d="M3 6.5 12 3l9 3.5-9 3.5z"/><path d="M7 9v5c0 1.5 2.2 3 5 3s5-1.500 5-3V9"/><path d="M21 7v6"/>'],
  ['note', 'Anotações', '<path d="M5 4h10l4 4v12H5z"/><path d="M9 12h6M9 16h4"/>'],
  ['image', 'Imagens', '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="m21 16-5-5-8 8"/>'],
  ['project', 'Projetos', '<rect x="3" y="4" width="5" height="16" rx="1.5"/><rect x="10" y="4" width="5" height="10" rx="1.5"/><rect x="17" y="4" width="4" height="13" rx="1.5"/>'],
  ['link', 'Links', '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>']
];
const ICO = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const STATUS = ['A fazer', 'Fazendo', 'Concluído'];

/* ================= Armazenamento ================= */
const store = window.trilhaApi || {
  // modo navegador (só para testes)
  load: async () => { try { return JSON.parse(localStorage.getItem('trilha')); } catch { return null; } },
  save: async d => { try { localStorage.setItem('trilha', JSON.stringify(d)); } catch {} },
  saveImage: async (n, bytes) => 'data:image/png;base64,' + btoa(String.fromCharCode(...new Uint8Array(bytes))),
  deleteImage: async () => {}, imgDir: async () => '', open: async u => window.open(u),
  exportBackup: async () => false, importBackup: async () => null, openDataFolder: async () => {}
};
let S = { prog: { raul: {}, yasmim: {} }, items: [] };
let IMG = '';
let R = { who: 'home', sec: 'trilha' };
let UI = { open: {}, note: null, q: '', stage: '', tab: { trilha: 'all', study: 'all' } };
let saveT;
const persist = () => { clearTimeout(saveT); saveT = setTimeout(() => store.save(S), 250); };

/* ================= Utilidades ================= */
const $ = q => document.querySelector(q);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const done = (w, id) => !!S.prog[w]?.[id];
const nDone = w => ALL.filter(id => done(w, id)).length;
const pct = w => Math.round(nDone(w) / ALL.length * 100);
const stDone = (w, s) => s.s.filter(x => done(w, x[0])).length;
const stagesDone = w => TRILHA.filter(s => stDone(w, s) === s.s.length).length;
const itemsOf = (w, k) => S.items.filter(i => i.who === w && (!k || i.kind === k));
const nextOf = w => { for (const s of TRILHA) for (const x of s.s) if (!done(w, x[0])) return { s: s.t, t: x[1] }; return null; };
const dt = ts => new Date(ts).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' });
const domain = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return u; } };
const stageOpts = sel => `<option value="">Sem etapa</option>` + TRILHA.map((s, i) => `<option value="${i}" ${String(sel) === String(i) ? 'selected' : ''}>${i + 1}. ${esc(s.t)}</option>`).join('');
const imgSrc = f => /^(data:|https:)/.test(f) ? f : IMG + encodeURIComponent(f);
function toast(m) { const t = $('#toast'); t.textContent = m; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => t.hidden = true, 2200); }
function ringSvg(v, c, track, sw = 10) {
  const r = 50 - sw / 2, C = 2 * Math.PI * r;
  return `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="${r}" fill="none" stroke="${track}" stroke-width="${sw}"/><circle cx="50" cy="50" r="${r}" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${C * v / 100} ${C}" transform="rotate(-90 50 50)"/></svg>`;
}

/* ================= Navegação lateral ================= */
function nav() {
  const home = `<button class="nv" data-go="home" aria-current="${R.who === 'home'}" title="Início">${ICO('<path d="M4 11 12 4l8 7v9H4z"/><path d="M10 20v-6h4v6"/>')}<span class="tx">Início</span></button>`;
  const grp = w => `<div class="grp" style="--c:${PEOPLE[w].c}"><div class="grp-h"><span class="dot" style="background:${PEOPLE[w].c}"></span><span class="nm">${PEOPLE[w].n}</span><span class="pc" style="color:${PEOPLE[w].l}">${pct(w)}%</span></div>` +
    SECS.map(([k, n, ic]) => `<button class="nv" data-go="${w}" data-sec="${k}" title="${n} de ${PEOPLE[w].n}" aria-current="${R.who === w && R.sec === k}">${ICO(ic)}<span class="tx">${n}</span><span class="ct">${k === 'trilha' ? nDone(w) + '/' + ALL.length : itemsOf(w, k).length || ''}</span></button>`).join('') + '</div>';
  $('#nav').innerHTML = home + grp('raul') + grp('yasmim');
}

/* ================= Início ================= */
function home() {
  const tot = ALL.length * 2, both = nDone('raul') + nDone('yasmim');
  const mats = S.items.length;
  const r1 = 50 - 6, C1 = 2 * Math.PI * r1, r2 = 50 - 18, C2 = 2 * Math.PI * r2;
  const duo = `<svg viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="${r1}" fill="none" stroke="#ede9fe" stroke-width="8"/>
    <circle cx="50" cy="50" r="${r1}" fill="none" stroke="${PEOPLE.raul.c}" stroke-width="8" stroke-linecap="round" stroke-dasharray="${C1 * pct('raul') / 100} ${C1}" transform="rotate(-90 50 50)"/>
    <circle cx="50" cy="50" r="${r2}" fill="none" stroke="#fde2e3" stroke-width="8"/>
    <circle cx="50" cy="50" r="${r2}" fill="none" stroke="${PEOPLE.yasmim.c}" stroke-width="8" stroke-linecap="round" stroke-dasharray="${C2 * pct('yasmim') / 100} ${C2}" transform="rotate(-90 50 50)"/></svg>`;
  const person = w => {
    const P = PEOPLE[w], nx = nextOf(w);
    return `<div class="pc-card ${w}">
      <div class="top"><div class="av" style="background:${P.c}">${P.n[0]}</div><div><h3>${P.n}</h3><div class="sub">${stagesDone(w)} de ${TRILHA.length} etapas concluídas</div></div></div>
      <div><div class="big" style="color:${P.l}">${pct(w)}%</div></div>
      <div class="meter"><i style="width:${pct(w)}%;background:${P.c}"></i></div>
      <div class="st">
        <div><b>${nDone(w)}</b><span>Tópicos</span></div>
        <div><b>${itemsOf(w, 'note').length}</b><span>Anotações</span></div>
        <div><b>${itemsOf(w, 'project').length}</b><span>Projetos</span></div>
        <div><b>${itemsOf(w, 'study').filter(x => x.status === 'Estudado').length}/${itemsOf(w, 'study').length}</b><span>Estudos</span></div>
      </div>
      <div class="nx"><b style="color:${P.l}">${nx ? 'Próximo passo · ' + esc(nx.s) : 'Trilha completa'}</b>${nx ? esc(nx.t) : 'Tudo marcado. Hora de treinar a entrevista.'}</div>
      <button class="go" style="background:${P.c}" data-go="${w}" data-sec="trilha">Continuar estudos de ${P.n}</button>
    </div>`;
  };
  const rows = TRILHA.map((s, i) => `<div class="stg-row"><span class="n">${String(i + 1).padStart(2, '0')}</span>
    <div><h4>${esc(s.t)}</h4><span class="tag lv-${s.l}">${LV[s.l]}</span></div>
    <div class="pair">${['raul', 'yasmim'].map(w => { const v = Math.round(stDone(w, s) / s.s.length * 100); return `<div class="ln"><div class="tr"><i style="width:${v}%;background:${PEOPLE[w].c}"></i></div>${stDone(w, s)}/${s.s.length}</div>`; }).join('')}</div></div>`).join('');
  const ev = [];
  for (const w of ['raul', 'yasmim']) for (const [id, ts] of Object.entries(S.prog[w] || {})) { const st = TRILHA.find(s => s.s.some(x => x[0] === id)); const tp = st?.s.find(x => x[0] === id); if (tp) ev.push({ w, ts, t: 'Concluiu: ' + tp[1] }); }
  const KN = { note: 'Nova anotação', image: 'Nova imagem', project: 'Novo projeto', link: 'Novo link', study: 'Novo tema de estudo' };
  for (const i of S.items) ev.push({ w: i.who, ts: i.ts, t: `${KN[i.kind]}: ${i.title || 'sem título'}` });
  ev.sort((a, b) => b.ts - a.ts);
  const acts = ev.length ? `<ul class="act">${ev.slice(0, 8).map(e => `<li><span class="dot" style="background:${PEOPLE[e.w].c}"></span><div>${esc(e.t)}<small>${PEOPLE[e.w].n} · ${dt(e.ts)}</small></div></li>`).join('')}</ul>` : `<div class="empty" style="margin:12px 22px 22px">Quando vocês marcarem tópicos ou salvarem materiais, tudo aparece aqui.</div>`;
  return `<div class="page">
    <section class="hero">
      <div>
        <h1>Rumo à vaga de Suporte N2</h1>
        <p>Acompanhem lado a lado a trilha de estudos de Raul e Yasmim, do currículo até a entrevista, com tudo o que foi estudado e salvo em cada etapa.</p>
        <div class="kp">
          <div><b>${Math.round(both / tot * 100)}%</b><span>Progresso conjunto</span></div>
          <div><b>${both}<span style="font-size:16px;color:var(--mut)">/${tot}</span></b><span>Tópicos concluídos</span></div>
          <div><b>${mats}</b><span>Materiais salvos</span></div>
        </div>
      </div>
      <div class="duo-ring">${duo}<div class="lg"><div><b style="color:${PEOPLE.raul.c}">Raul ${pct('raul')}%</b></div><div><b style="color:${PEOPLE.yasmim.c}">Yasmim ${pct('yasmim')}%</b></div></div></div>
    </section>
    <section class="people">${person('raul')}${person('yasmim')}</section>
    <section class="grid2">
      <div class="card"><div class="sec-h"><h2>Progresso por etapa</h2><div class="legend"><span><i style="background:${PEOPLE.raul.c}"></i>Raul</span><span><i style="background:${PEOPLE.yasmim.c}"></i>Yasmim</span></div></div>${rows}</div>
      <div class="card" style="align-self:start"><div class="sec-h"><h2>Atividade recente</h2></div>${acts}</div>
    </section></div>`;
}

/* ================= Página da pessoa ================= */
function head(w, sub) {
  const P = PEOPLE[w];
  return `<div class="p-head"><div class="ring">${ringSvg(pct(w), P.c, 'var(--sf2)')}<b>${pct(w)}%</b></div>
    <div><h1>${SECS.find(s => s[0] === R.sec)[1]} de <span class="hl">${P.n}</span></h1><p>${sub}</p></div>
    <div class="chips"><span><b>${nDone(w)}</b>tópicos</span><span><b>${stagesDone(w)}</b>etapas</span><span><b>${itemsOf(w).length}</b>materiais</span></div></div>`;
}
const studyOf = (w, i) => S.items.filter(x => x.who === w && x.kind === 'study' && String(x.stage) === String(i)).sort((p, q) => p.ts - q.ts);
const hasLink = u => /^https?:\/\//.test(u || '');
const topicRow = (w, x) => `<label class="topic ${done(w, x[0]) ? 'ck' : ''}"><input type="checkbox" data-ck="${x[0]}" ${done(w, x[0]) ? 'checked' : ''}><span><span class="tt">${esc(x[1])}</span>${x[2] ? `<small>${esc(x[2])}</small>` : ''}</span></label>`;
const studyRow = it => `<div class="sr ${it.status === 'Estudado' ? 'ck' : ''}"><input type="checkbox" data-sd="${it.id}" ${it.status === 'Estudado' ? 'checked' : ''} aria-label="Marcar como estudado"><div class="sx"><h4>${esc(it.title || 'Sem título')}</h4>${it.body ? `<p>${esc(it.body)}</p>` : ''}${hasLink(it.url) ? `<span class="dm">${esc(domain(it.url))}</span>` : ''}</div><div class="sa">${hasLink(it.url) ? `<button class="btn sm" data-url="${esc(it.url)}">Abrir aula</button>` : ''}<button class="btn ghost sm" data-edit="${it.id}">Editar</button></div></div>`;
function tabsBar(sec, w) {
  const cur = String(UI.tab[sec]);
  const cnt = i => { if (sec === 'trilha') return stDone(w, TRILHA[i]) + '/' + TRILHA[i].s.length; const st = studyOf(w, i); return st.filter(x => x.status === 'Estudado').length + '/' + st.length; };
  return `<div class="stabs"><button data-tab="all" aria-pressed="${cur === 'all'}"><span>${sec === 'trilha' ? 'Visão geral' : 'Todas as etapas'}</span><small>${sec === 'trilha' ? nDone(w) + '/' + ALL.length : itemsOf(w, 'study').filter(x => x.status === 'Estudado').length + '/' + itemsOf(w, 'study').length}</small></button>` +
    TRILHA.map((s, i) => `<button data-tab="${i}" aria-pressed="${cur === String(i)}"><span>${i + 1}. ${esc(SHORT[i])}</span><small>${cnt(i)}</small></button>`).join('') + '</div>';
}
function trilha(w) {
  const nx = nextOf(w), tab = UI.tab.trilha;
  let body;
  if (tab === 'all') {
    const firstOpen = TRILHA.findIndex(s => stDone(w, s) < s.s.length);
    body = TRILHA.map((s, i) => {
      const d = stDone(w, s), full = d === s.s.length, key = w + i;
      const open = UI.open[key] ?? i === firstOpen, nst = studyOf(w, i).length;
      return `<div class="stage ${full ? 'done' : ''} ${open ? 'open' : ''}">
        <button data-tg="${key}" aria-expanded="${open}"><span class="no">${full ? '✓' : i + 1}</span>
          <div><h3>${esc(s.t)}</h3><div class="meta"><span class="tag lv-${s.l}">${LV[s.l]}</span>${s.s.length} tópicos${nst ? ' · ' + nst + ' temas de estudo' : ''}</div></div>
          <span class="prog"><span class="mini"><i style="width:${d / s.s.length * 100}%"></i></span>${d}/${s.s.length}<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg></span></button>
        <div class="body">${s.s.map(x => topicRow(w, x)).join('')}
          <div class="links"><button data-tab="${i}">Abrir esta etapa</button><button data-tab-go="study" data-i="${i}">Estudos${nst ? ' (' + nst + ')' : ''}</button><button data-add="note" data-st="${i}">+ Anotação</button></div>
        </div></div>`;
    }).join('');
  } else {
    const i = +tab, s = TRILHA[i], d = stDone(w, s), st = studyOf(w, i), full = d === s.s.length;
    body = `<div class="stg2"><div class="card stagebox"><div class="sh"><span class="no ${full ? 'okk' : ''}">${full ? '✓' : i + 1}</span><div><h2>${esc(s.t)}</h2><div class="meta"><span class="tag lv-${s.l}">${LV[s.l]}</span><span class="mut">${d} de ${s.s.length} concluídos</span></div></div></div>
      <div class="meter2"><i style="width:${d / s.s.length * 100}%"></i></div>
      <div class="checks">${s.s.map(x => topicRow(w, x)).join('')}</div>
      <div class="nav2">${i > 0 ? `<button class="btn ghost sm" data-tab="${i - 1}">Etapa anterior</button>` : ''}<span style="flex:1"></span>${i < TRILHA.length - 1 ? `<button class="btn ghost sm" data-tab="${i + 1}">Próxima etapa</button>` : ''}</div></div>
      <div class="card sidebox"><div class="sec-h2"><h3>Material de estudo</h3><button class="btn sm" data-add="study" data-st="${i}">+ Tema</button></div>
      ${st.length ? st.map(studyRow).join('') : `<div class="empty" style="margin:14px">Nenhum tema ainda. Adicione os assuntos e os links das aulas desta etapa.</div>`}
      <div style="padding:6px 18px 18px"><button class="btn ghost sm" data-tab-go="study" data-i="${i}">Abrir em Estudos</button></div></div></div>`;
  }
  return head(w, nx ? `Próximo passo: <span class="hl">${esc(nx.t)}</span>` : 'Trilha completa. Parabéns!') + tabsBar('trilha', w) + body;
}
function studies(w) {
  const tab = UI.tab.study, all = itemsOf(w, 'study');
  const match = x => !UI.q || (x.title + ' ' + (x.body || '') + ' ' + (x.url || '')).toLowerCase().includes(UI.q.toLowerCase());
  const qa = `<form class="card qa" id="qa"><input type="text" id="qa-t" placeholder="Tema ou assunto (ex: SELECT e WHERE)" required><input type="url" id="qa-u" placeholder="Link da aula (https://)">${tab === 'all' ? `<select id="qa-s">${stageOpts('')}</select>` : ''}<button class="btn">Adicionar</button></form>`;
  const search = `<div class="tb"><input type="search" id="q" placeholder="Buscar nos estudos" value="${esc(UI.q)}"><span class="sp"></span><button class="btn ghost" data-add="study" data-st="${tab === 'all' ? '' : tab}">Adicionar com mais detalhes</button></div>`;
  let body;
  if (tab === 'all') {
    const grp = (title, its, tag) => its.length ? `<div class="lk-g"><h3>${title}</h3><div class="card">${its.map(studyRow).join('')}</div></div>` : '';
    body = TRILHA.map((s, i) => { const its = studyOf(w, i).filter(match); return grp(`${i + 1}. ${esc(s.t)} · ${its.filter(x => x.status === 'Estudado').length}/${its.length} estudados`, its); }).join('') +
      grp('Sem etapa', all.filter(x => x.stage === '' || x.stage == null).filter(match));
    if (!body) body = `<div class="empty"><strong>Nenhum tema de estudo ainda</strong>Cole acima o assunto e o link da aula. Escolha a etapa e clique em Adicionar.</div>`;
  } else {
    const i = +tab, s = TRILHA[i], its = studyOf(w, i).filter(match);
    const hints = `<div class="hints"><span>Temas da trilha:</span>${s.s.map(x => `<button data-pre="${esc(x[1])}">${esc(x[1])}</button>`).join('')}</div>`;
    body = hints + (its.length ? `<div class="card">${its.map(studyRow).join('')}</div>` : `<div class="empty"><strong>Nada em ${esc(SHORT[i])} ainda</strong>Clique em um tema da trilha acima para preencher, cole o link da aula e adicione.</div>`);
  }
  return head(w, 'Os temas que vão ser estudados e os links das aulas, etapa por etapa. Marque quando terminar de estudar.') + tabsBar('study', w) + qa + search + body;
}
function toolbar(w, k, btn) {
  return `<div class="tb"><input type="search" id="q" placeholder="Buscar" value="${esc(UI.q)}"><select id="fst">${stageOpts(UI.stage).replace('Sem etapa', 'Todas as etapas')}</select><span class="sp"></span>${btn}</div>`;
}
const filt = (w, k) => itemsOf(w, k).filter(i => (!UI.q || (i.title + ' ' + (i.body || '') + ' ' + (i.url || '')).toLowerCase().includes(UI.q.toLowerCase())) && (UI.stage === '' || String(i.stage) === UI.stage)).sort((a, b) => (b.upd || b.ts) - (a.upd || a.ts));

function notes(w) {
  const list = filt(w, 'note');
  if (!UI.note || !S.items.find(i => i.id === UI.note && i.who === w)) UI.note = list[0]?.id || null;
  const cur = S.items.find(i => i.id === UI.note);
  const nl = list.length ? list.map(n => `<button class="ni" data-note="${n.id}" aria-current="${n.id === UI.note}"><h4>${esc(n.title || 'Sem título')}</h4><p>${esc((n.body || '').slice(0, 140)) || 'Nota vazia'}</p><small>${n.stage !== '' && n.stage != null ? esc(TRILHA[n.stage]?.t) + ' · ' : ''}${dt(n.upd || n.ts)}</small></button>`).join('') : `<div class="empty"><strong>Nenhuma anotação</strong>Crie a primeira para registrar o que aprendeu.</div>`;
  const ed = cur ? `<div class="card ed"><input class="ti" id="n-t" value="${esc(cur.title)}" placeholder="Título da anotação">
      <div class="row"><select id="n-s">${stageOpts(cur.stage)}</select><div class="bar"><button data-fmt="**" title="Negrito"><b>B</b></button><button data-fmt="- " title="Lista">•</button><button data-fmt="[ ] " title="Tarefa">☐</button></div><span class="sv" id="n-sv">Salvo automaticamente</span><button class="btn danger sm" data-del="${cur.id}">Excluir</button></div>
      <textarea id="n-b" placeholder="Escreva aqui o que estudou, dúvidas, comandos, resumos…">${esc(cur.body)}</textarea></div>`
    : `<div class="card ed" style="display:grid;place-items:center;color:var(--mut)">Selecione ou crie uma anotação.</div>`;
  return head(w, 'Resumos e registros do que você aprendeu, organizados por etapa.') + toolbar(w, 'note', `<button class="btn" data-add="note">+ Nova anotação</button>`) + `<div class="notes"><div class="nl">${nl}</div>${ed}</div>`;
}
function images(w) {
  const list = filt(w, 'image');
  const g = list.length ? `<div class="gal">${list.map(i => `<div class="card gi"><img src="${esc(imgSrc(i.file))}" alt="${esc(i.title)}" data-zoom="${i.id}" loading="lazy">
     <div class="cap"><input data-cap="${i.id}" value="${esc(i.title)}" placeholder="Legenda"><select data-ist="${i.id}" style="padding:6px 8px;font-size:12.5px">${stageOpts(i.stage)}</select><div class="r">${dt(i.ts)}<button data-del="${i.id}">Excluir</button></div></div></div>`).join('')}</div>`
    : `<div class="empty"><strong>Nenhuma imagem ainda</strong>Prints de exercícios, diagramas e anotações à mão ficam aqui.</div>`;
  return head(w, 'Prints, diagramas e fotos de anotações com prévia.') + toolbar(w, 'image', `<label class="btn" style="cursor:pointer">+ Enviar imagens<input type="file" id="up" accept="image/*" multiple hidden></label>`) +
    `<div class="drop" id="drop">Arraste imagens para cá ou <b>clique em Enviar imagens</b>. Você também pode colar um print com Ctrl+V.</div>` + g;
}
function projects(w) {
  const list = filt(w, 'project');
  const col = st => { const its = list.filter(p => (p.status || 'A fazer') === st); return `<div class="col" data-col="${st}"><h3><span class="dot" style="background:${st === 'Concluído' ? 'var(--ok)' : st === 'Fazendo' ? 'var(--a)' : 'var(--mut)'}"></span>${st}<span class="ct">${its.length}</span></h3>
    ${its.map(p => `<div class="pj" draggable="true" data-pj="${p.id}"><h4>${esc(p.title || 'Sem título')}</h4>${p.body ? `<p>${esc(p.body)}</p>` : ''}<div class="ft">${p.stage !== '' && p.stage != null ? `<span class="tag">${esc(TRILHA[p.stage]?.t)}</span>` : ''}${/^https?:\/\//.test(p.url || '') ? `<a href="#" data-url="${esc(p.url)}">Abrir link</a>` : ''}<button class="ed-b" data-edit="${p.id}">Editar</button></div></div>`).join('') || `<div style="color:var(--mut);font-size:13px;padding:6px 4px">Arraste um projeto para cá.</div>`}</div>`; };
  return head(w, 'Exercícios práticos e mini projetos. Arraste os cartões entre as colunas.') + toolbar(w, 'project', `<button class="btn" data-add="project">+ Novo projeto</button>`) + `<div class="kb">${STATUS.map(col).join('')}</div>`;
}
function links(w) {
  const list = filt(w, 'link');
  const groups = {};
  for (const l of list) (groups[l.stage === '' || l.stage == null ? 'x' : l.stage] ||= []).push(l);
  const keys = Object.keys(groups).sort((a, b) => (a === 'x') - (b === 'x') || a - b);
  const body = keys.length ? keys.map(k => `<div class="lk-g"><h3>${k === 'x' ? 'Sem etapa' : (+k + 1) + '. ' + esc(TRILHA[k].t)}</h3><div class="card">${groups[k].map(l => `<div class="lk"><span class="fav">${esc(domain(l.url)[0] || '?')}</span><div><h4>${esc(l.title || domain(l.url))}</h4>${l.body ? `<p>${esc(l.body)}</p>` : ''}<span class="dm">${esc(domain(l.url))}</span></div><div class="ac"><button class="btn sm" data-url="${esc(l.url)}">Abrir</button><button class="btn ghost sm" data-edit="${l.id}">Editar</button></div></div>`).join('')}</div></div>`).join('')
    : `<div class="empty"><strong>Nenhum link salvo</strong>Guarde vídeos, cursos gratuitos e documentações para estudar depois.</div>`;
  return head(w, 'Vídeos, cursos e documentações separados por etapa.') + toolbar(w, 'link', `<button class="btn" data-add="link">+ Novo link</button>`) + body;
}

/* ================= Render ================= */
function render(keepScroll) {
  render.pending = false;
  const sc = $('#view').scrollTop;
  document.body.dataset.who = R.who;
  nav();
  const w = R.who;
  const crumb = w === 'home' ? 'Início' : `<span class="hl">${PEOPLE[w].n}</span> <span class="mut">/</span> ${SECS.find(s => s[0] === R.sec)[1]}`;
  const top = `<div class="topbar"><button class="hb" data-pin aria-label="Abrir ou fechar o menu" title="Menu">${ICO('<path d="M4 6h16M4 12h16M4 18h16"/>')}</button><span class="crumb">${crumb}</span></div>`;
  $('#view').innerHTML = top + (w === 'home' ? home() : `<div class="page">${{ trilha, study: studies, note: notes, image: images, project: projects, link: links }[R.sec](w)}</div>`);
  if (keepScroll) $('#view').scrollTop = sc;
}
function go(w, sec, tab) { R = { who: w, sec: sec || 'trilha' }; if (tab != null && UI.tab[R.sec] !== undefined) UI.tab[R.sec] = tab; UI.q = ''; UI.stage = ''; render(); $('#view').scrollTop = 0; }

/* ================= Modal ================= */
function modal(kind, it = {}) {
  const isP = kind === 'project', isS = kind === 'study';
  const nome = isP ? 'projeto' : isS ? 'tema de estudo' : 'link';
  $('#modal').innerHTML = `<form class="mbox" id="mf"><h2>${it.id ? 'Editar' : 'Novo'} ${nome}</h2>
    <label class="f">${isP ? 'Nome do projeto' : isS ? 'Tema ou assunto' : 'Nome do link'}<input type="text" id="m-t" value="${esc(it.title || '')}" required></label>
    <label class="f">${isS ? 'Link da aula (opcional)' : isP ? 'Endereço (opcional)' : 'Endereço'}<input type="url" id="m-u" value="${esc(it.url || '')}" placeholder="https://" ${isP || isS ? '' : 'required'}></label>
    <label class="f">Etapa da trilha<select id="m-s">${stageOpts(it.stage ?? '')}</select></label>
    ${isP ? `<label class="f">Status<select id="m-x">${STATUS.map(s => `<option ${s === (it.status || 'A fazer') ? 'selected' : ''}>${s}</option>`).join('')}</select></label>` : ''}
    <label class="f">${isP ? 'Descrição' : isS ? 'Observações (onde achar, o que estudar)' : 'Por que esse link é útil'}<textarea id="m-b" rows="${isP ? 4 : 3}">${esc(it.body || '')}</textarea></label>
    <div class="act2">${it.id ? `<button type="button" class="btn danger" data-del="${it.id}" style="margin-right:auto">Excluir</button>` : ''}<button type="button" class="btn ghost" id="m-c">Cancelar</button><button class="btn">Salvar</button></div></form>`;
  $('#modal').hidden = false; $('#m-t').focus();
  $('#m-c').onclick = closeModal;
  $('#mf').onsubmit = e => {
    e.preventDefault();
    const u = $('#m-u').value.trim();
    if (u && !/^https?:\/\//.test(u)) { toast('O endereço precisa começar com https://'); return; }
    const d = { title: $('#m-t').value.trim(), url: u, stage: $('#m-s').value, body: $('#m-b').value.trim(), upd: Date.now() };
    if (isP) d.status = $('#m-x').value;
    let obj;
    if (it.id) { obj = S.items.find(i => i.id === it.id); Object.assign(obj, d); }
    else { obj = { id: uid(), who: R.who, kind, ts: Date.now(), ...d }; S.items.push(obj); }
    persist(); Sync.item(obj); closeModal(); render(true); toast(it.id ? 'Alterações salvas' : (isP ? 'Projeto criado' : isS ? 'Tema adicionado' : 'Link salvo'));
  };
}
function closeModal() { $('#modal').hidden = true; $('#modal').innerHTML = ''; }

/* ================= Ações ================= */
function setCk(id, v) { const p = S.prog[R.who] ||= {}; const ts = Date.now(); v ? p[id] = ts : delete p[id]; persist(); Sync.prog(R.who, id, v ? ts : null); render(true); }
async function del(id) {
  const i = S.items.find(x => x.id === id); if (!i) return;
  if (!confirmDel(id)) return;
  S.items = S.items.filter(x => x.id !== id);
  if (i.kind === 'image' && i.file) { if (/^https:/.test(i.file)) Sync.removeFile(i.file); else if (!/^data:/.test(i.file)) store.deleteImage(i.file); }
  persist(); Sync.del(id); closeModal(); render(true); toast('Excluído');
}
let pendingDel = null;
function confirmDel(id) { if (pendingDel === id) { pendingDel = null; return true; } pendingDel = id; toast('Clique em Excluir de novo para confirmar'); setTimeout(() => { if (pendingDel === id) pendingDel = null; }, 3000); return false; }
async function addImages(files, stage) {
  let n = 0;
  for (const f of files) {
    if (!f.type.startsWith('image/')) continue;
    toast('Enviando imagem…');
    let file = await Sync.upload(R.who, f);
    if (!file) file = await store.saveImage(f.name || 'print.png', new Uint8Array(await f.arrayBuffer()));
    const obj = { id: uid(), who: R.who, kind: 'image', title: (f.name || 'Print').replace(/\.[^.]+$/, ''), file, stage: stage ?? UI.stage ?? '', ts: Date.now() + n };
    S.items.push(obj); Sync.item(obj);
    n++;
  }
  if (n) { persist(); render(true); toast(n === 1 ? 'Imagem adicionada' : n + ' imagens adicionadas'); }
}
function newNote(stage) {
  const n = { id: uid(), who: R.who, kind: 'note', title: '', body: '', stage: stage ?? '', ts: Date.now() };
  S.items.push(n); UI.note = n.id; UI.q = ''; UI.stage = ''; persist(); Sync.item(n);
  R.sec = 'note'; render(); $('#n-t')?.focus();
}
let lbList = [], lbI = 0;
function lightbox(id) {
  lbList = filt(R.who, 'image'); lbI = lbList.findIndex(i => i.id === id); showLb();
}
function showLb() {
  const i = lbList[lbI]; if (!i) return;
  $('#lb').innerHTML = `<button data-lb="-1" aria-label="Anterior">‹</button><div><img src="${esc(imgSrc(i.file))}" alt=""><p>${esc(i.title)} · ${lbI + 1} de ${lbList.length}</p></div><button data-lb="1" aria-label="Próxima">›</button><button class="x" data-lb="x" aria-label="Fechar">✕</button>`;
  $('#lb').hidden = false;
}

document.addEventListener('click', e => {
  const t = e.target.closest('[data-go],[data-tg],[data-tab],[data-tab-go],[data-pin],[data-pre],[data-add],[data-del],[data-edit],[data-url],[data-note],[data-zoom],[data-lb],[data-fmt]');
  if (!t) { if (e.target.id === 'modal') closeModal(); if (e.target.id === 'lb') $('#lb').hidden = true; return; }
  const d = t.dataset;
  if (d.pin) togglePin();
  else if (d.tab !== undefined && !d.tabGo) { UI.tab[R.sec] = d.tab; UI.q = ''; render(); $('#view').scrollTop = 0; }
  else if (d.tabGo) { R.sec = d.tabGo; UI.tab[R.sec] = d.i; UI.q = ''; render(); $('#view').scrollTop = 0; }
  else if (d.pre !== undefined) { const f = $('#qa-t'); if (f) { f.value = d.pre; f.focus(); } }
  else if (d.go) go(d.go, d.sec);
  else if (d.tg) { const st = t.closest('.stage'); UI.open[d.tg] = !st.classList.contains('open'); st.classList.toggle('open'); t.setAttribute('aria-expanded', UI.open[d.tg]); }
  else if (d.add) { const st = d.st ?? (UI.stage || ''); if (d.add === 'note') newNote(st); else modal(d.add, { stage: st }); }
  else if (d.del) { if (pendingDel !== d.del) t.textContent = 'Confirmar exclusão'; del(d.del); }
  else if (d.edit) { const it = S.items.find(i => i.id === d.edit); modal(it.kind, it); }
  else if (d.url) { e.preventDefault(); store.open(d.url); }
  else if (d.note) { UI.note = d.note; render(true); }
  else if (d.zoom) lightbox(d.zoom);
  else if (d.lb) { if (d.lb === 'x') $('#lb').hidden = true; else { lbI = (lbI + +d.lb + lbList.length) % lbList.length; showLb(); } }
  else if (d.fmt) { const ta = $('#n-b'), a = ta.selectionStart, b = ta.selectionEnd, v = ta.value; const f = d.fmt; ta.value = f === '**' ? v.slice(0, a) + '**' + v.slice(a, b) + '**' + v.slice(b) : v.slice(0, a) + (a && v[a - 1] !== '\n' ? '\n' : '') + f + v.slice(a); ta.focus(); ta.dispatchEvent(new Event('input', { bubbles: true })); }
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.dataset.ck) setCk(t.dataset.ck, t.checked);
  else if (t.dataset.sd) { const o = S.items.find(i => i.id === t.dataset.sd); o.status = t.checked ? 'Estudado' : ''; o.upd = Date.now(); persist(); Sync.item(o); render(true); }
  else if (t.id === 'fst') { UI.stage = t.value; render(true); }
  else if (t.id === 'up') addImages([...t.files]);
  else if (t.id === 'n-s') { const n = S.items.find(i => i.id === UI.note); n.stage = t.value; n.upd = Date.now(); persist(); Sync.item(n); render(true); }
  else if (t.dataset.ist) { const o = S.items.find(i => i.id === t.dataset.ist); o.stage = t.value; persist(); Sync.item(o); }
  else if (t.dataset.cap) { const o = S.items.find(i => i.id === t.dataset.cap); o.title = t.value.trim(); persist(); Sync.item(o); }
});
let qT;
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'q') { clearTimeout(qT); qT = setTimeout(() => { UI.q = t.value; const p = t.selectionStart; render(true); const n = $('#q'); n.focus(); n.setSelectionRange(p, p); }, 200); }
  else if (t.id === 'n-t' || t.id === 'n-b') {
    const n = S.items.find(i => i.id === UI.note); if (!n) return;
    n[t.id === 'n-t' ? 'title' : 'body'] = t.value; n.upd = Date.now(); persist(); Sync.item(n, 700);
    $('#n-sv').textContent = 'Salvando…'; clearTimeout(qT); qT = setTimeout(() => { $('#n-sv') && ($('#n-sv').textContent = 'Salvo automaticamente'); const a = document.querySelector(`[data-note="${n.id}"]`); if (a) { a.querySelector('h4').textContent = n.title || 'Sem título'; a.querySelector('p').textContent = (n.body || '').slice(0, 140) || 'Nota vazia'; } }, 500);
  }
});
document.addEventListener('keydown', e => {
  if (!$('#lb').hidden) { if (e.key === 'Escape') $('#lb').hidden = true; if (e.key === 'ArrowRight') { lbI = (lbI + 1) % lbList.length; showLb(); } if (e.key === 'ArrowLeft') { lbI = (lbI - 1 + lbList.length) % lbList.length; showLb(); } }
  else if (e.key === 'Escape' && !$('#modal').hidden) closeModal();
});
/* arrastar imagens e projetos */
document.addEventListener('dragstart', e => { const p = e.target.closest?.('[data-pj]'); if (p) e.dataTransfer.setData('pj', p.dataset.pj); });
document.addEventListener('dragover', e => {
  const c = e.target.closest('[data-col]'), dr = e.target.closest('#drop') || (R.sec === 'image' && R.who !== 'home');
  if (c || dr) { e.preventDefault(); document.querySelectorAll('.over').forEach(x => x.classList.remove('over')); c?.classList.add('over'); $('#drop')?.classList.toggle('on', !c); }
});
document.addEventListener('dragleave', e => { if (!e.relatedTarget) { document.querySelectorAll('.over').forEach(x => x.classList.remove('over')); $('#drop')?.classList.remove('on'); } });
document.addEventListener('drop', e => {
  e.preventDefault(); $('#drop')?.classList.remove('on');
  const c = e.target.closest('[data-col]'), id = e.dataTransfer.getData('pj');
  if (c && id) { const p = S.items.find(i => i.id === id); p.status = c.dataset.col; p.upd = Date.now(); persist(); Sync.item(p); render(true); if (p.status === 'Concluído') toast('Projeto concluído!'); return; }
  if (R.sec === 'image' && e.dataTransfer.files.length) addImages([...e.dataTransfer.files]);
});
document.addEventListener('paste', e => {
  if (R.who === 'home') return;
  const fs = [...(e.clipboardData?.files || [])].filter(f => f.type.startsWith('image/'));
  if (!fs.length) return;
  e.preventDefault(); if (R.sec !== 'image') { R.sec = 'image'; }
  addImages(fs);
});
document.addEventListener('submit', e => {
  if (e.target.id !== 'qa') return;
  e.preventDefault();
  const t = $('#qa-t').value.trim(), u = $('#qa-u').value.trim();
  if (!t) return;
  if (u && !/^https?:\/\//.test(u)) { toast('O link precisa começar com https://'); return; }
  const st = UI.tab.study === 'all' ? ($('#qa-s')?.value ?? '') : String(UI.tab.study);
  const obj = { id: uid(), who: R.who, kind: 'study', title: t, body: '', url: u, stage: st, status: '', ts: Date.now() };
  S.items.push(obj); persist(); Sync.item(obj); render(true); toast('Tema adicionado'); $('#qa-t')?.focus();
});
function togglePin() { document.body.classList.toggle('pin'); try { localStorage.setItem('trilha-pin', document.body.classList.contains('pin') ? '1' : ''); } catch {} }
try { if (localStorage.getItem('trilha-pin')) document.body.classList.add('pin'); } catch {}
/* ---------- atualização automática ---------- */
function updBox(html, close) {
  const m = $('#modal'); m.hidden = false;
  m.innerHTML = `<div class="mbox" style="text-align:center">${html}</div>`;
  if (close) m.querySelector('[data-x]').onclick = closeModal;
}
if (store.onUpdate) {
  store.onUpdate(u => {
    if (u.s === 'available') {
      updBox(`<h2>Nova versão disponível</h2><p class="mut" style="margin:0">A versão ${esc(u.v)} está pronta. A atualização leva poucos segundos e o app reabre sozinho. Seus dados não são apagados.</p><div class="act2" style="justify-content:center"><button class="btn ghost" data-x>Depois</button><button class="btn" id="upd-go">Atualizar agora</button></div>`, true);
      $('#upd-go').onclick = () => { updBox('<h2>Baixando atualização</h2><div class="meter2" style="margin:8px 0"><i id="upd-bar" style="width:0%"></i></div><p class="mut" id="upd-pc" style="margin:0">0%</p>'); store.downloadUpdate(); };
    } else if (u.s === 'progress') { const b = $('#upd-bar'); if (b) { b.style.width = u.p + '%'; $('#upd-pc').textContent = u.p + '%'; } }
    else if (u.s === 'ready') updBox('<h2>Atualização pronta</h2><p class="mut" style="margin:0">Reiniciando o app…</p>');
    else if (u.s === 'none') { if (updBox.manual) { updBox.manual = false; toast('Você já está na versão mais recente'); } }
    else if (u.s === 'error') { closeModal(); if (updBox.manual) { updBox.manual = false; toast('Não foi possível verificar agora'); } }
  });
  $('#upd').onclick = async () => { updBox.manual = true; toast('Buscando atualização…'); if (!(await store.checkUpdate())) { updBox.manual = false; toast('Disponível só no app instalado'); } };
  store.version().then(v => { $('#ver').textContent = v ? 'v' + v : ''; });
}
$('#bk-exp').onclick = async () => { if (await store.exportBackup(S)) toast('Backup exportado'); };
$('#bk-imp').onclick = async () => { const d = await store.importBackup(); if (d) { S = d; S.prog ||= { raul: {}, yasmim: {} }; S.items ||= []; persist(); Sync.pushAll(S); render(); toast('Backup importado'); } };

/* ================= Início ================= */
(async () => {
  IMG = await store.imgDir();
  const d = await store.load();
  if (d) { S = d; S.prog ||= { raul: {}, yasmim: {} }; S.prog.raul ||= {}; S.prog.yasmim ||= {}; S.items ||= []; }
  render();
  Sync.start({
    getState: () => S,
    onRemote: (remote) => { S = remote; persist(); const ae = document.activeElement; if (ae && ae.closest && ae.closest('#view') && /INPUT|TEXTAREA|SELECT/.test(ae.tagName) && ae.type !== 'checkbox') { render.pending = true; nav(); } else render(true); },
    onStatus: (ok, txt) => { const n = $('#net'); n.className = 'net ' + (ok ? 'on' : 'off'); n.querySelector('span').textContent = txt; }
  });
})();
document.addEventListener('focusout', () => setTimeout(() => { if (render.pending && !(document.activeElement && /INPUT|TEXTAREA/.test(document.activeElement.tagName))) render(true); }, 50));
