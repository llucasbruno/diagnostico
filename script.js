lucide.createIcons();

// Relógio e Local
function updateSysTime() { 
    const now = new Date(); 
    document.getElementById('sysTime').textContent = now.toLocaleDateString('pt-BR', { 
        weekday: 'long', 
        day: 'numeric', 
        month: 'long', 
        hour: '2-digit', 
        minute: '2-digit' 
    }).replace(/^\w/, c => c.toUpperCase()); 
}
setInterval(updateSysTime, 60000); 
updateSysTime();

async function fetchSysLocation() {
    try {
        const r = await fetch('https://ipwho.is/');
        const d = await r.json();
        document.getElementById('sysLocText').textContent = d.success ? `${d.city}, ${d.region}` : "Conexão Segura";
    } catch (e) {
        document.getElementById('sysLocText').textContent = "Conexão Segura";
    }
}
fetchSysLocation();

const fmtR = v => 'R$ ' + Math.round(v).toLocaleString('pt-BR');

// Configs
const CONFIG = {
    emailjs: { publicKey: '1r519fF_BwC9p7KK5', serviceId: 'service_97ju17a', templateCliente: 'template_ergsl5b', templateConsultor: 'template_qi2kkbh' },
    consultor: { nome: 'Lucas', email: 'lucasntw7@gmail.com', whats: '553184459943' }
};

const ETAPAS = [
    { id: 'planejamento', nome: 'Maturidade & Burocracia', icone: 'book-open', desc: 'Avaliamos o nível de organização e o custo do tempo perdido com operações fiscais manuais.', numBloco: { titulo: 'Custos Ocultos', cols: 2, campos: [{ id: 'n_horas', label: 'Horas/Mês do time no fiscal', placeholder: 'Ex: 40', hint: 'Gasto com apuração, NFe, SPED' }, { id: 'n_multas', label: 'Multas e Juros (Ano)', placeholder: 'Ex: 2500', hint: 'Pagos por atraso/erro recente' }], calc: (vals) => { const cTime = (vals.n_horas || 0) * 65; return [{ v: fmtR(cTime), l: 'Custo oculto/mês da equipe' }, { v: fmtR(vals.n_multas || 0), l: 'Dinheiro perdido em multas' }]; } }, perguntas: [{ t: 'O Planejamento Tributário é revisado formalmente com dados no final de todo ano?', obs: false }, { t: 'A alta gestão entende exatamente o impacto da Reforma Tributária no caixa da empresa?', obs: true }, { t: 'O excesso de burocracia atrapalha a equipe de focar no que realmente dá lucro?', obs: false }] },
    { id: 'estrutura', nome: 'Estrutura & Enquadramento', icone: 'landmark', desc: 'Verificamos se o seu regime e estrutura societária fazem sentido matemático.', numBloco: { titulo: 'Proporções Operacionais', cols: 2, campos: [{ id: 'n_folha', label: 'Peso da Folha (%)', placeholder: 'Ex: 25', hint: '% da receita gasta c/ salários' }, { id: 'n_cmv', label: 'Peso Insumos/CMV (%)', placeholder: 'Ex: 40', hint: '% gasta comprando para revenda' }], calc: (vals) => [{ v: `${vals.n_folha || 0}%`, l: 'Peso da Folha' }, { v: `${vals.n_cmv || 0}%`, l: 'Peso do CMV' }] }, perguntas: [{ t: 'O regime atual (Simples/Presumido/Real) é justificado por um estudo financeiro comparativo?', obs: true }, { t: 'A empresa aproveita incentivos fiscais regionais ou específicos do segmento de atuação?', obs: false }, { t: 'Os bens dos sócios estão formalmente blindados contra riscos trabalhistas e fiscais da operação?', obs: false }] },
    { id: 'margem', nome: 'Margem & Precificação', icone: 'calculator', desc: 'Validamos se o imposto real está embutido no preço ou corroendo seu lucro líquido.', numBloco: { titulo: 'Comportamento da Venda', cols: 2, campos: [{ id: 'n_desc', label: 'Desconto Médio Concedido (%)', placeholder: 'Ex: 10', hint: 'Quanto a equipe cede para fechar' }, { id: 'n_st', label: 'Vendas c/ Subst. Tributária (%)', placeholder: 'Ex: 30', hint: 'Produtos sujeitos à ST' }], calc: (vals) => [{ v: `${vals.n_desc || 0}%`, l: 'Desconto médio na ponta' }, { v: `${vals.n_st || 0}%`, l: 'Volume afetado por ST' }] }, perguntas: [{ t: 'Você sabe, em Reais, o valor exato de imposto embutido na venda de cada produto/serviço?', obs: true }, { t: 'Sempre que os custos ou impostos sobem, a tabela de preços é reajustada na mesma velocidade?', obs: false }, { t: 'A margem de lucro que vocês calculam na planilha bate com o dinheiro que sobra no banco?', obs: false }] },
    { id: 'compliance', nome: 'Compliance & Auditoria', icone: 'shield-check', desc: 'Avaliamos a exposição a passivos ocultos e oportunidades de buscar créditos.', numBloco: { titulo: 'Histórico', cols: 2, campos: [{ id: 'n_retif', label: 'Retificações de Guias/Mês', placeholder: 'Ex: 2', hint: 'Correções após fechamento' }, { id: 'n_recup', label: 'Créditos Recuperados (5a)', placeholder: 'Ex: 0', hint: 'Valor R$ recuperado do fisco' }], calc: (vals) => [{ v: `${vals.n_retif || 0}`, l: 'Retificações mensais' }, { v: fmtR(vals.n_recup || 0), l: 'Dinheiro recuperado' }] }, perguntas: [{ t: 'Os cadastros de produtos (NCM, CST, CFOP) passam por saneamento e auditoria preventiva regular?', obs: true }, { t: 'Nos últimos 5 anos, foi feita alguma Revisão Tributária para achar impostos pagos a maior?', obs: false }, { t: 'Existe uma dupla checagem das obrigações antes do envio ou dependem 100% do contador sem auditar?', obs: true }] }
];

