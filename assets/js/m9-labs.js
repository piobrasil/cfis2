/* =========================================================================
   CFIS II — Módulo M9 • Conceito Interativo, ExDes (5 pares/tópico) e
   2 Laboratórios Virtuais HiDPI Animados: Escalas Sincronizadas & Condução (Fourier)
   Marca d'água obrigatória: CFIS.desenharMarcaDagua(ctx, w, h)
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
    redSoft: 'rgba(185, 28, 28, 0.20)',
    text: '#1E293B',
    muted: '#64748B',
    grid: '#E2E8F0',
    axis: '#334155',
    bg: '#FFFFFF'
  };

  function byId(id) { return document.getElementById(id); }
  function rM(el) { if (el && window.CFIS && window.CFIS.renderizarMath) window.CFIS.renderizarMath(el); }
  function fmt(n, c) { return window.CFIS ? window.CFIS.fmtBr(n, c) : Number(n).toFixed(c || 1); }

  function setupHiDPI(canvas) {
    var rect = canvas.getBoundingClientRect();
    var w = Math.max(320, Math.round(rect.width || 720));
    var h = Math.max(260, Math.round(rect.height || 375));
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

  function initConceitoM9() {
    var st = { leizero: 0, term: 0, esc: 0, prop: 0 };
    var map = {
      'm9-leizero': function () {
        st.leizero = (st.leizero + 1) % 3;
        stepG('m9-leizero', st.leizero, true);
        var info = [
          { l: '1. Corpos $A$ (quente) e $B$ (termômetro): trocam calor até $T_A = T_B$', i: 'Contato A–B (1/3)' },
          { l: '2. $B$ e $C$ em contato: atingem equilíbrio com $T_B = T_C$', i: 'Contato B–C (2/3)' },
          { l: '3. <strong>Lei Zero:</strong> $T_A = T_C$ (equilíbrio térmico transitivo!)', i: 'Lei Zero (3/3)' }
        ];
        byId('ltx-m9-leizero').innerHTML = info[st.leizero].l;
        byId('ind-m9-leizero').textContent = info[st.leizero].i;
        rM(byId('ltx-m9-leizero'));
      },
      'm9-term': function () {
        st.term = (st.term + 1) % 3;
        var merc = byId('m9-t-merc');
        var yT = st.term === 0 ? 142 : (st.term === 1 ? 94 : 46);
        if (merc) { merc.setAttribute('y', yT); merc.setAttribute('height', 166 - yT); }
        var info = [
          { l: '1. Ponto de fusão ($0\\,\\text{°C}$): altura $X_1 = 4\\,\\text{cm}$', i: 'Fusão (1/3)' },
          { l: '2. Intermediário ($T = 50\\,\\text{°C}$): $X = 14\\,\\text{cm}$ (linear!)', i: 'Interpolação (2/3)' },
          { l: '3. Ponto de ebulição ($100\\,\\text{°C}$): altura $X_2 = 24\\,\\text{cm}$', i: 'Ebulição (3/3)' }
        ];
        byId('ltx-m9-term').innerHTML = info[st.term].l;
        byId('ind-m9-term').textContent = info[st.term].i;
        rM(byId('ltx-m9-term'));
      },
      'm9-esc': function () {
        st.esc = (st.esc + 1) % 3;
        stepG('m9-esc', st.esc, false);
        var info = [
          { l: 'Zero absoluto: $-273{,}15\\,\\text{°C} = -459{,}67\\,\\text{°F} = 0\\,\\text{K}$', i: 'Zero abs. (1/3)' },
          { l: 'Fusão do gelo ($1\\,\\text{atm}$): $0\\,\\text{°C} = 32\\,\\text{°F} = 273{,}15\\,\\text{K}$', i: 'Fusão (2/3)' },
          { l: 'Ebulição ($1\\,\\text{atm}$): $100\\,\\text{°C} = 212\\,\\text{°F} = 373{,}15\\,\\text{K}$', i: 'Ebulição (3/3)' }
        ];
        byId('ltx-m9-esc').innerHTML = info[st.esc].l;
        byId('ind-m9-esc').textContent = info[st.esc].i;
        rM(byId('ltx-m9-esc'));
      },
      'm9-prop': function () {
        st.prop = (st.prop + 1) % 3;
        stepG('m9-prop', st.prop, false);
        var info = [
          { l: 'Condução (Fourier): $\\Phi = \\dfrac{k A \\Delta T}{L}$ — contato direto em sólidos', i: 'Condução (1/3)' },
          { l: 'Convecção: fluido quente sobe e fluido frio desce (diferença de densidade)', i: 'Convecção (2/3)' },
          { l: 'Irradiação: ondas eletromagnéticas — <strong>única</strong> que atravessa o vácuo!', i: 'Irradiação (3/3)' }
        ];
        byId('ltx-m9-prop').innerHTML = info[st.prop].l;
        byId('ind-m9-prop').textContent = info[st.prop].i;
        rM(byId('ltx-m9-prop'));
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

  /* ==================== BARALHOS EXEMPLO RESOLVIDO / DESAFIO (5 pares/tópico) ==================== */
  var EXDES_M9 = {
    'm9-t1': [
      {
        ex: 'Um café quente a $80\\,\\text{°C}$ perde calor para a sala a $25\\,\\text{°C}$ até que ambos cheguem a $25\\,\\text{°C}$.',
        ch: 'Nessa situação final, o fluxo líquido de calor entre o café e o ar é positivo, negativo ou zero?',
        re: '<strong>Zero!</strong> Atingiram o <em>equilíbrio térmico</em> ($T_{\\text{café}} = T_{\\text{sala}}$).'
      },
      {
        ex: 'Dois objetos no mesmo cômodo (metal e madeira) têm a mesma temperatura, mas o metal parece mais frio.',
        ch: 'Por que sentimos frio diferente ao encostar neles?',
        re: 'Porque o metal conduz calor da nossa mão muito mais depressa ($k_{\\text{metal}} \\gg k_{\\text{madeira}}$)!'
      },
      {
        ex: 'Calor é energia <strong>em trânsito</strong>; o corpo em si armazena energia interna.',
        ch: 'Um bloco de gelo a $0\\,\\text{°C}$ pode fornecer calor a outro corpo?',
        re: '<strong>Sim!</strong> Basta colocá-lo em contato com algo mais frio (ex.: nitrogênio líquido a $-196\\,\\text{°C}$).'
      },
      {
        ex: 'Pela Lei Zero: se $A$ está em equilíbrio com o termômetro $B$, e $B$ com $C$, então $T_A = T_C$.',
        ch: 'Que propriedade matemática é expressa pela Lei Zero?',
        re: 'A <strong>transitividade</strong> do equilíbrio térmico.'
      },
      {
        ex: 'Ao agitar vigorosamente um líquido em garrafa isolada, sua temperatura sobe porque o trabalho vira agitação molecular.',
        ch: 'Se a temperatura média aumenta, o que ocorre com a energia cinética média das moléculas?',
        re: 'Ela <strong>aumenta</strong> proporcionalmente à temperatura absoluta ($T$ em K)!'
      }
    ],
    'm9-t2': [
      {
        ex: 'Termômetro de coluna: $4\\,\\text{cm}$ a $0\\,\\text{°C}$ e $24\\,\\text{cm}$ a $100\\,\\text{°C}$ → cada $1\\,\\text{cm}$ equivale a $5\\,\\text{°C}$.',
        ch: 'Que temperatura corresponde a uma coluna de $10\\,\\text{cm}$?',
        re: '$T = (10 - 4) \\times 5 = \\mathbf{30\\,\\text{°C}}$.'
      },
      {
        ex: 'No termômetro digital PT100, a propriedade termométrica é a <strong>resistência elétrica</strong> da platina.',
        ch: 'Qual propriedade é usada em um termômetro de testa infravermelho?',
        re: 'A <strong>radiação eletromagnética</strong> (intensidade/espectro infravermelho) emitida pela pele.'
      },
      {
        ex: 'Para calibrar uma escala linear arbitrária bastam <strong>dois pontos fixos</strong> reproduzíveis.',
        ch: 'Por que a água sob $1\\,\\text{atm}$ é usada como referência tradicional?',
        re: 'Porque seus pontos de fusão e ebulição são fáceis de reproduzir com boa precisão em laboratório.'
      },
      {
        ex: 'Se a pressão atmosférica cai (ex.: no topo de uma montanha), a água ferve abaixo de $100\\,\\text{°C}$.',
        ch: 'Isso muda o ponto de ebulição que calibra um termômetro?',
        re: '<strong>Sim!</strong> Por isso sempre especificamos pressão normal ($1\\,\\text{atm}$).'
      },
      {
        ex: 'Termopares são feitos de dois metais distintos soldados que geram tensão proporcional a $\\Delta T$ (Efeito Seebeck).',
        ch: 'Por que termopares são preferidos a termômetros de vidro em fornos industriais?',
        re: 'Suportam temperaturas altíssimas, respondem rápido e geram sinal elétrico direto para automação!'
      }
    ],
    'm9-t3': [
      {
        ex: 'Conversão $20\\,\\text{°C} \\to {^\\circ\\text{F}}$: $T_F = 1{,}8 \\times 20 + 32 = 68\\,\\text{°F}$.',
        ch: 'Converta $30\\,\\text{°C}$ para Fahrenheit.',
        re: '$T_F = 1{,}8 \\times 30 + 32 = \\mathbf{86\\,\\text{°F}}$.'
      },
      {
        ex: 'Conversão $25\\,\\text{°C} \\to \\text{K}$: $T_K = 25 + 273{,}15 = 298{,}15\\,\\text{K}$.',
        ch: 'Quanto vale $0\\,\\text{K}$ (zero absoluto) em $^\\circ\\text{C}$?',
        re: '$\\mathbf{-273{,}15\\,\\text{°C}}$ (aprox. $-273\\,\\text{°C}$).'
      },
      {
        ex: 'Variação $\\Delta T_C = 10\\,\\text{°C}$ equivale a $\\Delta T_K = 10\\,\\text{K}$ e $\\Delta T_F = 18\\,\\text{°F}$.',
        ch: 'Se um líquido esfria $25\\,\\text{°C}$, de quanto cai em Kelvin e em Fahrenheit?',
        re: 'Cai $\\mathbf{25\\,\\text{K}}$ e $1{,}8 \\times 25 = \\mathbf{45\\,\\text{°F}}$.'
      },
      {
        ex: 'O único valor numérico igual em Celsius e Fahrenheit é $-40^\\circ$.',
        ch: 'Existe algum valor numérico em que $T_C = T_K$?',
        re: '<strong>Não!</strong> As retas $T_K = T_C + 273{,}15$ são paralelas e nunca se cruzam.'
      },
      {
        ex: 'Febre de $104\\,\\text{°F}$: $T_C = \\frac{5}{9}(104 - 32) = \\frac{5}{9}(72) = 40\\,\\text{°C}$.',
        ch: 'A temperatura normal do corpo ($98{,}6\\,\\text{°F}$) equivale a quantos $^\\circ\\text{C}$?',
        re: '$\\frac{5}{9}(98{,}6 - 32) = \\frac{5}{9}(66{,}6) = \\mathbf{37\\,\\text{°C}}$.'
      }
    ],
    'm9-t4': [
      {
        ex: 'Janela de vidro ($k = 0{,}8$, $A = 1\\,\\text{m}^2$, $L = 0{,}004\\,\\text{m}$, $\\Delta T = 10\\,\\text{K}$): $\\Phi = 2.000\\,\\text{W}$.',
        ch: 'Se a espessura $L$ dobrar para $8\\,\\text{mm}$, qual será o novo fluxo $\\Phi$?',
        re: 'Cai pela metade: $\\mathbf{1.000\\,\\text{W}}$.'
      },
      {
        ex: 'Uma barra de cobre ($k = 400$) conduz calor $2\\times$ mais rápido que uma de alumínio ($k = 200$) idêntica.',
        ch: 'E quantas vezes mais rápido que uma placa de isopor ($k = 0{,}04$) de mesma geometria?',
        re: '$400 / 0{,}04 = \\mathbf{10.000}$ vezes mais rápido!'
      },
      {
        ex: 'A energia solar viaja $150$ milhões de km no vácuo até a Terra por <strong>irradiação</strong>.',
        ch: 'Por que a condução e a convecção não funcionam no espaço entre o Sol e a Terra?',
        re: 'Porque ambas precisam de um <strong>meio material</strong> (sólido ou fluido) para propagar calor.'
      },
      {
        ex: 'A brisa marítima diurna ocorre porque a areia aquece mais rápido que o mar, gerando correntes de ar.',
        ch: 'Qual mecanismo move o ar nessa brisa?',
        re: '<strong>Convecção natural</strong> (ar quente menos denso sobe sobre a areia; ar frio do mar ocupa seu lugar).'
      },
      {
        ex: 'Na garrafa térmica, o vácuo bloqueia condução e convecção; o espelhamento bloqueia irradiação.',
        ch: 'Por que casas em climas muito quentes são pintadas de branco?',
        re: 'Superfícies claras <strong>refletem</strong> grande parte da irradiação solar e absorvem menos calor.'
      }
    ]
  };

  /* ==================== GUIAS "ⓘ SOBRE" ==================== */
  var GUIAS_M9 = {
    escalas: {
      titulo: 'Termômetros Sincronizados (°C, °F, K)',
      subtitulo: 'Conversão ao vivo com arraste direto no termômetro e marcação dos pontos fixos',
      conceitos: [
        '<strong>Conversões:</strong> $T_F = 1{,}8\\,T_C + 32$ • $T_K = T_C + 273{,}15$.',
        '<strong>Variações:</strong> $\\Delta T_K = \\Delta T_C$ e $\\Delta T_F = 1{,}8\\,\\Delta T_C$ (sem somar 32 ou 273!).'
      ],
      passos: [
        { titulo: 'Ajuste a temperatura nas três escalas', subitens: ['Arraste diretamente sobre qualquer termômetro no gráfico ou use o slider inferior.'] },
        { titulo: 'Visite pontos fixos notáveis', subitens: ['Clique nos presets <em>Zero abs.</em>, <em>Fusão</em>, <em>Corporal</em>, <em>Ebulição</em> e <em>−40°</em>.'] },
        { titulo: 'Treine no modo <strong>Desafio</strong>', subitens: ['Pratique conversões diretas e variações $\\Delta T$ entre Celsius, Fahrenheit e Kelvin.'] }
      ],
      interacoes: [
        { nome: 'Arraste vertical', desc: 'Clique e arraste no canvas para subir ou descer as colunas simultaneamente.' },
        { nome: 'Diferença de escala', desc: 'Compare o espaçamento de 100 divisões (°C e K) contra 180 divisões (°F).' }
      ],
      dica: 'Em $-40^\\circ$, as colunas Celsius e Fahrenheit coincidem numericamente!'
    },
    conducao: {
      titulo: 'Condução Térmica — Lei de Fourier',
      subtitulo: 'Gradiente térmico colorido, escolha de materiais e fluxo Φ (W) animado',
      conceitos: [
        '<strong>Lei de Fourier:</strong> $\\Phi = \\dfrac{k \\cdot A \\cdot (T_1 - T_2)}{L}$ (em watts, $\\text{J/s}$).',
        '<strong>Resistência térmica:</strong> $R_{\\text{t}} = \\dfrac{L}{k A}$ (maior $L$ ou menor $k$ = melhor isolante).'
      ],
      passos: [
        { titulo: 'Compare condutores e isolantes', subitens: ['Alterne entre <em>Cobre</em>, <em>Alumínio</em>, <em>Vidro</em>, <em>Tijolo</em> e <em>Isopor</em>.'] },
        { titulo: 'Ajuste a geometria e o gradiente', subitens: ['Varie espessura $L$, área $A$ e temperaturas $T_1, T_2$ observando a velocidade do fluxo térmico animado.'] },
        { titulo: 'Calcule o fluxo no <strong>Desafio</strong>', subitens: ['Aplique a Lei de Fourier para obter $\\Phi$ em watts e valide.'] }
      ],
      interacoes: [
        { nome: 'Gradiente térmico real', desc: 'Cor linear do quente (vermelho) ao frio (azul) ao longo da espessura $L$.' },
        { nome: 'Setas animadas', desc: 'Densidade e rapidez proporcionais à magnitude do fluxo $\\Phi$ (em escala logarítmica suave).' }
      ],
      dica: 'O cobre conduz cerca de <strong>11.400 vezes</strong> mais calor que o isopor para a mesma geometria!'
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

  /* ==================== BANCADA 1: ESCALAS SINCRONIZADAS (°C, °F, K) ==================== */
  function initLabEscalas() {
    var cv = byId('cv-m9-escalas');
    if (!cv) return;
    var sTc = byId('m9e-tc');
    var btnExp = byId('btn-m9e-exp'), btnReset = byId('btn-m9e-reset');
    var desafioBox = byId('m9e-desafio-box'), desafioTxt = byId('m9e-desafio-txt'), chuteIn = byId('m9e-chute'), feedbackEl = byId('m9e-feedback');
    var modo = 'explorar', revelar = false, dragging = false;
    var desafio = { tipo: 'F', alvo: 77, desc: '' };

    // Faixa física visual: -273.15 °C (0 K) até 150 °C (423.15 K)
    var TMIN = -273.15, TMAX = 150;

    function conv(tc) {
      var tf = tc * 1.8 + 32;
      var tk = tc + 273.15;
      return { tc: tc, tf: tf, tk: tk };
    }

    function tempCor(tc) {
      var u = Math.max(0, Math.min(1, (tc - (-40)) / 140));
      var r = Math.round(37 + u * (185 - 37));
      var g = Math.round(99 - u * (99 - 28));
      var b = Math.round(235 - u * (235 - 28));
      return 'rgb(' + r + ',' + g + ',' + b + ')';
    }

    function geom(w, h) {
      return { topY: 56, botY: h - 72 };
    }

    function desenhar() {
      var tc = parseFloat(sTc.value);
      var v = conv(tc);
      var esconder = (modo === 'desafio' && !revelar);

      byId('m9e-tc-lbl').textContent = fmt(v.tc, 1) + ' °C';

      byId('m9e-out-tc').textContent = (esconder && desafio.tipo === 'C') ? '?' : (fmt(v.tc, 1) + ' °C');
      byId('m9e-out-tf').textContent = (esconder && desafio.tipo === 'F') ? '?' : (fmt(v.tf, 1) + ' °F');
      byId('m9e-out-tk').textContent = (esconder && desafio.tipo === 'K') ? '?' : (fmt(v.tk, 2) + ' K');
      var ref = tc <= -270 ? 'Zero absoluto' : (Math.abs(tc) < 0.6 ? 'Fusão do gelo' : (Math.abs(tc - 37) < 0.8 ? 'Corpo humano' : (Math.abs(tc - 100) < 0.6 ? 'Ebulição água' : (Math.abs(tc + 40) < 0.6 ? 'Coincidência °C=°F' : (tc < 0 ? 'Abaixo de 0 °C' : (tc > 100 ? 'Vapor (>100 °C)' : 'Estado líquido'))))));
      byId('m9e-out-ref').textContent = ref;

      var c = setupHiDPI(cv), ctx = c.ctx, w = c.w, h = c.h;
      ctx.fillStyle = COR.bg; ctx.fillRect(0, 0, w, h);

      var g = geom(w, h);
      var spanY = g.botY - g.topY;
      function yOf(tC) {
        var frac = (tC - TMIN) / (TMAX - TMIN);
        return g.botY - Math.max(0, Math.min(1, frac)) * spanY;
      }

      // Linhas de pontos fixos
      var marcos = [
        { tc: 100, lbl: 'Ebulição (1 atm)', cor: COR.red },
        { tc: 37, lbl: 'Corpo humano', cor: COR.amber },
        { tc: 0, lbl: 'Fusão do gelo', cor: COR.pri },
        { tc: -40, lbl: '−40° (°C = °F)', cor: '#64748B' },
        { tc: -273.15, lbl: 'Zero absoluto (0 K)', cor: COR.green }
      ];
      marcos.forEach(function (m) {
        var my = yOf(m.tc);
        ctx.save();
        ctx.strokeStyle = m.cor; ctx.globalAlpha = 0.28; ctx.lineWidth = 1.4; ctx.setLineDash([5, 4]);
        ctx.beginPath(); ctx.moveTo(40, my); ctx.lineTo(w - 135, my); ctx.stroke();
        ctx.restore();
        ctx.fillStyle = m.cor; ctx.font = '700 10.5px -apple-system, sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        ctx.fillText(m.lbl, w - 128, my);
      });

      var curY = yOf(tc);
      var mercCor = tempCor(tc);
      var xs = [w * 0.20, w * 0.44, w * 0.68];
      var specs = [
        { x: xs[0], titulo: 'Celsius (°C)', cor: COR.pri, val: (esconder && desafio.tipo === 'C') ? '?' : (fmt(v.tc, 1) + ' °C'), marks: [-273, -40, 0, 37, 100, 150], fmtM: function (t) { return t + '°'; } },
        { x: xs[1], titulo: 'Fahrenheit (°F)', cor: COR.amber, val: (esconder && desafio.tipo === 'F') ? '?' : (fmt(v.tf, 1) + ' °F'), marks: [-273.15, -40, 0, 37, 100, 150], fmtM: function (t) { return Math.round(t * 1.8 + 32) + '°'; } },
        { x: xs[2], titulo: 'Kelvin (K • SI)', cor: COR.green, val: (esconder && desafio.tipo === 'K') ? '?' : (fmt(v.tk, 1) + ' K'), marks: [-273.15, -40, 0, 37, 100, 150], fmtM: function (t) { return Math.round(t + 273.15); } }
      ];

      // Barra horizontal de leitura sincronizada
      ctx.save();
      ctx.strokeStyle = mercCor; ctx.lineWidth = 1.8; ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.moveTo(xs[0] - 28, curY); ctx.lineTo(xs[2] + 28, curY); ctx.stroke();
      ctx.restore();

      specs.forEach(function (sp) {
        ctx.fillStyle = sp.cor; ctx.font = '800 13px -apple-system, sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(sp.titulo, sp.x, 24);
        ctx.font = '800 12px monospace';
        ctx.fillText(sp.val, sp.x, 42);

        // Tubo
        ctx.fillStyle = '#F8FAFC'; ctx.strokeStyle = sp.cor; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.roundRect(sp.x - 13, g.topY - 8, 26, spanY + 16, 13); ctx.fill(); ctx.stroke();

        // Coluna
        var fh = Math.max(6, g.botY - curY);
        ctx.fillStyle = mercCor;
        ctx.beginPath(); ctx.roundRect(sp.x - 7, curY, 14, fh + 14, 7); ctx.fill();

        // Bulbo
        ctx.fillStyle = mercCor; ctx.strokeStyle = sp.cor; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(sp.x, g.botY + 22, 18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        // Ticks
        sp.marks.forEach(function (mt) {
          var my = yOf(mt);
          ctx.strokeStyle = COR.muted; ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.moveTo(sp.x - 20, my); ctx.lineTo(sp.x - 13, my); ctx.stroke();
          ctx.fillStyle = COR.muted; ctx.font = '700 10px monospace'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
          ctx.fillText(sp.fmtM(mt), sp.x - 24, my);
        });
      });

      // Instrução discreta no rodapé
      ctx.fillStyle = COR.muted; ctx.font = '700 10.5px -apple-system, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('Arraste verticalmente sobre qualquer termômetro para alterar a temperatura sincronizada', w * 0.44, h - 14);

      if (window.CFIS && window.CFIS.desenharMarcaDagua) window.CFIS.desenharMarcaDagua(ctx, w, h);
    }

    function applyY(clientY) {
      var rect = cv.getBoundingClientRect();
      var y = clientY - rect.top;
      var g = geom(rect.width, rect.height);
      var frac = 1 - (y - g.topY) / (g.botY - g.topY);
      frac = Math.max(0, Math.min(1, frac));
      var tc = TMIN + frac * (TMAX - TMIN);
      sTc.value = tc.toFixed(1);
      desenhar();
    }

    cv.style.cursor = 'ns-resize';
    cv.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'touch' || e.isPrimary === false) return;
      dragging = true;
      cv.setPointerCapture && cv.setPointerCapture(e.pointerId);
      applyY(e.clientY);
    });
    cv.addEventListener('pointermove', function (e) { if (dragging) applyY(e.clientY); });
    cv.addEventListener('pointerup', function () { dragging = false; });
    cv.addEventListener('pointercancel', function () { dragging = false; });

    function novoDesafio() {
      revelar = false; chuteIn.value = ''; feedbackEl.textContent = '';
      var tipos = ['F', 'K', 'DF'];
      var tipo = tipos[Math.floor(Math.random() * tipos.length)];
      if (tipo === 'F') {
        var tc = [0, 10, 20, 25, 30, 37, 40, 50, 80, 100][Math.floor(Math.random() * 10)];
        sTc.value = tc;
        desafio = { tipo: 'F', alvo: tc * 1.8 + 32, unidade: '°F' };
        desafioTxt.innerHTML = 'Converta $T_C = ' + tc + '\\,\\text{°C}$ para a escala <strong>Fahrenheit ($^\\circ\\text{F}$)</strong>:';
      } else if (tipo === 'K') {
        var tc2 = [-40, -10, 0, 20, 27, 50, 100][Math.floor(Math.random() * 7)];
        sTc.value = tc2;
        desafio = { tipo: 'K', alvo: tc2 + 273.15, unidade: 'K' };
        desafioTxt.innerHTML = 'Converta $T_C = ' + tc2 + '\\,\\text{°C}$ para a escala <strong>Kelvin (K)</strong>:';
      } else {
        var dC = [10, 15, 20, 25, 30, 40, 45][Math.floor(Math.random() * 7)];
        sTc.value = dC;
        desafio = { tipo: 'DF', alvo: dC * 1.8, unidade: '°F' };
        desafioTxt.innerHTML = 'Uma <strong>variação</strong> de $\\Delta T_C = ' + dC + '\\,\\text{°C}$ equivale a qual $\\Delta T_F$ ($^\\circ\\text{F}$)?';
      }
      rM(desafioTxt);
      desenhar();
    }

    document.querySelectorAll('[data-m9e-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-m9e-preset');
        if (k === 'abs') sTc.value = -273.15;
        else if (k === 'm40') sTc.value = -40;
        else if (k === 'gelo') sTc.value = 0;
        else if (k === 'corpo') sTc.value = 37;
        else sTc.value = 100;
        desenhar();
      });
    });

    btnReset.addEventListener('click', function () { sTc.value = 25; desenhar(); });
    btnExp.addEventListener('click', function () { exportarPNG(cv, 'cfis2-m9-escalas-termometricas'); });
    sTc.addEventListener('input', desenhar);

    document.querySelectorAll('[data-m9e-mode]').forEach(function (b) {
      b.addEventListener('click', function () {
        modo = b.getAttribute('data-m9e-mode');
        document.querySelectorAll('[data-m9e-mode]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        desafioBox.style.display = modo === 'desafio' ? '' : 'none';
        if (modo === 'desafio') novoDesafio();
        else { revelar = true; desenhar(); }
      });
    });
    byId('btn-m9e-novo').addEventListener('click', novoDesafio);
    byId('btn-m9e-check').addEventListener('click', function () {
      var val = parseFloat(chuteIn.value);
      if (!isFinite(val)) { feedbackEl.textContent = 'Digite um número.'; feedbackEl.style.color = COR.red; return; }
      revelar = true;
      var ok = Math.abs(val - desafio.alvo) <= 0.8;
      feedbackEl.style.color = ok ? COR.green : COR.red;
      feedbackEl.textContent = (ok ? '✓ Perfeito! ' : 'Quase! ') + 'Resposta exata: ' + fmt(desafio.alvo, 2) + ' ' + desafio.unidade + '.';
      desenhar();
    });

    window.addEventListener('resize', desenhar);
    desenhar();
  }

  /* ==================== BANCADA 2: CONDUÇÃO TÉRMICA (LEI DE FOURIER) ==================== */
  function initLabConducao() {
    var cv = byId('cv-m9-cond');
    if (!cv) return;
    var selMat = byId('m9c-mat'), sL = byId('m9c-l'), sA = byId('m9c-a'), sT1 = byId('m9c-t1'), sT2 = byId('m9c-t2');
    var btnPlay = byId('btn-m9c-play'), btnReset = byId('btn-m9c-reset'), btnExp = byId('btn-m9c-exp');
    var desafioBox = byId('m9c-desafio-box'), desafioTxt = byId('m9c-desafio-txt'), chuteIn = byId('m9c-chute'), feedbackEl = byId('m9c-feedback');
    var modo = 'explorar', playing = true, revelar = false, raf = null, phase = 0, lastTs = 0;

    var MATS = {
      cobre: { nome: 'Cobre', k: 400, cor: '#B45309' },
      aluminio: { nome: 'Alumínio', k: 200, cor: '#64748B' },
      vidro: { nome: 'Vidro', k: 0.80, cor: '#0284C7' },
      tijolo: { nome: 'Tijolo', k: 0.70, cor: '#9A3412' },
      isopor: { nome: 'Isopor (EPS)', k: 0.035, cor: '#CBD5E1' }
    };

    function getP() {
      var m = MATS[selMat.value] || MATS.cobre;
      var L_cm = parseFloat(sL.value);
      var L = L_cm / 100; // m
      var A = parseFloat(sA.value); // m²
      var T1 = parseFloat(sT1.value);
      var T2 = parseFloat(sT2.value);
      var dT = T1 - T2; // pode ser positivo, zero ou negativo
      var phi = (m.k * A * dT) / L; // W
      var Rt = L / (m.k * A); // K/W
      return { mat: m, L_cm: L_cm, L: L, A: A, T1: T1, T2: T2, dT: dT, phi: phi, Rt: Rt };
    }

    function desenhar() {
      var p = getP();
      var esconder = (modo === 'desafio' && !revelar);

      byId('m9c-l-lbl').textContent = fmt(p.L_cm, 1) + ' cm';
      byId('m9c-a-lbl').textContent = fmt(p.A, 2) + ' m²';
      byId('m9c-t1-lbl').textContent = fmt(p.T1, 0) + ' °C';
      byId('m9c-t2-lbl').textContent = fmt(p.T2, 0) + ' °C';

      var absPhi = Math.abs(p.phi);
      var phiStr = absPhi >= 1000 ? (fmt(p.phi / 1000, 2) + ' kW') : (fmt(p.phi, 1) + ' W');
      byId('m9c-out-k').textContent = fmt(p.mat.k, p.mat.k < 1 ? 3 : 0) + ' W/m·K';
      byId('m9c-out-dt').textContent = fmt(p.dT, 0) + ' K';
      byId('m9c-out-rt').textContent = esconder ? '?' : (p.Rt >= 0.01 ? fmt(p.Rt, 3) : p.Rt.toExponential(2)) + ' K/W';
      byId('m9c-out-phi').textContent = esconder ? '?' : phiStr;

      var c = setupHiDPI(cv), ctx = c.ctx, w = c.w, h = c.h;
      ctx.fillStyle = COR.bg; ctx.fillRect(0, 0, w, h);

      var cx = w / 2, cy = h / 2 - 8;
      var slabW = Math.max(64, Math.min(280, 36 + p.L_cm * 8.5));
      var slabH = Math.max(92, Math.min(190, 82 + p.A * 52));
      var xL = cx - slabW / 2, xR = cx + slabW / 2;
      var yT = cy - slabH / 2, yB = cy + slabH / 2;

      // Blocos quente/frio (reservatórios térmicos)
      var hotL = p.T1 >= p.T2;
      ctx.fillStyle = hotL ? '#FEE2E2' : '#DBEAFE';
      ctx.strokeStyle = hotL ? COR.red : '#1D4ED8';
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.roundRect(Math.max(24, xL - 126), yT - 12, 118, slabH + 24, 12); ctx.fill(); ctx.stroke();
      ctx.fillStyle = hotL ? COR.red : '#1D4ED8';
      ctx.font = '800 16px -apple-system, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(fmt(p.T1, 0) + ' °C', Math.max(24, xL - 126) + 59, cy - 10);
      ctx.font = '700 10.5px -apple-system, sans-serif';
      ctx.fillText(hotL ? 'Fonte Quente' : 'Fonte Fria', Math.max(24, xL - 126) + 59, cy + 14);

      ctx.fillStyle = !hotL ? '#FEE2E2' : '#DBEAFE';
      ctx.strokeStyle = !hotL ? COR.red : '#1D4ED8';
      ctx.beginPath(); ctx.roundRect(Math.min(w - 142, xR + 8), yT - 12, 118, slabH + 24, 12); ctx.fill(); ctx.stroke();
      ctx.fillStyle = !hotL ? COR.red : '#1D4ED8';
      ctx.font = '800 16px -apple-system, sans-serif';
      ctx.fillText(fmt(p.T2, 0) + ' °C', Math.min(w - 142, xR + 8) + 59, cy - 10);
      ctx.font = '700 10.5px -apple-system, sans-serif';
      ctx.fillText(!hotL ? 'Fonte Quente' : 'Fonte Fria', Math.min(w - 142, xR + 8) + 59, cy + 14);

      // Parede/Barra condutora com gradiente térmico real
      var grad = ctx.createLinearGradient(xL, 0, xR, 0);
      grad.addColorStop(0, hotL ? '#EF4444' : '#3B82F6');
      grad.addColorStop(0.5, '#F59E0B');
      grad.addColorStop(1, !hotL ? '#EF4444' : '#3B82F6');
      ctx.fillStyle = grad;
      ctx.strokeStyle = COR.axis; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.roundRect(xL, yT, slabW, slabH, 6); ctx.fill(); ctx.stroke();

      // Setas de fluxo de calor animadas atravessando a parede
      var dir = p.dT > 0 ? 1 : (p.dT < 0 ? -1 : 0);
      if (dir !== 0) {
        var rows = Math.max(2, Math.min(5, Math.round(1.5 + p.A * 1.4)));
        var logPow = Math.log10(Math.max(1, absPhi));
        var nArrows = Math.max(1, Math.min(4, Math.round(logPow)));
        for (var r = 0; r < rows; r++) {
          var ry = yT + ((r + 1) / (rows + 1)) * slabH;
          for (var a = 0; a < nArrows; a++) {
            var frac = ((a / nArrows) + phase * dir + 10) % 1;
            var ax = xL + 10 + frac * (slabW - 20);
            ctx.fillStyle = 'rgba(255,255,255,0.92)';
            ctx.beginPath();
            ctx.moveTo(ax + dir * 7, ry);
            ctx.lineTo(ax - dir * 5, ry - 5.5);
            ctx.lineTo(ax - dir * 5, ry + 5.5);
            ctx.closePath(); ctx.fill();
          }
        }
      }

      // Cota espessura L abaixo da parede
      ctx.strokeStyle = COR.pri; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(xL, yB + 24); ctx.lineTo(xR, yB + 24); ctx.stroke();
      ctx.fillStyle = COR.pri; ctx.font = '800 12px -apple-system, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(p.mat.nome + '  •  L = ' + fmt(p.L_cm, 1) + ' cm  •  A = ' + fmt(p.A, 2) + ' m²', cx, yB + 42);

      // Barra de comparação superior
      ctx.fillStyle = '#EEF2F9'; ctx.strokeStyle = '#C2CFE6'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.roundRect(cx - 170, 14, 340, 38, 9); ctx.fill(); ctx.stroke();
      ctx.fillStyle = COR.pri; ctx.font = '800 13px -apple-system, sans-serif';
      ctx.fillText(esconder ? 'Calcule Φ = k · A · ΔT / L (W)' : ('Fluxo térmico Φ = ' + phiStr + '  (k = ' + fmt(p.mat.k, p.mat.k < 1 ? 3 : 0) + ' W/m·K)'), cx, 33);

      // Classificação qualitativa no rodapé
      var classe = absPhi === 0 ? 'Equilíbrio térmico (Φ = 0 W)' : (absPhi > 5000 ? 'Alto fluxo (condutor térmico forte)' : (absPhi < 200 ? 'Baixo fluxo (bom isolamento térmico!)' : 'Fluxo moderado'));
      ctx.fillStyle = absPhi < 200 && absPhi > 0 ? COR.green : (absPhi > 5000 ? COR.red : COR.muted);
      ctx.font = '800 12px -apple-system, sans-serif';
      ctx.fillText(esconder ? '' : classe, cx, h - 18);

      if (window.CFIS && window.CFIS.desenharMarcaDagua) window.CFIS.desenharMarcaDagua(ctx, w, h);
    }

    function tick(ts) {
      if (!playing) return;
      if (document.hidden) { lastTs = ts; raf = requestAnimationFrame(tick); return; }
      if (!lastTs) lastTs = ts;
      var dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
      var p = getP();
      var spd = Math.min(1.6, 0.14 + Math.log10(Math.max(1, Math.abs(p.phi))) * 0.22);
      phase = (phase + dt * spd) % 1;
      desenhar();
      raf = requestAnimationFrame(tick);
    }

    function novoDesafio() {
      revelar = false; chuteIn.value = ''; feedbackEl.textContent = '';
      var opts = [
        { mat: 'vidro', L: 0.4, A: 1.0, T1: 25, T2: 15 },
        { mat: 'tijolo', L: 14, A: 2.0, T1: 30, T2: 10 },
        { mat: 'cobre', L: 20, A: 0.1, T1: 100, T2: 20 },
        { mat: 'isopor', L: 5, A: 2.0, T1: 30, T2: 5 }
      ];
      var o = opts[Math.floor(Math.random() * opts.length)];
      selMat.value = o.mat; sL.value = o.L; sA.value = o.A; sT1.value = o.T1; sT2.value = o.T2;
      var p = getP();
      desafioTxt.innerHTML = p.mat.nome + ' ($k=' + fmt(p.mat.k, p.mat.k < 1 ? 3 : 0) + '$), $A=' + fmt(o.A, 1) + '\\,\\text{m}^2$, $L=' + fmt(o.L, 1) + '\\,\\text{cm}$, $\\Delta T=' + (o.T1 - o.T2) + '\\,\\text{K}$. Calcule $\\Phi$ (W):';
      rM(desafioTxt);
      desenhar();
    }

    btnPlay.addEventListener('click', function () {
      playing = !playing;
      btnPlay.textContent = playing ? '⏸ Pausar' : '▶ Animar Fluxo';
      if (playing) { lastTs = 0; raf = requestAnimationFrame(tick); }
      else if (raf) cancelAnimationFrame(raf);
    });
    btnReset.addEventListener('click', function () { selMat.value = 'vidro'; sL.value = 2; sA.value = 1; sT1.value = 40; sT2.value = 10; desenhar(); });
    btnExp.addEventListener('click', function () { exportarPNG(cv, 'cfis2-m9-conducao-fourier'); });
    [selMat, sL, sA, sT1, sT2].forEach(function (el) { el.addEventListener('input', desenhar); el.addEventListener('change', desenhar); });

    document.querySelectorAll('[data-m9c-mode]').forEach(function (b) {
      b.addEventListener('click', function () {
        modo = b.getAttribute('data-m9c-mode');
        document.querySelectorAll('[data-m9c-mode]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        desafioBox.style.display = modo === 'desafio' ? '' : 'none';
        if (modo === 'desafio') novoDesafio();
        else { revelar = true; desenhar(); }
      });
    });
    byId('btn-m9c-novo').addEventListener('click', novoDesafio);
    byId('btn-m9c-check').addEventListener('click', function () {
      var val = parseFloat(chuteIn.value), p = getP();
      if (!isFinite(val)) { feedbackEl.textContent = 'Digite um valor em watts.'; feedbackEl.style.color = COR.red; return; }
      revelar = true;
      var ok = Math.abs(val - p.phi) <= Math.max(2, Math.abs(p.phi) * 0.04);
      feedbackEl.style.color = ok ? COR.green : COR.red;
      feedbackEl.textContent = (ok ? '✓ Excelente! ' : 'Quase! ') + 'Φ = (' + fmt(p.mat.k, p.mat.k < 1 ? 3 : 0) + '×' + fmt(p.A, 2) + '×' + fmt(p.dT, 0) + ')/' + fmt(p.L, 3) + ' = ' + fmt(p.phi, 1) + ' W.';
      desenhar();
    });

    window.addEventListener('resize', desenhar);
    raf = requestAnimationFrame(tick);
  }

  document.addEventListener('DOMContentLoaded', function () {
    initConceitoM9();
    if (window.CFIS && typeof window.CFIS.iniciarExemploDesafio === 'function') {
      window.CFIS.iniciarExemploDesafio(EXDES_M9);
    }
    document.querySelectorAll('[data-lab-guia]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-lab-guia');
        if (window.CFIS && typeof window.CFIS.abrirGuiaBancada === 'function' && GUIAS_M9[id]) {
          window.CFIS.abrirGuiaBancada(GUIAS_M9[id]);
        }
      });
    });
    initTabsLab();
    initLabEscalas();
    initLabConducao();
  });
})();
