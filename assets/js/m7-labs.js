/* =========================================================================
   CFIS II — Módulo M7 • Conceito Interativo, ExDes (5 pares/tópico) e
   Laboratórios Virtuais Animados (Tanque de Empuxo, Iceberg/Navio/Submarino
   e Balança Hidrostática de Arquimedes)
   Marca d'água obrigatória: CFIS.desenharMarcaDagua(ctx, w, h)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var G = 9.81;
  var COR = {
    pri: '#243E6E',
    amber: '#D97706',
    green: '#15803D',
    red: '#B91C1C',
    text: '#1E293B',
    muted: '#64748B',
    bg: '#FFFFFF'
  };

  var MATERIAIS = {
    madeira:  { nome: 'Madeira',  rho: 600,   fill: '#D9A066', stroke: '#7C4D1E' },
    gelo:     { nome: 'Gelo',     rho: 917,   fill: '#E0F2FE', stroke: '#0284C7' },
    plastico: { nome: 'Plástico', rho: 1150,  fill: '#FDE047', stroke: '#A16207' },
    aluminio: { nome: 'Alumínio', rho: 2700,  fill: '#CBD5E1', stroke: '#475569' },
    ferro:    { nome: 'Ferro',    rho: 7850,  fill: '#64748B', stroke: '#1E293B' },
    cobre:    { nome: 'Cobre',    rho: 8960,  fill: '#D97757', stroke: '#7C2D12' },
    ouro:     { nome: 'Ouro 24k', rho: 19300, fill: '#FACC15', stroke: '#A16207' },
    misterio: { nome: 'Coroa ?',  rho: 12800, fill: '#FBBF24', stroke: '#92400E' }
  };

  var FLUIDOS = {
    oleo:     { nome: 'Óleo',         rho: 850,   fill: 'rgba(245, 158, 11, 0.36)', top: '#D97706' },
    agua:     { nome: 'Água doce',    rho: 1000,  fill: 'rgba(59, 130, 246, 0.32)', top: '#2563EB' },
    salgada:  { nome: 'Água salgada', rho: 1025,  fill: 'rgba(14, 116, 144, 0.36)', top: '#0E7490' },
    mercurio: { nome: 'Mercúrio',     rho: 13600, fill: 'rgba(100, 116, 139, 0.56)', top: '#334155' }
  };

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

  function seta(ctx, x1, y1, x2, y2, cor, lw, rotulo, offX, offY) {
    var dx = x2 - x1, dy = y2 - y1;
    if (Math.hypot(dx, dy) < 4) return;
    var ang = Math.atan2(dy, dx);
    ctx.save();
    ctx.strokeStyle = cor; ctx.fillStyle = cor; ctx.lineWidth = lw || 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    var head = 9;
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - head * Math.cos(ang - 0.42), y2 - head * Math.sin(ang - 0.42));
    ctx.lineTo(x2 - head * Math.cos(ang + 0.42), y2 - head * Math.sin(ang + 0.42));
    ctx.closePath(); ctx.fill();
    if (rotulo) {
      ctx.font = '800 11.5px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.strokeStyle = 'rgba(255,255,255,0.92)'; ctx.lineWidth = 3.5;
      ctx.strokeText(rotulo, x2 + (offX || 0), y2 + (offY || 0));
      ctx.fillText(rotulo, x2 + (offX || 0), y2 + (offY || 0));
    }
    ctx.restore();
  }

  /* ==================== ANIMAÇÕES EM CLIQUE (CONCEITO & SÍNTESE) ==================== */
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

  function initConceitoM7() {
    var st = { origem: 0, pap: 0, regimes: 0, frac: 0 };
    var map = {
      'm7-origem': function () {
        st.origem = (st.origem + 1) % 3;
        stepG('m7-origem', st.origem, true);
        var info = [
          { l: '1. Forças laterais se equilibram: $\\sum F_x = 0$', i: 'Laterais (1/3)' },
          { l: '2. Na base a pressão é maior: $F_{\\text{base}} > F_{\\text{topo}}$', i: 'Diferença (2/3)' },
          { l: '3. Empuxo resultante: $E = \\rho_f\\,V_{\\text{sub}}\\,g$ (para cima!)', i: 'Empuxo (3/3)' }
        ];
        byId('ltx-m7-origem').innerHTML = info[st.origem].l;
        byId('ind-m7-origem').textContent = info[st.origem].i;
        rM(byId('ltx-m7-origem'));
      },
      'm7-pap': function () {
        st.pap = (st.pap + 1) % 3;
        stepG('m7-pap', st.pap, true);
        var info = [
          { l: '1. No ar: empuxo desprezível $\\implies T = P = 50\\,\\text{N}$', i: 'No ar (1/3)' },
          { l: '2. Na água: empuxo $E = 20\\,\\text{N}$ ajuda a sustentar o bloco', i: 'Submerso (2/3)' },
          { l: '3. $P_{\\text{ap}} = P - E = 30\\,\\text{N}$ (peso real segue $50\\,\\text{N}$!)', i: 'Cálculo (3/3)' }
        ];
        byId('ltx-m7-pap').innerHTML = info[st.pap].l;
        byId('ind-m7-pap').textContent = info[st.pap].i;
        rM(byId('ltx-m7-pap'));
      },
      'm7-regimes': function () {
        st.regimes = (st.regimes + 1) % 3;
        stepG('m7-regimes', st.regimes, false);
        var info = [
          { l: 'Flutua: $\\rho_c < \\rho_f$ — sobe até que $E = P$ na superfície', i: 'Flutua (1/3)' },
          { l: 'Indiferente: $\\rho_c = \\rho_f$ — permanece parado em qualquer $h$', i: 'Indiferente (2/3)' },
          { l: 'Afunda: $\\rho_c > \\rho_f$ — desce até apoiar-se no fundo ($N = P_{\\text{ap}}$)', i: 'Afunda (3/3)' }
        ];
        byId('ltx-m7-regimes').innerHTML = info[st.regimes].l;
        byId('ind-m7-regimes').textContent = info[st.regimes].i;
        rM(byId('ltx-m7-regimes'));
      },
      'm7-frac': function () {
        st.frac = (st.frac + 1) % 3;
        stepG('m7-frac', st.frac, false);
        var info = [
          { l: 'Iceberg: $V_{\\text{sub}}/V = 917/1025 \\approx 89{,}5\\%$ abaixo da água', i: 'Iceberg (1/3)' },
          { l: 'Navio: casco oco com ar reduz $\\rho_{\\text{ef}} \\ll \\rho_{\\text{mar}}$', i: 'Navio (2/3)' },
          { l: 'Submarino: tanques de lastro ajustam $\\rho_{\\text{ef}}$ para mergulhar/subir', i: 'Submarino (3/3)' }
        ];
        byId('ltx-m7-frac').innerHTML = info[st.frac].l;
        byId('ind-m7-frac').textContent = info[st.frac].i;
        rM(byId('ltx-m7-frac'));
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

  /* ==================== BARALHOS EXEMPLO RESOLVIDO / DESAFIO (20 PARES) ==================== */
  var EXDES_M7 = {
    'm7-t1': [
      {
        ex: 'Cubo de $0{,}010\\,\\text{m}^3$ ($10\\,\\text{L}$) submerso em água ($\\rho=1000$, $g=10$): $E = 1000\\times 0{,}010\\times 10 = 100\\,\\text{N}$.',
        ch: 'Se esse mesmo cubo for mergulhado no mercúrio ($13\\,600\\,\\text{kg/m}^3$), qual será o empuxo máximo?',
        re: '$E = 13\\,600 \\times 0{,}010 \\times 10 = \\mathbf{1\\,360\\,\\text{N}}$!'
      },
      {
        ex: 'Empuxo depende do fluido deslocado, <strong>não</strong> da profundidade quando totalmente submerso.',
        ch: 'Um bloco de ferro a $2\\,\\text{m}$ e depois a $10\\,\\text{m}$ de profundidade sofre o mesmo empuxo?',
        re: '<strong>Sim!</strong> $\\Delta p = \\rho g \\Delta h$ entre base e topo permanece idêntico (água incompressível).'
      },
      {
        ex: 'Duas esferas de mesmo volume ($1\\,\\text{L}$), uma de chumbo e outra de plástico, ambas totalmente submersas.',
        ch: 'Qual recebe maior empuxo?',
        re: '<strong>Ambas recebem o mesmo empuxo</strong> ($E = 10\\,\\text{N}$ em água, $g=10$) — mesmo $V_{\\text{sub}}$!'
      },
      {
        ex: 'O empuxo atua mesmo em gases! Um balão de hélio sobe porque o ar deslocado pesa mais que o balão.',
        ch: 'Um corpo de $1\\,\\text{m}^3$ no ar ($\\rho_{\\text{ar}} \\approx 1{,}2\\,\\text{kg/m}^3$, $g=10$) recebe qual empuxo?',
        re: '$E = 1{,}2 \\times 1 \\times 10 = \\mathbf{12\\,\\text{N}}$ (~1,2 kgf!).'
      },
      {
        ex: 'Se apenas metade do volume de $4\\,\\text{L}$ está abaixo da água, $V_{\\text{sub}} = 2\\,\\text{L} = 0{,}002\\,\\text{m}^3$.',
        ch: 'Calcule $E$ para esse caso ($\\rho_f = 1000$, $g = 10$).',
        re: '$E = 1000 \\times 0{,}002 \\times 10 = \\mathbf{20\\,\\text{N}}$.'
      }
    ],
    'm7-t2': [
      {
        ex: 'Pedra pesa $40\\,\\text{N}$ no ar e $28\\,\\text{N}$ submersa em água: $E = 40 - 28 = 12\\,\\text{N}$.',
        ch: 'Com $g = 10\\,\\text{m/s}^2$, qual é o volume dessa pedra?',
        re: '$V = E/(\\rho_a g) = 12/10\\,000 = 1{,}2\\times 10^{-3}\\,\\text{m}^3 = \\mathbf{1{,}2\\,\\text{L}}$.'
      },
      {
        ex: 'Aplicando $\\rho_c = \\rho_f \\frac{P}{P - P_{\\text{ap}}}$: para $P = 27\\,\\text{N}$ e $P_{\\text{ap}} = 17\\,\\text{N}$ em água, $\\rho_c = 2\\,700\\,\\text{kg/m}^3$ (alumínio!).',
        ch: 'Se um metal pesa $78{,}5\\,\\text{N}$ no ar e $68{,}5\\,\\text{N}$ na água, que metal é?',
        re: '$\\rho_c = 1000 \\times \\frac{78{,}5}{10} = \\mathbf{7\\,850\\,\\text{kg/m}^3}$ → <strong>ferro / aço</strong>!'
      },
      {
        ex: 'Quando uma pessoa boia em uma piscina, $P_{\\text{ap}} = 0$ porque $E = P$.',
        ch: 'O peso real da pessoa diminuiu enquanto ela boia?',
        re: '<strong>Não!</strong> A gravidade segue igual; o empuxo da água equilibra o peso.'
      },
      {
        ex: 'Numa balança de prato no fundo de uma piscina, a leitura também é $P_{\\text{ap}} = P - E$.',
        ch: 'E se colocarmos o béquer com água sobre uma balança e mergulharmos o bloco <em>suspenso por um fio</em>?',
        re: 'Pela 3ª Lei de Newton, a balança sob o béquer <strong>aumenta em $+E$</strong>!'
      },
      {
        ex: 'Em óleo ($800\\,\\text{kg/m}^3$) o empuxo é menor que na água ($1000\\,\\text{kg/m}^3$).',
        ch: 'Um bloco de ferro pesa mais aparentemente no óleo ou na água?',
        re: 'No <strong>óleo</strong> (menor empuxo → maior $P_{\\text{ap}} = P - E$).'
      }
    ],
    'm7-t3': [
      {
        ex: 'Um bloco de ferro ($7\\,850$) afunda na água ($1\\,000$), mas <strong>flutua no mercúrio</strong> ($13\\,600$)!',
        ch: 'Qual fração do bloco de ferro ficaria submersa no mercúrio?',
        re: '$7\\,850/13\\,600 \\approx \\mathbf{57{,}7\\%}$ (mais de 42% para fora!).'
      },
      {
        ex: 'Uma bola de boliche de $5\\,\\text{kg}$ afunda, enquanto uma tora de $500\\,\\text{kg}$ flutua.',
        ch: 'Por que a massa sozinha não decide se afunda ou flutua?',
        re: 'Porque decide a <strong>densidade média</strong> ($\\rho_c = m/V$) comparada a $\\rho_f$!'
      },
      {
        ex: 'Um bloco de plástico tem $\\rho = 1\\,020\\,\\text{kg/m}^3$: afunda na água doce ($1\\,000$), mas flutua na água salgada ($1\\,025$).',
        ch: 'Por que é muito mais fácil boiar no Mar Morto ($\\rho \\approx 1\\,240\\,\\text{kg/m}^3$)?',
        re: 'Porque $\\rho_f$ elevada gera grande empuxo com menor volume submerso!'
      },
      {
        ex: 'Um bloco de isopor é forçado para baixo da água e solto: $E_{\\max} \\gg P$.',
        ch: 'No momento em que é solto lá no fundo, o que acontece com sua aceleração?',
        re: 'Sobe acelerado para cima ($F_R = E_{\\max} - P$) até aflorar e estabilizar com $E = P$!'
      },
      {
        ex: 'Quando $\\rho_c = \\rho_f$, o corpo permanece em <strong>equilíbrio indiferente</strong>.',
        ch: 'Se você o deslocar $10\\,\\text{cm}$ para baixo, ele volta ou fica lá?',
        re: '<strong>Fica lá!</strong> Em qualquer profundidade submersa $E = P$.'
      }
    ],
    'm7-t4': [
      {
        ex: 'Madeira ($600\\,\\text{kg/m}^3$) na água ($1\\,000\\,\\text{kg/m}^3$): $V_{\\text{sub}}/V = 600/1000 = 60\\%$ submerso e $40\\%$ emerso.',
        ch: 'Se um cubo de plástico ($850\\,\\text{kg/m}^3$) flutua em óleo ($850\\,\\text{kg/m}^3$), quanto fica emerso?',
        re: '$1 - 850/850 = \\mathbf{0\\%}$ (totalmente submerso em equilíbrio indiferente!).'
      },
      {
        ex: 'Um cubo de gelo flutua em um copo cheio até a borda de água pura.',
        ch: 'Quando o gelo derreter totalmente, a água transborda?',
        re: '<strong>Não!</strong> A água derretida ocupa <em>exatamente</em> o volume $V_{\\text{sub}}$ que o gelo deslocava!'
      },
      {
        ex: 'Um navio sai do mar ($\\rho = 1\\,025$) e entra em um rio de água doce ($\\rho = 1\\,000$).',
        ch: 'O casco afunda mais ou sobe?',
        re: '<strong>Afunda mais!</strong> Para manter $E = P$ num fluido menos denso, precisa deslocar maior $V_{\\text{sub}}$.'
      },
      {
        ex: 'A fração submersa $V_{\\text{sub}}/V = \\rho_c/\\rho_f$ não contém a gravidade $g$.',
        ch: 'Um iceberg na Terra e um igual em Marte ($g \\approx 3{,}7\\,\\text{m/s}^2$) teriam a mesma fração submersa?',
        re: '<strong>Exatamente a mesma!</strong> O $g$ cancela entre empuxo e peso.'
      },
      {
        ex: 'Iceberg no mar: $10\\,000\\,\\text{m}^3$ submersos e $\\approx 11\\%$ fora d’água.',
        ch: 'Por que a expressão “ponta do iceberg” faz tanto sentido na Física?',
        re: 'Porque $\\rho_{\\text{gelo}}/\\rho_{\\text{mar}} \\approx 0{,}895$: quase $\\mathbf{90\\%}$ do volume está escondido!'
      }
    ]
  };

  /* ==================== GUIAS "ⓘ SOBRE" ==================== */
  var GUIAS_M7 = {
    tanque: {
      titulo: 'Tanque de Empuxo & Dinamômetro',
      subtitulo: 'Simulação vertical amortecida com setas proporcionais P e E',
      conceitos: [
        '<strong>Empuxo:</strong> $E = \\rho_f V_{\\text{sub}} g$, sempre vertical para cima.',
        '<strong>Peso aparente:</strong> $P_{\\text{ap}} = P - E$ (zero quando o bloco flutua livremente).'
      ],
      passos: [
        { titulo: 'Combine material e fluido', subitens: ['Escolha o <strong>Material</strong> (Madeira, Gelo, Plástico, Alumínio, Ferro) e o <strong>Fluido</strong> (Óleo, Água, Salgada, Mercúrio).'] },
        { titulo: 'Simule empuxo vs. peso', subitens: ['Clique em <strong>▶ Soltar Bloco</strong> para acompanhar flutuação, equilíbrio ou afundamento com setas proporcionais $P$ e $E$.'] },
        { titulo: 'Calcule o empuxo no <strong>Desafio</strong>', subitens: ['Determine $E$ em newtons para os parâmetros sorteados e valide.'] }
      ],
      interacoes: [
        { nome: 'Física amortecida', desc: 'O bloco oscila suavemente até encontrar o equilíbrio real.' },
        { nome: 'Vetores dinâmicos', desc: 'Compare $\\vec{P}$ (vermelho) e $\\vec{E}$ (verde) em escala real.' }
      ],
      dica: 'Teste <strong>Ferro no Mercúrio</strong> — você verá o ferro boiar com mais de 40% do bloco fora do líquido!'
    },
    iceberg: {
      titulo: 'Iceberg, Navio & Submarino',
      subtitulo: 'Controle de lastro e linha d’água: V_sub/V = ρ_ef/ρ_f',
      conceitos: [
        '<strong>Fração submersa:</strong> $V_{\\text{sub}}/V = \\rho_{\\text{ef}}/\\rho_f$ (máximo $100\\%$).',
        '<strong>Submarinos:</strong> enchem ou esvaziam tanques de lastro para variar $\\rho_{\\text{ef}}$ acima ou abaixo de $\\rho_f$.'
      ],
      passos: [
        { titulo: 'Selecione a embarcação ou corpo flutuante', subitens: ['Alterne entre <em>Iceberg</em>, <em>Navio</em> e <em>Submarino</em>.'] },
        { titulo: 'Controle a linha d’água', subitens: ['Ajuste $\\rho_{\\text{ef}}$ e $\\rho_f$ para simular a transição rio → mar ou o enchimento dos tanques de lastro.'] }
      ],
      interacoes: [
        { nome: 'Linha d’água animada', desc: 'Acompanha em tempo real o percentual submerso e emerso.' }
      ],
      dica: 'No <strong>Submarino</strong>, ajuste $\\rho_{\\text{ef}} = \\rho_f$ para ver o equilíbrio indiferente!'
    },
    coroa: {
      titulo: 'Balança Hidrostática de Arquimedes',
      subtitulo: 'Identificação de metais sem medir o volume diretamente',
      conceitos: [
        '<strong>Fórmula-chave:</strong> $\\rho_c = \\rho_f \\dfrac{P}{P - P_{\\text{ap}}}$.',
        '<strong>História:</strong> Arquimedes usou o deslocamento de água para testar se a coroa do rei Hierão era de ouro puro!'
      ],
      passos: [
        { titulo: 'Compare peso real e aparente', subitens: ['Clique em <strong>⬇ Mergulhar / Erguer</strong> para alternar entre $P$ (no ar) e $P_{\\text{ap}}$ (imerso).'] },
        { titulo: 'Investigue a <strong>Coroa Misteriosa?</strong>', subitens: ['Selecione o objeto desconhecido e dê seu veredito com base na densidade calculada: ouro puro ou liga adulterada?'] }
      ],
      interacoes: [
        { nome: 'Cálculo automático de ρ', desc: 'Mostra a densidade obtida diretamente a partir das leituras do dinamômetro.' }
      ],
      dica: 'O ouro puro tem $\\rho = 19\\,300\\,\\text{kg/m}^3$. Qualquer valor muito abaixo denuncia liga mais barata (ex.: prata ou cobre)!'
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

  /* ==================== BANCADA 1: TANQUE DE EMPUXO ANIMADO ==================== */
  function initLabTanque() {
    var cv = byId('cv-m7-tanque');
    if (!cv) return;
    var sVol = byId('m7t-vol');
    var btnPlay = byId('btn-m7t-play'), btnReset = byId('btn-m7t-reset'), btnExp = byId('btn-m7t-exp');
    var dBox = byId('m7t-desafio-box'), dTxt = byId('m7t-desafio-txt'), chute = byId('m7t-chute'), fb = byId('m7t-feedback');
    var matKey = 'madeira', flKey = 'agua', modo = 'explorar', revelar = false;
    var yFrac = 0, vy = 0, raf = null, lastTs = 0, animating = false;
    // yFrac: 0 = topo da água; 1 = fundo do tanque (referência do centro do bloco)

    function calcBase() {
      var m = MATERIAIS[matKey], f = FLUIDOS[flKey];
      var V = parseFloat(sVol.value) / 1000; // L -> m³
      var P = m.rho * V * G;
      var Emax = f.rho * V * G;
      var fracEq = Math.min(1, m.rho / f.rho);
      var Eeq = f.rho * (V * fracEq) * G;
      var Pap = Math.max(0, P - Emax);
      var reg = Math.abs(m.rho - f.rho) < 5 ? 'INDIFERENTE' : (m.rho < f.rho ? 'FLUTUA' : 'AFUNDA');
      return { m: m, f: f, V: V, P: P, Emax: Emax, fracEq: fracEq, Eeq: Eeq, Pap: Pap, reg: reg };
    }

    function targetY() {
      var b = calcBase();
      if (b.m.rho < b.f.rho) return 0.10 + (b.fracEq - 0.5) * 0.25;
      if (Math.abs(b.m.rho - b.f.rho) < 5) return 0.52;
      return 0.88;
    }

    function desenhar() {
      var b = calcBase();
      var esc = (modo === 'desafio' && !revelar);

      // Cálculo instantâneo da fração submersa a partir de yFrac
      var tankH = 226, blockH = 74;
      var surfY = 104;
      var blockCenterY = surfY + yFrac * tankH;
      var blockTop = blockCenterY - blockH / 2;
      var blockBot = blockCenterY + blockH / 2;
      var subH = Math.max(0, Math.min(blockH, blockBot - surfY));
      var fracInst = subH / blockH;
      var Eins = b.f.rho * (b.V * fracInst) * G;
      var PapInst = Math.max(0, b.P - Eins);

      byId('m7t-vol-lbl').textContent = fmt(b.V * 1000, 1) + ' L (' + fmt(b.V, 3) + ' m³)';
      byId('m7t-status-lbl').textContent = b.reg === 'FLUTUA' ? 'Flutua (E = P no equilíbrio)' : (b.reg === 'AFUNDA' ? 'Afunda (N = P − E)' : 'Equilíbrio indiferente');
      byId('m7t-out-p').textContent = fmt(b.P, 1) + ' N';
      byId('m7t-out-e').textContent = esc ? '?' : (fmt(Eins, 1) + ' N');
      byId('m7t-out-pap').textContent = esc ? '?' : (fmt(PapInst, 1) + ' N');
      byId('m7t-out-sub').textContent = esc ? '?' : (fmt(fracInst * 100, 1) + '%');
      byId('m7t-out-reg').textContent = esc ? '?' : b.reg;

      var c = setupHiDPI(cv), ctx = c.ctx, w = c.w, h = c.h;
      ctx.fillStyle = COR.bg; ctx.fillRect(0, 0, w, h);

      var tw = Math.min(340, Math.round(w * 0.48));
      var tx = Math.round(w * 0.34 - tw / 2);
      tx = Math.max(46, tx);
      var botY = surfY + tankH;

      // Suporte e dinamômetro (preso se afunda ou em repouso acima)
      var cx = tx + tw / 2;
      ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = COR.pri; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.roundRect(cx - 40, 14, 80, 32, 8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = COR.pri; ctx.font = '800 11.5px monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(esc ? 'Dinam.: ?' : ('P_ap ' + fmt(PapInst, 1) + 'N'), cx, 30);

      // Fio elástico do dinamômetro até o bloco
      ctx.save(); ctx.strokeStyle = '#64748B'; ctx.lineWidth = 1.8; ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.moveTo(cx, 46); ctx.lineTo(cx, blockTop); ctx.stroke(); ctx.restore();

      // Líquido no tanque
      ctx.fillStyle = b.f.fill;
      ctx.fillRect(tx + 2, surfY, tw - 4, tankH - 2);
      ctx.strokeStyle = b.f.top; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(tx + 2, surfY); ctx.lineTo(tx + tw - 2, surfY); ctx.stroke();

      // Bloco
      var bw = 104;
      ctx.fillStyle = b.m.fill; ctx.strokeStyle = b.m.stroke; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.roundRect(cx - bw / 2, blockTop, bw, blockH, 8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#0F172A'; ctx.font = '800 12px -apple-system, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(b.m.nome, cx, blockCenterY - 8);
      ctx.font = '700 10.5px -apple-system, sans-serif';
      ctx.fillText(fmt(b.m.rho, 0) + ' kg/m³', cx, blockCenterY + 10);

      // Paredes do tanque
      ctx.strokeStyle = COR.pri; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(tx, surfY - 26); ctx.lineTo(tx, botY); ctx.lineTo(tx + tw, botY); ctx.lineTo(tx + tw, surfY - 26); ctx.stroke();

      // Setas proporcionais P (vermelho) e E (verde)
      var fScale = 86 / Math.max(b.P, b.Emax, 1);
      var pLen = Math.max(16, Math.min(92, b.P * fScale));
      var eLen = Math.max(0, Math.min(92, Eins * fScale));
      seta(ctx, cx - 22, blockCenterY, cx - 22, blockCenterY + pLen, COR.red, 3.2, 'P', -14, 0);
      if (eLen > 4) seta(ctx, cx + 22, blockCenterY, cx + 22, blockCenterY - eLen, COR.green, 3.4, esc ? 'E?' : 'E', 16, 0);

      // Painel lateral de comparação de densidades
      var px = tx + tw + 36, pw = Math.max(190, w - px - 24);
      if (pw > 150) {
        ctx.fillStyle = '#F8FAFC'; ctx.strokeStyle = '#E2E8F0'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.roundRect(px, 68, pw, 238, 12); ctx.fill(); ctx.stroke();

        ctx.fillStyle = COR.pri; ctx.font = '800 13px -apple-system, sans-serif'; ctx.textAlign = 'left';
        ctx.fillText('Balanço de Forças & Densidades', px + 16, 94);

        function bar(y, lbl, val, maxVal, cor) {
          var f = Math.min(1, val / Math.max(maxVal, 1));
          ctx.fillStyle = COR.text; ctx.font = '700 11px -apple-system, sans-serif'; ctx.textAlign = 'left';
          ctx.fillText(lbl, px + 16, y);
          ctx.textAlign = 'right'; ctx.fillStyle = cor;
          ctx.fillText(val === null ? '?' : val.lbl, px + pw - 16, y);
          ctx.fillStyle = '#E2E8F0'; ctx.beginPath(); ctx.roundRect(px + 16, y + 8, pw - 32, 16, 6); ctx.fill();
          if (val !== null) { ctx.fillStyle = cor; ctx.beginPath(); ctx.roundRect(px + 16, y + 8, Math.max(6, (pw - 32) * f), 16, 6); ctx.fill(); }
        }
        var maxF = Math.max(b.P, b.Emax, 1);
        var maxR = Math.max(b.m.rho, b.f.rho, 1);
        ctx.fillStyle = COR.muted; ctx.font = '700 10.5px -apple-system, sans-serif';
        bar(124, 'Peso P', { v: b.P, lbl: fmt(b.P, 1) + ' N' }, maxF, COR.red);
        bar(168, 'Empuxo E', esc ? null : { v: Eins, lbl: fmt(Eins, 1) + ' N' }, maxF, COR.green);
        bar(212, 'ρ corpo', { v: b.m.rho, lbl: fmt(b.m.rho, 0) }, maxR, '#475569');
        bar(256, 'ρ fluido', { v: b.f.rho, lbl: fmt(b.f.rho, 0) }, maxR, b.f.top);
      }

      if (window.CFIS && window.CFIS.desenharMarcaDagua) window.CFIS.desenharMarcaDagua(ctx, w, h);
    }

    function step(ts) {
      if (!animating) return;
      if (!lastTs) lastTs = ts;
      var dt = Math.min(0.04, (ts - lastTs) / 1000); lastTs = ts;
      var target = targetY();
      var k = 14, damp = 4.6;
      var acc = k * (target - yFrac) - damp * vy;
      vy += acc * dt;
      yFrac += vy * dt;
      if (yFrac > 0.88) { yFrac = 0.88; vy = 0; }
      if (yFrac < -0.25) { yFrac = -0.25; vy = 0; }
      desenhar();
      if (Math.abs(target - yFrac) < 0.002 && Math.abs(vy) < 0.002) {
        yFrac = target; vy = 0; animating = false; desenhar();
      } else {
        raf = requestAnimationFrame(step);
      }
    }

    function soltar() {
      animating = true; lastTs = 0; if (raf) cancelAnimationFrame(raf); raf = requestAnimationFrame(step);
    }

    function novoDesafio() {
      revelar = false; chute.value = ''; fb.textContent = '';
      var mats = ['madeira', 'gelo', 'plastico', 'aluminio', 'ferro'];
      var fls = ['oleo', 'agua', 'salgada', 'mercurio'];
      matKey = mats[Math.floor(Math.random() * mats.length)];
      flKey = fls[Math.floor(Math.random() * fls.length)];
      sVol.value = [4, 5, 8, 10, 12][Math.floor(Math.random() * 5)];
      document.querySelectorAll('[data-m7t-mat]').forEach(function (x) { x.classList.toggle('ativo', x.getAttribute('data-m7t-mat') === matKey); });
      document.querySelectorAll('[data-m7t-fl]').forEach(function (x) { x.classList.toggle('ativo', x.getAttribute('data-m7t-fl') === flKey); });
      yFrac = targetY();
      var b = calcBase();
      dTxt.innerHTML = 'Bloco de <strong>' + b.m.nome + '</strong> ($V=' + (b.V * 1000) + '\\,\\text{L}$) em equilíbrio em <strong>' + b.f.nome + '</strong> ($\\rho_f=' + b.f.rho + '$). Qual é $E$ (N)?';
      rM(dTxt);
      desenhar();
    }

    document.querySelectorAll('[data-m7t-mat]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        matKey = btn.getAttribute('data-m7t-mat');
        document.querySelectorAll('[data-m7t-mat]').forEach(function (x) { x.classList.toggle('ativo', x === btn); });
        if (modo === 'desafio') novoDesafio(); else soltar();
      });
    });
    document.querySelectorAll('[data-m7t-fl]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        flKey = btn.getAttribute('data-m7t-fl');
        document.querySelectorAll('[data-m7t-fl]').forEach(function (x) { x.classList.toggle('ativo', x === btn); });
        if (modo === 'desafio') novoDesafio(); else soltar();
      });
    });
    document.querySelectorAll('[data-m7t-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        modo = btn.getAttribute('data-m7t-mode');
        document.querySelectorAll('[data-m7t-mode]').forEach(function (x) { x.classList.toggle('ativo', x === btn); });
        dBox.style.display = modo === 'desafio' ? '' : 'none';
        byId('m7t-sliders').style.display = modo === 'desafio' ? 'none' : '';
        if (modo === 'desafio') novoDesafio(); else { revelar = true; desenhar(); }
      });
    });

    btnPlay.addEventListener('click', function () { yFrac = -0.18; vy = 0; soltar(); });
    btnReset.addEventListener('click', function () { animating = false; if (raf) cancelAnimationFrame(raf); yFrac = -0.18; vy = 0; desenhar(); });
    btnExp.addEventListener('click', function () { exportarPNG(cv, 'cfis2-m7-tanque-empuxo'); });
    sVol.addEventListener('input', desenhar);
    byId('btn-m7t-novo').addEventListener('click', novoDesafio);
    byId('btn-m7t-check').addEventListener('click', function () {
      var val = parseFloat(chute.value), b = calcBase();
      if (!isFinite(val)) { fb.textContent = 'Digite um valor em N.'; fb.style.color = COR.red; return; }
      revelar = true;
      var ok = Math.abs(val - b.Eeq) <= Math.max(1.5, b.Eeq * 0.04);
      fb.style.color = ok ? COR.green : COR.red;
      fb.textContent = (ok ? '✓ Excelente! ' : 'Confira o caso (flutua vs afunda): ') + 'E = ' + fmt(b.Eeq, 1) + ' N (' + b.reg + ').';
      desenhar();
    });

    yFrac = targetY();
    window.addEventListener('resize', desenhar);
    desenhar();
  }

  /* ==================== BANCADA 2: ICEBERG / NAVIO / SUBMARINO ==================== */
  function initLabIceberg() {
    var cv = byId('cv-m7-iceberg');
    if (!cv) return;
    var sRc = byId('m7i-rc'), sRf = byId('m7i-rf');
    var btnPlay = byId('btn-m7i-play'), btnExp = byId('btn-m7i-exp');
    var dBox = byId('m7i-desafio-box'), dTxt = byId('m7i-desafio-txt'), chute = byId('m7i-chute'), fb = byId('m7i-feedback');
    var obj = 'iceberg', modo = 'explorar', revelar = false, bob = 0, raf = null, t0 = 0;

    function getP() {
      var rc = parseFloat(sRc.value), rf = parseFloat(sRf.value);
      var raz = rc / rf;
      var sub = Math.min(1, raz);
      var sit = raz > 1.005 ? 'AFUNDA' : (raz < 0.995 ? 'FLUTUA' : 'INDIFERENTE');
      return { rc: rc, rf: rf, raz: raz, subPct: sub * 100, emePct: (1 - sub) * 100, sit: sit };
    }

    function desenhar() {
      var p = getP();
      var esc = (modo === 'desafio' && !revelar);

      byId('m7i-rc-lbl').textContent = fmt(p.rc, 0) + ' kg/m³';
      byId('m7i-rf-lbl').textContent = fmt(p.rf, 0) + ' kg/m³';
      byId('m7i-out-raz').textContent = esc ? '?' : fmt(p.raz, 3);
      byId('m7i-out-sub').textContent = esc ? '?' : (fmt(p.subPct, 1) + '%');
      byId('m7i-out-eme').textContent = esc ? '?' : (fmt(p.emePct, 1) + '%');
      byId('m7i-out-sit').textContent = esc ? '?' : p.sit;

      var c = setupHiDPI(cv), ctx = c.ctx, w = c.w, h = c.h;
      ctx.fillStyle = '#EFF6FF'; ctx.fillRect(0, 0, w, h);

      var waterY = 148;
      var cx = w / 2;
      var bodyH = 148;
      var sinkExtra = p.raz > 1 ? Math.min(58, (p.raz - 1) * 190) : 0;
      var waveOff = Math.sin(bob * 6) * 5 * bob;
      var bodyTop = waterY - bodyH * (1 - Math.min(1, p.raz)) + sinkExtra + waveOff;

      // Corpo selecionado (Iceberg, Navio ou Submarino)
      ctx.save();
      if (obj === 'iceberg') {
        ctx.fillStyle = '#F8FAFC'; ctx.strokeStyle = COR.pri; ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(cx - 56, bodyTop + 34); ctx.lineTo(cx - 18, bodyTop); ctx.lineTo(cx + 38, bodyTop + 18);
        ctx.lineTo(cx + 88, bodyTop + 72); ctx.lineTo(cx + 58, bodyTop + bodyH); ctx.lineTo(cx - 46, bodyTop + bodyH - 8);
        ctx.lineTo(cx - 86, bodyTop + 88); ctx.closePath(); ctx.fill(); ctx.stroke();
      } else if (obj === 'navio') {
        ctx.fillStyle = '#64748B'; ctx.strokeStyle = '#1E293B'; ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(cx - 120, bodyTop + 34); ctx.lineTo(cx + 120, bodyTop + 34);
        ctx.lineTo(cx + 88, bodyTop + bodyH); ctx.lineTo(cx - 88, bodyTop + bodyH); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#1E293B'; ctx.lineWidth = 2;
        ctx.fillRect(cx - 52, bodyTop, 104, 34); ctx.strokeRect(cx - 52, bodyTop, 104, 34);
        ctx.fillStyle = COR.amber; ctx.fillRect(cx - 12, bodyTop - 22, 24, 22);
      } else {
        ctx.fillStyle = '#334155'; ctx.strokeStyle = '#0F172A'; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.roundRect(cx - 115, bodyTop + 36, 230, bodyH - 42, 48); ctx.fill(); ctx.stroke();
        ctx.fillRect(cx - 26, bodyTop + 2, 52, 36); ctx.strokeRect(cx - 26, bodyTop + 2, 52, 36);
        // Tanques de lastro proporcionais a ρ_ef
        var fillLastro = Math.max(0.08, Math.min(1, (p.rc - 250) / 1050));
        ctx.fillStyle = '#1E293B'; ctx.fillRect(cx - 72, bodyTop + 66, 56, 42); ctx.fillRect(cx + 16, bodyTop + 66, 56, 42);
        ctx.fillStyle = '#60A5FA';
        ctx.fillRect(cx - 72, bodyTop + 66 + 42 * (1 - fillLastro), 56, 42 * fillLastro);
        ctx.fillRect(cx + 16, bodyTop + 66 + 42 * (1 - fillLastro), 56, 42 * fillLastro);
      }
      ctx.restore();

      // Água translúcida por cima da parte submersa
      ctx.fillStyle = 'rgba(37, 99, 235, 0.36)';
      ctx.fillRect(0, waterY, w, h - waterY);
      ctx.strokeStyle = '#1D4ED8'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(0, waterY); ctx.lineTo(w, waterY); ctx.stroke();

      // Rótulo da linha d'água e cotas
      ctx.fillStyle = '#1E3A8A'; ctx.font = '800 12px -apple-system, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText('Linha d\'água (ρ_f = ' + fmt(p.rf, 0) + ' kg/m³)', 20, waterY - 12);
      ctx.fillStyle = '#0F172A'; ctx.textAlign = 'right';
      ctx.fillText(esc ? 'Submerso: ?' : ('Submerso: ' + fmt(p.subPct, 1) + '%  •  Emerso: ' + fmt(p.emePct, 1) + '%'), w - 20, waterY - 12);

      // Faixa inferior de status
      ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#C2CFE6'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(cx - 190, h - 46, 380, 32, 8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = p.sit === 'AFUNDA' ? COR.red : (p.sit === 'INDIFERENTE' ? COR.amber : COR.green);
      ctx.font = '800 12px -apple-system, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(esc ? 'V_sub / V = ρ_ef / ρ_f' : ('ρ_ef = ' + fmt(p.rc, 0) + '  |  ρ_f = ' + fmt(p.rf, 0) + '  →  ' + p.sit), cx, h - 30);

      if (window.CFIS && window.CFIS.desenharMarcaDagua) window.CFIS.desenharMarcaDagua(ctx, w, h);
    }

    function anim(ts) {
      if (!t0) t0 = ts;
      var el = (ts - t0) / 1000;
      bob = Math.max(0, 1 - el / 1.4);
      desenhar();
      if (bob > 0.01) raf = requestAnimationFrame(anim); else bob = 0;
    }

    function novoDesafio() {
      revelar = false; chute.value = ''; fb.textContent = '';
      var rc = [400, 600, 750, 820, 917][Math.floor(Math.random() * 5)];
      var rf = [1000, 1025][Math.floor(Math.random() * 2)];
      sRc.value = rc; sRf.value = rf;
      dTxt.innerHTML = 'Objeto com $\\rho_{\\text{ef}}=' + rc + '\\,\\text{kg/m}^3$ em fluido $\\rho_f=' + rf + '\\,\\text{kg/m}^3$. Qual % fica <strong>submerso</strong>?';
      rM(dTxt);
      desenhar();
    }

    document.querySelectorAll('[data-m7i-obj]').forEach(function (b) {
      b.addEventListener('click', function () {
        obj = b.getAttribute('data-m7i-obj');
        document.querySelectorAll('[data-m7i-obj]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        if (obj === 'iceberg') { sRc.value = 917; sRf.value = 1025; }
        else if (obj === 'navio') { sRc.value = 480; sRf.value = 1025; }
        else { sRc.value = 1025; sRf.value = 1025; }
        t0 = 0; if (raf) cancelAnimationFrame(raf); raf = requestAnimationFrame(anim);
      });
    });
    document.querySelectorAll('[data-m7i-mode]').forEach(function (b) {
      b.addEventListener('click', function () {
        modo = b.getAttribute('data-m7i-mode');
        document.querySelectorAll('[data-m7i-mode]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        dBox.style.display = modo === 'desafio' ? '' : 'none';
        byId('m7i-sliders').style.display = modo === 'desafio' ? 'none' : '';
        if (modo === 'desafio') novoDesafio(); else { revelar = true; desenhar(); }
      });
    });
    btnPlay.addEventListener('click', function () { t0 = 0; if (raf) cancelAnimationFrame(raf); raf = requestAnimationFrame(anim); });
    btnExp.addEventListener('click', function () { exportarPNG(cv, 'cfis2-m7-iceberg-navio-sub'); });
    [sRc, sRf].forEach(function (el) { el.addEventListener('input', desenhar); });
    byId('btn-m7i-novo').addEventListener('click', novoDesafio);
    byId('btn-m7i-check').addEventListener('click', function () {
      var val = parseFloat(chute.value), p = getP();
      if (!isFinite(val)) { fb.textContent = 'Digite um percentual.'; fb.style.color = COR.red; return; }
      revelar = true;
      var ok = Math.abs(val - p.subPct) <= 2.0;
      fb.style.color = ok ? COR.green : COR.red;
      fb.textContent = (ok ? '✓ Perfeito! ' : 'Quase! ') + 'V_sub/V = ' + p.rc + '/' + p.rf + ' = ' + fmt(p.subPct, 1) + '%.';
      desenhar();
    });
    window.addEventListener('resize', desenhar);
    desenhar();
  }

  /* ==================== BANCADA 3: BALANÇA HIDROSTÁTICA (COROA) ==================== */
  function initLabCoroa() {
    var cv = byId('cv-m7-coroa');
    if (!cv) return;
    var sM = byId('m7c-m');
    var btnSub = byId('btn-m7c-mergulhar'), btnExp = byId('btn-m7c-exp');
    var matKey = 'aluminio', submerso = false, prog = 0, raf = null, lastTs = 0, verdict = '';

    function getP() {
      var m = parseFloat(sM.value);
      var mat = MATERIAIS[matKey];
      var V = m / mat.rho;
      var P = m * G;
      var E = 1000 * V * G;
      var Pap = P - E;
      return { m: m, mat: mat, V: V, P: P, E: E, Pap: Pap, Ecur: E * prog, PapCur: P - E * prog };
    }

    function desenhar() {
      var p = getP();
      byId('m7c-m-lbl').textContent = fmt(p.m, 2) + ' kg';
      byId('m7c-out-p').textContent = fmt(p.P, 2) + ' N';
      byId('m7c-out-pap').textContent = fmt(p.PapCur, 2) + ' N';
      byId('m7c-out-e').textContent = fmt(p.Ecur, 2) + ' N';
      byId('m7c-out-rho').textContent = prog > 0.9 ? fmt(p.mat.rho, 0) : 'mergulhe!';

      var c = setupHiDPI(cv), ctx = c.ctx, w = c.w, h = c.h;
      ctx.fillStyle = COR.bg; ctx.fillRect(0, 0, w, h);

      var cx = Math.round(w * 0.34);
      // Dinamômetro fixo no topo
      ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = COR.pri; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.roundRect(cx - 54, 18, 108, 42, 10); ctx.fill(); ctx.stroke();
      ctx.fillStyle = COR.pri; ctx.font = '800 13px monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(fmt(p.PapCur, 2) + ' N', cx, 39);

      // Tanque de água
      var surfY = 178, tw = 196, th = 152, tx = cx - tw / 2;
      ctx.fillStyle = 'rgba(59, 130, 246, 0.34)';
      ctx.fillRect(tx + 2, surfY, tw - 4, th - 2);
      ctx.strokeStyle = '#2563EB'; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(tx + 2, surfY); ctx.lineTo(tx + tw - 2, surfY); ctx.stroke();
      ctx.strokeStyle = COR.pri; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(tx, surfY - 18); ctx.lineTo(tx, surfY + th); ctx.lineTo(tx + tw, surfY + th); ctx.lineTo(tx + tw, surfY - 18); ctx.stroke();

      // Fio e amostra
      var objY = 104 + prog * 130;
      ctx.strokeStyle = '#475569'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(cx, 60); ctx.lineTo(cx, objY); ctx.stroke();
      ctx.fillStyle = p.mat.fill; ctx.strokeStyle = p.mat.stroke; ctx.lineWidth = 2.6;
      if (matKey === 'misterio' || matKey === 'ouro') {
        ctx.beginPath();
        ctx.moveTo(cx - 32, objY + 38); ctx.lineTo(cx - 36, objY + 4); ctx.lineTo(cx - 14, objY + 20);
        ctx.lineTo(cx, objY); ctx.lineTo(cx + 14, objY + 20); ctx.lineTo(cx + 36, objY + 4);
        ctx.lineTo(cx + 32, objY + 38); ctx.closePath(); ctx.fill(); ctx.stroke();
      } else {
        ctx.beginPath(); ctx.roundRect(cx - 34, objY, 68, 46, 8); ctx.fill(); ctx.stroke();
      }

      // Painel explicativo à direita
      var px = Math.round(w * 0.54), pw = w - px - 24;
      if (pw > 160) {
        ctx.fillStyle = '#F8FAFC'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.roundRect(px, 44, pw, 272, 12); ctx.fill(); ctx.stroke();
        ctx.fillStyle = COR.pri; ctx.font = '800 13.5px -apple-system, sans-serif'; ctx.textAlign = 'left';
        ctx.fillText('Método de Arquimedes', px + 18, 72);
        ctx.fillStyle = COR.text; ctx.font = '600 12px -apple-system, sans-serif';
        ctx.fillText('Amostra: ' + p.mat.nome, px + 18, 104);
        ctx.fillText('P (no ar) = ' + fmt(p.P, 2) + ' N', px + 18, 132);
        ctx.fillText('P_ap (água) = ' + fmt(p.PapCur, 2) + ' N', px + 18, 158);
        ctx.fillText('E = P − P_ap = ' + fmt(p.Ecur, 2) + ' N', px + 18, 184);
        ctx.fillStyle = '#EEF2F9';
        ctx.beginPath(); ctx.roundRect(px + 16, 206, pw - 32, 46, 8); ctx.fill();
        ctx.fillStyle = COR.pri; ctx.font = '800 12px monospace'; ctx.textAlign = 'center';
        ctx.fillText(prog > 0.9 ? ('ρ = ' + fmt(p.mat.rho, 0) + ' kg/m³') : 'ρ = 1000 · P / (P − P_ap)', px + pw / 2, 229);
        if (verdict) {
          ctx.fillStyle = verdict.indexOf('✓') === 0 ? COR.green : COR.red;
          ctx.font = '800 11.5px -apple-system, sans-serif';
          ctx.fillText(verdict, px + pw / 2, 282);
        }
      }

      if (window.CFIS && window.CFIS.desenharMarcaDagua) window.CFIS.desenharMarcaDagua(ctx, w, h);
    }

    function step(ts) {
      if (!lastTs) lastTs = ts;
      var dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
      var tgt = submerso ? 1 : 0;
      prog += (tgt - prog) * Math.min(1, dt * 6);
      if (Math.abs(tgt - prog) < 0.004) { prog = tgt; desenhar(); return; }
      desenhar();
      raf = requestAnimationFrame(step);
    }

    document.querySelectorAll('[data-m7c-mat]').forEach(function (b) {
      b.addEventListener('click', function () {
        matKey = b.getAttribute('data-m7c-mat'); verdict = '';
        document.querySelectorAll('[data-m7c-mat]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        desenhar();
      });
    });
    document.querySelectorAll('[data-m7c-palpite]').forEach(function (b) {
      b.addEventListener('click', function () {
        var pal = b.getAttribute('data-m7c-palpite');
        if (matKey !== 'misterio') { byId('m7c-res-lbl').textContent = 'Selecione "Coroa Misteriosa?"'; return; }
        verdict = (pal === 'liga') ? '✓ Correto! ρ = 12 800 ≠ 19 300 (liga!)' : '✗ Falso ouro! ρ = 12 800 < 19 300';
        byId('m7c-res-lbl').textContent = verdict;
        desenhar();
      });
    });
    btnSub.addEventListener('click', function () {
      submerso = !submerso; lastTs = 0; if (raf) cancelAnimationFrame(raf); raf = requestAnimationFrame(step);
    });
    btnExp.addEventListener('click', function () { exportarPNG(cv, 'cfis2-m7-balanca-arquimedes'); });
    sM.addEventListener('input', desenhar);
    window.addEventListener('resize', desenhar);
    desenhar();
  }

  document.addEventListener('DOMContentLoaded', function () {
    initConceitoM7();
    if (window.CFIS && typeof window.CFIS.iniciarExemploDesafio === 'function') {
      window.CFIS.iniciarExemploDesafio(EXDES_M7);
    }
    document.querySelectorAll('[data-lab-guia]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-lab-guia');
        if (window.CFIS && typeof window.CFIS.abrirGuiaBancada === 'function' && GUIAS_M7[id]) {
          window.CFIS.abrirGuiaBancada(GUIAS_M7[id]);
        }
      });
    });
    initTabsLab();
    initLabTanque();
    initLabIceberg();
    initLabCoroa();
  });
})();