const NV = [
    { min: 0, max: 39, label: 'Risco Crítico', cor: '#d93025' },
    { min: 40, max: 59, label: 'Atenção', cor: '#f29900' },
    { min: 60, max: 74, label: 'Moderado', cor: '#2196F3' },
    { min: 75, max: 100, label: 'Excelente', cor: '#10B981' }
];
const gN = s => NV.find(n => s >= n.min && s <= n.max) || NV[0];
const textDyn = {
    planejamento: s => s < 50 ? 'Falta estrutura e previsibilidade. A equipe perde tempo com burocracia.' : 'Bom controle. Ajustar ferramentas reduzirá as horas gastas em apuração.',
    estrutura: s => s < 50 ? 'Risco alto de regime inadequado. Estudo comparativo urgente necessário.' : 'Estrutura faz sentido, mas manter revisões constantes garantirá economia.',
    margem: s => s < 50 ? 'A carga tributária real não reflete no preço. O imposto está comendo o seu lucro.' : 'Boa dinâmica de precificação. Mantenha os impostos atualizados no ERP.',
    compliance: s => s < 50 ? 'Risco de passivo e dinheiro deixado na mesa. Auditoria do NCM/CST é vital.' : 'Histórico saudável. Continuar validando os Speds antes do envio.'
};

let E = { cl: {}, fu: {}, nd: {}, ea: 0, rs: {}, ob: {}, res: {} };
let gR, gB;

function calcPrev() {
    const f = parseFloat(document.getElementById('ffat').value) || 0, m = parseFloat(document.getElementById('fmg').value) || 0, c = parseFloat(document.getElementById('fcg').value) || 0;
    if (f && m && c) { document.getElementById('fpv').style.display = 'block'; document.getElementById('fpvImp').textContent = fmtR(f * (c / 100)); document.getElementById('fprec').textContent = fmtR(f * (m / 100)); }
}

