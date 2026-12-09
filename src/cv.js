'use strict';
/* ================= Currículo: modelo do Thiago =================
   Layout medido do PDF do Thiago (Carlito, azul #1F3A5F, A4, margens de 45pt).
   Os dados ficam em um item kind "cv" por pessoa e sincronizam como o resto. */

const CV_DEF = {
  raul:   { name: 'Raul Silva Godoy', phone: '(11) 97651-9272', email: 'rauldoi345@gmail.com', city: 'Rio Grande da Serra, SP' },
  yasmim: { name: 'Yasmim Araújo Dantas', phone: '(11) 95091-0869', email: 'yasmimaraujodantas03@gmail.com', city: 'Ribeirão Pires, SP' }
};
const CV_EMPTY = { name: '', headline: '', phone: '', email: '', city: '', linkedin: '', github: '', summary: '', exp: [], edu: [], extra: '', langs: '' };

/* Competências geradas dos tópicos concluídos na trilha */
const CV_GROUPS = [
  ['Suporte e Atendimento', ['fs1', 'fs2', 'fs4', 'fs5', 'fs6']],
  ['Chamados e ITIL', ['fs3', 'fs7']],
  ['Ferramentas', ['fe1', 'fe2', 'fe3', 'fe4']],
  ['Banco de Dados e SQL', ['bd1', 'bd2', 'bd3', 'bd4', 'bd5', 'bd6', 'bd7']],
  ['Redes, Sistemas e Troubleshooting', ['tr1', 'tr2', 'tr3', 'tr4', 'tr5', 'tr6']],
  ['Inglês Técnico', ['en1', 'en2', 'en3']]
];
const CV_SKILL = {
  fs1: 'níveis N1, N2 e N3 e escalonamento', fs2: 'ciclo de vida do chamado', fs4: 'comunicação com o cliente',
  fs5: 'respostas ao cliente e notas internas', fs6: 'atendimento a clientes difíceis',
  fs3: 'SLA, prioridade e severidade', fs7: 'ITIL (incidente, problema, requisição e mudança)',
  fe1: 'Microsoft Teams', fe2: 'Slack', fe3: 'Zendesk', fe4: 'HubSpot',
  bd1: 'modelagem relacional', bd2: 'SQL (SELECT, WHERE, ORDER BY e LIMIT)', bd3: 'agregações com GROUP BY e HAVING',
  bd4: 'JOIN (INNER e LEFT)', bd5: 'INSERT, UPDATE e DELETE', bd6: 'índices e backup', bd7: 'investigação de problemas consultando o banco',
  tr1: 'redes (IP, DNS, DHCP e gateway)', tr2: 'ping, ipconfig, tracert e nslookup',
  tr3: 'Windows (Gerenciador de Tarefas, Visualizador de Eventos e permissões)', tr4: 'diagnóstico no navegador (cache, console e erros HTTP)',
  tr5: 'método de troubleshooting', tr6: 'APIs e leitura de logs',
  en1: 'vocabulário de suporte', en2: 'leitura de documentação técnica', en3: 'resposta a chamados em inglês'
};

function cvOf(w) {
  const it = S.items.find(i => i.id === 'cv-' + w);
  let p = {};
  try { p = it ? JSON.parse(it.body || '{}') : {}; } catch { p = {}; }
  const d = { ...CV_EMPTY, ...(it ? {} : CV_DEF[w]), ...p };
  d.exp = Array.isArray(d.exp) ? d.exp : []; d.edu = Array.isArray(d.edu) ? d.edu : [];
  return d;
}
function cvSave(w, d) {
  let it = S.items.find(i => i.id === 'cv-' + w);
  if (!it) { it = { id: 'cv-' + w, who: w, kind: 'cv', title: 'Currículo', stage: '', ts: Date.now() }; S.items.push(it); }
  it.body = JSON.stringify(d); it.upd = Date.now();
  persist(); Sync.item(it, 700);
}

