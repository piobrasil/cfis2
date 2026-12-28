/* =========================================================================
   CFIS II — Módulo M11 • Dilatação Térmica de Sólidos e Líquidos
   Conceito Interativo, ExDes (5 pares/tópico) e 2 Laboratórios Virtuais HiDPI:
     1) Barra Metálica & Lâmina Bimetálica (Invar, Vidro, Aço, Cobre, Alumínio)
     2) Recipiente com Líquido (Real/Aparente + Anomalia da Água 0–4 °C)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var COR = {
    pri: '#243E6E',
    amber: '#D97706',
    green: '#15803D',
    red: '#B91C1C',
    text: '#1E293B',
    muted: '#64748B',
    grid: '#E2E8F0',
    axis: '#334155',
    bg: '#FFFFFF'
  };

  var SOL = {
    invar: { nome: 'Invar', alpha: 1.2e-6, cor: '#64748B' },
    vidro: { nome: 'Vidro', alpha: 9.0e-6, cor: '#7DD3FC' },
    aco: { nome: 'Aço', alpha: 12e-6, cor: '#475569' },
    cobre: { nome: 'Cobre', alpha: 17e-6, cor: '#D97706' },
    aluminio: { nome: 'Alumínio', alpha: 24e-6, cor: '#94A3B8' }
  };

  var LIQ = {
    agua: { nome: 'Água', gamma: null, cor: '#38BDF8', anom: true },
    gasolina: { nome: 'Gasolina', gamma: 95e-5, cor: '#F59E0B', anom: false },
    alcool: { nome: 'Álcool etílico', gamma: 112e-5, cor: '#A855F7', anom: false },
    mercurio: { nome: 'Mercúrio', gamma: 18.2e-5, cor: '#64748B', anom: false }
  };
  var GAMMA_VIDRO = 3 * 9.0e-6; // 2,7 × 10^-5 °C^-1

  // Densidade precisa da água líquida (kg/m³, Thiesen-Scheel-Diesselhorst)
  function rhoAgua(T) {
    return 1000 * (1 - ((T + 288.9414) / (508929.2 * (T + 68.12963))) * Math.pow(T - 3.9863, 2));
  }

  function byId(id) { return document.getElementById(id); }
  function rM(el) { if (el && window.CFIS && window.CFIS.renderizarMath) window.CFIS.renderizarMath(el); }
  function fmt(n, c) { return window.CFIS ? window.CFIS.fmtBr(n, c) : Number(n).toFixed(c || 1); }

  function setupHiDPI(canvas) {
    var rect = canvas.getBoundingClientRect();
    var w = Math.max(320, Math.round(rect.width || 720));
    var h = Math.max(260, Math.round(rect.height || 380));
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
  function initConceitoM11() {
    var st = { lin: 0, sup: 0, vol: 0, anom: 0 };
    var map = {
      'm11-lin': function () {
        st.lin = (st.lin + 1) % 3;
        stepG('m11-lin', st.lin, false);
        var info = [
          { l: '1. Temperatura ambiente ($\\Delta T = 0$): $L_{\\text{aço}} = L_{\\text{cobre}}$', i: 'Reta (1/3)' },
          { l: '2. Aquecida ($\\Delta T > 0$): cobre ($\\alpha$ maior) fica por fora!', i: 'Aquecida (2/3)' },
          { l: '3. Resfriada ($\\Delta T < 0$): cobre contrai mais e curva p/ baixo!', i: 'Resfriada (3/3)' }
        ];
        byId('ltx-m11-lin').innerHTML = info[st.lin].l;
        byId('ind-m11-lin').textContent = info[st.lin].i;
        rM(byId('ltx-m11-lin'));
      },
      'm11-sup': function () {
        st.sup = (st.sup + 1) % 2;
        stepG('m11-sup', st.sup, false);
        var plate = byId('m11-s-plate');
        if (plate) plate.style.transform = st.sup === 1 ? 'scale(1.16)' : 'scale(1)';
        byId('m11-s-lbl').textContent = st.sup === 1 ? 'Aquecida: furo EXPANDE junto com a chapa!' : 'Estado inicial: A_furo = A₀';
        var info = [
          { l: '1. Chapa à temperatura inicial ($\\Delta T = 0$): referência tracejada', i: 'Inicial (1/2)' },
          { l: '2. Aquecida: $\\Delta A_{\\text{furo}} = A_0\\,\\beta\\,\\Delta T > 0$ ($\\beta = 2\\alpha$)', i: 'Expandida (2/2)' }
        ];
        byId('ltx-m11-sup').innerHTML = info[st.sup].l;
        byId('ind-m11-sup').textContent = info[st.sup].i;
        rM(byId('ltx-m11-sup'));
      },
      'm11-vol': function () {
        st.vol = (st.vol + 1) % 3;
        stepG('m11-vol', st.vol, false);
        var info = [
          { l: '1D: $\\Delta L = L_0\\,\\alpha\\,\\Delta T$ (fios, barras, trilhos, pontes)', i: '1D (1/3)' },
          { l: '2D: $\\Delta A = A_0\\,\\beta\\,\\Delta T$ com $\\beta \\approx 2\\alpha$ (chapas e furos)', i: '2D (2/3)' },
          { l: '3D: $\\Delta V = V_0\\,\\gamma\\,\\Delta T$ com $\\gamma \\approx 3\\alpha$ (blocos e tanques)', i: '3D (3/3)' }
        ];
        byId('ltx-m11-vol').innerHTML = info[st.vol].l;
        byId('ind-m11-vol').textContent = info[st.vol].i;
        rM(byId('ltx-m11-vol'));
      },
      'm11-anom': function () {
        st.anom = (st.anom + 1) % 3;
        stepG('m11-anom', st.anom, false);
        var info = [
          { l: 'Entre $0\\,\\text{°C}$ e $4\\,\\text{°C}$: $\\Delta T > 0 \\implies \\Delta V < 0$ (contração anômala!)', i: '0 °C (1/3)' },
          { l: 'Em $4\\,\\text{°C}$: volume mínimo e <strong>densidade máxima</strong> ($\\approx 1{,}000\\,\\text{g/cm}^3$)', i: '4 °C (2/3)' },
          { l: 'Acima de $4\\,\\text{°C}$: comporta-se normalmente ($\\Delta T > 0 \\implies \\Delta V > 0$)', i: '> 4 °C (3/3)' }
        ];
        byId('ltx-m11-anom').innerHTML = info[st.anom].l;
        byId('ind-m11-anom').textContent = info[st.anom].i;
        rM(byId('ltx-m11-anom'));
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
  var EXDES_M11 = {
    'm11-t1': [
      { ex: 'Trilho de aço de $20\\,\\text{m}$ ($\\alpha = 12\\times 10^{-6}$) com $\\Delta T = 50\\,\\text{°C}$: $\\Delta L = 12\\,\\text{mm}$.', ch: 'Se o trilho tivesse $40\\,\\text{m}$ na mesma variação, qual seria $\\Delta L$?', re: 'O <strong>dobro</strong>: $\\mathbf{24\\,\\text{mm}}$ ($\\Delta L \\propto L_0$).' },
      { ex: 'Barra de cobre de $2{,}0\\,\\text{m}$ ($\\alpha = 17\\times 10^{-6}$) com $\\Delta T = 100\\,\\text{°C}$: $\\Delta L = 3{,}4\\,\\text{mm}$.', ch: 'Com $\\Delta T = -100\\,\\text{°C}$, o que acontece com o comprimento?', re: '<strong>Contrai</strong> em $3{,}4\\,\\text{mm}$ ($L = 1{,}9966\\,\\text{m}$).' },
      { ex: 'Em uma lâmina aço + cobre, o cobre tem maior $\\alpha$ ($17 > 12$).', ch: 'Quando a lâmina é <em>aquecida</em>, ela curva para o lado de qual metal?', re: 'Para o lado do <strong>aço</strong> (menor $\\alpha$); o cobre fica no arco externo.' },
      { ex: 'A liga Invar (níquel-ferro) tem $\\alpha \\approx 1{,}2\\times 10^{-6}\\,\\text{°C}^{-1}$, $10\\times$ menor que o aço.', ch: 'Onde engenheiros usam Invar na prática?', re: 'Em trenas de precisão, relógios mecânicos e espelhos telescópicos!' },
      { ex: 'Uma ponte de $100\\,\\text{m}$ ($\\alpha = 12\\times 10^{-6}$) enfrenta $\\Delta T = 60\\,\\text{°C}$: $\\Delta L = 7{,}2\\,\\text{cm}$.', ch: 'O que ocorreria se não houvesse junta de dilatação?', re: 'Tensões compressivas enormes poderiam causar <strong>trincas ou flambagem</strong>.' }
    ],
    'm11-t2': [
      { ex: 'Se $\\alpha = 15\\times 10^{-6}\\,\\text{°C}^{-1}$, então $\\beta = 2\\alpha = 30\\times 10^{-6}\\,\\text{°C}^{-1}$.', ch: 'Se um material tem $\\alpha = 24\\times 10^{-6}$, quanto vale $\\beta$?', re: '$\\beta = 2 \\times 24\\times 10^{-6} = \\mathbf{48\\times 10^{-6}\\,\\text{°C}^{-1}}$.' },
      { ex: 'Chapa de alumínio ($1.000\\,\\text{cm}^2$, $\\beta = 48\\times 10^{-6}$) com $\\Delta T = 50\\,\\text{°C}$: $\\Delta A = 2{,}4\\,\\text{cm}^2$.', ch: 'Se a chapa for aquecida $100\\,\\text{°C}$, qual será o novo $\\Delta A$?', re: 'O dobro: $\\mathbf{4{,}8\\,\\text{cm}^2}$.' },
      { ex: 'Chapa com furo circular de $100\\,\\text{cm}^2$ ($\\beta = 48\\times 10^{-6}$, $\\Delta T = 50\\,\\text{°C}$): o furo aumenta $+0{,}24\\,\\text{cm}^2$.', ch: 'É verdade que o material “invade” o furo e o diminui ao aquecer?', re: '<strong>Falso!</strong> A dilatação é uniforme: o furo <em>aumenta</em> exatamente como se fosse sólido.' },
      { ex: 'Uma tampa metálica muito apertada em pote de vidro solta ao mergulhar em água quente.', ch: 'Por que isso funciona fisicamente?', re: 'O metal tem $\\alpha$ maior que o vidro — logo o <strong>furo da tampa dilata mais</strong> que o gargalo!' },
      { ex: 'Um quadrado de lado $L$ dilata sua área em $\\approx 2\\alpha L^2 \\Delta T$.', ch: 'Um disco circular também obedece $\\Delta A = A_0 \\beta \\Delta T$?', re: '<strong>Sim!</strong> A fórmula vale para <em>qualquer</em> formato plano (disco, triângulo, furo).' }
    ],
    'm11-t3': [
      { ex: 'Se $\\alpha = 9\\times 10^{-6}$ (vidro), então $\\gamma = 3\\alpha = 27\\times 10^{-6}\\,\\text{°C}^{-1}$.', ch: 'Qual é o valor de $\\gamma$ para o alumínio ($\\alpha = 24\\times 10^{-6}$)?', re: '$\\gamma = 3 \\times 24\\times 10^{-6} = \\mathbf{72\\times 10^{-6}\\,\\text{°C}^{-1}}$.' },
      { ex: 'Cubo de vidro ($500\\,\\text{cm}^3$, $\\gamma = 27\\times 10^{-6}$) com $\\Delta T = 100\\,\\text{°C}$: $\\Delta V = 1{,}35\\,\\text{cm}^3$.', ch: 'Se fosse um <em>frasco oco</em> de vidro de $500\\,\\text{cm}^3$ internos, quanto dilataria a cavidade?', re: 'Exatamente os mesmos $\\mathbf{1{,}35\\,\\text{cm}^3}$!' },
      { ex: 'Ao aquecer um sólido de massa $m$, o volume $V$ aumenta e a densidade $\\rho = m/V$ diminui.', ch: 'Ao resfriar um bloco de ferro, sua densidade aumenta ou diminui?', re: '<strong>Aumenta</strong>, pois o volume contrai com a mesma massa.' },
      { ex: 'Um vidro comum pode trincar se receber água fervente bruscamente (choque térmico).', ch: 'Por que o vidro borossilicato (Pirex) resiste muito melhor?', re: 'Seu $\\alpha$ é cerca de <strong>3× menor</strong> que o do vidro comum, gerando menos tensão interna.' },
      { ex: 'Proporção clássica: $\\alpha : \\beta : \\gamma = 1 : 2 : 3$.', ch: 'Se $\\gamma = 36\\times 10^{-6}$, quais são $\\alpha$ e $\\beta$?', re: '$\\alpha = \\mathbf{12\\times 10^{-6}}$ e $\\beta = \\mathbf{24\\times 10^{-6}\\,\\text{°C}^{-1}}$.' }
    ],
    'm11-t4': [
      { ex: 'Tanque de aço ($50\\,\\text{L}$, $\\gamma_r = 3{,}6\\times 10^{-5}$) cheio de gasolina ($\\gamma = 95\\times 10^{-5}$), $\\Delta T = 20\\,\\text{°C}$: transbordam $0{,}914\\,\\text{L}$.', ch: 'Por que $\\Delta V_{\\text{ap}}$ é menor que $\\Delta V_{\\text{real}}$?', re: 'Porque o tanque também se expandiu em $0{,}036\\,\\text{L}$, acomodando parte do líquido!' },
      { ex: 'Termômetro de mercúrio funciona porque $\\gamma_{\\text{Hg}} \\approx 6{,}7\\times \\gamma_{\\text{vidro}}$.', ch: 'O que aconteceria se $\\gamma_{\\text{líq}} = \\gamma_{\\text{vidro}}$?', re: 'A coluna <strong>não se moveria</strong> ($\\Delta V_{\\text{ap}} = 0$)!' },
      { ex: 'Água a $0\\,\\text{°C}$ aquecida para $4\\,\\text{°C}$ reduz seu volume em vez de expandir.', ch: 'Onde a água líquida pura atinge sua máxima densidade?', re: 'Em aproximadamente $\\mathbf{4\\,\\text{°C}}$ ($\\approx 1{,}000\\,\\text{g/cm}^3$).' },
      { ex: 'Ao congelar, a água se expande cerca de 9% devido à geometria hexagonal das ligações de hidrogênio.', ch: 'Por que garrafas de vidro cheias de água estouram no congelador?', re: 'A água dilata ao solidificar enquanto o vidro contrai no frio — a pressão rompe o vidro!' },
      { ex: 'Em lagos no inverno rigoroso, a água a $4\\,\\text{°C}$ fica no fundo e o gelo flutua no topo.', ch: 'Como isso beneficia os peixes?', re: 'A crosta de gelo atua como <strong>isolante térmico</strong>, mantendo o fundo líquido em torno de $4\\,\\text{°C}$.' }
    ]
  };

  /* ==================== GUIAS "ⓘ SOBRE" ==================== */
  var GUIAS_M11 = {
    linear: {
      titulo: 'Barra Metálica & Lâmina Bimetálica',
      subtitulo: 'Dilatação linear exagerada visualmente com leitura exata em mm',
      conceitos: [
        '<strong>Equação:</strong> $\\Delta L = L_0\\,\\alpha\\,\\Delta T$ ($\\Delta L$ proporcional a $L_0$, $\\alpha$ e $\\Delta T$).',
        '<strong>Regra da dobra:</strong> no aquecimento, o metal de maior $\\alpha$ fica no lado externo (convexo).'
      ],
      passos: [
        { titulo: 'Compare pares bimetálicos', subitens: ['Teste os presets <em>Aço + Cobre</em>, <em>Invar + Al</em> e <em>Resfriar −60 °C</em> para ver a curvatura térmica.'] },
        { titulo: 'Confirme o caso de referência', subitens: ['Escolha materiais <em>Iguais</em> e verifique que a lâmina permanece perfeitamente reta.'] },
        { titulo: 'Calcule no modo <strong>Desafio</strong>', subitens: ['Obtenha $\\Delta L_1$ em milímetros e valide sua resposta.'] }
      ],
      interacoes: [
        { nome: 'Visualização em duas faixas', desc: 'Acima: dilatação linear da barra 1; abaixo: encurvamento real da lâmina bimetálica.' },
        { nome: 'Escala exagerada', desc: 'A curvatura visual é amplificada para facilitar a leitura física sem perder os números exatos em mm.' }
      ],
      dica: 'Ao resfriar ($\\Delta T < 0$), o metal que <em>mais</em> encolhe é o de maior $\\alpha$ — invertendo o sentido da dobra!'
    },
    liquidos: {
      titulo: 'Recipiente com Líquido & Anomalia da Água',
      subtitulo: 'ΔV_real = ΔV_ap + ΔV_recipiente com modelo real da água (0–80 °C)',
      conceitos: [
        '<strong>Relação fundamental:</strong> $\\Delta V_{\\text{ap}} = \\Delta V_{\\text{real}} - \\Delta V_{\\text{recip}}$.',
        '<strong>Anomalia da água:</strong> entre $0\\,\\text{°C}$ e $4\\,\\text{°C}$, $\\Delta V_{\\text{real}} < 0$ ao aquecer!'
      ],
      passos: [
        { titulo: 'Explore o comportamento anômalo da água', subitens: ['Clique no preset <em>Água 0→4 °C</em> e observe o nível <strong>baixar</strong> dentro do frasco.'] },
        { titulo: 'Compare transbordamentos', subitens: ['Contraste <em>Gasolina (verão)</em> e <em>Álcool</em> com <em>Mercúrio</em> para ver qual dilata mais.'] },
        { titulo: 'Calcule no modo <strong>Desafio</strong>', subitens: ['Determine a dilatação aparente $\\Delta V_{\\text{ap}}$ em $\\text{mL}$ e valide.'] }
      ],
      interacoes: [
        { nome: 'Frasco com vertedouro', desc: 'Quando $\\Delta V_{\\text{ap}} > 0$, o volume excedente escorre visualmente para a proveta lateral!' },
        { nome: 'Mini-gráfico V(T)', desc: 'Quando a água é selecionada, exibe o vale de mínimo volume em $4\\,\\text{°C}$.' }
      ],
      dica: 'No inverno, abastecer o tanque de gasolina no início da manhã aproveita o líquido mais denso e reduz o risco de transbordamento ao sol!'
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

  /* ==================== BANCADA 1: BARRA & LÂMINA BIMETÁLICA ==================== */
  function initLabLinear() {
    var cv = byId('cv-m11-linear');
    if (!cv) return;
    var sMat1 = byId('m11-mat1'), sMat2 = byId('m11-mat2'), sL0 = byId('m11-l0'), sDt = byId('m11-dt');
    var btnPlay = byId('btn-m11l-play'), btnReset = byId('btn-m11l-reset'), btnExp = byId('btn-m11l-exp');
    var desafioBox = byId('m11l-desafio-box'), desafioTxt = byId('m11l-desafio-txt'), chuteIn = byId('m11l-chute'), feedbackEl = byId('m11l-feedback');
    var modo = 'explorar', prog = 1, playing = false, raf = null, lastTs = 0, revelar = false;

    function getP() {
      var m1 = SOL[sMat1.value], m2 = SOL[sMat2.value];
      var L0 = parseFloat(sL0.value), dT = parseFloat(sDt.value);
      var dL1 = L0 * m1.alpha * dT * 1000; // mm
      var dL2 = L0 * m2.alpha * dT * 1000; // mm
      var diff = dL2 - dL1;
      return { m1: m1, m2: m2, L0: L0, dT: dT, dL1: dL1, dL2: dL2, diff: diff };
    }

    function desenhar() {
      var p = getP();
      var esconder = (modo === 'desafio' && !revelar);
      var dTcur = p.dT * prog;
      var dL1cur = p.dL1 * prog, dL2cur = p.dL2 * prog;

      byId('m11-l0-lbl').textContent = fmt(p.L0, 1) + ' m';
      byId('m11-dt-lbl').textContent = (p.dT >= 0 ? '+' : '') + fmt(p.dT, 0) + ' °C';

      byId('m11-out-dl1').textContent = esconder ? '?' : ((p.dL1 >= 0 ? '+' : '') + fmt(p.dL1, 2) + ' mm');
      byId('m11-out-dl2').textContent = esconder ? '?' : ((p.dL2 >= 0 ? '+' : '') + fmt(p.dL2, 2) + ' mm');
      byId('m11-out-diff').textContent = esconder ? '?' : (fmt(Math.abs(p.diff), 2) + ' mm');
      var ladoExt = 'Reta';
      if (Math.abs(p.diff) > 1e-4) {
        if (p.dT > 0) ladoExt = p.m2.alpha > p.m1.alpha ? p.m2.nome + ' (embaixo)' : p.m1.nome + ' (em cima)';
        else ladoExt = p.m2.alpha > p.m1.alpha ? p.m1.nome + ' (em cima)' : p.m2.nome + ' (embaixo)';
      }
      byId('m11-out-curva').textContent = esconder ? '?' : ladoExt;

      var c = setupHiDPI(cv), ctx = c.ctx, w = c.w, h = c.h;
      ctx.fillStyle = COR.bg; ctx.fillRect(0, 0, w, h);

      // Faixa 1: Barra Linear (Material 1)
      var bx0 = 76, baseW = Math.min(w - 220, 440), by1 = 84;
      ctx.fillStyle = COR.pri; ctx.font = '800 12.5px -apple-system, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText('1) Barra linear simples — ' + p.m1.nome + ' (α = ' + fmt(p.m1.alpha * 1e6, 1) + '×10⁻⁶ °C⁻¹)', 34, 34);
      ctx.textAlign = 'right'; ctx.fillStyle = dTcur >= 0 ? COR.red : '#0284C7';
      ctx.fillText('ΔT atual = ' + (dTcur >= 0 ? '+' : '') + fmt(dTcur, 1) + ' °C', w - 34, 34);

      // Parede fixa esquerda
      ctx.fillStyle = '#334155'; ctx.fillRect(bx0 - 18, by1 - 24, 18, 66);
      // Contorno original L0
      ctx.save(); ctx.setLineDash([5, 4]); ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.6;
      ctx.strokeRect(bx0, by1 - 12, baseW, 38); ctx.restore();
      // Barra dilatada (exagero visual proporcional)
      var exagPx = (p.m1.alpha * dTcur) * 28000;
      var drawW = Math.max(80, Math.min(w - bx0 - 44, baseW + exagPx));
      ctx.fillStyle = p.m1.cor; ctx.strokeStyle = COR.axis; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(bx0, by1 - 12, drawW, 38, 4); ctx.fill(); ctx.stroke();

      if (Math.abs(drawW - baseW) > 2) {
        ctx.fillStyle = dTcur >= 0 ? 'rgba(185,28,28,0.38)' : 'rgba(2,132,199,0.38)';
        ctx.fillRect(Math.min(bx0 + baseW, bx0 + drawW), by1 - 12, Math.abs(drawW - baseW), 38);
      }
      ctx.fillStyle = '#FFFFFF'; ctx.font = '800 11px -apple-system, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('L₀ = ' + fmt(p.L0, 1) + ' m', bx0 + baseW / 2, by1 + 11);
      ctx.fillStyle = dTcur >= 0 ? COR.red : '#0284C7'; ctx.font = '800 11px monospace'; ctx.textAlign = 'left';
      ctx.fillText(esconder ? 'ΔL₁ = ?' : ('ΔL₁ = ' + (dL1cur >= 0 ? '+' : '') + fmt(dL1cur, 2) + ' mm'), bx0 + baseW + 10, by1 + 42);

      // Divisória
      ctx.strokeStyle = COR.grid; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(30, 166); ctx.lineTo(w - 30, 166); ctx.stroke();

      // Faixa 2: Lâmina Bimetálica
      var by2 = 258;
      ctx.fillStyle = COR.pri; ctx.font = '800 12.5px -apple-system, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText('2) Lâmina bimetálica — ' + p.m1.nome + ' (topo) + ' + p.m2.nome + ' (base)', 34, 194);
      ctx.fillStyle = '#334155'; ctx.fillRect(bx0 - 18, by2 - 30, 18, 60);

      // Deflexão da ponta (positivo = dobra para baixo, negativo = dobra para cima)
      var relDiff = (p.m2.alpha - p.m1.alpha) * dTcur; // se > 0, base (m2) cresceu mais -> curva p/ cima!
      var deflex = Math.max(-72, Math.min(72, -relDiff * 19000));
      var lamLen = Math.min(w - 200, 410);
      var thick = 14;

      // Referência reta
      ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(bx0, by2); ctx.lineTo(bx0 + lamLen, by2); ctx.stroke(); ctx.restore();

      function drawStrip(yOff, cor) {
        ctx.fillStyle = cor; ctx.strokeStyle = COR.axis; ctx.lineWidth = 1.6;
        ctx.beginPath();
        var N = 36;
        for (var i = 0; i <= N; i++) {
          var u = i / N, x = bx0 + u * lamLen, y = by2 + yOff + deflex * u * u;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        for (var j = N; j >= 0; j--) {
          var u2 = j / N, x2 = bx0 + u2 * lamLen, y2 = by2 + yOff + thick + deflex * u2 * u2;
          ctx.lineTo(x2, y2);
        }
        ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      drawStrip(-thick, p.m1.cor);
      drawStrip(0, p.m2.cor);

      ctx.fillStyle = COR.muted; ctx.font = '700 10.5px -apple-system, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText('▲ ' + p.m1.nome + ' (α=' + fmt(p.m1.alpha * 1e6, 1) + ')', bx0, by2 + 66);
      ctx.fillStyle = COR.amber;
      ctx.fillText('▼ ' + p.m2.nome + ' (α=' + fmt(p.m2.alpha * 1e6, 1) + ')', bx0 + 165, by2 + 66);
      ctx.fillStyle = COR.pri; ctx.textAlign = 'right';
      ctx.fillText(esconder ? 'Curvatura oculta' : (Math.abs(p.diff) < 1e-4 ? 'Sem curvatura (α₁ = α₂ ou ΔT = 0)' : ('Lado externo: ' + ladoExt)), w - 34, by2 + 66);

      // Nota escala
      ctx.fillStyle = COR.muted; ctx.font = '600 10px -apple-system, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('Nota: alongamento e curvatura amplificados visualmente; valores em mm são exatos (ΔL = L₀·α·ΔT).', w / 2, h - 18);

      if (window.CFIS && window.CFIS.desenharMarcaDagua) window.CFIS.desenharMarcaDagua(ctx, w, h);
    }

    function tick(ts) {
      if (!playing) return;
      if (document.hidden) { lastTs = ts; raf = requestAnimationFrame(tick); return; }
      if (!lastTs) lastTs = ts;
      var dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
      prog += dt * 0.45;
      if (prog >= 1) { prog = 1; playing = false; btnPlay.textContent = '▶ Aquecer/Esfriar'; }
      desenhar();
      if (playing) raf = requestAnimationFrame(tick);
    }
    function parar() { playing = false; if (raf) cancelAnimationFrame(raf); btnPlay.textContent = '▶ Aquecer/Esfriar'; }

    function novoDesafio() {
      revelar = false; chuteIn.value = ''; feedbackEl.textContent = '';
      var mats = ['invar', 'vidro', 'aco', 'cobre', 'aluminio'];
      sMat1.value = mats[Math.floor(Math.random() * mats.length)];
      sL0.value = [2, 5, 10, 20][Math.floor(Math.random() * 4)];
      sDt.value = [25, 50, 100, 150][Math.floor(Math.random() * 4)];
      prog = 1;
      var p = getP();
      desafioTxt.innerHTML = 'Barra de <strong>' + p.m1.nome + '</strong> ($\\alpha = ' + fmt(p.m1.alpha * 1e6, 1) + '\\times 10^{-6}\\,\\text{°C}^{-1}$), $L_0 = ' + fmt(p.L0, 1) + '\\,\\text{m}$, $\\Delta T = +' + p.dT + '\\,\\text{°C}$. Qual é $\\Delta L_1$ (mm)?';
      rM(desafioTxt);
      desenhar();
    }

    document.querySelectorAll('[data-m11l-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        parar(); prog = 0;
        var k = b.getAttribute('data-m11l-preset');
        if (k === 'termostato') { sMat1.value = 'aco'; sMat2.value = 'cobre'; sL0.value = 2; sDt.value = 120; }
        else if (k === 'extremo') { sMat1.value = 'invar'; sMat2.value = 'aluminio'; sL0.value = 5; sDt.value = 150; }
        else if (k === 'frio') { sMat1.value = 'aco'; sMat2.value = 'cobre'; sL0.value = 4; sDt.value = -60; }
        else { sMat1.value = 'aco'; sMat2.value = 'aco'; sL0.value = 10; sDt.value = 80; }
        desenhar();
        playing = true; lastTs = 0; btnPlay.textContent = '⏸ Pausar'; raf = requestAnimationFrame(tick);
      });
    });

    btnPlay.addEventListener('click', function () {
      if (playing) { parar(); return; }
      if (prog >= 0.99) prog = 0;
      playing = true; lastTs = 0; btnPlay.textContent = '⏸ Pausar'; raf = requestAnimationFrame(tick);
    });
    btnReset.addEventListener('click', function () { parar(); sDt.value = 0; prog = 1; desenhar(); });
    btnExp.addEventListener('click', function () { exportarPNG(cv, 'cfis2-m11-linear-bimetalica'); });
    [sMat1, sMat2, sL0, sDt].forEach(function (el) {
      el.addEventListener('input', function () { parar(); prog = 1; desenhar(); });
      el.addEventListener('change', function () { parar(); prog = 1; desenhar(); });
    });

    document.querySelectorAll('[data-m11l-mode]').forEach(function (b) {
      b.addEventListener('click', function () {
        modo = b.getAttribute('data-m11l-mode');
        document.querySelectorAll('[data-m11l-mode]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        desafioBox.style.display = modo === 'desafio' ? '' : 'none';
        byId('m11l-sliders').style.display = modo === 'desafio' ? 'none' : '';
        if (modo === 'desafio') novoDesafio();
        else { revelar = true; desenhar(); }
      });
    });

    byId('btn-m11l-novo').addEventListener('click', novoDesafio);
    byId('btn-m11l-check').addEventListener('click', function () {
      var val = parseFloat(chuteIn.value), p = getP();
      if (!isFinite(val)) { feedbackEl.textContent = 'Digite um valor em mm.'; feedbackEl.style.color = COR.red; return; }
      revelar = true;
      var ok = Math.abs(val - p.dL1) <= Math.max(0.05, Math.abs(p.dL1) * 0.04);
      feedbackEl.style.color = ok ? COR.green : COR.red;
      feedbackEl.textContent = (ok ? '✓ Perfeito! ' : 'Confira a potência de 10: ') + 'ΔL₁ = ' + fmt(p.L0, 1) + '×' + fmt(p.m1.alpha * 1e6, 1) + '×10⁻⁶×' + p.dT + ' = ' + fmt(p.dL1, 2) + ' mm.';
      desenhar();
    });

    window.addEventListener('resize', desenhar);
    desenhar();
  }

  /* ==================== BANCADA 2: LÍQUIDOS & ANOMALIA DA ÁGUA ==================== */
  function initLabLiquidos() {
    var cv = byId('cv-m11-liquidos');
    if (!cv) return;
    var sLiq = byId('m11-liq'), sV0 = byId('m11-v0'), sTi = byId('m11-ti'), sTf = byId('m11-tf');
    var btnPlay = byId('btn-m11q-play'), btnReset = byId('btn-m11q-reset'), btnExp = byId('btn-m11q-exp');
    var desafioBox = byId('m11q-desafio-box'), desafioTxt = byId('m11q-desafio-txt'), chuteIn = byId('m11q-chute'), feedbackEl = byId('m11q-feedback');
    var modo = 'explorar', prog = 1, playing = false, raf = null, lastTs = 0, revelar = false;

    function calcLiq(liqKey, V0, Ti, Tf) {
      var liq = LIQ[liqKey], dT = Tf - Ti;
      var dVrec = V0 * GAMMA_VIDRO * dT;
      var dVreal = 0;
      if (liq.anom) {
        dVreal = V0 * (rhoAgua(Ti) / rhoAgua(Tf) - 1);
      } else {
        dVreal = V0 * liq.gamma * dT;
      }
      var dVap = dVreal - dVrec;
      return { liq: liq, liqKey: liqKey, V0: V0, Ti: Ti, Tf: Tf, dT: dT, dVreal: dVreal, dVrec: dVrec, dVap: dVap };
    }

    function desenhar() {
      var V0 = parseFloat(sV0.value), Ti = parseFloat(sTi.value), Tf = parseFloat(sTf.value);
      var r = calcLiq(sLiq.value, V0, Ti, Tf);
      var Tcur = Ti + (Tf - Ti) * prog;
      var rc = calcLiq(sLiq.value, V0, Ti, Tcur);
      var esconder = (modo === 'desafio' && !revelar);

      byId('m11-v0-lbl').textContent = fmt(V0, 0) + ' mL';
      byId('m11-ti-lbl').textContent = fmt(Ti, 0) + ' °C';
      byId('m11-tf-lbl').textContent = fmt(Tf, 0) + ' °C';

      byId('m11-out-dvreal').textContent = esconder ? '?' : ((r.dVreal >= 0 ? '+' : '') + fmt(r.dVreal, 2) + ' mL');
      byId('m11-out-dvrec').textContent = esconder ? '?' : ((r.dVrec >= 0 ? '+' : '') + fmt(r.dVrec, 2) + ' mL');
      byId('m11-out-dvap').textContent = esconder ? '?' : ((r.dVap >= 0 ? '+' : '') + fmt(r.dVap, 2) + ' mL');
      var stTxt = Math.abs(r.dVap) < 1e-3 ? 'Sem variação' : (r.dVap > 0 ? 'Transborda!' : 'Nível baixa!');
      byId('m11-out-status').textContent = esconder ? '?' : stTxt;

      var c = setupHiDPI(cv), ctx = c.ctx, w = c.w, h = c.h;
      ctx.fillStyle = COR.bg; ctx.fillRect(0, 0, w, h);

      // Frasco cheio em Ti + proveta lateral
      var fx = 108, fyBot = h - 62, fw = 104, fh = 200;
      var recGrow = Math.max(-5, Math.min(10, rc.dVrec * 1.4));
      var topY = fyBot - fh - recGrow;

      // Bico vertedouro
      ctx.strokeStyle = COR.axis; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(fx + fw / 2, topY + 12); ctx.lineTo(fx + fw / 2 + 44, topY + 28); ctx.stroke();

      // Líquido no frasco
      var liqDrop = rc.dVap < 0 ? Math.min(fh - 20, Math.abs(rc.dVap) * (r.liq.anom ? 34 : 1.8)) : 0;
      if (rc.dVap < 0 && r.liq.anom && Ti === 0 && Tf <= 4) liqDrop = Math.max(liqDrop, Math.abs(rc.dVap) * 85);
      ctx.fillStyle = r.liq.cor; ctx.globalAlpha = 0.78;
      ctx.beginPath(); ctx.roundRect(fx - fw / 2 + 3, topY + 12 + liqDrop, fw - 6, fyBot - (topY + 12 + liqDrop) - 3, 6); ctx.fill();
      ctx.globalAlpha = 1;

      // Paredes do frasco de vidro
      ctx.strokeStyle = COR.pri; ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(fx - fw / 2, topY + 4);
      ctx.lineTo(fx - fw / 2, fyBot);
      ctx.lineTo(fx + fw / 2, fyBot);
      ctx.lineTo(fx + fw / 2, topY + 12);
      ctx.stroke();

      // Proveta de transbordamento
      var px = fx + fw / 2 + 54, pw = 42, ph = 92;
      ctx.strokeStyle = COR.axis; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(px - pw / 2, fyBot - ph); ctx.lineTo(px - pw / 2, fyBot); ctx.lineTo(px + pw / 2, fyBot); ctx.lineTo(px + pw / 2, fyBot - ph); ctx.stroke();

      if (!esconder && rc.dVap > 0.01) {
        var fillH = Math.max(6, Math.min(ph - 8, (rc.dVap / Math.max(5, r.V0 * 0.06)) * (ph - 12)));
        ctx.fillStyle = r.liq.cor; ctx.globalAlpha = 0.85;
        ctx.fillRect(px - pw / 2 + 2, fyBot - fillH - 2, pw - 4, fillH);
        ctx.globalAlpha = 1;
        // Gota caindo
        if (playing) {
          ctx.fillStyle = r.liq.cor;
          ctx.beginPath(); ctx.arc(px, topY + 44 + ((prog * 180) % 100), 4, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = COR.red; ctx.font = '800 10.5px -apple-system, sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('+' + fmt(rc.dVap, 1) + ' mL', px, fyBot - ph - 10);
      }

      ctx.fillStyle = COR.pri; ctx.font = '800 11.5px -apple-system, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(r.liq.nome + ' • T = ' + fmt(Tcur, 1) + ' °C', fx, topY - 14);
      ctx.fillStyle = COR.muted; ctx.font = '700 10.2px -apple-system, sans-serif';
      ctx.fillText('Frasco de vidro cheio em Ti = ' + Ti + ' °C', fx + 24, fyBot + 22);

      // Lado direito: barras comparativas OU gráfico V(T) anômalo da água
      var rx = 282, rw = Math.max(180, w - rx - 30);
      if (r.liq.anom) {
        ctx.fillStyle = COR.pri; ctx.font = '800 12.5px -apple-system, sans-serif'; ctx.textAlign = 'left';
        ctx.fillText('Anomalia da Água: Volume Relativo V(T)', rx, 40);
        var gy = 62, gh = h - 142;
        var tMaxG = Math.max(20, Math.min(80, Math.max(Ti, Tf) + 8));
        var vVals = [];
        for (var t = 0; t <= tMaxG; t += 1) vVals.push([t, V0 * (rhoAgua(4) / rhoAgua(t) - 1)]);
        var vMin = 0, vMax = Math.max(0.2, vVals.reduce(function (a, q) { return Math.max(a, q[1]); }, 0)) * 1.18;
        function GX(tv) { return rx + (tv / tMaxG) * rw; }
        function GY(vv) { return gy + ((vMax - vv) / (vMax - vMin)) * gh; }

        // Destaque faixa 0–4 °C
        ctx.fillStyle = 'rgba(217,119,6,0.12)';
        ctx.fillRect(GX(0), gy, Math.max(4, GX(4) - GX(0)), gh);

        ctx.strokeStyle = COR.axis; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(rx, gy); ctx.lineTo(rx, gy + gh); ctx.lineTo(rx + rw, gy + gh); ctx.stroke();

        ctx.strokeStyle = '#0284C7'; ctx.lineWidth = 3;
        ctx.beginPath(); vVals.forEach(function (pt, idx) { if (idx === 0) ctx.moveTo(GX(pt[0]), GY(pt[1])); else ctx.lineTo(GX(pt[0]), GY(pt[1])); }); ctx.stroke();

        if (!esconder) {
          var vCur = V0 * (rhoAgua(4) / rhoAgua(Tcur) - 1);
          ctx.fillStyle = COR.amber;
          ctx.beginPath(); ctx.arc(GX(Tcur), GY(vCur), 6, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = COR.pri;
          ctx.beginPath(); ctx.arc(GX(4), GY(0), 4.5, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = COR.amber; ctx.font = '800 10.5px -apple-system, sans-serif'; ctx.textAlign = 'left';
        ctx.fillText('Mínimo de V (ρ máx) em 4 °C', rx + 8, gy + gh - 8);
        ctx.fillStyle = COR.muted; ctx.font = '700 10px -apple-system, sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('Temperatura (°C): 0 → ' + tMaxG + ' °C', rx + rw / 2, gy + gh + 22);
      } else {
        ctx.fillStyle = COR.pri; ctx.font = '800 12.5px -apple-system, sans-serif'; ctx.textAlign = 'left';
        ctx.fillText('Balanço de Volumes (mL)', rx, 52);
        var maxMag = Math.max(1, Math.abs(r.dVreal), Math.abs(r.dVrec), Math.abs(r.dVap));
        function barRow(y, lbl, val, cor, bg) {
          var f = esconder ? 0 : Math.min(1, Math.abs(val) / maxMag);
          ctx.fillStyle = COR.text; ctx.font = '700 12px -apple-system, sans-serif'; ctx.textAlign = 'left';
          ctx.fillText(lbl, rx, y);
          ctx.textAlign = 'right'; ctx.fillStyle = cor;
          ctx.fillText(esconder ? '? mL' : ((val >= 0 ? '+' : '') + fmt(val, 2) + ' mL'), rx + rw, y);
          ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(rx, y + 10, rw, 26, 7); ctx.fill();
          ctx.fillStyle = cor; ctx.beginPath(); ctx.roundRect(rx, y + 10, Math.max(f > 0 ? 8 : 0, rw * f), 26, 7); ctx.fill();
        }
        barRow(98, 'ΔV_real (líquido)', rc.dVreal, COR.pri, '#E2E8F0');
        barRow(168, 'ΔV_recipiente (vidro)', rc.dVrec, COR.amber, '#FEF3C7');
        barRow(238, 'ΔV_aparente (proveta)', rc.dVap, rc.dVap >= 0 ? COR.red : COR.green, rc.dVap >= 0 ? '#FEE2E2' : '#DCFCE7');
      }

      if (window.CFIS && window.CFIS.desenharMarcaDagua) window.CFIS.desenharMarcaDagua(ctx, w, h);
    }

    function tick(ts) {
      if (!playing) return;
      if (document.hidden) { lastTs = ts; raf = requestAnimationFrame(tick); return; }
      if (!lastTs) lastTs = ts;
      var dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
      prog += dt * 0.42;
      if (prog >= 1) { prog = 1; playing = false; btnPlay.textContent = '▶ Aquecer'; }
      desenhar();
      if (playing) raf = requestAnimationFrame(tick);
    }
    function parar() { playing = false; if (raf) cancelAnimationFrame(raf); btnPlay.textContent = '▶ Aquecer'; }

    function novoDesafio() {
      revelar = false; chuteIn.value = ''; feedbackEl.textContent = '';
      var liqs = ['gasolina', 'alcool', 'mercurio'];
      sLiq.value = liqs[Math.floor(Math.random() * liqs.length)];
      sV0.value = [500, 1000, 2000][Math.floor(Math.random() * 3)];
      sTi.value = 20;
      sTf.value = [30, 40, 50, 70][Math.floor(Math.random() * 4)];
      prog = 1;
      var r = calcLiq(sLiq.value, parseFloat(sV0.value), parseFloat(sTi.value), parseFloat(sTf.value));
      desafioTxt.innerHTML = 'Frasco de vidro ($\\gamma_r = 2{,}7\\times 10^{-5}$) cheio com $' + r.V0 + '\\,\\text{mL}$ de <strong>' + r.liq.nome + '</strong> ($\\gamma = ' + fmt(r.liq.gamma * 1e5, 1) + '\\times 10^{-5}$), $\\Delta T = +' + r.dT + '\\,\\text{°C}$. Qual é $\\Delta V_{\\text{ap}}$ (mL)?';
      rM(desafioTxt);
      desenhar();
    }

    document.querySelectorAll('[data-m11q-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        parar(); prog = 0;
        var k = b.getAttribute('data-m11q-preset');
        if (k === 'anomalia') { sLiq.value = 'agua'; sV0.value = 1000; sTi.value = 0; sTf.value = 4; }
        else if (k === 'gasolina') { sLiq.value = 'gasolina'; sV0.value = 1000; sTi.value = 15; sTf.value = 45; }
        else if (k === 'alcool') { sLiq.value = 'alcool'; sV0.value = 1000; sTi.value = 20; sTf.value = 50; }
        else { sLiq.value = 'mercurio'; sV0.value = 1000; sTi.value = 20; sTf.value = 70; }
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
    btnExp.addEventListener('click', function () { exportarPNG(cv, 'cfis2-m11-liquidos-anomalia'); });
    [sLiq, sV0, sTi, sTf].forEach(function (el) {
      el.addEventListener('input', function () { parar(); prog = 1; desenhar(); });
      el.addEventListener('change', function () { parar(); prog = 1; desenhar(); });
    });

    document.querySelectorAll('[data-m11q-mode]').forEach(function (b) {
      b.addEventListener('click', function () {
        modo = b.getAttribute('data-m11q-mode');
        document.querySelectorAll('[data-m11q-mode]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        desafioBox.style.display = modo === 'desafio' ? '' : 'none';
        byId('m11q-sliders').style.display = modo === 'desafio' ? 'none' : '';
        if (modo === 'desafio') novoDesafio();
        else { revelar = true; desenhar(); }
      });
    });

    byId('btn-m11q-novo').addEventListener('click', novoDesafio);
    byId('btn-m11q-check').addEventListener('click', function () {
      var val = parseFloat(chuteIn.value);
      var r = calcLiq(sLiq.value, parseFloat(sV0.value), parseFloat(sTi.value), parseFloat(sTf.value));
      if (!isFinite(val)) { feedbackEl.textContent = 'Digite um valor em mL.'; feedbackEl.style.color = COR.red; return; }
      revelar = true;
      var ok = Math.abs(val - r.dVap) <= Math.max(0.4, Math.abs(r.dVap) * 0.04);
      feedbackEl.style.color = ok ? COR.green : COR.red;
      feedbackEl.textContent = (ok ? '✓ Excelente! ' : 'Quase! ') + 'ΔV_ap = ΔV_real − ΔV_rec = ' + fmt(r.dVreal, 2) + ' − ' + fmt(r.dVrec, 2) + ' = ' + fmt(r.dVap, 2) + ' mL.';
      desenhar();
    });

    window.addEventListener('resize', desenhar);
    desenhar();
  }

  document.addEventListener('DOMContentLoaded', function () {
    initConceitoM11();
    if (window.CFIS && typeof window.CFIS.iniciarExemploDesafio === 'function') {
      window.CFIS.iniciarExemploDesafio(EXDES_M11);
    }
    document.querySelectorAll('[data-lab-guia]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-lab-guia');
        if (window.CFIS && typeof window.CFIS.abrirGuiaBancada === 'function' && GUIAS_M11[id]) {
          window.CFIS.abrirGuiaBancada(GUIAS_M11[id]);
        }
      });
    });
    initTabsLab();
    initLabLinear();
    initLabLiquidos();
  });
})();