function setToggle(g, el, f, v) { document.querySelectorAll(`#${g} .toggle-btn`).forEach(b => b.classList.remove('active')); el.classList.add('active'); E.cl[f] = v; }

async function runLoader(steps, onComplete) {
    const ov = document.getElementById('loader-overlay'), t = document.getElementById('loader-text'), s = document.getElementById('loader-sub');
    ov.style.display = 'flex'; ov.style.opacity = '0'; setTimeout(() => ov.style.opacity = '1', 50);
    for (let step of steps) { t.innerText = step.t; s.innerText = step.s; await new Promise(r => setTimeout(r, step.time)); }
    ov.style.opacity = '0'; setTimeout(() => { ov.style.display = 'none'; if (onComplete) onComplete(); }, 500);
}

function iniciar() {
    const req = ['fn', 'fe', 'fem', 'ftel', 'ffat', 'fmg', 'fcg']; let ok = true;
    req.forEach(id => { const el = document.getElementById(id); if (!el.value.trim()) { el.classList.add('er'); ok = false; } else el.classList.remove('er'); });
    if (E.cl.socio === undefined) ok = false;
    if (!ok) { alert('Preencha os campos obrigatórios.'); return; }

    E.cl.nome = document.getElementById('fn').value; E.cl.empresa = document.getElementById('fe').value; E.cl.email = document.getElementById('fem').value; E.cl.tel = document.getElementById('ftel').value; E.cl.seg = document.getElementById('fseg').value; E.cl.regime = document.getElementById('freg').value; E.cl.data = new Date().toLocaleDateString('pt-BR');
    E.fu.fat = parseFloat(document.getElementById('ffat').value); E.fu.mg = parseFloat(document.getElementById('fmg').value); E.fu.cg = parseFloat(document.getElementById('fcg').value);

    runLoader([{ t: 'Autenticando Motor IA', s: 'Processando dados básicos', time: 800 }], () => {
        document.getElementById('step-form').classList.remove('active'); document.getElementById('step-quiz').classList.add('active'); window.scrollTo(0, 0); renderEt();
    });
}

function getNumVals(etId) { const vals = {}; const et = ETAPAS.find(e => e.id === etId); if (et) et.numBloco.campos.forEach(c => { const el = document.getElementById(c.id); if (el) vals[c.id] = parseFloat(el.value) || 0; }); return vals; }

function renderEt() {
    const et = ETAPAS[E.ea]; const pct = Math.round(((E.ea) / ETAPAS.length) * 100);
    document.getElementById('quiz-progress').style.width = pct + '%';
    document.getElementById('quizCatTitle').innerHTML = `<i data-lucide="${et.icone}" style="width:28px;height:28px;color:var(--orange)"></i> ${et.nome}`;
    document.getElementById('quizCatDesc').textContent = `Módulo ${E.ea + 1} de ${ETAPAS.length} — ${et.desc}`;

    const r = E.rs[et.id] || {}, o = E.ob[et.id] || {}, nd = E.nd[et.id] || {}; const nb = et.numBloco;

    const nbHTML = `<div class="nbloco">
<div class="nb-tit"><i data-lucide="edit-3" style="width:16px;height:16px;"></i> ${nb.titulo}</div>
<div class="grid-2">${nb.campos.map(c => `<div class="input-group" style="margin:0"><label>${c.label}</label><input type="number" id="${c.id}" value="${nd[c.id] || ''}" placeholder="${c.placeholder}" oninput="updCalc('${et.id}')"><div class="hint">${c.hint}</div></div>`).join('')}</div>
<div class="nb-calc" id="nbcalc-${et.id}"></div>
</div>`;

    const pergsHTML = et.perguntas.map((p, i) => {
        const v = r[i]; const btns = [1, 2, 3, 4, 5].map(n => `<button class="eb${v === n ? ' S' : ''}" onclick="resp('${et.id}',${i},${n})">${n}</button>`).join('');
        return `<div class="pi"><div class="ptxt"><span class="pn">${i + 1}</span> ${p.t}</div><div class="ew">${btns}</div><div style="display:flex;justify-content:space-between;font-size:11px;color:var(--text-muted);margin-top:6px;font-weight:700;text-transform:uppercase;"><span>Discordo / Ruim</span><span>Concordo / Excelente</span></div>
${p.obs ? `<textarea class="oi" placeholder="Anotação de contexto (opcional)..." onchange="sObs('${et.id}',${i},this.value)">${o[i] || ''}</textarea>` : ''}</div>`;
    }).join('');

    document.getElementById('pergs').innerHTML = nbHTML + pergsHTML;
    nb.campos.forEach(c => { const el = document.getElementById(c.id); if (el && nd[c.id]) el.value = nd[c.id]; }); updCalc(et.id);

    document.getElementById('bant').style.display = E.ea === 0 ? 'none' : 'inline-flex';
    const bp = document.getElementById('bprx');
    if (E.ea === ETAPAS.length - 1) { bp.innerHTML = 'Gerar Dashboard Final <i data-lucide="check-circle"></i>'; bp.onclick = verR; } else { bp.innerHTML = 'Avançar <i data-lucide="arrow-right"></i>'; bp.onclick = etP; }
    lucide.createIcons();
}

