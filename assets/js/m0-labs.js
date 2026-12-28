/* =========================================================================
   CFIS II — Módulo M0 • Conceito Interativo, ExDes (5 pares/tópico) e
   Laboratórios Virtuais Animados (v×t + Carrinho & Plano Inclinado + DCL)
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
    greenSoft: 'rgba(21, 128, 61, 0.18)',
    red: '#B91C1C',
    redSoft: 'rgba(185, 28, 28, 0.18)',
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
    var h = Math.max(260, Math.round(rect.height || 370));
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
    ctx.strokeStyle = cor;
    ctx.fillStyle = cor;
    ctx.lineWidth = lw || 2.8;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    var head = 9;
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - head * Math.cos(ang - 0.42), y2 - head * Math.sin(ang - 0.42));
    ctx.lineTo(x2 - head * Math.cos(ang + 0.42), y2 - head * Math.sin(ang + 0.42));
    ctx.closePath();
    ctx.fill();
    if (rotulo) {
      ctx.font = '800 12px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.strokeStyle = 'rgba(255,255,255,0.88)';
      ctx.lineWidth = 3.5;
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

  function initConceitoM0() {
    var st = { vt: 0, dcl: 0, rampa: 0, pontes: 0 };
    var map = {
      'm0-vt': function () {
        st.vt = (st.vt + 1) % 3;
        stepG('m0-vt', st.vt, false);
        var dots = [[52, 138], [200, 60], [326, 60]];
        var dot = byId('m0-vt-dot');
        if (dot) { dot.setAttribute('cx', dots[st.vt][0]); dot.setAttribute('cy', dots[st.vt][1]); }
        var info = [
          { l: '1. Trecho inicial: inclinação = $a = \\dfrac{\\Delta v}{\\Delta t}$', i: 'Inclinação (1/3)' },
          { l: '2. Patamar horizontal: $v = \\text{cte} \\implies a = 0$ (MRU)', i: 'MRU (2/3)' },
          { l: '3. Área total sombreada: $\\Delta s = A_{\\text{trap}} + A_{\\text{ret}}$', i: 'Área = Δs (3/3)' }
        ];
        byId('ltx-m0-vt').innerHTML = info[st.vt].l;
        byId('ind-m0-vt').textContent = info[st.vt].i;
        rM(byId('ltx-m0-vt'));
      },
      'm0-dcl': function () {
        st.dcl = (st.dcl + 1) % 3;
        stepG('m0-dcl', st.dcl, true);
        var blk = byId('m0-dcl-blk');
        if (blk) blk.style.transform = st.dcl === 2 ? 'translateX(12px)' : 'translateX(0px)';
        var info = [
          { l: '1. Eixo vertical em equilíbrio: $\\vec{N} + \\vec{P} = \\vec{0}$', i: 'Verticais (1/3)' },
          { l: '2. Força motriz $\\vec{F}$ contra o atrito $\\vec{f}_{at}$', i: 'Horizontais (2/3)' },
          { l: '3. Resultante não nula: $F_R = F - f_{at} = ma$', i: 'Resultante (3/3)' }
        ];
        byId('ltx-m0-dcl').innerHTML = info[st.dcl].l;
        byId('ind-m0-dcl').textContent = info[st.dcl].i;
        rM(byId('ltx-m0-dcl'));
      },
      'm0-rampa': function () {
        st.rampa = (st.rampa + 1) % 3;
        stepG('m0-rampa', st.rampa, true);
        var info = [
          { l: '1. Forças reais: $\\vec{P}$ (vertical) e $\\vec{N}$ ($\\perp$ ao plano)', i: 'Forças reais (1/3)' },
          { l: '2. Decomposição: $P_x = mg\\sin\\theta$ e $N = P_y = mg\\cos\\theta$', i: 'Componentes (2/3)' },
          { l: '3. Limite do escorregamento: $\\mu_e = \\tan\\theta_{\\lim}$', i: 'Atrito (3/3)' }
        ];
        byId('ltx-m0-rampa').innerHTML = info[st.rampa].l;
        byId('ind-m0-rampa').textContent = info[st.rampa].i;
        rM(byId('ltx-m0-rampa'));
      },
      'm0-pontes': function () {
        st.pontes = (st.pontes + 1) % 3;
        stepG('m0-pontes', st.pontes, false);
        var info = [
          { l: 'Ponte 1: $v^2 = v_0^2 + 2a\\Delta s \\Rightarrow W_R = \\Delta E_c$', i: 'Energia (1/3)' },
          { l: 'Ponte 2: $1\\,\\text{m}^3 = 10^3\\,\\text{L}$ e $1\\,\\text{g/cm}^3 = 10^3\\,\\text{kg/m}^3$', i: 'Fluidos (2/3)' },
          { l: 'Ponte 3: $1\\,\\text{cal} = 4{,}184\\,\\text{J}$ e $1\\,\\text{kWh} = 3{,}6\\times 10^6\\,\\text{J}$', i: 'Térmica (3/3)' }
        ];
        byId('ltx-m0-pontes').innerHTML = info[st.pontes].l;
        byId('ind-m0-pontes').textContent = info[st.pontes].i;
        rM(byId('ltx-m0-pontes'));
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

  /* ==================== BARALHOS EXEMPLO RESOLVIDO / DESAFIO ==================== */
  var EXDES_M0 = {
    'm0-t1': [
      {
        ex: 'Um avião parte do repouso com $a = 2\\,\\text{m/s}^2$ e atinge $80\\,\\text{m/s}$. Por Torricelli: $\\Delta s = \\frac{80^2}{2\\cdot 2} = 1.600\\,\\text{m}$.',
        ch: 'Um carro a $20\\,\\text{m/s}$ freia com $|a| = 5\\,\\text{m/s}^2$ até parar. Qual é a distância de frenagem?',
        re: '$0 = 20^2 - 2(5)\\Delta s \\implies \\Delta s = \\dfrac{400}{10} = \\mathbf{40\\,\\text{m}}$.'
      },
      {
        ex: 'No gráfico $v \\times t$, a velocidade sobe de $0$ a $10\\,\\text{m/s}$ em $4\\,\\text{s}$: área $= \\frac{4\\cdot 10}{2} = 20\\,\\text{m}$.',
        ch: 'Se a velocidade permanece constante em $10\\,\\text{m/s}$ por mais $6\\,\\text{s}$, qual é o deslocamento total?',
        re: 'Retângulo $= 6 \\times 10 = 60\\,\\text{m}$. Total: $20 + 60 = \\mathbf{80\\,\\text{m}}$.'
      },
      {
        ex: 'Para converter $72\\,\\text{km/h}$ para o SI, dividimos por $3{,}6$: $72 \\div 3{,}6 = 20\\,\\text{m/s}$.',
        ch: 'Converta $108\\,\\text{km/h}$ para $\\text{m/s}$ e $15\\,\\text{m/s}$ para $\\text{km/h}$.',
        re: '$108 \\div 3{,}6 = \\mathbf{30\\,\\text{m/s}}$ e $15 \\times 3{,}6 = \\mathbf{54\\,\\text{km/h}}$.'
      },
      {
        ex: 'Uma maçã cai do repouso de $h = 5\\,\\text{m}$ ($g = 10\\,\\text{m/s}^2$): $v = \\sqrt{2gh} = 10\\,\\text{m/s} = 36\\,\\text{km/h}$.',
        ch: 'De que altura um objeto deve cair para chegar ao solo com $20\\,\\text{m/s}$ ($g = 10\\,\\text{m/s}^2$)?',
        re: '$20^2 = 2(10)h \\implies h = \\dfrac{400}{20} = \\mathbf{20\\,\\text{m}}$.'
      },
      {
        ex: 'Em trechos de comprimentos diferentes, sempre fazemos $v_m = \\frac{\\Delta s_{\\text{total}}}{\\Delta t_{\\text{total}}}$.',
        ch: 'Um carro percorre $60\\,\\text{km}$ a $60\\,\\text{km/h}$ e $60\\,\\text{km}$ a $30\\,\\text{km/h}$. A média é $45\\,\\text{km/h}$?',
        re: '<strong>Não!</strong> $\\Delta t_1 = 1\\,\\text{h}$, $\\Delta t_2 = 2\\,\\text{h}$. Logo $v_m = \\dfrac{120}{3} = \\mathbf{40\\,\\text{km/h}}$.'
      }
    ],
    'm0-t2': [
      {
        ex: 'Um bloco de $5\\,\\text{kg}$ desliza em MRU em mesa horizontal sob $F = 12\\,\\text{N}$. Como $a = 0$, $f_{at} = 12\\,\\text{N}$.',
        ch: 'Se a força aumenta para $22\\,\\text{N}$ mantendo $f_{at} = 12\\,\\text{N}$, qual é a aceleração?',
        re: '$F_R = 22 - 12 = 10\\,\\text{N} \\implies a = \\dfrac{10}{5} = \\mathbf{2{,}0\\,\\text{m/s}^2}$.'
      },
      {
        ex: 'O cinto de segurança atua aplicando força contra a tendência de inércia do passageiro (1ª Lei de Newton).',
        ch: 'Em uma freada brusca, existe uma “força misteriosa” empurrando você para a frente?',
        re: '<strong>Não!</strong> Por inércia seu corpo mantém a velocidade; é o cinto que aplica força para trás.'
      },
      {
        ex: 'Em um livro sobre a mesa, Peso e Normal têm mesmo módulo e sentidos opostos, mas atuam no <em>mesmo corpo</em>.',
        ch: 'Logo, Peso e Normal formam um par ação–reação (3ª Lei)?',
        re: '<strong>Não!</strong> Pares ação–reação sempre atuam em <strong>corpos distintos</strong> (ex.: Terra ↔ livro).'
      },
      {
        ex: 'Para uma mola ideal ($k = 200\\,\\text{N/m}$) esticada em $10\\,\\text{cm}$ ($0{,}10\\,\\text{m}$): $F_{el} = 200 \\times 0{,}10 = 20\\,\\text{N}$.',
        ch: 'Se aplicarmos $50\\,\\text{N}$ nessa mesma mola, qual será a deformação?',
        re: '$\\Delta x = \\dfrac{50}{200} = 0{,}25\\,\\text{m} = \\mathbf{25\\,\\text{cm}}$.'
      },
      {
        ex: 'Um corpo de $65\\,\\text{kg}$ na Terra ($g = 10\\,\\text{m/s}^2$) tem peso $P = 650\\,\\text{N}$.',
        ch: 'Na Lua ($g \\approx 1{,}6\\,\\text{m/s}^2$), qual muda: a massa ou o peso?',
        re: 'Apenas o <strong>peso</strong> ($P \\approx 104\\,\\text{N}$). A massa continua $\\mathbf{65\\,\\text{kg}}$.'
      }
    ],
    'm0-t3': [
      {
        ex: 'Uma força de $100\\,\\text{N}$ a $60^\\circ$ da horizontal tem $F_x = 100\\cos 60^\\circ = 50\\,\\text{N}$ e $F_y \\approx 87\\,\\text{N}$.',
        ch: 'Qual ângulo faz com que $F_x = F_y$?',
        re: '$\\mathbf{\\theta = 45^\\circ}$, pois $\\cos 45^\\circ = \\sin 45^\\circ \\approx 0{,}71$.'
      },
      {
        ex: 'Em uma rampa de $30^\\circ$, um bloco de $20\\,\\text{kg}$ ($P = 200\\,\\text{N}$) tem $P_x = 200\\sin 30^\\circ = 100\\,\\text{N}$.',
        ch: 'Se a rampa for lisa (sem atrito), qual é a aceleração de descida?',
        re: '$a = g\\sin 30^\\circ = 10 \\times 0{,}5 = \\mathbf{5{,}0\\,\\text{m/s}^2}$ (independe da massa!).'
      },
      {
        ex: 'Um bloco começa a escorregar quando a rampa atinge $\\theta_{\\lim} = 45^\\circ$. Logo, $\\mu_e = \\tan 45^\\circ = 1{,}00$.',
        ch: 'Se $\\sin\\theta_{\\lim} = 0{,}6$ e $\\cos\\theta_{\\lim} = 0{,}8$, quanto vale $\\mu_e$?',
        re: '$\\mu_e = \\dfrac{0{,}6}{0{,}8} = \\mathbf{0{,}75}$.'
      },
      {
        ex: 'No plano inclinado sem outras forças verticais, $N = mg\\cos\\theta$ (menor que $mg$!).',
        ch: 'Conforme aumentamos a inclinação $\\theta$ de $0^\\circ$ até $60^\\circ$, a normal aumenta ou diminui?',
        re: '<strong>Diminui</strong>, pois $\\cos\\theta$ cai de $1{,}0$ para $0{,}5$ — reduzindo também o atrito máximo.'
      },
      {
        ex: 'Duas forças perpendiculares de $3\\,\\text{N}$ e $4\\,\\text{N}$ geram resultante $F_R = \\sqrt{3^2+4^2} = 5\\,\\text{N}$.',
        ch: 'Se forem $9\\,\\text{N}$ e $12\\,\\text{N}$ sobre $3\\,\\text{kg}$, qual é a aceleração?',
        re: '$F_R = \\sqrt{9^2 + 12^2} = 15\\,\\text{N} \\implies a = \\dfrac{15}{3} = \\mathbf{5\\,\\text{m/s}^2}$.'
      }
    ],
    'm0-t4': [
      {
        ex: 'Área: $1\\,\\text{m}^2 = (100\\,\\text{cm})^2 = 10^4\\,\\text{cm}^2$. Logo, $500\\,\\text{cm}^2 = 0{,}05\\,\\text{m}^2$.',
        ch: 'Converta a área de uma prensa hidráulica de $20\\,\\text{cm}^2$ para $\\text{m}^2$.',
        re: '$20 \\times 10^{-4} = \\mathbf{2{,}0 \\times 10^{-3}\\,\\text{m}^2}$.'
      },
      {
        ex: 'Volume: $1\\,\\text{m}^3 = 1.000\\,\\text{L}$. Uma caixa d’água de $2{,}5\\,\\text{m}^3$ comporta $2.500\\,\\text{L}$.',
        ch: 'Quantos $\\text{m}^3$ equivalem a $350\\,\\text{L}$?',
        re: '$350 \\div 1.000 = \\mathbf{0{,}35\\,\\text{m}^3}$.'
      },
      {
        ex: 'Massa específica da água: $1\\,\\text{g/cm}^3 = 1.000\\,\\text{kg/m}^3$.',
        ch: 'O óleo tem densidade $0{,}85\\,\\text{g/cm}^3$. Qual é esse valor no SI?',
        re: '$0{,}85 \\times 1.000 = \\mathbf{850\\,\\text{kg/m}^3}$.'
      },
      {
        ex: 'Vazão: $120\\,\\text{L/min} = 2\\,\\text{L/s} = 2{,}0\\times 10^{-3}\\,\\text{m}^3/\\text{s}$.',
        ch: 'Qual é a vazão em $\\text{m}^3/\\text{s}$ de uma torneira que enche $30\\,\\text{L}$ em $10\\,\\text{s}$?',
        re: '$Q = 3\\,\\text{L/s} = \\mathbf{3{,}0 \\times 10^{-3}\\,\\text{m}^3/\\text{s}}$.'
      },
      {
        ex: 'Unidade de energia: $1\\,\\text{J} = 1\\,\\text{N}\\cdot\\text{m} = 1\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}^2$.',
        ch: 'Multiplicando pressão ($\\text{N/m}^2$) por volume ($\\text{m}^3$), obtemos qual unidade?',
        re: '$(\\text{N/m}^2)\\cdot\\text{m}^3 = \\text{N}\\cdot\\text{m} = \\mathbf{\\text{J}}$ (energia/trabalho!).'
      }
    ]
  };

  /* ==================== GUIAS "ⓘ SOBRE" ==================== */
  var GUIAS_M0 = {
    vt: {
      titulo: 'Gráfico v × t & Deslocamento pela Área',
      subtitulo: 'Pista sincronizada com varrimento progressivo da área sob a curva',
      conceitos: [
        '<strong>Inclinação:</strong> em $v \\times t$, a inclinação da reta vale a aceleração constante $a = \\Delta v / \\Delta t$.',
        '<strong>Área com sinal:</strong> acima do eixo $t$ soma ($+\\Delta s$); abaixo subtrai ($-\\Delta s$).',
        '<strong>Distância $d$:</strong> soma os <em>módulos</em> das áreas positiva e negativa.'
      ],
      passos: [
        { titulo: 'Configure o cenário cinemático', subitens: ['Escolha um cenário pronto ou ajuste $v_0$, $a$ e $\\Delta t$ pelos controles deslizantes.'] },
        { titulo: 'Simule e leia a área com sinal', subitens: ['Clique em <strong>▶ Simular</strong> para ver o carrinho percorrer a pista enquanto a área sob $v(t)$ é pintada.', 'Observe áreas acima do eixo como $+\\Delta s$ e abaixo como $-\\Delta s$.'] },
        { titulo: 'Pratique no modo <strong>Desafio</strong>', subitens: ['Com o resultado oculto, calcule $\\Delta s$ pela área geométrica antes de verificar sua resposta.'] }
      ],
      interacoes: [
        { nome: 'Cenários', desc: 'Acelerando, Frenagem com inversão e MRU.' },
        { nome: 'Animação sincronizada', desc: 'Pista superior + gráfico inferior em tempo real.' },
        { nome: 'Modo Desafio', desc: 'Gera problemas aleatórios para treino rápido.' }
      ],
      dica: 'Quando a reta cruza $v = 0$, o carrinho <strong>inverte o sentido</strong> — ótimo treino antes de áreas negativas em $F \\times d$!'
    },
    rampa: {
      titulo: 'Plano Inclinado & Diagrama de Corpo Livre',
      subtitulo: 'Decomposição do peso, atrito estático/cinético e ângulo limite',
      conceitos: [
        '<strong>Componentes do peso:</strong> $P_x = mg\\sin\\theta$ (paralela) e $P_y = mg\\cos\\theta = N$ (perpendicular).',
        '<strong>Condição de escorregamento:</strong> só desce se $P_x > \\mu N$, ou seja, $\\tan\\theta > \\mu$.'
      ],
      passos: [
        { titulo: 'Compare os regimes da rampa', subitens: ['Alterne entre <em>Equilíbrio</em>, <em>Iminência</em>, <em>Descida</em> e <em>Sem Atrito</em> na barra superior.'] },
        { titulo: 'Teste fisicamente o movimento', subitens: ['Clique em <strong>▶ Soltar Bloco</strong> para conferir se o bloco permanece parado ou inicia o deslizamento.'] },
        { titulo: 'Calcule o ângulo crítico no <strong>Desafio</strong>', subitens: ['Use $\\theta_{\\lim} = \\arctan\\mu$ para prever a iminência e valide no painel.'] }
      ],
      interacoes: [
        { nome: 'Vetores proporcionais', desc: '$\\vec{P}, \\vec{N}, \\vec{P}_x, \\vec{P}_y$ e $\\vec{f}_{at}$ atualizam ao vivo.' },
        { nome: 'Animação física', desc: 'Movimento $s(t) = \\tfrac{1}{2}at^2$ ao soltar o bloco.' },
        { nome: 'PNG 2x', desc: 'Exporta o DCL pronto para listas e relatórios.' }
      ],
      dica: 'A massa $m$ <strong>não altera</strong> o ângulo limite nem a aceleração de descida — ambos dependem só de $g$, $\\theta$ e $\\mu$!'
    },
    vet: {
      titulo: 'Decomposição Vetorial & Conversor Rápido SI',
      subtitulo: 'Projeções Fx = F·cos θ, Fy = F·sen θ e pontes de unidade para CFIS II',
      conceitos: [
        '<strong>Projeções ortogonais:</strong> $F_x = F\\cos\\theta$ e $F_y = F\\sin\\theta$, satisfazendo $F = \\sqrt{F_x^2 + F_y^2}$.',
        '<strong>Sinal de $\\cos\\theta$:</strong> positivo até $90^\\circ$, nulo em $90^\\circ$ e negativo acima de $90^\\circ$ (base direta do sinal do trabalho em M1!).'
      ],
      passos: [
        { titulo: 'Explore projeções trigonométricas', subitens: ['Teste os ângulos notáveis ($0^\\circ, 30^\\circ, 37^\\circ, 45^\\circ, 60^\\circ, 90^\\circ$) acompanhando o triângulo retângulo.'] },
        { titulo: 'Confira unidades no <strong>Conversor Rápido</strong>', subitens: ['Use o painel lateral para checar transformações de velocidade, área, volume, densidade e energia.'] }
      ],
      interacoes: [
        { nome: 'Ângulos rápidos', desc: 'Salta direto para $0^\\circ, 30^\\circ, 37^\\circ, 45^\\circ, 60^\\circ, 90^\\circ$.' },
        { nome: 'Conversor SI', desc: 'Converte $\\text{km/h}, \\text{cm}^2, \\text{L}, \\text{g/cm}^3, \\text{cal}$ e $\\text{kWh}$.' }
      ],
      dica: 'Em $45^\\circ$, $F_x = F_y \\approx 0{,}71\\,F$. Em $60^\\circ$, $F_x = 0{,}5\\,F$ (exatamente metade!).'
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

  /* ==================== BANCADA 1: v × t + CARRINHO ANIMADO ==================== */
  function initLabVt() {
    var cv = byId('cv-m0-vt');
    if (!cv) return;
    var sV0 = byId('m0-v0'), sA = byId('m0-a'), sDt = byId('m0-dt');
    var btnPlay = byId('btn-m0vt-play'), btnReset = byId('btn-m0vt-reset'), btnExp = byId('btn-m0vt-exp');
    var desafioBox = byId('m0vt-desafio-box'), desafioTxt = byId('m0vt-desafio-txt'), chuteIn = byId('m0vt-chute'), feedbackEl = byId('m0vt-feedback');

    var modo = 'explorar', raf = null, playing = false, tAnim = 0, lastTs = 0, revelarDesafio = false;

    function getParams() {
      var v0 = parseFloat(sV0.value), a = parseFloat(sA.value), dt = parseFloat(sDt.value);
      var vf = v0 + a * dt;
      var ds = v0 * dt + 0.5 * a * dt * dt;
      var tCross = (a !== 0) ? (-v0 / a) : -1;
      var dist = 0;
      if (tCross > 0 && tCross < dt) {
        var d1 = v0 * tCross + 0.5 * a * tCross * tCross;
        dist = Math.abs(d1) + Math.abs(ds - d1);
      } else {
        dist = Math.abs(ds);
      }
      return { v0: v0, a: a, dt: dt, vf: vf, ds: ds, dist: dist, vm: ds / dt, tCross: tCross };
    }

    function desenhar() {
      var p = getParams();
      var tShow = playing || tAnim > 0 ? Math.min(tAnim, p.dt) : p.dt;
      var vCur = p.v0 + p.a * tShow;
      var sCur = p.v0 * tShow + 0.5 * p.a * tShow * tShow;
      var esconder = (modo === 'desafio' && !revelarDesafio);

      byId('m0-v0-lbl').textContent = fmt(p.v0, 1) + ' m/s';
      byId('m0-a-lbl').textContent = fmt(p.a, 1) + ' m/s²';
      byId('m0-dt-lbl').textContent = fmt(p.dt, 1) + ' s';

      byId('m0-out-t').textContent = fmt(tShow, 1) + ' s';
      byId('m0-out-vf').textContent = fmt(vCur, 1) + ' / ' + fmt(p.vf, 1);
      byId('m0-out-ds').textContent = esconder ? '?' : (fmt(p.ds, 1) + ' m');
      byId('m0-out-dist').textContent = esconder ? '?' : (fmt(p.dist, 1) + ' m');
      byId('m0-out-vm').textContent = esconder ? '?' : (fmt(p.vm, 1) + ' m/s');

      var c = setupHiDPI(cv), ctx = c.ctx, w = c.w, h = c.h;
      ctx.fillStyle = COR.bg; ctx.fillRect(0, 0, w, h);

      // Faixa superior: Pista 1D do carrinho sincronizada
      var trackY = 58, trackL = 62, trackR = w - 34;
      ctx.fillStyle = '#F8FAFC';
      ctx.beginPath(); ctx.roundRect(18, 14, w - 36, 70, 10); ctx.fill();
      ctx.strokeStyle = '#E2E8F0'; ctx.lineWidth = 1.2; ctx.stroke();

      // Calcula limites de posição para caber sempre na pista
      var sMin = 0, sMax = 0;
      for (var q = 0; q <= 40; q++) {
        var tt = (p.dt * q) / 40;
        var ss = p.v0 * tt + 0.5 * p.a * tt * tt;
        sMin = Math.min(sMin, ss); sMax = Math.max(sMax, ss);
      }
      var sSpan = Math.max(10, sMax - sMin);
      sMin -= sSpan * 0.12; sMax += sSpan * 0.12;
      function SX(sv) { return trackL + ((sv - sMin) / (sMax - sMin)) * (trackR - trackL); }

      ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(trackL, trackY); ctx.lineTo(trackR, trackY); ctx.stroke();
      // Marco s = 0
      var x0 = SX(0);
      ctx.strokeStyle = COR.pri; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(x0, trackY - 12); ctx.lineTo(x0, trackY + 10); ctx.stroke();
      ctx.fillStyle = COR.muted; ctx.font = '700 10px monospace'; ctx.textAlign = 'center';
      ctx.fillText('s₀=0', x0, trackY + 21);

      // Carrinho
      var carX = SX(sCur);
      ctx.fillStyle = COR.pri;
      ctx.beginPath(); ctx.roundRect(carX - 18, trackY - 22, 36, 18, 5); ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath(); ctx.arc(carX - 10, trackY - 3, 4.5, 0, Math.PI * 2); ctx.arc(carX + 10, trackY - 3, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = COR.axis; ctx.lineWidth = 2; ctx.stroke();
      // Vetor v no carrinho
      if (Math.abs(vCur) > 0.3) {
        var dir = vCur >= 0 ? 1 : -1;
        seta(ctx, carX, trackY - 30, carX + dir * Math.min(54, Math.abs(vCur) * 2.5), trackY - 30, COR.amber, 2.4, 'v', dir * 10, -2);
      }
      ctx.fillStyle = COR.text; ctx.font = '700 11px -apple-system, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText('Pista 1D • s(t) = ' + (esconder ? '?' : fmt(sCur, 1) + ' m'), 28, 30);

      // Gráfico inferior: v × t
      var pL = 56, pR = 28, pT = 116, pB = 42;
      var gw = w - pL - pR, gh = h - pT - pB;
      var vMin = Math.min(0, p.v0, p.vf), vMax = Math.max(0, p.v0, p.vf);
      var vSpan = Math.max(10, vMax - vMin);
      vMin -= vSpan * 0.14; vMax += vSpan * 0.18;

      function X(t) { return pL + (t / p.dt) * gw; }
      function Y(v) { return pT + ((vMax - v) / (vMax - vMin)) * gh; }
      var y0 = Y(0);

      // Grade
      ctx.strokeStyle = COR.grid; ctx.lineWidth = 1;
      for (var i = 0; i <= 5; i++) {
        var gx = pL + (gw * i) / 5;
        ctx.beginPath(); ctx.moveTo(gx, pT); ctx.lineTo(gx, pT + gh); ctx.stroke();
        var gy = pT + (gh * i) / 5;
        ctx.beginPath(); ctx.moveTo(pL, gy); ctx.lineTo(pL + gw, gy); ctx.stroke();
      }

      // Área sombreada progressiva até tShow
      var segs = [[0, p.v0]];
      if (p.tCross > 0 && p.tCross < tShow) segs.push([p.tCross, 0]);
      segs.push([tShow, vCur]);
      for (var s = 0; s < segs.length - 1; s++) {
        var t1 = segs[s][0], v1 = segs[s][1], t2 = segs[s + 1][0], v2 = segs[s + 1][1];
        ctx.fillStyle = (v1 + v2 >= 0) ? COR.greenSoft : COR.redSoft;
        ctx.beginPath();
        ctx.moveTo(X(t1), y0); ctx.lineTo(X(t1), Y(v1)); ctx.lineTo(X(t2), Y(v2)); ctx.lineTo(X(t2), y0);
        ctx.closePath(); ctx.fill();
      }

      // Eixos
      ctx.strokeStyle = COR.axis; ctx.lineWidth = 1.9;
      ctx.beginPath(); ctx.moveTo(pL, pT); ctx.lineTo(pL, pT + gh); ctx.moveTo(pL, y0); ctx.lineTo(pL + gw, y0); ctx.stroke();

      // Reta guia tracejada + reta sólida
      ctx.save(); ctx.setLineDash([5, 4]); ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(X(0), Y(p.v0)); ctx.lineTo(X(p.dt), Y(p.vf)); ctx.stroke(); ctx.restore();

      ctx.strokeStyle = COR.pri; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(X(0), Y(p.v0)); ctx.lineTo(X(tShow), Y(vCur)); ctx.stroke();

      // Ponto móvel
      ctx.fillStyle = COR.amber;
      ctx.beginPath(); ctx.arc(X(tShow), Y(vCur), 6, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2; ctx.stroke();

      // Labels dos eixos
      ctx.fillStyle = COR.muted; ctx.font = '600 11px -apple-system, sans-serif'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      for (var k = 0; k <= 4; k++) {
        var vv = vMax - ((vMax - vMin) * k) / 4;
        ctx.fillText(fmt(vv, 0), pL - 8, pT + (gh * k) / 4);
      }
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      for (var m = 0; m <= 5; m++) {
        ctx.fillText(fmt((p.dt * m) / 5, 1) + 's', pL + (gw * m) / 5, pT + gh + 8);
      }
      ctx.fillStyle = COR.text; ctx.font = '700 12px -apple-system, sans-serif';
      ctx.textAlign = 'left'; ctx.fillText('v (m/s)', pL + 6, pT - 18);
      ctx.textAlign = 'right'; ctx.fillText('t (s)', pL + gw, pT + gh + 25);

      ctx.fillStyle = esconder ? COR.amber : (p.ds >= 0 ? COR.green : COR.red);
      ctx.textAlign = 'center';
      ctx.font = '800 12.5px -apple-system, sans-serif';
      ctx.fillText(esconder ? 'Calcule a área total = Δs' : ('Área acumulada = ' + fmt(sCur, 1) + ' m'), pL + gw * 0.52, pT + 10);

      if (window.CFIS && window.CFIS.desenharMarcaDagua) window.CFIS.desenharMarcaDagua(ctx, w, h);
    }

    function tick(ts) {
      if (!playing) return;
      if (document.hidden) { lastTs = ts; raf = requestAnimationFrame(tick); return; }
      var p = getParams();
      if (!lastTs) lastTs = ts;
      var dtFrame = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      tAnim += dtFrame * (p.dt / 4.2);
      if (tAnim >= p.dt) { tAnim = p.dt; playing = false; btnPlay.textContent = '▶ Simular'; }
      desenhar();
      if (playing) raf = requestAnimationFrame(tick);
    }

    function parar() { playing = false; if (raf) cancelAnimationFrame(raf); btnPlay.textContent = '▶ Simular'; }

    function novoDesafio() {
      revelarDesafio = false;
      chuteIn.value = '';
      feedbackEl.textContent = '';
      var v0 = [-4, 0, 2, 4, 6, 10][Math.floor(Math.random() * 6)];
      var a = [-4, -2, 0, 1, 2, 3][Math.floor(Math.random() * 6)];
      var dt = [4, 5, 6, 8][Math.floor(Math.random() * 4)];
      sV0.value = v0; sA.value = a; sDt.value = dt;
      tAnim = dt;
      desafioTxt.innerHTML = 'Dados: $v_0 = ' + fmt(v0, 0) + '\\,\\text{m/s}$, $a = ' + fmt(a, 0) + '\\,\\text{m/s}^2$, $\\Delta t = ' + fmt(dt, 0) + '\\,\\text{s}$. Calcule $\\Delta s$ (m):';
      rM(desafioTxt);
      desenhar();
    }

    btnPlay.addEventListener('click', function () {
      if (playing) { parar(); return; }
      if (tAnim >= getParams().dt - 0.05) tAnim = 0;
      playing = true; lastTs = 0; btnPlay.textContent = '⏸ Pausar';
      raf = requestAnimationFrame(tick);
    });
    btnReset.addEventListener('click', function () { parar(); tAnim = 0; desenhar(); });
    btnExp.addEventListener('click', function () { exportarPNG(cv, 'cfis2-m0-grafico-vt'); });
    [sV0, sA, sDt].forEach(function (el) { el.addEventListener('input', function () { parar(); tAnim = 0; desenhar(); }); });

    document.querySelectorAll('[data-m0vt-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        parar(); tAnim = 0;
        var k = b.getAttribute('data-m0vt-preset');
        if (k === 'acel') { sV0.value = 2; sA.value = 2.4; sDt.value = 6; }
        else if (k === 'freio') { sV0.value = 12; sA.value = -4; sDt.value = 6; }
        else { sV0.value = 8; sA.value = 0; sDt.value = 6; }
        desenhar();
      });
    });

    document.querySelectorAll('[data-m0vt-mode]').forEach(function (b) {
      b.addEventListener('click', function () {
        modo = b.getAttribute('data-m0vt-mode');
        document.querySelectorAll('[data-m0vt-mode]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        desafioBox.style.display = modo === 'desafio' ? '' : 'none';
        byId('m0vt-sliders').style.display = modo === 'desafio' ? 'none' : '';
        if (modo === 'desafio') novoDesafio();
        else { revelarDesafio = true; desenhar(); }
      });
    });

    byId('btn-m0vt-novo').addEventListener('click', novoDesafio);
    byId('btn-m0vt-check').addEventListener('click', function () {
      var val = parseFloat(chuteIn.value);
      var p = getParams();
      if (!isFinite(val)) { feedbackEl.textContent = 'Digite um número válido.'; feedbackEl.style.color = COR.red; return; }
      revelarDesafio = true;
      var ok = Math.abs(val - p.ds) <= Math.max(0.6, Math.abs(p.ds) * 0.04);
      feedbackEl.style.color = ok ? COR.green : COR.red;
      feedbackEl.textContent = (ok ? '✓ Excelente! ' : 'Quase lá! ') + 'Δs = v₀Δt + ½aΔt² = ' + fmt(p.ds, 1) + ' m.';
      desenhar();
    });

    window.addEventListener('resize', desenhar);
    desenhar();
  }

  /* ==================== BANCADA 2: PLANO INCLINADO ANIMADO ==================== */
  function initLabRampa() {
    var cv = byId('cv-m0-rampa');
    if (!cv) return;
    var sM = byId('m0-m'), sAng = byId('m0-ang'), sMu = byId('m0-mu');
    var btnPlay = byId('btn-m0r-play'), btnReset = byId('btn-m0r-reset'), btnExp = byId('btn-m0r-exp');
    var desafioBox = byId('m0r-desafio-box'), desafioTxt = byId('m0r-desafio-txt'), chuteIn = byId('m0r-chute'), feedbackEl = byId('m0r-feedback');

    var modo = 'explorar', posFrac = 0.22, vel = 0, playing = false, raf = null, lastTs = 0, revelarDesafio = false;

    function getParams() {
      var m = parseFloat(sM.value), deg = parseFloat(sAng.value), mu = parseFloat(sMu.value), g = 10;
      var rad = deg * Math.PI / 180;
      var P = m * g, Px = P * Math.sin(rad), Py = P * Math.cos(rad), N = Py;
      var fatMax = mu * N;
      var escorrega = Px > fatMax + 0.01;
      var fat = escorrega ? fatMax : Px;
      var a = escorrega ? (Px - fatMax) / m : 0;
      var angLim = Math.atan(mu) * 180 / Math.PI;
      return { m: m, deg: deg, mu: mu, rad: rad, P: P, Px: Px, Py: Py, N: N, fat: fat, escorrega: escorrega, a: a, angLim: angLim };
    }

    function desenhar() {
      var p = getParams();
      var esconder = (modo === 'desafio' && !revelarDesafio);

      byId('m0-m-lbl').textContent = fmt(p.m, 0) + ' kg';
      byId('m0-ang-lbl').textContent = fmt(p.deg, 0) + '°';
      byId('m0-mu-lbl').textContent = fmt(p.mu, 2);

      byId('m0-out-px').textContent = fmt(p.Px, 1) + ' N';
      byId('m0-out-n').textContent = fmt(p.N, 1) + ' N';
      byId('m0-out-fat').textContent = fmt(p.fat, 1) + ' N';
      byId('m0-out-acc').textContent = p.escorrega ? (fmt(p.a, 2) + ' m/s²') : '0 (Repouso)';
      byId('m0-out-lim').textContent = esconder ? '?' : (fmt(p.angLim, 1) + '°');

      var c = setupHiDPI(cv), ctx = c.ctx, w = c.w, h = c.h;
      ctx.fillStyle = COR.bg; ctx.fillRect(0, 0, w, h);

      var bx = 92, by = h - 46;
      var rampLen = Math.min(w - 190, 460);
      var tx = bx + rampLen * Math.cos(p.rad);
      var ty = by - rampLen * Math.sin(p.rad);

      // Rampa
      ctx.fillStyle = '#EEF2F9'; ctx.strokeStyle = COR.pri; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(tx, by); ctx.lineTo(tx, ty); ctx.closePath(); ctx.fill(); ctx.stroke();

      // Solo
      ctx.strokeStyle = COR.axis; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(28, by); ctx.lineTo(w - 28, by); ctx.stroke();

      // Ângulo
      ctx.strokeStyle = COR.amber; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(bx, by, 46, -p.rad, 0); ctx.stroke();
      ctx.fillStyle = COR.amber; ctx.font = '800 12px -apple-system, sans-serif';
      ctx.fillText('θ = ' + p.deg.toFixed(0) + '°', bx + 58, by - 12);

      // Bloco na posição posFrac medida do topo (0 = topo, 1 = base)
      var distFromBase = rampLen * (1 - posFrac);
      var midX = bx + distFromBase * Math.cos(p.rad);
      var midY = by - distFromBase * Math.sin(p.rad);
      var bw = 52, bh = 36;
      ctx.save();
      ctx.translate(midX, midY); ctx.rotate(-p.rad);
      ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = COR.pri; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.roundRect(-bw / 2, -bh, bw, bh, 5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = COR.pri; ctx.font = '800 12px -apple-system, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(p.m + ' kg', 0, -bh / 2);
      ctx.restore();

      var cx = midX - (bh / 2) * Math.sin(p.rad);
      var cy = midY - (bh / 2) * Math.cos(p.rad);
      var scale = 88 / Math.max(p.P, 40);

      // Projeções tracejadas geometricamente exatas (retângulo Px–P–Py)
      var pEndY = cy + p.P * scale;
      var pxEndX = cx - p.Px * scale * Math.cos(p.rad), pxEndY = cy + p.Px * scale * Math.sin(p.rad);
      var pyEndX = cx + p.Py * scale * Math.sin(p.rad), pyEndY = cy + p.Py * scale * Math.cos(p.rad);
      ctx.save(); ctx.setLineDash([4, 3]); ctx.strokeStyle = '#64748B'; ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(pxEndX, pxEndY); ctx.lineTo(cx, pEndY);
      ctx.moveTo(pyEndX, pyEndY); ctx.lineTo(cx, pEndY);
      ctx.stroke();
      ctx.restore();

      // Símbolo de ângulo reto no canto da ponta de Py
      var sRA = 7;
      ctx.save(); ctx.strokeStyle = '#64748B'; ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(pyEndX - sRA * Math.sin(p.rad), pyEndY - sRA * Math.cos(p.rad));
      ctx.lineTo(pyEndX - sRA * Math.sin(p.rad) - sRA * Math.cos(p.rad), pyEndY - sRA * Math.cos(p.rad) + sRA * Math.sin(p.rad));
      ctx.lineTo(pyEndX - sRA * Math.cos(p.rad), pyEndY + sRA * Math.sin(p.rad));
      ctx.stroke();
      ctx.restore();

      // Arco θ entre P (π/2) e Py (π/2 - θ)
      var rArc = Math.min(34, p.Py * scale * 0.42);
      ctx.save(); ctx.strokeStyle = COR.amber; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, rArc, Math.PI / 2 - p.rad, Math.PI / 2);
      ctx.stroke();
      var aMid = Math.PI / 2 - p.rad / 2;
      ctx.fillStyle = COR.amber; ctx.font = '800 11.5px -apple-system, sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('θ', cx + (rArc + 11) * Math.cos(aMid), cy + (rArc + 11) * Math.sin(aMid));
      ctx.restore();

      seta(ctx, cx, cy, cx, pEndY, COR.red, 2.8, 'P', -14, 2);
      seta(ctx, cx, cy, cx - p.N * scale * Math.sin(p.rad), cy - p.N * scale * Math.cos(p.rad), COR.pri, 2.8, 'N', -16, -2);
      seta(ctx, cx, cy, pxEndX, pxEndY, COR.amber, 2.6, 'Px', -18, 10);
      seta(ctx, cx, cy, pyEndX, pyEndY, '#475569', 2.4, 'Py', 18, 4);
      if (p.fat > 0.5) seta(ctx, cx, cy, cx + p.fat * scale * Math.cos(p.rad), cy - p.fat * scale * Math.sin(p.rad), COR.green, 2.6, 'fat', 18, -8);

      // Ponto do centro de massa
      ctx.fillStyle = COR.text;
      ctx.beginPath(); ctx.arc(cx, cy, 3.2, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.2; ctx.stroke();

      // Card de status
      var stTxt = p.escorrega ? ('Escorrega • a = ' + fmt(p.a, 2) + ' m/s²') : 'Equilíbrio estático (Px ≤ μN)';
      ctx.font = '800 12.5px -apple-system, sans-serif';
      var tw = ctx.measureText(stTxt).width + 26;
      ctx.fillStyle = p.escorrega ? '#FEF2F2' : '#F0FDF4';
      ctx.strokeStyle = p.escorrega ? '#FECACA' : '#BBF7D0';
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(22, 18, tw, 32, 8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = p.escorrega ? COR.red : COR.green;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText(stTxt, 35, 34);

      if (window.CFIS && window.CFIS.desenharMarcaDagua) window.CFIS.desenharMarcaDagua(ctx, w, h);
    }

    function tick(ts) {
      if (!playing) return;
      if (document.hidden) { lastTs = ts; raf = requestAnimationFrame(tick); return; }
      var p = getParams();
      if (!p.escorrega) { playing = false; btnPlay.textContent = '▶ Soltar Bloco'; desenhar(); return; }
      if (!lastTs) lastTs = ts;
      var dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      vel += (p.a * 0.14) * dt;
      posFrac += vel * dt;
      if (posFrac >= 0.88) { posFrac = 0.88; playing = false; btnPlay.textContent = '▶ Soltar Bloco'; }
      desenhar();
      if (playing) raf = requestAnimationFrame(tick);
    }

    function parar() { playing = false; if (raf) cancelAnimationFrame(raf); btnPlay.textContent = '▶ Soltar Bloco'; }

    function novoDesafio() {
      revelarDesafio = false; chuteIn.value = ''; feedbackEl.textContent = '';
      var mu = [0.25, 0.4, 0.58, 0.75, 1.0][Math.floor(Math.random() * 5)];
      sMu.value = mu; sAng.value = 15; posFrac = 0.22; vel = 0;
      desafioTxt.innerHTML = 'Dado $\\mu_e = ' + fmt(mu, 2) + '$, qual é o ângulo limite $\\theta_{\\lim}$ (em graus) para o bloco começar a escorregar?';
      rM(desafioTxt);
      desenhar();
    }

    btnPlay.addEventListener('click', function () {
      if (playing) { parar(); return; }
      if (!getParams().escorrega) {
        if (window.CFIS && window.CFIS.mostrarAviso) window.CFIS.mostrarAviso('Em equilíbrio estático: aumente θ ou reduza μ para deslizar!');
        return;
      }
      if (posFrac >= 0.85) { posFrac = 0.18; vel = 0; }
      playing = true; lastTs = 0; btnPlay.textContent = '⏸ Pausar';
      raf = requestAnimationFrame(tick);
    });
    btnReset.addEventListener('click', function () { parar(); posFrac = 0.22; vel = 0; desenhar(); });
    btnExp.addEventListener('click', function () { exportarPNG(cv, 'cfis2-m0-plano-inclinado'); });
    [sM, sAng, sMu].forEach(function (el) { el.addEventListener('input', function () { parar(); posFrac = 0.22; vel = 0; desenhar(); }); });

    document.querySelectorAll('[data-m0r-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        parar(); posFrac = 0.22; vel = 0;
        var k = b.getAttribute('data-m0r-preset');
        if (k === 'eq') { sAng.value = 20; sMu.value = 0.6; }
        else if (k === 'lim') { sAng.value = 30; sMu.value = 0.55; }
        else if (k === 'desc') { sAng.value = 38; sMu.value = 0.25; }
        else { sAng.value = 30; sMu.value = 0; }
        desenhar();
      });
    });

    document.querySelectorAll('[data-m0r-mode]').forEach(function (b) {
      b.addEventListener('click', function () {
        modo = b.getAttribute('data-m0r-mode');
        document.querySelectorAll('[data-m0r-mode]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        desafioBox.style.display = modo === 'desafio' ? '' : 'none';
        if (modo === 'desafio') novoDesafio();
        else { revelarDesafio = true; desenhar(); }
      });
    });

    byId('btn-m0r-novo').addEventListener('click', novoDesafio);
    byId('btn-m0r-check').addEventListener('click', function () {
      var val = parseFloat(chuteIn.value);
      var p = getParams();
      if (!isFinite(val)) { feedbackEl.textContent = 'Digite um ângulo em graus.'; feedbackEl.style.color = COR.red; return; }
      revelarDesafio = true;
      var ok = Math.abs(val - p.angLim) <= 1.8;
      feedbackEl.style.color = ok ? COR.green : COR.red;
      feedbackEl.textContent = (ok ? '✓ Correto! ' : 'Quase! ') + 'θ_lim = arctan(' + fmt(p.mu, 2) + ') ≈ ' + fmt(p.angLim, 1) + '°.';
      desenhar();
    });

    window.addEventListener('resize', desenhar);
    desenhar();
  }

  /* ==================== BANCADA 3: VETORES & CONVERSOR SI ==================== */
  function initLabVet() {
    var cv = byId('cv-m0-vet');
    if (!cv) return;
    var sF = byId('m0v-f'), sA = byId('m0v-a'), btnExp = byId('btn-m0v-exp');
    var cTipo = byId('m0v-conv-tipo'), cVal = byId('m0v-conv-val'), cOut = byId('m0v-conv-out');

    function converter() {
      var v = parseFloat(cVal.value);
      if (!isFinite(v)) { cOut.textContent = '—'; return; }
      var t = cTipo.value;
      var txt = '';
      if (t === 'kmh-ms') txt = fmt(v / 3.6, 3) + ' m/s';
      else if (t === 'cm2-m2') txt = fmt(v * 1e-4, 6) + ' m²';
      else if (t === 'l-m3') txt = fmt(v * 1e-3, 5) + ' m³';
      else if (t === 'gcm3-kgm3') txt = fmt(v * 1000, 1) + ' kg/m³';
      else if (t === 'cal-j') txt = fmt(v * 4.184, 2) + ' J';
      else if (t === 'kwh-j') txt = fmt(v * 3.6e6, 0) + ' J  (' + fmt(v * 3.6, 2) + ' MJ)';
      cOut.textContent = txt;
    }

    function desenhar() {
      var F = parseFloat(sF.value), deg = parseFloat(sA.value), rad = deg * Math.PI / 180;
      var Fx = F * Math.cos(rad), Fy = F * Math.sin(rad);
      byId('m0v-f-lbl').textContent = fmt(F, 0) + ' N';
      byId('m0v-a-lbl').textContent = fmt(deg, 0) + '°';
      byId('m0v-out-fx').textContent = fmt(Fx, 1) + ' N';
      byId('m0v-out-fy').textContent = fmt(Fy, 1) + ' N';
      byId('m0v-out-cos').textContent = fmt(Math.cos(rad), 3);
      byId('m0v-out-sin').textContent = fmt(Math.sin(rad), 3);

      var c = setupHiDPI(cv), ctx = c.ctx, w = c.w, h = c.h;
      ctx.fillStyle = COR.bg; ctx.fillRect(0, 0, w, h);

      var ox = Math.round(w * 0.44), oy = Math.round(h * 0.78);
      var maxR = Math.min(w * 0.42, h * 0.62);
      var len = (F / 200) * maxR;
      var tx = ox + len * Math.cos(rad), ty = oy - len * Math.sin(rad);

      // Grade e eixos
      ctx.strokeStyle = COR.grid; ctx.lineWidth = 1;
      for (var g = -4; g <= 4; g++) {
        ctx.beginPath(); ctx.moveTo(ox + g * 40, 18); ctx.lineTo(ox + g * 40, h - 18); ctx.stroke();
      }
      ctx.strokeStyle = COR.axis; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(22, oy); ctx.lineTo(w - 22, oy); ctx.moveTo(ox, h - 18); ctx.lineTo(ox, 20); ctx.stroke();

      // Projeções tracejadas exatas
      ctx.save(); ctx.setLineDash([4, 3]); ctx.strokeStyle = '#64748B'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(tx, oy); ctx.moveTo(tx, ty); ctx.lineTo(ox, ty); ctx.stroke(); ctx.restore();

      // Arco θ
      if (deg > 0) {
        ctx.strokeStyle = COR.amber; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.arc(ox, oy, 34, -rad, 0); ctx.stroke();
        ctx.fillStyle = COR.amber; ctx.font = '800 12px -apple-system, sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('θ=' + deg + '°', ox + 50 * Math.cos(rad / 2), oy - 50 * Math.sin(rad / 2));
      }

      if (Math.abs(Fx) > 0.5) seta(ctx, ox, oy, tx, oy, COR.green, 2.8, 'Fx', 0, 16);
      if (Math.abs(Fy) > 0.5) seta(ctx, ox, oy, ox, ty, COR.amber, 2.6, 'Fy', -18, 0);
      seta(ctx, ox, oy, tx, ty, COR.pri, 3.4, 'F', 14 * Math.cos(rad), -14 * Math.sin(rad));

      ctx.fillStyle = COR.text; ctx.beginPath(); ctx.arc(ox, oy, 3.5, 0, Math.PI * 2); ctx.fill();
      if (window.CFIS && window.CFIS.desenharMarcaDagua) window.CFIS.desenharMarcaDagua(ctx, w, h);
    }

    [sF, sA].forEach(function (el) { el.addEventListener('input', desenhar); });
    [cTipo, cVal].forEach(function (el) { el.addEventListener('input', converter); el.addEventListener('change', converter); });
    document.querySelectorAll('[data-m0v-ang]').forEach(function (b) {
      b.addEventListener('click', function () { sA.value = b.getAttribute('data-m0v-ang'); desenhar(); });
    });
    if (btnExp) btnExp.addEventListener('click', function () { exportarPNG(cv, 'cfis2-m0-vetores-si'); });
    window.addEventListener('resize', desenhar);
    converter();
    desenhar();
  }

  document.addEventListener('DOMContentLoaded', function () {
    initConceitoM0();
    if (window.CFIS && typeof window.CFIS.iniciarExemploDesafio === 'function') {
      window.CFIS.iniciarExemploDesafio(EXDES_M0);
    }
    document.querySelectorAll('[data-lab-guia]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-lab-guia');
        if (window.CFIS && typeof window.CFIS.abrirGuiaBancada === 'function' && GUIAS_M0[id]) {
          window.CFIS.abrirGuiaBancada(GUIAS_M0[id]);
        }
      });
    });
    initTabsLab();
    initLabVt();
    initLabRampa();
    initLabVet();
  });
})();
