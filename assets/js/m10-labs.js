/* =========================================================================
   CFIS II — Módulo M10 • Calorimetria & Trocas de Calor
   Conceito Interativo, ExDes (5 pares/tópico) e 2 Laboratórios Virtuais HiDPI:
     1) Curva de Aquecimento da Água (5 trechos, -30 °C a 130 °C)
     2) Calorímetro Virtual (misturas com detecção de fusão parcial do gelo)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var COR = {
    pri: '#243E6E',
    priSoft: 'rgba(36, 62, 110, 0.14)',
    amber: '#D97706',
    amberSoft: 'rgba(217, 119, 6, 0.16)',
    green: '#15803D',
    greenSoft: 'rgba(21, 128, 61, 0.20)',
    red: '#B91C1C',
    redSoft: 'rgba(185, 28, 28, 0.18)',
    purple: '#6D28D9',
    text: '#1E293B',
    muted: '#64748B',
    grid: '#E2E8F0',
    axis: '#334155',
    bg: '#FFFFFF'
  };

  var AGUA = { cG: 0.50, Lf: 80, cA: 1.00, Lv: 540, cV: 0.48, Jcal: 4.184 };
  var MATERIAIS = {
    agua: { nome: 'Água', c: 1.00, cor: '#38BDF8', corTxt: '#0369A1' },
    aluminio: { nome: 'Alumínio', c: 0.22, cor: '#CBD5E1', corTxt: '#334155' },
    ferro: { nome: 'Ferro', c: 0.11, cor: '#94A3B8', corTxt: '#1E293B' },
    cobre: { nome: 'Cobre', c: 0.093, cor: '#F59E0B', corTxt: '#92400E' },
    gelo: { nome: 'Gelo', c: 0.50, Lf: 80, cor: '#E0F2FE', corTxt: '#0369A1' }
  };

  function byId(id) { return document.getElementById(id); }
  function rM(el) { if (el && window.CFIS && window.CFIS.renderizarMath) window.CFIS.renderizarMath(el); }
  function fmt(n, c) { return window.CFIS ? window.CFIS.fmtBr(n, c) : Number(n).toFixed(c || 1); }

  function setupHiDPI(canvas) {
    var rect = canvas.getBoundingClientRect();
    var w = Math.max(320, Math.round(rect.width || 720));
    var h = Math.max(260, Math.round(rect.height || 385));
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    var ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (window.CFIS && window.CFIS.aplicarTemaCanvasAuto) window.CFIS.aplicarTemaCanvasAuto(ctx);
    return { ctx: ctx, w: w, h: h };
  }

  function exportarPNG(canvas, nome) {
    var out = document.createElement('canvas');
    out.width = canvas.width * 2;
    out.height = canvas.height * 2;
    var octx = out.getContext('2d');
    octx.fillStyle = '#FFFFFF';
    octx.fillRect(0, 0, out.width, out.height);
    octx.drawImage(canvas, 0, 0, out.width, out.height);
    if (window.CFIS && window.CFIS.desenharMarcaDagua) {
      window.CFIS.desenharMarcaDagua(octx, out.width, out.height);
    }
    var a = document.createElement('a');
    a.download = nome + '.png';
    a.href = out.toDataURL('image/png');
    a.click();
  }

  function stepG(animKey, activeStep, cumulative) {
    var fig = document.querySelector('.conceito-ilustra[data-anim="' + animKey + '"]');
    if (!fig) return;
    fig.querySelectorAll('.svg-step').forEach(function (g) {
      var s = Number(g.getAttribute('data-step'));
      var on = cumulative ? (s <= activeStep) : (s === activeStep);
      g.classList.toggle('on', on);
      g.classList.toggle('dim', !on);
    });
  }

  /* ==================== ANIMAÇÕES EM CLIQUE (CONCEITO & SÍNTESE) ==================== */
  function initConceitoM10() {
    var st = { sens: 0, lat: 0, curva: 0, mist: 0 };
    var map = {
      'm10-sens': function () {
        st.sens = (st.sens + 1) % 3;
        stepG('m10-sens', st.sens > 0 ? 1 : 0, false);
        var wH = [20, 32, 44][st.sens], fH = [20, 56, 68][st.sens];
        var t1 = byId('m10-s-t1'), t2 = byId('m10-s-t2');
        if (t1) { t1.setAttribute('y', 112 - wH); t1.setAttribute('height', wH); }
        if (t2) { t2.setAttribute('y', 112 - fH); t2.setAttribute('height', fH); }
        var wFill = byId('m10-s-wfill'), fFill = byId('m10-s-ffill');
        if (wFill) wFill.setAttribute('fill', ['#7DD3FC', '#38BDF8', '#0EA5E9'][st.sens]);
        if (fFill) fFill.setAttribute('fill', ['#CBD5E1', '#FDBA74', '#FCA5A5'][st.sens]);
        byId('m10-s-lbl1').textContent = ['T = 20 °C', 'T = 25 °C', 'T = 30 °C'][st.sens];
        byId('m10-s-lbl2').textContent = ['T = 20 °C', 'T = 65 °C', 'T = 111 °C'][st.sens];
        byId('m10-s-foot').textContent = ['Q = 0 cal (estado inicial)', 'Q = 500 cal fornecidas', 'Q = 1.000 cal fornecidas'][st.sens];
        var info = [
          { l: '1. Estado inicial: $T_i = 20\\,\\text{°C}$ para ambos os corpos', i: 'Inicial (1/3)' },
          { l: '2. $+500\\,\\text{cal}$: água $+5\\,\\text{°C}$ • ferro $+45\\,\\text{°C}$!', i: '500 cal (2/3)' },
          { l: '3. $+1.000\\,\\text{cal}$: água $+10\\,\\text{°C}$ • ferro $+91\\,\\text{°C}$!', i: '1.000 cal (3/3)' }
        ];
        byId('ltx-m10-sens').innerHTML = info[st.sens].l;
        byId('ind-m10-sens').textContent = info[st.sens].i;
        rM(byId('ltx-m10-sens'));
      },
      'm10-lat': function () {
        st.lat = (st.lat + 1) % 3;
        stepG('m10-lat', st.lat, false);
        var info = [
          { l: 'Sólido (gelo): vibração em rede fixa; fusão exige $L_f = +80\\,\\text{cal/g}$', i: 'Sólido (1/3)' },
          { l: 'Líquido (água): moléculas deslizam com coesão; ebulição exige $L_v = +540\\,\\text{cal/g}$', i: 'Líquido (2/3)' },
          { l: 'Vapor: moléculas livres em alta agitação; condensação cede $-540\\,\\text{cal/g}$', i: 'Vapor (3/3)' }
        ];
        byId('ltx-m10-lat').innerHTML = info[st.lat].l;
        byId('ind-m10-lat').textContent = info[st.lat].i;
        rM(byId('ltx-m10-lat'));
      },
      'm10-curva': function () {
        st.curva = (st.curva + 1) % 5;
        stepG('m10-curva', st.curva, true);
        var info = [
          { l: 'Trecho 1: gelo aquece até $0\\,\\text{°C}$ ($Q_1 = mc_{\\text{gelo}}\\Delta T$)', i: 'Trecho 1/5' },
          { l: 'Trecho 2: fusão a $0\\,\\text{°C}$ constantes ($Q_2 = mL_f = 80m$)', i: 'Trecho 2/5' },
          { l: 'Trecho 3: água líquida de $0$ a $100\\,\\text{°C}$ ($Q_3 = 100m$)', i: 'Trecho 3/5' },
          { l: 'Trecho 4: ebulição a $100\\,\\text{°C}$ constantes ($Q_4 = mL_v = 540m$)', i: 'Trecho 4/5' },
          { l: 'Trecho 5: vapor superaquecido ($Q_5 = mc_{\\text{vapor}}\\Delta T$)', i: 'Trecho 5/5' }
        ];
        byId('ltx-m10-curva').innerHTML = info[st.curva].l;
        byId('ind-m10-curva').textContent = info[st.curva].i;
        rM(byId('ltx-m10-curva'));
      },
      'm10-mist': function () {
        st.mist = (st.mist + 1) % 3;
        stepG('m10-mist', st.mist === 1 ? 1 : 0, false);
        var ice = byId('m10-m-ice'), liq = byId('m10-m-liq'), merc = byId('m10-m-merc'), badge = byId('m10-m-badge');
        if (ice) {
          ice.style.opacity = st.mist === 2 ? '0' : (st.mist === 1 ? '0.65' : '1');
          ice.style.transform = st.mist === 1 ? 'scale(0.75) translateY(8px)' : 'scale(1)';
        }
        if (liq) liq.setAttribute('fill', ['#FDBA74', '#FCD34D', '#BAE6FD'][st.mist]);
        if (merc) {
          var mh = [86, 62, 46][st.mist];
          merc.setAttribute('y', 120 - mh);
          merc.setAttribute('height', mh);
        }
        if (badge) badge.textContent = ['Antes: Chá 80 °C + Gelo 0 °C', 'Trocando calor: fusão do gelo...', 'Equilíbrio: Teq = 40 °C (400 g água)'][st.mist];
        var info = [
          { l: '1. Antes: $300\\,\\text{g}$ de chá a $80\\,\\text{°C}$ + $100\\,\\text{g}$ de gelo a $0\\,\\text{°C}$', i: 'Antes (1/3)' },
          { l: '2. Fluxo: $300(T_{\\text{eq}}-80) + 100\\cdot 80 + 100(T_{\\text{eq}}-0) = 0$', i: 'Fluxo (2/3)' },
          { l: '3. Equilíbrio atingido: $400\\,T_{\\text{eq}} = 16.000 \\implies T_{\\text{eq}} = 40\\,\\text{°C}$', i: 'Equilíbrio (3/3)' }
        ];
        byId('ltx-m10-mist').innerHTML = info[st.mist].l;
        byId('ind-m10-mist').textContent = info[st.mist].i;
        rM(byId('ltx-m10-mist'));
      }
    };

    Object.keys(map).forEach(function (key) {
      var fig = document.querySelector('.conceito-ilustra[data-anim="' + key + '"]');
      if (!fig) return;
      fig.addEventListener('click', function (ev) {
        if (ev.target && ev.target.closest && ev.target.closest('.btn-ilustra')) return;
        map[key]();
      });
      var btn = fig.querySelector('[data-anim-step="' + key + '"]');
      if (btn) btn.addEventListener('click', function (ev) { ev.stopPropagation(); map[key](); });
    });
  }

  /* ==================== BARALHOS EXEMPLO RESOLVIDO / DESAFIO (5 × 4 = 20) ==================== */
  var EXDES_M10 = {
    'm10-t1': [
      { ex: 'Aquecer $200\\,\\text{g}$ de água de $20\\,\\text{°C}$ a $70\\,\\text{°C}$: $Q = 200\\cdot 1\\cdot 50 = 10\\,\\text{kcal}$.', ch: 'Quantas calorias aquecem $500\\,\\text{g}$ de água em $12\\,\\text{°C}$?', re: '$Q = 500 \\times 1 \\times 12 = \\mathbf{6.000\\,\\text{cal}}$ ($6\\,\\text{kcal}$).' },
      { ex: 'Um bloco metálico absorve $1.500\\,\\text{cal}$ e sobe $30\\,\\text{°C}$: $C = 1.500/30 = 50\\,\\text{cal/}^\\circ\\text{C}$.', ch: 'Se esse bloco tem massa $250\\,\\text{g}$, qual é o calor específico $c$?', re: '$c = C/m = 50/250 = \\mathbf{0{,}20\\,\\text{cal/(g}\\cdot^\\circ\\text{C)}}$.' },
      { ex: 'No SI, $c_{\\text{água}} = 4.184\\,\\text{J/(kg}\\cdot\\text{K)}$ ($\\approx 4{,}2\\,\\text{kJ/(kg}\\cdot\\text{K)}$).', ch: 'Para aquecer $2\\,\\text{kg}$ de água em $5\\,\\text{°C}$, quantos kJ são necessários?', re: '$Q = 2 \\times 4{,}184 \\times 5 = \\mathbf{41{,}84\\,\\text{kJ}}$.' },
      { ex: 'Com o mesmo $Q$, $c_{\\text{ferro}} = 0{,}11$ aquece $\\sim 9\\times$ mais rápido que a água ($c = 1{,}00$).', ch: 'Por que cidades litorâneas têm menor amplitude térmica que desertos?', re: 'A água do mar tem <strong>alto calor específico</strong>: absorve/cede muito calor variando pouco sua temperatura.' },
      { ex: 'No resfriamento, $\\Delta T < 0 \\implies Q < 0$: $100\\,\\text{g}$ de água de $60$ a $20\\,\\text{°C}$ cedem $Q = -4.000\\,\\text{cal}$.', ch: 'Qual o calor trocado se $100\\,\\text{g}$ de água esfriam de $80$ a $35\\,\\text{°C}$?', re: '$Q = 100\\cdot 1\\cdot(35 - 80) = \\mathbf{-4.500\\,\\text{cal}}$.' }
    ],
    'm10-t2': [
      { ex: 'Fundir $50\\,\\text{g}$ de gelo a $0\\,\\text{°C}$: $Q = 50 \\times 80 = 4.000\\,\\text{cal}$.', ch: 'Quantas kcal fundem completamente $250\\,\\text{g}$ de gelo a $0\\,\\text{°C}$?', re: '$Q = 250 \\times 80 = 20.000\\,\\text{cal} = \\mathbf{20\\,\\text{kcal}}$.' },
      { ex: 'Vaporizar $100\\,\\text{g}$ de água a $100\\,\\text{°C}$: $Q = 100 \\times 540 = 54.000\\,\\text{cal}$.', ch: 'A mesma energia ($54\\,\\text{kcal}$) fundiria quantos gramas de gelo a $0\\,\\text{°C}$?', re: '$m = 54.000 / 80 = \\mathbf{675\\,\\text{g}}$ (quase $7\\times$ mais massa!).' },
      { ex: 'Na condensação do vapor, o calor é cedido: $L_c = -540\\,\\text{cal/g}$.', ch: 'Por que queimadura por vapor a $100\\,\\text{°C}$ é mais grave que por água a $100\\,\\text{°C}$?', re: 'Ao condensar na pele, cada grama de vapor libera <strong>$540\\,\\text{cal}$ extras</strong> antes mesmo de esfriar!' },
      { ex: 'Solidificar $200\\,\\text{g}$ de água a $0\\,\\text{°C}$ exige retirar $Q = 200 \\times (-80) = -16\\,\\text{kcal}$.', ch: 'Um freezer remove $400\\,\\text{cal/min}$. Quanto tempo leva para congelar $100\\,\\text{g}$ de água já a $0\\,\\text{°C}$?', re: '$Q = 8.000\\,\\text{cal} \\implies \\Delta t = 8.000/400 = \\mathbf{20\\,\\text{min}}$.' },
      { ex: 'Enquanto houver gelo e água em equilíbrio a $1\\,\\text{atm}$, a temperatura fica travada em $0\\,\\text{°C}$.', ch: 'Aumentar o fogo sob água já fervendo em panela aberta acelera o cozimento por elevar $T$?', re: '<strong>Não!</strong> A temperatura trava em $100\\,\\text{°C}$; apenas aumenta a taxa de evaporação.' }
    ],
    'm10-t3': [
      { ex: 'Para $100\\,\\text{g}$ de gelo de $-10$ a $0\\,\\text{°C}$ ($c_g = 0{,}5$): $Q_1 = 100 \\times 0{,}5 \\times 10 = 500\\,\\text{cal}$.', ch: 'E para fundir esses mesmos $100\\,\\text{g}$ de gelo a $0\\,\\text{°C}$?', re: '$Q_2 = 100 \\times 80 = \\mathbf{8.000\\,\\text{cal}}$ ($16\\times$ maior que $Q_1$!).' },
      { ex: 'Levar $100\\,\\text{g}$ de água de $0$ a $100\\,\\text{°C}$ custa $Q_3 = 10.000\\,\\text{cal}$ ($10\\,\\text{kcal}$).', ch: 'Compare com a vaporização total ($Q_4$): qual é a soma $Q_3 + Q_4$?', re: '$Q_4 = 54\\,\\text{kcal} \\implies Q_3 + Q_4 = \\mathbf{64\\,\\text{kcal}}$.' },
      { ex: 'Na curva $T \\times Q$, inclinação $= \\Delta T / Q = 1/(mc)$.', ch: 'Entre gelo ($c=0{,}5$) e água ($c=1{,}0$), qual trecho é mais inclinado?', re: 'O do <strong>gelo</strong> (inclinação é o dobro da água, pois $c$ é metade!).' },
      { ex: 'No sentido inverso (vapor $\\to$ gelo), os mesmos 5 trechos têm todos sinais negativos.', ch: 'Se $Q_{\\text{total}} = +72\\,\\text{kcal}$ para aquecer, quanto cede no resfriamento exato de volta?', re: 'Exatamente $\\mathbf{-72\\,\\text{kcal}}$ (processo simétrico em calorímetro ideal).' },
      { ex: 'Água a $20\\,\\text{°C}$ recebendo $20\\,\\text{kcal}$ para $100\\,\\text{g}$: $8\\,\\text{kcal}$ levam a $100\\,\\text{°C}$, sobram $12\\,\\text{kcal}$ para ferver.', ch: 'Quanto de água efetivamente vaporiza com esses $12\\,\\text{kcal}$ excedentes?', re: '$m_v = 12.000 / 540 \\approx \\mathbf{22{,}2\\,\\text{g}}$ (restam $77{,}8\\,\\text{g}$ líquidos a $100\\,\\text{°C}$).' }
    ],
    'm10-t4': [
      { ex: 'Misturar $200\\,\\text{g}$ de água a $80\\,\\text{°C}$ com $600\\,\\text{g}$ a $20\\,\\text{°C}$: $T_{\\text{eq}} = \\frac{200\\cdot 80 + 600\\cdot 20}{800} = 35\\,\\text{°C}$.', ch: 'Se misturarmos massas <em>iguais</em> de água a $10\\,\\text{°C}$ e $70\\,\\text{°C}$, qual é $T_{\\text{eq}}$?', re: 'A média aritmética simples: $\\mathbf{40\\,\\text{°C}}$.' },
      { ex: 'Chá ($300\\,\\text{g}$, $80\\,\\text{°C}$) + gelo ($100\\,\\text{g}$, $0\\,\\text{°C}$): $Q_{\\text{disp}} = 24\\,\\text{kcal} > Q_{\\text{fus}} = 8\\,\\text{kcal} \\implies T_{\\text{eq}} = 40\\,\\text{°C}$.', ch: 'E se colocarmos $400\\,\\text{g}$ de gelo a $0\\,\\text{°C}$ no mesmo chá?', re: '$Q_{\\text{fus}} = 32\\,\\text{kcal} > 24\\,\\text{kcal}$: <strong>fusão parcial</strong>, $T_{\\text{eq}} = \\mathbf{0\\,\\text{°C}}$ (sobram $100\\,\\text{g}$ de gelo!).' },
      { ex: 'Corpo A ($100\\,\\text{g}$ alumínio, $c=0{,}22$, $100\\,\\text{°C}$) + $100\\,\\text{g}$ água ($20\\,\\text{°C}$): $T_{\\text{eq}} = 34{,}4\\,\\text{°C}$.', ch: 'Por que $T_{\\text{eq}}$ fica muito mais perto da água ($20\\,\\text{°C}$) do que do alumínio ($100\\,\\text{°C}$)?', re: 'A água tem $C = mc$ mais de $4{,}5\\times$ maior que o alumínio de mesma massa!' },
      { ex: 'Em calorímetro real com $C_{\\text{cal}} = 50\\,\\text{cal/}^\\circ\\text{C}$, o próprio copo participa da soma $\\sum Q_i = 0$.', ch: 'Se ignorarmos $C_{\\text{cal}}$ ao medir água quente, a previsão teórica de $T_{\\text{eq}}$ fica acima ou abaixo da real?', re: 'Fica <strong>acima</strong> da real, pois parte do calor também aquece o copo.' },
      { ex: 'Para $T_{\\text{eq}}$ ficar válido sem mudança de fase, deve satisfazer $T_{\\min} \\le T_{\\text{eq}} \\le T_{\\max}$.', ch: 'Um aluno obteve $T_{\\text{eq}} = 95\\,\\text{°C}$ misturando água a $80\\,\\text{°C}$ e água a $20\\,\\text{°C}$. Onde está o erro?', re: 'Impossível! Provavelmente errou o <strong>sinal</strong> de $(T_{\\text{eq}} - T_i)$ ao montar $\\sum Q_i = 0$.' }
    ]
  };

  /* ==================== GUIAS "ⓘ SOBRE" ==================== */
  var GUIAS_M10 = {
    curva: {
      titulo: 'Curva de Aquecimento da Água (5 Trechos)',
      subtitulo: 'Calor sensível (rampas) e calor latente (patamares horizontais)',
      conceitos: [
        '<strong>Rampas:</strong> $Q = mc\\Delta T$ ($c_g = 0{,}50$, $c_a = 1{,}00$, $c_v = 0{,}48\\,\\text{cal/(g}\\cdot^\\circ\\text{C)}$).',
        '<strong>Patamares:</strong> $Q = mL$ ($L_f = 80\\,\\text{cal/g}$ a $0\\,\\text{°C}$, $L_v = 540\\,\\text{cal/g}$ a $100\\,\\text{°C}$).'
      ],
      passos: [
        { titulo: 'Percorra aquecimento e resfriamento', subitens: ['Teste o preset <em>5 Trechos</em> e note como o patamar de ebulição ($540m$) domina o orçamento térmico.', 'Inverta $T_i > T_f$ com o preset <em>Resfriamento</em> para visualizar todos os termos negativos.'] },
        { titulo: 'Some trechos no modo <strong>Desafio</strong>', subitens: ['Calcule $|Q_{\\text{total}}|$ em $\\text{kcal}$ somando rampas (calor sensível) e patamares (latente) e valide.'] }
      ],
      interacoes: [
        { nome: 'Animação progressiva', desc: 'A curva é desenhada da esquerda para a direita com rótulos $Q_1 \\dots Q_5$.' },
        { nome: 'Dupla unidade', desc: 'Conversão automática entre kcal e kJ ($1\\,\\text{cal} = 4{,}184\\,\\text{J}$).' }
      ],
      dica: 'A ebulição consome $6{,}75\\times$ mais energia que a fusão para a mesma massa de água!'
    },
    mistura: {
      titulo: 'Calorímetro Virtual & Fusão Parcial do Gelo',
      subtitulo: 'Balanço térmico Σ Qᵢ = 0 com detecção automática de mudança de fase',
      conceitos: [
        '<strong>Equação de equilíbrio:</strong> $Q_A + Q_B = 0$ em recipiente idealmente isolado.',
        '<strong>Teste obrigatório com gelo:</strong> compare $Q_{\\text{disp}}$ (de A até $0\\,\\text{°C}$) com $Q_{\\text{fus}} = m_B L_f$.'
      ],
      passos: [
        { titulo: 'Compare fusão total e parcial', subitens: ['Teste <em>Chá + Gelo</em> (fusão total) e compare com <em>Fusão Parcial</em> ($T_{\\text{eq}}$ trava em $0\\,\\text{°C}$).'] },
        { titulo: 'Investigue o papel do calor específico', subitens: ['Troque o Corpo A entre Água, Alumínio, Ferro e Cobre observando o deslocamento de $T_{\\text{eq}}$.'] },
        { titulo: 'Anime o equilíbrio térmico', subitens: ['Pressione <strong>▶ Misturar</strong> para ver as duas temperaturas convergirem no gráfico $T(t)$.'] }
      ],
      interacoes: [
        { nome: 'Curva T(t) dupla', desc: 'Mostra simultaneamente o resfriamento de A e o aquecimento/fusão de B.' },
        { nome: 'Termômetro & massa sólida', desc: 'Indica quanto gelo fundiu e quanto restou intacto.' }
      ],
      dica: 'Se $Q_{\\text{disp}} < m_B L_f$, nunca use a fórmula direta de $T_{\\text{eq}}$ — ela daria temperatura negativa falsa!'
    }
  };

  /* ==================== SELETOR DE BANCADAS ==================== */
  function initTabsLab() {
    var btns = document.querySelectorAll('.lab-sel-btn[data-lab-id]');
    var panes = document.querySelectorAll('.lab-hero-stage[data-lab-pane]');
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-lab-id');
        btns.forEach(function (x) { x.classList.toggle('ativo', x === b); });
        panes.forEach(function (p) { p.style.display = (p.getAttribute('data-lab-pane') === id) ? '' : 'none'; });
        window.dispatchEvent(new Event('resize'));
      });
    });
  }

  /* ==================== BANCADA 1: CURVA DE AQUECIMENTO DA ÁGUA ==================== */
  function calcCurva(m, Ti, Tf) {
    var dir = Tf >= Ti ? 1 : -1;
    var lo = Math.min(Ti, Tf), hi = Math.max(Ti, Tf);
    var segs = [];
    var q1 = 0, q2 = 0, q3 = 0, q4 = 0, q5 = 0;

    if (dir === 1) {
      if (lo < 0) {
        var end1 = Math.min(hi, 0);
        q1 = m * AGUA.cG * (end1 - lo);
        segs.push({ nome: 'Q1 Gelo', cor: COR.pri, t0: lo, t1: end1, dq: q1 });
      }
      if (lo <= 0 && hi > 0) {
        q2 = m * AGUA.Lf;
        segs.push({ nome: 'Q2 Fusão', cor: COR.amber, t0: 0, t1: 0, dq: q2 });
      }
      if (lo < 100 && hi > 0) {
        var s3 = Math.max(lo, 0), e3 = Math.min(hi, 100);
        q3 = m * AGUA.cA * (e3 - s3);
        segs.push({ nome: 'Q3 Água', cor: COR.green, t0: s3, t1: e3, dq: q3 });
      }
      if (lo <= 100 && hi > 100) {
        q4 = m * AGUA.Lv;
        segs.push({ nome: 'Q4 Ebulição', cor: COR.red, t0: 100, t1: 100, dq: q4 });
      }
      if (hi > 100) {
        var s5 = Math.max(lo, 100);
        q5 = m * AGUA.cV * (hi - s5);
        segs.push({ nome: 'Q5 Vapor', cor: COR.purple, t0: s5, t1: hi, dq: q5 });
      }
    } else if (Ti > Tf) {
      if (hi > 100) {
        var e5r = Math.max(lo, 100);
        q5 = -m * AGUA.cV * (hi - e5r);
        segs.push({ nome: 'Q5 Vapor', cor: COR.purple, t0: hi, t1: e5r, dq: Math.abs(q5) });
      }
      if (hi > 100 && lo <= 100) {
        q4 = -m * AGUA.Lv;
        segs.push({ nome: 'Q4 Cond.', cor: COR.red, t0: 100, t1: 100, dq: Math.abs(q4) });
      }
      if (hi > 0 && lo < 100) {
        var s3r = Math.min(hi, 100), e3r = Math.max(lo, 0);
        q3 = -m * AGUA.cA * (s3r - e3r);
        segs.push({ nome: 'Q3 Água', cor: COR.green, t0: s3r, t1: e3r, dq: Math.abs(q3) });
      }
      if (hi > 0 && lo <= 0) {
        q2 = -m * AGUA.Lf;
        segs.push({ nome: 'Q2 Solid.', cor: COR.amber, t0: 0, t1: 0, dq: Math.abs(q2) });
      }
      if (lo < 0) {
        var s1r = Math.min(hi, 0);
        q1 = -m * AGUA.cG * (s1r - lo);
        segs.push({ nome: 'Q1 Gelo', cor: COR.pri, t0: s1r, t1: lo, dq: Math.abs(q1) });
      }
    }

    var qSumMag = segs.reduce(function (a, s) { return a + s.dq; }, 0);
    var qTot = q1 + q2 + q3 + q4 + q5;
    return { q1: q1, q2: q2, q3: q3, q4: q4, q5: q5, qTot: qTot, qSumMag: qSumMag, segs: segs, dir: dir };
  }

  function initLabCurva() {
    var cv = byId('cv-m10-curva');
    if (!cv) return;
    var sM = byId('m10-m'), sTi = byId('m10-ti'), sTf = byId('m10-tf');
    var btnPlay = byId('btn-m10c-play'), btnReset = byId('btn-m10c-reset'), btnExp = byId('btn-m10c-exp');
    var desafioBox = byId('m10c-desafio-box'), desafioTxt = byId('m10c-desafio-txt'), chuteIn = byId('m10c-chute'), feedbackEl = byId('m10c-feedback');
    var modo = 'explorar', prog = 1, playing = false, raf = null, lastTs = 0, revelar = false;

    function getP() {
      var m = parseFloat(sM.value), Ti = parseFloat(sTi.value), Tf = parseFloat(sTf.value);
      var r = calcCurva(m, Ti, Tf);
      return { m: m, Ti: Ti, Tf: Tf, r: r };
    }

    function desenhar() {
      var p = getP(), r = p.r;
      var esconder = (modo === 'desafio' && !revelar);

      byId('m10-m-lbl').textContent = fmt(p.m, 0) + ' g';
      byId('m10-ti-lbl').textContent = fmt(p.Ti, 0) + ' °C';
      byId('m10-tf-lbl').textContent = fmt(p.Tf, 0) + ' °C';

      byId('m10-out-q12').textContent = esconder ? '?' : (fmt((r.q1 + r.q2) / 1000, 2) + ' kcal');
      byId('m10-out-q3').textContent = esconder ? '?' : (fmt(r.q3 / 1000, 2) + ' kcal');
      byId('m10-out-q45').textContent = esconder ? '?' : (fmt((r.q4 + r.q5) / 1000, 2) + ' kcal');
      byId('m10-out-qtot-kcal').textContent = esconder ? '?' : (fmt(r.qTot / 1000, 2) + ' kcal');
      byId('m10-out-qtot-kj').textContent = esconder ? '?' : (fmt((r.qTot * AGUA.Jcal) / 1000, 1) + ' kJ');

      var c = setupHiDPI(cv), ctx = c.ctx, w = c.w, h = c.h;
      ctx.fillStyle = COR.bg; ctx.fillRect(0, 0, w, h);

      var pL = 62, pR = 28, pT = 38, pB = 64;
      var gw = w - pL - pR, gh = h - pT - pB;
      var tMin = -35, tMax = 135;
      var qMax = Math.max(1000, r.qSumMag * 1.08);

      function X(q) { return pL + (q / qMax) * gw; }
      function Y(t) { return pT + ((tMax - t) / (tMax - tMin)) * gh; }

      // Grid horizontal (temperaturas)
      ctx.font = '600 10.5px -apple-system, sans-serif';
      [-30, 0, 25, 50, 75, 100, 130].forEach(function (tv) {
        var yy = Y(tv);
        ctx.strokeStyle = (tv === 0 || tv === 100) ? '#CBD5E1' : '#F1F5F9';
        ctx.lineWidth = (tv === 0 || tv === 100) ? 1.4 : 1;
        ctx.beginPath(); ctx.moveTo(pL, yy); ctx.lineTo(pL + gw, yy); ctx.stroke();
        ctx.fillStyle = (tv === 0 || tv === 100) ? COR.pri : COR.muted;
        ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
        ctx.fillText(tv + '°C', pL - 8, yy);
      });

      // Eixos
      ctx.strokeStyle = COR.axis; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(pL, pT); ctx.lineTo(pL, pT + gh); ctx.lineTo(pL + gw, pT + gh); ctx.stroke();

      // Eixo X ticks (kcal)
      ctx.fillStyle = COR.muted; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      for (var k = 0; k <= 5; k++) {
        var qv = (qMax / 1.08) * (k / 5);
        var xx = X(qv);
        ctx.strokeStyle = '#E2E8F0'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(xx, pT); ctx.lineTo(xx, pT + gh); ctx.stroke();
        ctx.fillText(esconder ? '?' : fmt(qv / 1000, 1), xx, pT + gh + 8);
      }
      ctx.fillStyle = COR.text; ctx.font = '800 11.5px -apple-system, sans-serif';
      ctx.fillText(r.dir === 1 ? 'Calor acumulado |Q| recebido (kcal)' : 'Calor acumulado |Q| cedido (kcal)', pL + gw / 2, pT + gh + 30);

      // Cabeçalho
      ctx.textAlign = 'left'; ctx.fillStyle = COR.pri; ctx.font = '800 13px -apple-system, sans-serif';
      ctx.fillText('Curva T × Q — Água (m = ' + fmt(p.m, 0) + ' g • ' + p.Ti + ' °C → ' + p.Tf + ' °C)', pL, 20);

      // Desenhar segmentos animados
      var qLimit = r.qSumMag * prog;
      var qAcc = 0;
      var curX = X(0), curY = Y(p.Ti), curT = p.Ti;

      r.segs.forEach(function (s) {
        if (qAcc >= qLimit) return;
        var drawDq = Math.min(s.dq, qLimit - qAcc);
        var frac = s.dq > 0 ? drawDq / s.dq : 1;
        var tEnd = s.t0 + (s.t1 - s.t0) * frac;
        var x1 = X(qAcc), y1 = Y(s.t0), x2 = X(qAcc + drawDq), y2 = Y(tEnd);

        ctx.strokeStyle = s.cor; ctx.lineWidth = 4.2; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();

        // Ponto delimitador
        ctx.fillStyle = s.cor;
        ctx.beginPath(); ctx.arc(x1, y1, 4.2, 0, Math.PI * 2); ctx.fill();

        // Rótulo se segmento suficientemente largo
        if (frac > 0.45 && Math.hypot(x2 - x1, y2 - y1) > 36) {
          var mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
          ctx.font = '800 10.5px -apple-system, sans-serif';
          ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
          var lbl = esconder ? s.nome.split(' ')[0] : (s.nome + ' (' + fmt(s.dq / 1000, 1) + ')');
          ctx.strokeStyle = 'rgba(255,255,255,0.92)'; ctx.lineWidth = 3.5;
          ctx.strokeText(lbl, mx, my - 7);
          ctx.fillStyle = s.cor;
          ctx.fillText(lbl, mx, my - 7);
        }
        curX = x2; curY = y2; curT = tEnd;
        qAcc += s.dq;
      });

      // Cursor vivo
      if (r.segs.length > 0) {
        ctx.fillStyle = COR.amber; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(curX, curY, 6.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = COR.text; ctx.font = '700 11px monospace'; ctx.textAlign = 'right';
        ctx.fillText(esconder ? 'Modo Desafio' : ('T = ' + fmt(curT, 1) + ' °C  •  Q = ' + fmt((r.dir * qLimit) / 1000, 2) + ' kcal'), pL + gw, 20);
      } else {
        ctx.fillStyle = COR.muted; ctx.font = '700 12px -apple-system, sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('Ti = Tf → Q = 0 (altere Ti ou Tf para gerar a curva)', pL + gw / 2, pT + gh / 2);
      }

      if (window.CFIS && window.CFIS.desenharMarcaDagua) window.CFIS.desenharMarcaDagua(ctx, w, h);
    }

    function tick(ts) {
      if (!playing) return;
      if (document.hidden) { lastTs = ts; raf = requestAnimationFrame(tick); return; }
      if (!lastTs) lastTs = ts;
      var dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
      prog += dt * 0.34;
      if (prog >= 1) { prog = 1; playing = false; btnPlay.textContent = '▶ Desenhar Curva'; }
      desenhar();
      if (playing) raf = requestAnimationFrame(tick);
    }
    function parar() { playing = false; if (raf) cancelAnimationFrame(raf); btnPlay.textContent = '▶ Desenhar Curva'; }

    function novoDesafio() {
      revelar = false; chuteIn.value = ''; feedbackEl.textContent = '';
      var ms = [100, 200, 250, 500];
      var m = ms[Math.floor(Math.random() * ms.length)];
      var pares = [[-20, 40], [-10, 100], [0, 100], [20, 120], [-20, 0], [50, 110]];
      var par = pares[Math.floor(Math.random() * pares.length)];
      sM.value = m; sTi.value = par[0]; sTf.value = par[1]; prog = 1;
      desafioTxt.innerHTML = 'Água: $m = ' + m + '\\,\\text{g}$, de $T_i = ' + par[0] + '\\,\\text{°C}$ a $T_f = ' + par[1] + '\\,\\text{°C}$. Calcule $|Q_{\\text{total}}|$ (kcal):';
      rM(desafioTxt);
      desenhar();
    }

    btnPlay.addEventListener('click', function () {
      if (playing) { parar(); return; }
      if (prog >= 0.99) prog = 0;
      playing = true; lastTs = 0; btnPlay.textContent = '⏸ Pausar'; raf = requestAnimationFrame(tick);
    });
    btnReset.addEventListener('click', function () { parar(); prog = 0; desenhar(); });
    btnExp.addEventListener('click', function () { exportarPNG(cv, 'cfis2-m10-curva-aquecimento'); });
    [sM, sTi, sTf].forEach(function (el) { el.addEventListener('input', function () { parar(); prog = 1; desenhar(); }); });

    document.querySelectorAll('[data-m10c-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        parar(); prog = 0;
        var k = b.getAttribute('data-m10c-preset');
        if (k === 'completa') { sM.value = 200; sTi.value = -20; sTf.value = 120; }
        else if (k === 'fusao') { sM.value = 300; sTi.value = -15; sTf.value = 60; }
        else if (k === 'ebulicao') { sM.value = 250; sTi.value = 20; sTf.value = 120; }
        else { sM.value = 200; sTi.value = 120; sTf.value = -20; }
        desenhar();
        playing = true; lastTs = 0; btnPlay.textContent = '⏸ Pausar'; raf = requestAnimationFrame(tick);
      });
    });

    document.querySelectorAll('[data-m10c-mode]').forEach(function (b) {
      b.addEventListener('click', function () {
        modo = b.getAttribute('data-m10c-mode');
        document.querySelectorAll('[data-m10c-mode]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        desafioBox.style.display = modo === 'desafio' ? '' : 'none';
        byId('m10c-sliders').style.display = modo === 'desafio' ? 'none' : '';
        if (modo === 'desafio') novoDesafio();
        else { revelar = true; desenhar(); }
      });
    });

    byId('btn-m10c-novo').addEventListener('click', novoDesafio);
    byId('btn-m10c-check').addEventListener('click', function () {
      var val = parseFloat(chuteIn.value), p = getP();
      if (!isFinite(val)) { feedbackEl.textContent = 'Digite um valor em kcal.'; feedbackEl.style.color = COR.red; return; }
      revelar = true;
      var esperado = p.r.qSumMag / 1000;
      var ok = Math.abs(val - esperado) <= Math.max(0.5, esperado * 0.03);
      feedbackEl.style.color = ok ? COR.green : COR.red;
      feedbackEl.textContent = (ok ? '✓ Excelente! ' : 'Revise os trechos: ') + '|Q| = ' + fmt(esperado, 2) + ' kcal (' + fmt(esperado * AGUA.Jcal, 1) + ' kJ).';
      desenhar();
    });

    window.addEventListener('resize', desenhar);
    desenhar();
  }

  /* ==================== BANCADA 2: CALORÍMETRO VIRTUAL ==================== */
  function initLabMistura() {
    var cv = byId('cv-m10-mistura');
    if (!cv) return;
    var selA = byId('m10-mat-a'), sMa = byId('m10-ma'), sTa = byId('m10-ta');
    var selB = byId('m10-mat-b'), sMb = byId('m10-mb'), sTb = byId('m10-tb'), tbWrap = byId('m10-tb-wrap');
    var btnPlay = byId('btn-m10m-play'), btnReset = byId('btn-m10m-reset'), btnExp = byId('btn-m10m-exp');
    var desafioBox = byId('m10m-desafio-box'), desafioTxt = byId('m10m-desafio-txt'), chuteIn = byId('m10m-chute'), feedbackEl = byId('m10m-feedback');
    var modo = 'explorar', prog = 1, playing = false, raf = null, lastTs = 0, revelar = false;

    function calcMistura() {
      var matA = MATERIAIS[selA.value], matB = selB.value;
      var mA = parseFloat(sMa.value), TA = parseFloat(sTa.value);
      var mB = parseFloat(sMb.value), TB = matB === 'gelo' ? 0 : parseFloat(sTb.value);
      var Teq = 0, regime = '', geloRest = 0, qMix = 0, geloFundido = 0;

      if (matB === 'gelo') {
        var qDisp = mA * matA.c * Math.max(0, TA);
        var qFus = mB * AGUA.Lf;
        if (TA <= 0) {
          Teq = 0; geloRest = mB; qMix = 0; regime = 'Sem troca (TA ≤ 0)';
        } else if (qDisp < qFus - 1e-6) {
          Teq = 0;
          geloFundido = qDisp / AGUA.Lf;
          geloRest = mB - geloFundido;
          qMix = qDisp;
          regime = 'Fusão parcial!';
        } else if (Math.abs(qDisp - qFus) <= 1e-6) {
          Teq = 0;
          geloFundido = mB;
          geloRest = 0;
          qMix = qFus;
          regime = 'Fusão exata (0 °C)';
        } else {
          geloFundido = mB;
          geloRest = 0;
          Teq = (mA * matA.c * TA - mB * AGUA.Lf) / (mA * matA.c + mB * AGUA.cA);
          qMix = mA * matA.c * (TA - Teq);
          regime = 'Fusão total';
        }
      } else {
        Teq = (mA * matA.c * TA + mB * AGUA.cA * TB) / (mA * matA.c + mB * AGUA.cA);
        qMix = Math.abs(mA * matA.c * (TA - Teq));
        regime = 'Sem mudança de fase';
      }

      return {
        matA: matA, keyA: selA.value, matB: matB,
        mA: mA, TA: TA, mB: mB, TB: TB,
        Teq: Teq, regime: regime, geloRest: geloRest, geloFundido: geloFundido, qMix: qMix
      };
    }

    function desenhar() {
      var r = calcMistura();
      var esconder = (modo === 'desafio' && !revelar);

      if (tbWrap) tbWrap.style.opacity = r.matB === 'gelo' ? '0.45' : '1';
      sTb.disabled = (r.matB === 'gelo');
      if (r.matB === 'gelo') sTb.value = 0;

      byId('m10-ma-lbl').textContent = fmt(r.mA, 0) + ' g';
      byId('m10-ta-lbl').textContent = fmt(r.TA, 0) + ' °C';
      byId('m10-mb-lbl').textContent = fmt(r.mB, 0) + ' g';
      byId('m10-tb-lbl').textContent = fmt(r.TB, 0) + ' °C';

      byId('m10-out-teq').textContent = esconder ? '?' : (fmt(r.Teq, 1) + ' °C');
      byId('m10-out-regime').textContent = esconder ? '?' : r.regime;
      byId('m10-out-gelo').textContent = esconder ? '?' : (r.matB === 'gelo' ? (fmt(r.geloRest, 1) + ' g') : '0 g');
      byId('m10-out-qmix').textContent = esconder ? '?' : (fmt(r.qMix / 1000, 2) + ' kcal');

      var c = setupHiDPI(cv), ctx = c.ctx, w = c.w, h = c.h;
      ctx.fillStyle = COR.bg; ctx.fillRect(0, 0, w, h);

      // Calorímetro à esquerda
      var cx = 112, cyTop = 76, cw = 152, ch = 224;
      ctx.fillStyle = '#F1F5F9'; ctx.strokeStyle = COR.axis; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.roundRect(cx - cw / 2, cyTop, cw, ch, 14); ctx.fill(); ctx.stroke();
      ctx.fillStyle = COR.axis;
      ctx.beginPath(); ctx.roundRect(cx - cw / 2 - 6, cyTop - 12, cw + 12, 16, 6); ctx.fill();
      ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(cx - cw / 2 + 12, cyTop + 14, cw - 24, ch - 26, 8); ctx.fill();

      // Temperatura instantânea visual
      var curA = r.TA + (r.Teq - r.TA) * (1 - Math.exp(-4.2 * prog)) / (1 - Math.exp(-4.2));
      var curB = r.TB + (r.Teq - r.TB) * (1 - Math.exp(-4.2 * prog)) / (1 - Math.exp(-4.2));
      if (r.matB === 'gelo' && r.Teq > 0 && prog < 0.35) curB = 0;

      // Líquido no calorímetro
      var tempVis = esconder ? 45 : (r.TA * (1 - prog) + r.Teq * prog);
      var liqCor = tempVis > 55 ? '#FDBA74' : (tempVis > 30 ? '#FDE68A' : (tempVis > 10 ? '#BAE6FD' : '#93C5FD'));
      ctx.fillStyle = liqCor;
      ctx.beginPath(); ctx.roundRect(cx - cw / 2 + 15, cyTop + 72, cw - 30, ch - 86, 6); ctx.fill();

      // Corpo A (se metal)
      if (r.keyA !== 'agua') {
        ctx.fillStyle = r.matA.cor; ctx.strokeStyle = COR.axis; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.roundRect(cx - 28, cyTop + 156, 56, 42, 6); ctx.fill(); ctx.stroke();
        ctx.fillStyle = r.matA.corTxt; ctx.font = '800 10px -apple-system, sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(r.matA.nome, cx, cyTop + 180);
      }

      // Gelo flutuando
      if (r.matB === 'gelo') {
        var fracRest = (r.geloRest + (r.mB - r.geloRest) * (1 - prog)) / Math.max(1, r.mB);
        if (esconder) fracRest = 0.6;
        if (fracRest > 0.04) {
          var iw = 24 + 34 * Math.sqrt(fracRest), ih = 18 + 20 * Math.sqrt(fracRest);
          ctx.fillStyle = '#E0F2FE'; ctx.strokeStyle = '#0284C7'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.roundRect(cx - iw / 2, cyTop + 62, iw, ih, 5); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#0369A1'; ctx.font = '800 9.5px -apple-system, sans-serif'; ctx.textAlign = 'center';
          ctx.fillText('Gelo', cx, cyTop + 62 + ih / 2 + 3);
        }
      }

      ctx.fillStyle = COR.pri; ctx.font = '800 11.5px -apple-system, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('Calorímetro Ideal', cx, cyTop - 26);
      ctx.fillStyle = COR.muted; ctx.font = '700 10.5px -apple-system, sans-serif';
      ctx.fillText(esconder ? 'Teq = ?' : ('Teq = ' + fmt(r.Teq, 1) + ' °C • ' + r.regime), cx, cyTop + ch + 22);

      // Gráfico T(t) à direita
      var gx = 236, gy = 54, gw = Math.max(180, w - gx - 34), gh = h - 122;
      ctx.strokeStyle = COR.grid; ctx.lineWidth = 1;
      for (var t = 0; t <= 100; t += 20) {
        var yy = gy + ((100 - t) / 100) * gh;
        ctx.beginPath(); ctx.moveTo(gx, yy); ctx.lineTo(gx + gw, yy); ctx.stroke();
        ctx.fillStyle = COR.muted; ctx.font = '600 10px -apple-system, sans-serif'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
        ctx.fillText(t + '°', gx - 7, yy);
      }
      ctx.strokeStyle = COR.axis; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx, gy + gh); ctx.lineTo(gx + gw, gy + gh); ctx.stroke();

      ctx.fillStyle = COR.text; ctx.font = '800 12.5px -apple-system, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText('Evolução Térmica T(t) até o Equilíbrio', gx, 28);
      ctx.fillStyle = COR.muted; ctx.font = '700 10.5px -apple-system, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('Tempo de mistura (normalizado)', gx + gw / 2, gy + gh + 24);

      if (!esconder) {
        var N = 80, iMax = Math.max(1, Math.round(N * prog));
        function tAfn(u) { return r.Teq + (r.TA - r.Teq) * Math.exp(-4.0 * u); }
        function tBfn(u) {
          if (r.matB === 'gelo') {
            var uFus = r.Teq > 0 ? Math.min(0.45, (r.mB * AGUA.Lf) / Math.max(1, r.qMix)) : 1.0;
            if (u <= uFus) return 0;
            return r.Teq * (1 - Math.exp(-5.0 * (u - uFus) / (1 - uFus)));
          }
          return r.Teq + (r.TB - r.Teq) * Math.exp(-4.0 * u);
        }

        // Linha tracejada Teq
        var yEq = gy + ((100 - r.Teq) / 100) * gh;
        ctx.save(); ctx.setLineDash([5, 4]); ctx.strokeStyle = COR.green; ctx.lineWidth = 1.7;
        ctx.beginPath(); ctx.moveTo(gx, yEq); ctx.lineTo(gx + gw, yEq); ctx.stroke(); ctx.restore();
        ctx.fillStyle = COR.green; ctx.font = '800 10.5px -apple-system, sans-serif'; ctx.textAlign = 'right';
        ctx.fillText('Teq = ' + fmt(r.Teq, 1) + ' °C', gx + gw - 4, yEq - 8);

        // Curva A
        ctx.strokeStyle = COR.red; ctx.lineWidth = 3;
        ctx.beginPath();
        for (var i = 0; i <= iMax; i++) {
          var u = i / N, px = gx + u * gw, py = gy + ((100 - tAfn(u)) / 100) * gh;
          if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();

        // Curva B
        ctx.strokeStyle = COR.pri; ctx.lineWidth = 3;
        ctx.beginPath();
        for (var j = 0; j <= iMax; j++) {
          var u2 = j / N, px2 = gx + u2 * gw, py2 = gy + ((100 - tBfn(u2)) / 100) * gh;
          if (j === 0) ctx.moveTo(px2, py2); else ctx.lineTo(px2, py2);
        }
        ctx.stroke();

        // Legenda
        ctx.font = '800 10.5px -apple-system, sans-serif'; ctx.textAlign = 'left';
        ctx.fillStyle = COR.red; ctx.fillText('● Corpo A: ' + r.matA.nome + ' (' + r.TA + ' °C)', gx + 8, gy + 14);
        ctx.fillStyle = COR.pri; ctx.fillText('● Corpo B: ' + (r.matB === 'gelo' ? 'Gelo (0 °C)' : 'Água (' + r.TB + ' °C)'), gx + 8, gy + 30);
      } else {
        ctx.fillStyle = COR.amber; ctx.font = '800 13px -apple-system, sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('Calcule Teq usando Σ Qᵢ = 0 (verifique fusão parcial!)', gx + gw / 2, gy + gh / 2);
      }

      if (window.CFIS && window.CFIS.desenharMarcaDagua) window.CFIS.desenharMarcaDagua(ctx, w, h);
    }

    function tick(ts) {
      if (!playing) return;
      if (document.hidden) { lastTs = ts; raf = requestAnimationFrame(tick); return; }
      if (!lastTs) lastTs = ts;
      var dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
      prog += dt * 0.42;
      if (prog >= 1) { prog = 1; playing = false; btnPlay.textContent = '▶ Misturar'; }
      desenhar();
      if (playing) raf = requestAnimationFrame(tick);
    }
    function parar() { playing = false; if (raf) cancelAnimationFrame(raf); btnPlay.textContent = '▶ Misturar'; }

    function novoDesafio() {
      revelar = false; chuteIn.value = ''; feedbackEl.textContent = '';
      var tipos = [
        function () { selA.value = 'agua'; sMa.value = 300; sTa.value = 80; selB.value = 'gelo'; sMb.value = 100; sTb.value = 0; },
        function () { selA.value = 'agua'; sMa.value = 200; sTa.value = 20; selB.value = 'gelo'; sMb.value = 100; sTb.value = 0; },
        function () { selA.value = 'agua'; sMa.value = 200; sTa.value = 80; selB.value = 'agua'; sMb.value = 600; sTb.value = 20; },
        function () { selA.value = 'aluminio'; sMa.value = 500; sTa.value = 100; selB.value = 'agua'; sMb.value = 110; sTb.value = 20; }
      ];
      tipos[Math.floor(Math.random() * tipos.length)]();
      prog = 1;
      var r = calcMistura();
      desafioTxt.innerHTML = 'Corpo A: ' + r.mA + ' g de ' + r.matA.nome + ' a ' + r.TA + ' °C + Corpo B: ' + r.mB + ' g de ' + (r.matB === 'gelo' ? 'gelo a 0 °C' : 'água a ' + r.TB + ' °C') + '. Qual é $T_{\\text{eq}}$ (°C)?';
      rM(desafioTxt);
      desenhar();
    }

    document.querySelectorAll('[data-m10m-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        parar(); prog = 0;
        var k = b.getAttribute('data-m10m-preset');
        if (k === 'cha') { selA.value = 'agua'; sMa.value = 300; sTa.value = 80; selB.value = 'gelo'; sMb.value = 100; sTb.value = 0; }
        else if (k === 'parcial') { selA.value = 'agua'; sMa.value = 200; sTa.value = 20; selB.value = 'gelo'; sMb.value = 100; sTb.value = 0; }
        else if (k === 'metal') { selA.value = 'ferro'; sMa.value = 500; sTa.value = 95; selB.value = 'agua'; sMb.value = 200; sTb.value = 20; }
        else { selA.value = 'agua'; sMa.value = 200; sTa.value = 80; selB.value = 'agua'; sMb.value = 600; sTb.value = 20; }
        desenhar();
        playing = true; lastTs = 0; btnPlay.textContent = '⏸ Pausar'; raf = requestAnimationFrame(tick);
      });
    });

    btnPlay.addEventListener('click', function () {
      if (playing) { parar(); return; }
      if (prog >= 0.99) prog = 0;
      playing = true; lastTs = 0; btnPlay.textContent = '⏸ Pausar'; raf = requestAnimationFrame(tick);
    });
    btnReset.addEventListener('click', function () { parar(); prog = 0; desenhar(); });
    btnExp.addEventListener('click', function () { exportarPNG(cv, 'cfis2-m10-calorimetro'); });
    [selA, sMa, sTa, selB, sMb, sTb].forEach(function (el) {
      el.addEventListener('input', function () { parar(); prog = 1; desenhar(); });
      el.addEventListener('change', function () { parar(); prog = 1; desenhar(); });
    });

    document.querySelectorAll('[data-m10m-mode]').forEach(function (b) {
      b.addEventListener('click', function () {
        modo = b.getAttribute('data-m10m-mode');
        document.querySelectorAll('[data-m10m-mode]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        desafioBox.style.display = modo === 'desafio' ? '' : 'none';
        byId('m10m-sliders').style.display = modo === 'desafio' ? 'none' : '';
        if (modo === 'desafio') novoDesafio();
        else { revelar = true; desenhar(); }
      });
    });

    byId('btn-m10m-novo').addEventListener('click', novoDesafio);
    byId('btn-m10m-check').addEventListener('click', function () {
      var val = parseFloat(chuteIn.value), r = calcMistura();
      if (!isFinite(val)) { feedbackEl.textContent = 'Digite uma temperatura em °C.'; feedbackEl.style.color = COR.red; return; }
      revelar = true;
      var ok = Math.abs(val - r.Teq) <= 0.8;
      feedbackEl.style.color = ok ? COR.green : COR.red;
      feedbackEl.textContent = (ok ? '✓ Correto! ' : 'Quase! ') + 'Teq = ' + fmt(r.Teq, 1) + ' °C (' + r.regime + (r.geloRest > 0 ? ', restam ' + fmt(r.geloRest, 1) + ' g de gelo' : '') + ').';
      desenhar();
    });

    window.addEventListener('resize', desenhar);
    desenhar();
  }

  document.addEventListener('DOMContentLoaded', function () {
    initConceitoM10();
    if (window.CFIS && typeof window.CFIS.iniciarExemploDesafio === 'function') {
      window.CFIS.iniciarExemploDesafio(EXDES_M10);
    }
    document.querySelectorAll('[data-lab-guia]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-lab-guia');
        if (window.CFIS && typeof window.CFIS.abrirGuiaBancada === 'function' && GUIAS_M10[id]) {
          window.CFIS.abrirGuiaBancada(GUIAS_M10[id]);
        }
      });
    });
    initTabsLab();
    initLabCurva();
    initLabMistura();
  });
})();