function updCalc(etId) {
    const et = ETAPAS.find(e => e.id === etId); if (!et) return; const vals = getNumVals(etId);
    if (!E.nd[etId]) E.nd[etId] = {}; Object.assign(E.nd[etId], vals);
    const calcEl = document.getElementById(`nbcalc-${etId}`); if (!calcEl) return;
    const items = et.numBloco.calc(vals);
    calcEl.innerHTML = items.map(it => `<div class="nb-calc-item"><div class="ncv">${it.v}</div><div class="ncl">${it.l}</div></div>`).join('');
}

function resp(id, i, v) { if (!E.rs[id]) E.rs[id] = {}; E.rs[id][i] = v; renderEt(); }
function sObs(id, i, v) { if (!E.ob[id]) E.ob[id] = {}; E.ob[id][i] = v; }
function etP() {
    const et = ETAPAS[E.ea]; if (!E.nd[et.id]) E.nd[et.id] = {}; Object.assign(E.nd[et.id], getNumVals(et.id));
    if (Object.keys(E.rs[et.id] || {}).length < et.perguntas.length) { alert('Responda todas as perguntas (escala de 1 a 5).'); return; }
    if (E.ea < ETAPAS.length - 1) { E.ea++; renderEt(); window.scrollTo(0, 0); }
}
function etA() { if (E.ea > 0) { E.ea--; renderEt(); window.scrollTo(0, 0); } }

function verR() {
    const et = ETAPAS[E.ea]; if (!E.nd[et.id]) E.nd[et.id] = {}; Object.assign(E.nd[et.id], getNumVals(et.id));
    if (Object.keys(E.rs[et.id] || {}).length < et.perguntas.length) { alert('Responda todas as perguntas finais.'); return; }
    runLoader([{ t: 'Processando Carga Fiscal', s: 'Cruzando regimes e margens', time: 1000 }, { t: 'Gerando Relatório de Risco', s: 'Mapeando ineficiências', time: 1200 }], buildRes);
}