/* ---------- Documento (prévia e PDF usam o mesmo HTML) ---------- */
function cvDoc(w, print) {
  const d = cvOf(w);
  const ph = t => print ? '' : `<span class="cv-ph">${esc(t)}</span>`;
  const box = t => print ? '' : `<div class="cv-ph">${t}</div>`;
  const clean = s => (s || '').trim();
  const link = s => esc(clean(s).replace(/^https?:\/\/(www\.)?/, ''));
  const sep = '<span class="cv-sep"> | </span>';
  const bold1 = line => { const m = line.match(/^(\S+)(\s[\s\S]*)?$/); return m ? `<b>${esc(m[1])}</b>${esc(m[2] || '')}` : esc(line); };
  const lines = s => (s || '').split('\n').map(x => x.replace(/^[\s•\-*]+/, '').trim()).filter(Boolean);
  const bul = s => { const l = lines(s); return l.length ? `<ul>${l.map(x => `<li>${bold1(x)}</li>`).join('')}</ul>` : ''; };
  const lab = line => { const i = line.indexOf(':'); return i > 0 ? `<b>${esc(line.slice(0, i + 1))}</b>${esc(line.slice(i + 1))}` : esc(line); };
  const sec = (t, inner, has) => (has || !print) ? `<section class="cv-s"><h2>${t}</h2>${inner}</section>` : '';

  const contact = [[d.phone, '(11) 90000-0000', 0], [d.email, 'seuemail@exemplo.com', 1], [d.city, 'Cidade, UF', 0]]
    .map(([v, p, u]) => clean(v) ? (u ? `<u>${esc(clean(v))}</u>` : esc(clean(v))) : ph(p)).filter(Boolean).join(sep);
  const links = [[d.linkedin, 'linkedin.com/in/seu-perfil'], [d.github, 'github.com/seu-usuario']]
    .map(([v, p]) => clean(v) ? `<u>${link(v)}</u>` : ph(p)).filter(Boolean).join(sep);
  const head = `<header class="cv-hd"><div class="cv-name">${clean(d.name) ? esc(clean(d.name)) : ph('Seu nome completo')}</div>
    <div class="cv-hl">${clean(d.headline) ? esc(clean(d.headline)) : ph('Cargo desejado | Área de foco')}</div>
    <div class="cv-ct">${contact}</div>${links ? `<div class="cv-ct">${links}</div>` : ''}</header>`;

  const resumo = sec('Resumo profissional', clean(d.summary) ? `<p>${esc(clean(d.summary))}</p>` : box('Em 4 linhas: anos de experiência, foco, onde trabalha hoje e o que busca.'), !!clean(d.summary));

  const exps = d.exp.filter(e => clean(e.role) || clean(e.company) || clean(e.period) || clean(e.place) || clean(e.bullets));
  const expHtml = exps.length ? exps.map(e => `<div class="cv-e"><div class="cv-r"><b>${esc([clean(e.role), clean(e.company)].filter(Boolean).join(' | '))}</b><span class="cv-dt">${esc(clean(e.period))}</span></div>${clean(e.place) ? `<div class="cv-i">${esc(clean(e.place))}</div>` : ''}${bul(e.bullets)}</div>`).join('')
    : box('<div class="cv-e"><div class="cv-r"><b>Cargo | Empresa</b><span class="cv-dt">Mês/Ano a atual</span></div><div class="cv-i">Local · Modalidade</div><ul><li><b>Verbo</b> no passado, o que fez, com qual ferramenta e qual resultado.</li></ul></div>');
  const exp = sec('Experiência profissional', expHtml, exps.length > 0);

  const projs = itemsOf(w, 'project').filter(p => p.status === 'Concluído').sort((a, b) => a.ts - b.ts);
  const projHtml = projs.length ? `<ul>${projs.map(p => `<li><b>${esc(clean(p.title))}${clean(p.body) ? ':' : ''}</b>${clean(p.body) ? ' ' + esc(clean(p.body).replace(/\s*\n+\s*/g, ' ')) : ''}</li>`).join('')}</ul>`
    : box('<ul><li><b>Nome do projeto:</b> uma linha do que faz. Os projetos concluídos na aba Projetos entram aqui sozinhos.</li></ul>');
  const proj = sec('Projetos', projHtml, projs.length > 0);

  const edus = d.edu.filter(e => clean(e.course) || clean(e.school) || clean(e.period));
  const eduHtml = edus.length ? edus.map(e => `<div class="cv-e"><div class="cv-r"><b>${esc(clean(e.course))}</b><span class="cv-dt">${esc(clean(e.period))}</span></div>${clean(e.school) ? `<div class="cv-i">${esc(clean(e.school))}</div>` : ''}</div>`).join('')
    : box('<div class="cv-e"><div class="cv-r"><b>Curso ou formação</b><span class="cv-dt">Ano a Ano (previsão)</span></div><div class="cv-i">Instituição</div></div>');
  const edu = sec('Formação', eduHtml, edus.length > 0);

  const sk = CV_GROUPS.map(([l, ids]) => [l, ids.filter(id => done(w, id)).map(id => CV_SKILL[id])]).filter(([, a]) => a.length)
    .map(([l, a]) => { const t = a.join(', '); return `<div class="cv-c"><b>${esc(l)}:</b> ${esc(t[0].toUpperCase() + t.slice(1))}</div>`; });
  const ext = lines(d.extra).map(x => `<div class="cv-c">${lab(x)}</div>`);
  const compHtml = (sk.length || ext.length) ? sk.concat(ext).join('') : box('<div class="cv-c"><b>Categoria:</b> as competências vêm dos tópicos que vocês marcam como concluídos na trilha.</div>');
  const comp = sec('Competências', compHtml, sk.length + ext.length > 0);

  const lg = lines(d.langs);
  const idi = sec('Idiomas', lg.length ? `<div class="cv-c">${lg.map(lab).join(sep)}</div>` : box('<div class="cv-c"><b>Português:</b> nativo | <b>Inglês:</b> nível</div>'), lg.length > 0);

  return head + resumo + exp + proj + edu + comp + idi;
}
function cvPrev(w) { const el = document.getElementById('cvdoc'); if (el) el.innerHTML = cvDoc(w, false); }

/* ---------- Página ---------- */
function cvPage(w) {
  const d = cvOf(w), P = PEOPLE[w];
  const left = ALL.length - nDone(w), locked = left > 0;
  const f = (l, k, p, full) => `<label class="f ${full ? 'full' : ''}">${l}<input type="text" data-cv="${k}" value="${esc(d[k])}" placeholder="${esc(p)}"></label>`;
  const ta = (l, k, p, rows = 3) => `<label class="f">${l}<textarea data-cv="${k}" rows="${rows}" placeholder="${esc(p)}">${esc(d[k])}</textarea></label>`;
  const xf = (k, i, key, l, p, v) => `<label class="f">${l}<input type="text" data-cvx="${k}:${i}:${key}" value="${esc(v)}" placeholder="${esc(p)}"></label>`;
  const exps = d.exp.map((e, i) => `<div class="cvitem"><div class="two">${xf('exp', i, 'role', 'Cargo', 'Analista de Suporte', e.role)}${xf('exp', i, 'company', 'Empresa', 'Nome da empresa', e.company)}</div>
    <div class="two">${xf('exp', i, 'period', 'Período', 'Out/2026 a atual', e.period)}${xf('exp', i, 'place', 'Local e modalidade', 'Remoto · São Paulo', e.place)}</div>
    <label class="f">O que fez, uma linha por item<textarea data-cvx="exp:${i}:bullets" rows="4" placeholder="Atendeu chamados dentro do SLA&#10;Documentou procedimentos na base de conhecimento">${esc(e.bullets)}</textarea></label>
    <button class="btn danger sm" data-cvrm="exp:${i}" style="justify-self:start">Remover</button></div>`).join('');
  const edus = d.edu.map((e, i) => `<div class="cvitem"><div class="two">${xf('edu', i, 'course', 'Curso', 'Análise e Desenvolvimento de Sistemas', e.course)}${xf('edu', i, 'period', 'Período', '2026 a 2028 (previsão)', e.period)}</div>
    ${xf('edu', i, 'school', 'Instituição', 'UniCesumar', e.school)}<button class="btn danger sm" data-cvrm="edu:${i}" style="justify-self:start">Remover</button></div>`).join('');

  const bar = `<div class="card cvbar"><div class="cvb"><b>Gerar currículo em PDF</b>
    <span>${locked ? `Libera quando a trilha chegar em 100%. Faltam ${left} de ${ALL.length} tópicos.` : 'Trilha completa. O currículo está pronto para gerar.'}</span>
    <div class="meter2"><i style="width:${pct(w)}%"></i></div></div>
    <button class="btn" data-cvgen ${locked ? 'disabled' : ''}>Gerar PDF</button></div>`;

  return head(w, 'Modelo de currículo do Thiago. Preencha os dados e, com a trilha em 100%, gere o PDF no mesmo layout.') + `<div class="cvwrap"><div class="cvform">${bar}
    <div class="card cvc"><h3>Dados de contato</h3><div class="two">${f('Nome', 'name', 'Nome completo')}${f('Título abaixo do nome', 'headline', 'Suporte Técnico N2 | Atendimento e Sistemas')}</div>
      <div class="two">${f('Telefone', 'phone', '(11) 90000-0000')}${f('E-mail', 'email', 'seuemail@exemplo.com')}</div>
      <div class="two">${f('Cidade', 'city', 'Cidade, UF')}${f('LinkedIn', 'linkedin', 'linkedin.com/in/seu-perfil')}</div>${f('GitHub ou portfólio', 'github', 'github.com/seu-usuario')}</div>
    <div class="card cvc"><h3>Resumo profissional</h3>${ta('Quatro linhas: anos de experiência, foco, onde trabalha hoje e o que busca', 'summary', 'Profissional em transição para Suporte Técnico, cursando Análise e Desenvolvimento de Sistemas...', 5)}</div>
    <div class="card cvc"><h3>Experiência profissional</h3><p class="hint">Cada linha começa com um verbo no passado (Criou, Atendeu, Integrou). A primeira palavra sai em negrito.</p>${exps}<button class="btn ghost sm" data-cvadd="exp" style="justify-self:start">+ Adicionar experiência</button></div>
    <div class="card cvc"><h3>Formação</h3>${edus}<button class="btn ghost sm" data-cvadd="edu" style="justify-self:start">+ Adicionar formação</button></div>
    <div class="card cvc"><h3>Competências e idiomas</h3><p class="hint">As competências saem sozinhas dos tópicos concluídos na trilha, e os projetos concluídos entram na seção Projetos. Use o campo abaixo só para acrescentar.</p>
      ${ta('Competências extras, uma categoria por linha', 'extra', 'Inteligência Artificial: Claude, ChatGPT e automações', 3)}${ta('Idiomas, um por linha', 'langs', 'Português: nativo\nInglês: fluente', 3)}</div></div>
    <div class="cvprev"><div class="cvprev-h"><b>Prévia no modelo do Thiago</b><span>Textos em cinza são o que falta preencher e não aparecem no PDF.</span></div><div class="cvp" id="cvdoc">${cvDoc(w, false)}</div></div></div>`;
}