function buildRes() {
    document.getElementById('heroTexts').style.opacity = '0';
    setTimeout(() => {
        document.getElementById('heroTexts').style.display = 'none';
        document.getElementById('mainLayout').classList.add('expanded');
        document.getElementById('step-quiz').classList.remove('active');
        document.getElementById('step-result').classList.add('active');
        window.scrollTo(0, 0);

        const sc = ETAPAS.map(e => { const r = E.rs[e.id] || {}; const soma = Object.values(r).reduce((a, b) => a + b, 0); return { etapa: e, score: Math.round((soma / (e.perguntas.length * 5)) * 100) }; });
        const med = Math.round(sc.reduce((a, s) => a + s.score, 0) / sc.length); const niv = gN(med);
        const F = E.fu, ND = E.nd;

        const pM = Math.round(F.fat * (med < 50 ? 0.04 : med < 75 ? 0.02 : 0.005)); const pA = pM * 12;
        E.res = { med, niv, pM, pA, F };

        document.getElementById('re').textContent = E.cl.empresa;
        document.getElementById('rbadge').textContent = niv.label; document.getElementById('rbadge').style.color = niv.cor; document.getElementById('rbadge').style.border = `1px solid ${niv.cor}`;

        let c = 0; const sint = setInterval(() => { c += 2; if (c >= med) { c = med; clearInterval(sint); } document.getElementById('rsc').textContent = c; }, 25);

        document.getElementById('retapas').innerHTML = sc.map(s => { const n = gN(s.score); return `<div style="background:rgba(255,255,255,0.05); padding:20px; border-radius:12px; border-top:3px solid ${n.cor}; border-bottom:1px solid rgba(255,255,255,0.05)"><div style="font-size:12px; font-weight:700; color:rgba(255,255,255,0.6); margin-bottom:8px; text-transform:uppercase; font-family:var(--font-main)">${s.etapa.nome}</div><div style="font-family:var(--font-alt); font-size:36px; font-weight:900; color:${n.cor};">${s.score}</div></div>`; }).join('');

        const impA = F.fat * (F.cg / 100); const lucA = F.fat * (F.mg / 100); const opA = F.fat - impA - lucA;
        document.getElementById('fsteps').innerHTML = [
            { l: 'Faturamento', v: fmtR(F.fat), p: 100, c: '#111' }, { l: 'Operação', v: fmtR(opA), p: (opA / F.fat) * 100, c: '#666' }, { l: 'Impostos', v: fmtR(impA), p: F.cg, c: '#d93025' }, { l: 'Lucro', v: fmtR(lucA), p: F.mg, c: '#10B981' }
        ].map(s => `<div class="fstep"><div class="fslbl">${s.l}</div><div class="fsbar" style="width:${s.p}%; background:${s.c}">${Math.round(s.p)}%</div><div class="fsval">${s.v}</div></div>`).join('');

        document.getElementById('igrid').innerHTML = `
    <div class="ii"><div class="iv vr">${fmtR(pM)}</div><div class="ib">Imposto a maior /mês</div><div class="is">Estimado pelo score de ${med}</div></div>
    <div class="ii"><div class="iv vr">${fmtR(pA)}</div><div class="ib">Sangria anual do caixa</div><div class="is">Lucro puro destruído</div></div>
    <div class="ii"><div class="iv vo">${fmtR(pA * 5)}</div><div class="ib">Prescrito (5 anos)</div><div class="is">Montante passível de recuperação</div></div>
`;

        document.getElementById('sgrid').innerHTML = `
    <div class="sitem"><div class="sp">Otimização Simples (-1% Carga)</div><div class="sv">+${fmtR(F.fat * 0.01)}/mês</div></div>
    <div class="sitem D"><div class="sp">Estratégia Profunda (-3% Carga)</div><div class="sv">+${fmtR(F.fat * 0.03)}/mês</div></div>
`;

        document.getElementById('glist').innerHTML = sc.slice().sort((a, b) => a.score - b.score).slice(0, 2).map(s => `<div class="gi"><div class="gd ${s.score < 50 ? 'gc' : 'ga'}"></div><div style="flex:1"><h5><i data-lucide="${s.etapa.icone}" style="width:18px;height:18px;color:var(--text-muted)"></i> ${s.etapa.nome} (${s.score})</h5><p style="font-size:14px; color:var(--text-muted); line-height:1.5; margin-top:4px;">${textDyn[s.etapa.id](s.score)}</p></div></div>`).join('');

        setTimeout(() => {
            const labs = sc.map(s => s.etapa.nome), dat = sc.map(s => s.score), cors = sc.map(s => gN(s.score).cor);
            gR = new Chart(document.getElementById('gr'), { type: 'radar', data: { labels: labs, datasets: [{ data: dat, backgroundColor: 'rgba(255,92,0,.2)', borderColor: '#FF5C00', borderWidth: 2 }] }, options: { responsive: true, maintainAspectRatio: false, scales: { r: { min: 0, max: 100 } }, plugins: { legend: { display: false } } } });
            gB = new Chart(document.getElementById('gb'), { type: 'bar', data: { labels: labs, datasets: [{ data: dat, backgroundColor: cors, borderRadius: 6 }] }, options: { responsive: true, maintainAspectRatio: false, scales: { y: { min: 0, max: 100 } }, plugins: { legend: { display: false } } } });
        }, 500);

        document.getElementById('atit').innerHTML = med < 60 ? `Você está sangrando <em>${fmtR(pM)}/mês</em>. Nós estancamos isso.` : `Proteja seu caixa. A Reforma Tributária <em>não perdoa falhas</em>.`;
        document.getElementById('adesc').textContent = `Seu faturamento é de ${fmtR(F.fat)}. Reduzir apenas 2% da carga tributária injeta diretamente ${fmtR(F.fat * 0.02)} a mais no seu bolso todo mês.`;
        document.getElementById('aitems').innerHTML = [
            { ic: '🔍', t: 'Auditoria Completa', d: 'Cruzamento de malha e validação baseada no seu segmento.' }, { ic: '💰', t: 'Recuperação', d: 'Buscamos valores pagos a maior nos últimos 5 anos.' }
        ].map(i => `<div class="aitem"><div class="aic" style="font-size:24px; margin-bottom:12px;">${i.ic}</div><h5>${i.t}</h5><p>${i.d}</p></div>`).join('');
        document.getElementById('roib').innerHTML = `<div style="font-family:var(--font-alt); font-size:42px; font-weight:900; color:var(--orange); line-height:1; letter-spacing:-1px;">+${fmtR(F.fat * 0.03)}</div><p style="font-weight:400; font-size:15px; color:rgba(255,255,255,0.8); line-height:1.6;">Ganho simulado com <strong>-3% de carga tributária</strong> após a consultoria. A Tutoreanos se paga no primeiro mês de execução da tese.</p>`;

        document.getElementById('whatsLink').href = `https://wa.me/${CONFIG.consultor.whats}?text=Olá! Fiz o Diagnóstico da ${E.cl.empresa} (Score: ${med}). Gostaria de agendar uma reunião.`;
        lucide.createIcons();

        if (CONFIG.emailjs.publicKey !== 'COLE_SUA_PUBLIC_KEY_AQUI') {
            const resumoText = sc.map(s => `[${s.etapa.nome.toUpperCase()}] - Score: ${s.score}/100`).join('\n');
            const params = {
                lead_nome: E.cl.nome, lead_email: E.cl.email, lead_whats: E.cl.tel, lead_empresa: E.cl.empresa, lead_segmento: E.cl.seg, lead_regime: E.cl.regime,
                fat_mensal: fmtR(F.fat), margem_liquida: `${F.mg}%`, carga_tributaria: `${F.cg}%`,
                perda_mensal: fmtR(pM), perda_anual: fmtR(pA), score_final: `${med}/100`, nivel_geral: niv.label, resumo_areas: resumoText,
                consultor_nome: CONFIG.consultor.nome, consultor_email: CONFIG.consultor.email, destinatario_consultor: CONFIG.consultor.email
            };
            emailjs.send(CONFIG.emailjs.serviceId, CONFIG.emailjs.templateCliente, params);
            emailjs.send(CONFIG.emailjs.serviceId, CONFIG.emailjs.templateConsultor, params).catch(e => { });
        }
    }, 400);
}

async function gerarPDFDoc() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ unit: 'pt', format: 'a4' });

    doc.setFillColor(5, 5, 5); doc.rect(0, 0, 595, 120, 'F');
    doc.setTextColor(255, 92, 0); doc.setFont('helvetica', 'bold'); doc.setFontSize(14);
    doc.text('TUTOREANOS', 40, 50);
    doc.setTextColor(255, 255, 255); doc.setFontSize(24);
    doc.text('Relatório Estratégico Tributário', 40, 85);

    doc.setTextColor(30, 30, 30); doc.setFontSize(16); doc.setFont('helvetica', 'bold');
    doc.text(E.cl.empresa, 40, 160);
    doc.setFont('helvetica', 'normal'); doc.setFontSize(12); doc.setTextColor(100, 100, 100);
    doc.text(`Responsável: ${E.cl.nome} · Segmento: ${E.cl.seg}`, 40, 180);
    doc.text(`Regime Atual: ${E.cl.regime} · Faturamento: ${fmtR(E.res.F.fat)}`, 40, 200);

    doc.setFontSize(48); doc.setFont('helvetica', 'bold'); doc.setTextColor(255, 92, 0);
    doc.text(`${E.res.med}/100`, 40, 270);
    doc.setFontSize(14); doc.setTextColor(E.res.niv.cor);
    doc.text(`Classificação: ${E.res.niv.label}`, 40, 295);

    doc.setFontSize(14); doc.setTextColor(217, 48, 37); doc.setFont('helvetica', 'bold');
    doc.text(`Perda Anual Estimada: ${fmtR(E.res.pA)}`, 220, 270);
    doc.setFontSize(11); doc.setTextColor(100, 100, 100); doc.setFont('helvetica', 'normal');
    doc.text(`Montante passível de recuperação (5 anos): ${fmtR(E.res.pA * 5)}`, 220, 295);

    doc.setDrawColor(230, 230, 230); doc.line(40, 330, 555, 330);

    let y = 370;
    ETAPAS.forEach(et => {
        const r = E.rs[et.id] || {}; const soma = Object.values(r).reduce((a, b) => a + b, 0);
        const sc = Math.round((soma / (et.perguntas.length * 5)) * 100);

        doc.setFontSize(12); doc.setTextColor(30, 30, 30); doc.setFont('helvetica', 'bold');
        doc.text(et.nome, 40, y);
        doc.setFont('helvetica', 'normal'); doc.text(`${sc}/100`, 520, y);

        doc.setFillColor(240, 240, 245); doc.roundedRect(40, y + 15, 515, 10, 5, 5, 'F');
        doc.setFillColor(255, 92, 0); doc.roundedRect(40, y + 15, 515 * (sc / 100), 10, 5, 5, 'F');
        y += 55;
    });

    doc.setFillColor(245, 245, 248); doc.rect(0, 750, 595, 100, 'F');
    doc.setTextColor(30, 30, 30); doc.setFontSize(12); doc.setFont('helvetica', 'bold');
    doc.text('Próximos Passos:', 40, 780);
    doc.setFont('helvetica', 'normal'); doc.setFontSize(11);
    doc.text(`Agende uma análise com ${CONFIG.consultor.nome} (${CONFIG.consultor.email}) para estancar as perdas.`, 40, 800);

    return doc;
}

async function baixarPDF() {
    try {
        const doc = await gerarPDFDoc();
        doc.save(`diagnostico-${E.cl.empresa.replace(/[^a-z0-9]/gi, '-')}.pdf`);
    } catch (e) {
        console.error(e); alert("Erro ao gerar o PDF. Verifique sua conexão.");
    }
}

/* ============================================================
   GSAP TIMELINE DE ENTRADA DO SISTEMA
   ============================================================ */
window.addEventListener("load", () => {
    const tl = gsap.timeline();

    tl.to("#loader-overlay", {
        duration: 0.6,
        opacity: 0,
        delay: 1.5,
        ease: "power2.inOut",
        onComplete: () => {
            document.getElementById("loader-overlay").style.display = "none";
            document.getElementById("loader-overlay").style.opacity = ""; 
        }
    })
    .from(".hdr", {
        y: -30,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out"
    }, "-=0.2")
    .from(".hero-section > *", {
        y: 30,
        opacity: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: "power3.out"
    }, "-=0.4")
    .from(".app-section", {
        scale: 0.95,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out"
    }, "-=0.4");
});