/* ---------- Gerar PDF ---------- */
async function cvGenerate(w) {
  const box = document.getElementById('cvprint');
  box.innerHTML = `<div class="cvp">${cvDoc(w, true)}</div>`;
  try { await document.fonts.ready; } catch {}
  document.body.classList.add('printing');
  await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  const nome = (cvOf(w).name || PEOPLE[w].n).replace(/[^\p{L}\p{N} ]/gu, '').trim();
  let ok = false;
  try { ok = store.cvPdf ? await store.cvPdf(nome) : (window.print(), true); } catch { ok = false; }
  document.body.classList.remove('printing'); box.innerHTML = '';
  toast(ok ? 'Currículo gerado' : 'Geração cancelada');
}

document.addEventListener('input', e => {
  const t = e.target, w = R.who; if (w === 'home') return;
  if (t.dataset.cv !== undefined) { const d = cvOf(w); d[t.dataset.cv] = t.value; cvSave(w, d); cvPrev(w); }
  else if (t.dataset.cvx) { const [k, i, f] = t.dataset.cvx.split(':'); const d = cvOf(w); if (!d[k][+i]) return; d[k][+i][f] = t.value; cvSave(w, d); cvPrev(w); }
});
document.addEventListener('click', e => {
  const t = e.target.closest('[data-cvadd],[data-cvrm],[data-cvgen]'); if (!t) return;
  const w = R.who, d = cvOf(w);
  if (t.dataset.cvadd) { const k = t.dataset.cvadd; d[k].push(k === 'exp' ? { role: '', company: '', period: '', place: '', bullets: '' } : { course: '', school: '', period: '' }); cvSave(w, d); render(true); }
  else if (t.dataset.cvrm) { const [k, i] = t.dataset.cvrm.split(':'); d[k].splice(+i, 1); cvSave(w, d); render(true); }
  else if ('cvgen' in t.dataset && !t.disabled) cvGenerate(w);
});
