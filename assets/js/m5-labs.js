/* =========================================================================
   CFIS II — Módulo M5 • Conceito Interativo, ExDes (5 pares/tópico) e
   Laboratórios Virtuais HiDPI (Poço de Potencial & Canhão de Newton / Escape)
   Marca d'água obrigatória: CFIS.desenharMarcaDagua(ctx, w, h)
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

  // Constantes planetárias reais (SI)
  var G = 6.6743e-11;
  var PLANETAS = {
    lua: {
      nome: 'Lua', cor: '#94A3B8', corBorda: '#CBD5E1',
      M: 7.342e22, R: 1.7374e6
    },
    marte: {
      nome: 'Marte', cor: '#DC2626', corBorda: '#FCA5A5',
      M: 6.417e23, R: 3.3895e6
    },
    terra: {
      nome: 'Terra', cor: '#2563EB', corBorda: '#93C5FD',
      M: 5.972e24, R: 6.371e6
    },
    jupiter: {
      nome: 'Júpiter', cor: '#D97706', corBorda: '#FDE68A',
      M: 1.898e27, R: 6.9911e7
    }
  };
  Object.keys(PLANETAS).forEach(function (k) {
    var pl = PLANETAS[k];
    pl.mu = G * pl.M;
    pl.g0 = pl.mu / (pl.R * pl.R);
    pl.vOrb = Math.sqrt(pl.mu / pl.R) / 1000;     // km/s
    pl.vEsc = Math.sqrt(2 * pl.mu / pl.R) / 1000; // km/s
    pl.u0MJ = -(pl.mu / pl.R) / 1e6;              // MJ/kg
  });

  function byId(id) { return document.getElementById(id); }
  function rM(el) { if (el && window.CFIS && window.CFIS.renderizarMath) window.CFIS.renderizarMath(el); }
  function fmt(n, c) { return window.CFIS ? window.CFIS.fmtBr(n, c) : Number(n).toFixed(c === undefined ? 1 : c); }

  function setupHiDPI(canvas) {
    var rect = canvas.getBoundingClientRect();
    var w = Math.max(320, Math.round(rect.width || 720));
    var h = Math.max(280, Math.round(rect.height || 390));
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

  function initConceitoM5() {
    var st = { poco: 0, ponte: 0, orb: 0, esc: 0 };
    var map = {
      'm5-poco': function () {
        st.poco = (st.poco + 1) % 3;
        stepG('m5-poco', st.poco, true);
        var info = [
          { l: 'Superfície ($r = R$): fundo do poço, $U_0 = -GMm/R$', i: 'r = R (1/3)' },
          { l: 'Subindo para $r = 2R$: $U = U_0/2$ (metade do caminho até escapar!)', i: 'r = 2R (2/3)' },
          { l: 'Infinito ($r \\to \\infty$): $U(\\infty) = 0$ (referência universal)', i: 'r → ∞ (3/3)' }
        ];
        byId('ltx-m5-poco').innerHTML = info[st.poco].l;
        byId('ind-m5-poco').textContent = info[st.poco].i;
        rM(byId('ltx-m5-poco'));
      },
      'm5-ponte': function () {
        st.ponte = (st.ponte + 1) % 3;
        stepG('m5-ponte', st.ponte, false);
        var info = [
          { l: 'Perto do solo ($h \\ll R$): a curva $U(r)$ coincide com a reta $mgh$', i: 'h ≪ R (1/3)' },
          { l: 'Altitude média ($h = 0{,}25R$): $mgh$ já superestima $\\Delta U$ em $+25\\%$', i: 'h = 0,25R (2/3)' },
          { l: 'Grande altitude ($h = R$): $mgh$ superestima em $+100\\%$ — use $-GMm/r$!', i: 'h = R (3/3)' }
        ];
        byId('ltx-m5-ponte').innerHTML = info[st.ponte].l;
        byId('ind-m5-ponte').textContent = info[st.ponte].i;
        rM(byId('ltx-m5-ponte'));
      },
      'm5-orb': function () {
        st.orb = (st.orb + 1) % 3;
        stepG('m5-orb', st.orb, false);
        var info = [
          { l: 'Estado <strong>ligado</strong> ($E < 0$): órbita circular ou elíptica fechada', i: 'E < 0 (1/3)' },
          { l: 'Limite <strong>parabólico</strong> ($E = 0$): escapa com $v_\\infty = 0$', i: 'E = 0 (2/3)' },
          { l: 'Estado <strong>livre</strong> ($E > 0$): escape hiperbólico com $v_\\infty > 0$', i: 'E > 0 (3/3)' }
        ];
        byId('ltx-m5-orb').innerHTML = info[st.orb].l;
        byId('ind-m5-orb').textContent = info[st.orb].i;
        rM(byId('ltx-m5-orb'));
      },
      'm5-esc': function () {
        st.esc = (st.esc + 1) % 3;
        stepG('m5-esc', st.esc, true);
        var info = [
          { l: '$v_0 < 7{,}9\\,\\text{km/s}$: trajetória balística (cai de volta à Terra)', i: 'Suborbital (1/3)' },
          { l: '$v_0 = 7{,}9\\,\\text{km/s}$: entra em órbita circular rasante ($v_1$)', i: 'Órbita v₁ (2/3)' },
          { l: '$v_0 \\ge 11{,}2\\,\\text{km/s}$: <strong>escape!</strong> ($v_{\\text{esc}} = \\sqrt{2}\\,v_1$)', i: 'Escape (3/3)' }
        ];
        byId('ltx-m5-esc').innerHTML = info[st.esc].l;
        byId('ind-m5-esc').textContent = info[st.esc].i;
        rM(byId('ltx-m5-esc'));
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
  var EXDES_M5 = {
    'm5-t1': [
      {
        ex: 'Na superfície da Terra, $U_0/m = -GM_T/R_T \\approx -62{,}6\\,\\text{MJ/kg}$.',
        ch: 'Quanto vale $U(r)/m$ a uma altitude $h = R_T$ ($r = 2R_T$)?',
        re: '$U/m = -62{,}6 / 2 = \\mathbf{-31{,}3\\,\\text{MJ/kg}}$ (mais alto no poço!).'
      },
      {
        ex: 'Ao afastar-se de $U_1 = -60\\,\\text{GJ}$ para $U_2 = -20\\,\\text{GJ}$, temos $\\Delta U = (-20) - (-60) = +40\\,\\text{GJ}$.',
        ch: 'Quando uma sonda se afasta do planeta, $U$ aumenta ou diminui?',
        re: '<strong>Aumenta</strong> (torna-se menos negativa até se aproximar de $0$).'
      },
      {
        ex: 'O trabalho da gravidade satisfaz $W_g = -\\Delta U$, independe do caminho.',
        ch: 'Se um foguete sobe em espiral em vez de linha reta até $r = 2R_T$, $\\Delta U$ muda?',
        re: '<strong>Não!</strong> A gravidade é uma força conservativa.'
      },
      {
        ex: 'Força cai com $1/r^2$, mas energia potencial cai em módulo com $1/r$.',
        ch: 'Ao dobrar $r$, $|U|$ e $F$ caem por quais fatores?',
        re: '$|U|$ cai pela <strong>metade</strong> ($/2$) e $F$ cai para um <strong>quarto</strong> ($/4$).'
      },
      {
        ex: 'A referência $U(\\infty) = 0$ garante que o zero é igual para todos os planetas do universo.',
        ch: 'Qual é o sinal de $U(r)$ em qualquer distância finita?',
        re: 'Sempre <strong>negativo</strong> ($U < 0$).'
      }
    ],
    'm5-t2': [
      {
        ex: 'Para $h = 100\\,\\text{m}$ na Terra, $h/R_T \\approx 1{,}6\\times 10^{-5}$: $mgh$ é exato até a 5ª casa!',
        ch: 'A que altitude aproximada $mgh$ começa a superestimar $\\Delta U$ em $1\\%$?',
        re: '$h = 0{,}01\\,R_T \\approx \\mathbf{63{,}7\\,\\text{km}}$ (limiar do espaço!).'
      },
      {
        ex: 'A razão exata é $\\dfrac{mgh}{\\Delta U} = 1 + \\dfrac{h}{R}$.',
        ch: 'Qual o erro percentual ao usar $mgh$ para elevar um satélite até $h = R_T$?',
        re: '$1 + 1 = 2 \\implies$ superestima em $\\mathbf{+100\\%}$ (o dobro da energia real!).'
      },
      {
        ex: 'Como $\\Delta U = \\frac{GMmh}{R(R+h)}$, se $R+h \\approx R$, sobra $\\frac{GM}{R^2}mh = mgh$.',
        ch: 'Qual condição física permite fazer $R + h \\approx R$?',
        re: '$\\mathbf{h \\ll R}$ (altitude desprezível frente ao raio do planeta).'
      },
      {
        ex: 'Em uma hidrelétrica com queda de $120\\,\\text{m}$, $mgh$ tem erro menor que $0{,}002\\%$.',
        ch: 'Faz sentido usar $U = -GMm/r$ para dimensionar uma barragem?',
        re: '<strong>Não</strong> — $mgh$ é muito mais prático e igualmente preciso nessa escala!'
      },
      {
        ex: 'A $h = 408\\,\\text{km}$ (ISS), $h/R_T = 408/6371 \\approx 6{,}4\\%$.',
        ch: 'O erro de $mgh$ na altitude da ISS é maior ou menor que $5\\%$?',
        re: '<strong>Maior</strong> ($\\approx +6{,}4\\%$). Para órbitas, use sempre $-GMm/r$!'
      }
    ],
    'm5-t3': [
      {
        ex: 'Em órbita circular: se $E = -4{,}5\\,\\text{GJ}$, então $K = +4{,}5\\,\\text{GJ}$ e $U = -9{,}0\\,\\text{GJ}$.',
        ch: 'Um satélite circular tem $K = +3{,}0\\,\\text{GJ}$. Quanto valem $U$ e $E$?',
        re: '$U = -2K = \\mathbf{-6{,}0\\,\\text{GJ}}$ e $E = -K = \\mathbf{-3{,}0\\,\\text{GJ}}$.'
      },
      {
        ex: 'Para libertar um satélite de órbita circular ($E = -K$) para o infinito ($E = 0$), precisamos fornecer $+K$.',
        ch: 'Se um satélite em órbita circular tem $v_{\\text{orb}}$, basta multiplicar $v$ por quanto para escapar?',
        re: 'Por $\\mathbf{\\sqrt{2}} \\approx 1{,}414$ (isso dobra $K$!).'
      },
      {
        ex: 'Sinal de $E$: $E < 0$ ligada (elipse/círculo); $E = 0$ parabólica; $E > 0$ hiperbólica.',
        ch: 'Uma sonda tem $K = +8\\,\\text{GJ}$ e $U = -6\\,\\text{GJ}$. Ela está ligada ou escapando?',
        re: '$E = +8 - 6 = +2\\,\\text{GJ} > 0 \\implies$ <strong>escapando (hiperbólica)</strong>!'
      },
      {
        ex: 'Paradoxo do arrasto: ao perder energia ($E$ mais negativo), o satélite cai para $r$ menor e $v = \\sqrt{GM/r}$ <strong>aumenta</strong>!',
        ch: 'Por que isso parece contradizer o atrito freando um carro?',
        re: 'Porque ao cair no poço gravitacional, a energia potencial perdida converte-se em <strong>dobro</strong> de cinética!'
      },
      {
        ex: 'A energia de uma órbita elíptica $E = -GMm/(2a)$ depende apenas do semieixo maior $a$.',
        ch: 'Duas órbitas (uma circular de raio $a$ e outra bem excêntrica de semieixo $a$) têm a mesma energia $E$?',
        re: '<strong>Sim!</strong> A energia total depende somente de $a$.'
      }
    ],
    'm5-t4': [
      {
        ex: 'Terra: $v_1 = 7{,}91\\,\\text{km/s}$ e $v_{\\text{esc}} = \\sqrt{2}\\,v_1 = 11{,}19\\,\\text{km/s}$.',
        ch: 'Se um planeta hipotético tem $v_1 = 5{,}0\\,\\text{km/s}$, qual é sua velocidade de escape?',
        re: '$v_{\\text{esc}} = 5{,}0 \\times \\sqrt{2} \\approx \\mathbf{7{,}07\\,\\text{km/s}}$.'
      },
      {
        ex: 'Lua: $v_{\\text{esc}} \\approx 2{,}38\\,\\text{km/s}$; Marte: $5{,}03\\,\\text{km/s}$; Júpiter: $59{,}5\\,\\text{km/s}$.',
        ch: 'Por que Júpiter retém hidrogênio e hélio enquanto a Lua não tem atmosfera?',
        re: 'Porque $v_{\\text{esc}}$ em Júpiter é <strong>25× maior</strong> que na Lua, impedindo o escape térmico dos gases!'
      },
      {
        ex: 'Lançada da Terra a $15\\,\\text{km/s}$, a sonda chega ao infinito com $v_\\infty = \\sqrt{15^2 - 11{,}2^2} \\approx 10{,}0\\,\\text{km/s}$.',
        ch: 'E se for lançada exatamente a $11{,}19\\,\\text{km/s}$?',
        re: 'Chega ao infinito com $v_\\infty = \\mathbf{0\\,\\text{km/s}}$ (limite parabólico).'
      },
      {
        ex: 'Na fórmula $v_{\\text{esc}} = \\sqrt{2GM/R}$, não aparece a massa $m$ do foguete.',
        ch: 'Uma bola de tênis e uma nave de 100 toneladas têm a mesma velocidade de escape?',
        re: '<strong>Sim</strong> (sem atrito atmosférico); muda apenas a <em>energia</em> ($\\frac{1}{2}mv^2$) necessária!'
      },
      {
        ex: 'Igualando $v_{\\text{esc}} = c$, obtemos o Raio de Schwarzschild $R_S = 2GM/c^2$.',
        ch: 'Se a Terra fosse comprimida até virar buraco negro, qual seria aproximadamente seu raio?',
        re: 'Apenas $\\mathbf{8{,}9\\,\\text{mm}}$ (tamanho de uma bolinha de gude!).'
      }
    ]
  };

  /* ==================== GUIAS "ⓘ SOBRE" ==================== */
  var GUIAS_M5 = {
    poco: {
      titulo: 'Poço de Potencial Gravitacional U(r) = −GMm/r',
      subtitulo: 'Regimes ligado (E < 0), parabólico (E = 0) e hiperbólico (E > 0)',
      conceitos: [
        '<strong>Curva do poço:</strong> $U(r)/|U_0| = -R/r$ tende assintoticamente a zero quando $r \\to \\infty$.',
        '<strong>Energia cinética instantânea:</strong> $K(r) = E - U(r)$ — é a altura vertical entre a reta $E$ e a curva $U(r)$!'
      ],
      passos: [
        { titulo: 'Alterne os regimes de energia mecânica', subitens: ['Teste <em>Órbita Ligada</em> ($E<0$), <em>Circular 2R</em>, <em>Parabólico E = 0</em> e <em>Hiperbólico</em> ($E>0$).'] },
        { titulo: 'Acompanhe a sonda no poço de potencial', subitens: ['Em $E < 0$ ela bate em $r_{\\max}$ e retorna; em $E \\ge 0$ ela escapa para o infinito.'] },
        { titulo: 'Resolva no modo <strong>Desafio</strong>', subitens: ['Determine o ponto de retorno $r_{\\max}/R$ ou classifique o regime energético.'] }
      ],
      interacoes: [
        { nome: 'Gap de energia cinética', desc: 'Região sombreada entre $E$ e $U(r)$ mostra onde $K(r) > 0$.' },
        { nome: 'Pontos de retorno', desc: 'Para $E < 0$, marca exatamente onde $K = 0$ e $r = r_{\\max}$.' }
      ],
      dica: 'Em $E = -0{,}50\\,|U_0|$, a sonda mal sai de $R$ até $2R$; com apenas $+0{,}50\\,|U_0|$ a mais ela chega ao infinito!'
    },
    escape: {
      titulo: 'Canhão de Newton & Velocidade de Escape',
      subtitulo: 'Integração numérica RK4 da trajetória em Lua, Marte, Terra e Júpiter',
      conceitos: [
        '<strong>Velocidade orbital rasante:</strong> $v_1 = \\sqrt{GM/R}$ (órbita circular).',
        '<strong>Velocidade de escape:</strong> $v_{\\text{esc}} = \\sqrt{2GM/R} = \\sqrt{2}\\,v_1$ (escape parabólico).'
      ],
      passos: [
        { titulo: 'Escolha o astro de lançamento', subitens: ['Alterne entre <em>Lua</em>, <em>Marte</em>, <em>Terra</em> e <em>Júpiter</em>.'] },
        { titulo: 'Dispare com diferentes velocidades iniciais', subitens: ['Use os botões <em>Suborbital</em>, <em>Circular</em>, <em>Elipse</em>, <em>Escape</em> e <em>Hiperbólico</em> ou ajuste $v_0$.'] },
        { titulo: 'Calcule $v_{\\text{esc}}$ no modo <strong>Desafio</strong>', subitens: ['Aplique $v_{\\text{esc}} = \\sqrt{2g_0 R}$ para o astro sorteado e verifique.'] }
      ],
      interacoes: [
        { nome: 'Física RK4 real', desc: 'A trajetória não é um desenho fixo — é integrada passo a passo pela Lei de Newton!' },
        { nome: 'Velocidade residual', desc: 'Quando $v_0 > v_{\\text{esc}}$, calcula $v_\\infty = \\sqrt{v_0^2 - v_{\\text{esc}}^2}$.' }
      ],
      dica: 'Repare como a torre de lançamento tem uma pequena altura ($3{,}5\\%$ de $R$), permitindo órbitas limpas acima da superfície!'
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

  /* ==================== BANCADA 1: POÇO DE POTENCIAL ==================== */
  function initLabPoco() {
    var cv = byId('cv-m5-poco');
    if (!cv) return;
    var sE = byId('m5p-e');
    var btnPlay = byId('btn-m5p-play'), btnReset = byId('btn-m5p-reset'), btnExp = byId('btn-m5p-exp');
    var desafioBox = byId('m5p-desafio-box'), desafioTxt = byId('m5p-desafio-txt'), chuteIn = byId('m5p-chute'), feedbackEl = byId('m5p-feedback');
    var modo = 'explorar', playing = true, raf = null, lastTs = 0, fase = 0, revelar = false;
    var u0MJ = Math.abs(PLANETAS.terra.u0MJ); // ~62.6 MJ/kg

    function getP() {
      var eNorm = parseFloat(sE.value); // E / |U0|
      var eMJ = eNorm * u0MJ;
      var regime, corReg, rMaxR = Infinity, vInf = 0;
      if (eNorm < -0.005) {
        regime = 'LIGADO (E < 0)';
        corReg = COR.green;
        rMaxR = -1 / eNorm;
      } else if (Math.abs(eNorm) <= 0.005) {
        regime = 'PARABÓLICO (E = 0)';
        corReg = COR.amber;
        rMaxR = Infinity; vInf = 0;
      } else {
        regime = 'HIPERBÓLICO (E > 0)';
        corReg = COR.red;
        rMaxR = Infinity;
        vInf = Math.sqrt(2 * eMJ * 1e6) / 1000; // km/s
      }
      var kSupMJ = (eNorm + 1) * u0MJ;
      var v0kms = kSupMJ > 0 ? Math.sqrt(2 * kSupMJ * 1e6) / 1000 : 0;
      return { eNorm: eNorm, eMJ: eMJ, kSupMJ: kSupMJ, v0kms: v0kms, rMaxR: rMaxR, vInf: vInf, regime: regime, corReg: corReg };
    }

    function desenhar() {
      var p = getP();
      var esconder = (modo === 'desafio' && !revelar);

      byId('m5p-e-lbl').textContent = (p.eNorm >= 0 ? '+' : '') + fmt(p.eNorm, 2) + ' |U₀| (' + fmt(p.eMJ, 1) + ' MJ/kg)';
      byId('m5p-out-reg').textContent = esconder ? '?' : p.regime;
      byId('m5p-out-reg').style.color = esconder ? '' : p.corReg;
      byId('m5p-out-k').textContent = esconder ? '?' : (fmt(p.kSupMJ, 1) + ' MJ/kg');
      byId('m5p-out-v0').textContent = esconder ? '?' : (fmt(p.v0kms, 2) + ' km/s');
      byId('m5p-out-rmax').textContent = esconder ? '?' : (isFinite(p.rMaxR) ? (fmt(p.rMaxR, 2) + ' R') : '∞ (escapa)');
      byId('m5p-out-vinf').textContent = esconder ? '?' : (p.eNorm > 0.005 ? (fmt(p.vInf, 2) + ' km/s') : (isFinite(p.rMaxR) ? '—' : '0,00 km/s'));

      var c = setupHiDPI(cv), ctx = c.ctx, w = c.w, h = c.h;
      ctx.fillStyle = COR.bg; ctx.fillRect(0, 0, w, h);

      var pL = 62, pR = 30, pT = 32, pB = 46;
      var gw = w - pL - pR, gh = h - pT - pB;
      var rMinPlot = 0.6, rMaxPlot = 7.5;
      var eMinPlot = -1.12, eMaxPlot = 0.62;
      function X(r) { return pL + ((r - rMinPlot) / (rMaxPlot - rMinPlot)) * gw; }
      function Y(en) { return pT + ((eMaxPlot - en) / (eMaxPlot - eMinPlot)) * gh; }

      // Grade horizontal
      ctx.strokeStyle = COR.grid; ctx.lineWidth = 1;
      [-1.0, -0.5, 0, 0.5].forEach(function (ev) {
        ctx.beginPath(); ctx.moveTo(pL, Y(ev)); ctx.lineTo(pL + gw, Y(ev)); ctx.stroke();
        ctx.fillStyle = COR.muted; ctx.font = '600 10.5px -apple-system, sans-serif'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
        ctx.fillText((ev > 0 ? '+' : '') + fmt(ev, 1), pL - 8, Y(ev));
      });
      // Grade vertical (raios planetários)
      for (var rr = 1; rr <= 7; rr++) {
        ctx.beginPath(); ctx.moveTo(X(rr), pT); ctx.lineTo(X(rr), pT + gh); ctx.stroke();
        ctx.fillStyle = COR.muted; ctx.font = '600 10.5px -apple-system, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
        ctx.fillText(rr === 1 ? 'R' : (rr + 'R'), X(rr), pT + gh + 8);
      }

      // Interior do planeta r < R
      ctx.fillStyle = 'rgba(148,163,184,0.18)';
      ctx.fillRect(pL, pT, X(1) - pL, gh);
      ctx.fillStyle = COR.muted; ctx.font = '700 10px -apple-system, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('r < R', (pL + X(1)) / 2, pT + gh - 20);

      // Área permitida K(r) = E - U(r) > 0
      var rLimitFill = isFinite(p.rMaxR) ? Math.min(rMaxPlot, p.rMaxR) : rMaxPlot;
      if (rLimitFill > 1) {
        ctx.fillStyle = p.eNorm < -0.005 ? 'rgba(21,128,61,0.15)' : (p.eNorm <= 0.005 ? 'rgba(217,119,6,0.15)' : 'rgba(185,28,28,0.14)');
        ctx.beginPath();
        ctx.moveTo(X(1), Y(p.eNorm));
        for (var i = 0; i <= 120; i++) {
          var ri = 1 + ((rLimitFill - 1) * i) / 120;
          ctx.lineTo(X(ri), Y(-1 / ri));
        }
        ctx.lineTo(X(rLimitFill), Y(p.eNorm));
        ctx.closePath(); ctx.fill();
      }

      // Região proibida (se E < 0 e rMaxR < rMaxPlot)
      if (!esconder && isFinite(p.rMaxR) && p.rMaxR < rMaxPlot) {
        ctx.fillStyle = 'rgba(185,28,28,0.06)';
        ctx.fillRect(X(p.rMaxR), pT, X(rMaxPlot) - X(p.rMaxR), gh);
        ctx.save(); ctx.setLineDash([4, 3]); ctx.strokeStyle = COR.red; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(X(p.rMaxR), Y(p.eNorm)); ctx.lineTo(X(p.rMaxR), pT + gh); ctx.stroke(); ctx.restore();
        ctx.fillStyle = COR.red; ctx.font = '800 10.5px -apple-system, sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('r_máx = ' + fmt(p.rMaxR, 2) + 'R', X(p.rMaxR), pT + 14);
      }

      // Eixo E = 0 e eixo vertical
      ctx.strokeStyle = COR.axis; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(pL, Y(0)); ctx.lineTo(pL + gw, Y(0)); ctx.moveTo(pL, pT); ctx.lineTo(pL, pT + gh); ctx.stroke();

      // Curva U(r) = -1/r
      ctx.strokeStyle = COR.pri; ctx.lineWidth = 3.2;
      ctx.beginPath();
      for (var j = 0; j <= 160; j++) {
        var rj = 1 + ((rMaxPlot - 1) * j) / 160;
        if (j === 0) ctx.moveTo(X(rj), Y(-1 / rj));
        else ctx.lineTo(X(rj), Y(-1 / rj));
      }
      ctx.stroke();

      // Rótulo da curva U(r)
      ctx.fillStyle = COR.pri; ctx.font = '800 11.5px -apple-system, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText('U(r) = −GMm / r', X(2.1), Y(-0.78));

      // Linha horizontal da energia total E
      ctx.save();
      ctx.strokeStyle = p.corReg; ctx.lineWidth = 2.6;
      if (p.eNorm > 0.005) ctx.setLineDash([7, 4]);
      ctx.beginPath(); ctx.moveTo(X(1), Y(p.eNorm)); ctx.lineTo(X(rMaxPlot), Y(p.eNorm)); ctx.stroke();
      ctx.restore();

      ctx.fillStyle = p.corReg; ctx.font = '800 11.5px -apple-system, sans-serif'; ctx.textAlign = 'right';
      ctx.fillText('E = ' + (p.eNorm >= 0 ? '+' : '') + fmt(p.eNorm, 2) + ' |U₀|  •  ' + (esconder ? '?' : p.regime), pL + gw - 6, Y(p.eNorm) - 8);

      // Sonda animada ao longo do eixo permitido
      var rCur;
      if (isFinite(p.rMaxR)) {
        var rCap = Math.min(rMaxPlot, p.rMaxR);
        var osc = 0.5 - 0.5 * Math.cos(fase);
        rCur = 1 + (rCap - 1) * osc;
      } else {
        var prog = (fase / (Math.PI * 2)) % 1;
        rCur = 1 + (rMaxPlot - 1) * prog;
      }
      var uCur = -1 / rCur;
      // Barra vertical de K(rCur)
      ctx.strokeStyle = p.corReg; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(X(rCur), Y(uCur)); ctx.lineTo(X(rCur), Y(p.eNorm)); ctx.stroke();
      // Marcador na curva U e na linha E
      ctx.fillStyle = COR.pri; ctx.beginPath(); ctx.arc(X(rCur), Y(uCur), 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = p.corReg; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(X(rCur), Y(p.eNorm), 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      // Ponto de retorno se E < 0
      if (isFinite(p.rMaxR) && p.rMaxR <= rMaxPlot) {
        ctx.fillStyle = COR.red;
        ctx.beginPath(); ctx.arc(X(p.rMaxR), Y(p.eNorm), 5, 0, Math.PI * 2); ctx.fill();
      }

      // Eixo títulos
      ctx.fillStyle = COR.text; ctx.font = '800 11.5px -apple-system, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText('E / |U₀| (energia específica normalizada • Terra: |U₀| = 62,6 MJ/kg)', pL + 4, 16);
      ctx.textAlign = 'center';
      ctx.fillText('Distância ao centro do planeta (r / R)', pL + gw / 2, h - 14);

      if (window.CFIS && window.CFIS.desenharMarcaDagua) window.CFIS.desenharMarcaDagua(ctx, w, h);
    }

    function tick(ts) {
      if (!playing) return;
      if (document.hidden) { lastTs = ts; raf = requestAnimationFrame(tick); return; }
      if (!lastTs) lastTs = ts;
      var dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      fase = (fase + dt * 1.4) % (Math.PI * 2);
      desenhar();
      raf = requestAnimationFrame(tick);
    }

    function novoDesafio() {
      revelar = false; chuteIn.value = ''; feedbackEl.textContent = '';
      var es = [-0.50, -0.40, -0.25, -0.20];
      var ePick = es[Math.floor(Math.random() * es.length)];
      sE.value = ePick;
      desafioTxt.innerHTML = 'Uma sonda parte de $r = R$ com $E = ' + fmt(ePick, 2) + '\\,|U_0|$. Qual é o ponto máximo de retorno $r_{\\max}/R$?';
      rM(desafioTxt);
      desenhar();
    }

    btnPlay.addEventListener('click', function () {
      playing = !playing;
      btnPlay.textContent = playing ? '⏸ Pausar' : '▶ Animar Sonda';
      if (playing) { lastTs = 0; raf = requestAnimationFrame(tick); }
      else if (raf) cancelAnimationFrame(raf);
    });
    btnReset.addEventListener('click', function () { fase = 0; desenhar(); });
    btnExp.addEventListener('click', function () { exportarPNG(cv, 'cfis2-m5-poco-potencial'); });
    sE.addEventListener('input', desenhar);

    document.querySelectorAll('[data-m5p-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-m5p-preset');
        if (k === 'ligado') sE.value = -0.40;
        else if (k === 'circ') sE.value = -0.25;
        else if (k === 'para') sE.value = 0.00;
        else sE.value = 0.30;
        fase = 0;
        desenhar();
      });
    });

    document.querySelectorAll('[data-m5p-mode]').forEach(function (b) {
      b.addEventListener('click', function () {
        modo = b.getAttribute('data-m5p-mode');
        document.querySelectorAll('[data-m5p-mode]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        desafioBox.style.display = modo === 'desafio' ? '' : 'none';
        if (modo === 'desafio') novoDesafio();
        else { revelar = true; desenhar(); }
      });
    });

    byId('btn-m5p-novo').addEventListener('click', novoDesafio);
    byId('btn-m5p-check').addEventListener('click', function () {
      var val = parseFloat(String(chuteIn.value).replace(',', '.')), p = getP();
      if (!isFinite(val)) { feedbackEl.textContent = 'Digite a razão r_máx / R.'; feedbackEl.style.color = COR.red; return; }
      revelar = true;
      var ok = Math.abs(val - p.rMaxR) <= Math.max(0.1, p.rMaxR * 0.04);
      feedbackEl.style.color = ok ? COR.green : COR.red;
      feedbackEl.textContent = (ok ? '✓ Perfeito! ' : 'Confira −1 / (E/|U₀|): ') + 'r_máx = ' + fmt(p.rMaxR, 2) + ' R.';
      desenhar();
    });

    window.addEventListener('resize', desenhar);
    desenhar();
    raf = requestAnimationFrame(tick);
  }

  /* ==================== BANCADA 2: CANHÃO DE NEWTON / ESCAPE (RK4) ==================== */
  function initLabEscape() {
    var cv = byId('cv-m5-escape');
    if (!cv) return;
    var sV = byId('m5e-v');
    var btnPlay = byId('btn-m5e-play'), btnReset = byId('btn-m5e-reset'), btnExp = byId('btn-m5e-exp');
    var desafioBox = byId('m5e-desafio-box'), desafioTxt = byId('m5e-desafio-txt'), chuteIn = byId('m5e-chute'), feedbackEl = byId('m5e-feedback');

    var planetaKey = 'terra';
    var modo = 'explorar', revelar = false;
    var r0Norm = 1.035; // Pequena torre acima da superfície
    var traj = [];
    var idxAnim = 0;
    var playing = false, raf = null;

    function syncSliderToPlanet(ratioVorb) {
      var pl = PLANETAS[planetaKey];
      var maxV = Math.ceil(pl.vEsc * 1.45 * 10) / 10;
      sV.min = (pl.vOrb * 0.35).toFixed(2);
      sV.max = maxV.toFixed(2);
      sV.step = (pl.vEsc / 120).toFixed(3);
      var target = (ratioVorb !== undefined) ? ratioVorb * pl.vOrb : pl.vOrb;
      sV.value = Math.min(maxV, Math.max(parseFloat(sV.min), target)).toFixed(2);
    }

    function integrarRK4(vNorm) {
      // Adimensional: R = 1, GM = 1, disparo horizontal do topo (0, r0Norm)
      var x = 0, y = r0Norm, vx = vNorm, vy = 0;
      var pts = [{ x: x, y: y, v: Math.hypot(vx, vy), r: r0Norm }];
      var dt = 0.015;
      var crashed = false;
      var escaped = false;
      var maxSteps = 2200;
      var prevAngle = Math.PI / 2;
      var swept = 0;

      function acc(px, py) {
        var r2 = px * px + py * py;
        var r3 = r2 * Math.sqrt(r2);
        return { ax: -px / r3, ay: -py / r3 };
      }

      for (var i = 0; i < maxSteps; i++) {
        var rCur = Math.hypot(x, y);
        if (rCur > 4.2) dt = 0.03;
        else dt = 0.014;

        var k1 = acc(x, y);
        var k1x = vx, k1y = vy, k1vx = k1.ax, k1vy = k1.ay;

        var k2 = acc(x + 0.5 * dt * k1x, y + 0.5 * dt * k1y);
        var k2x = vx + 0.5 * dt * k1vx, k2y = vy + 0.5 * dt * k1vy, k2vx = k2.ax, k2vy = k2.ay;

        var k3 = acc(x + 0.5 * dt * k2x, y + 0.5 * dt * k2y);
        var k3x = vx + 0.5 * dt * k2vx, k3y = vy + 0.5 * dt * k2vy, k3vx = k3.ax, k3vy = k3.ay;

        var k4 = acc(x + dt * k3x, y + dt * k3y);
        var k4x = vx + dt * k3vx, k4y = vy + dt * k3vy, k4vx = k4.ax, k4vy = k4.ay;

        x += (dt / 6) * (k1x + 2 * k2x + 2 * k3x + k4x);
        y += (dt / 6) * (k1y + 2 * k2y + 2 * k3y + k4y);
        vx += (dt / 6) * (k1vx + 2 * k2vx + 2 * k3vx + k4vx);
        vy += (dt / 6) * (k1vy + 2 * k2vy + 2 * k3vy + k4vy);

        var rNew = Math.hypot(x, y);
        pts.push({ x: x, y: y, v: Math.hypot(vx, vy), r: rNew });

        if (rNew <= 1.0) { crashed = true; break; }
        if (rNew >= 12.0) { escaped = true; break; }

        var ang = Math.atan2(y, x);
        var dAng = prevAngle - ang;
        if (dAng < -Math.PI) dAng += Math.PI * 2;
        if (dAng > Math.PI) dAng -= Math.PI * 2;
        swept += dAng;
        prevAngle = ang;
        if (swept >= Math.PI * 2.02) break; // Fechou 1 volta completa!
      }
      return { pts: pts, crashed: crashed, escaped: escaped };
    }

    function getP() {
      var pl = PLANETAS[planetaKey];
      var v0kms = parseFloat(sV.value);
      var vUnit = Math.sqrt(pl.mu / pl.R) / 1000; // km/s = vOrb
      var vNorm = v0kms / vUnit;
      var eNorm = 0.5 * vNorm * vNorm - 1 / r0Norm; // E / |U0|
      var vOrbTorre = pl.vOrb / Math.sqrt(r0Norm);
      var vEscTorre = pl.vEsc / Math.sqrt(r0Norm);
      var sim = integrarRK4(vNorm);

      var regime, cor;
      if (sim.crashed) {
        regime = 'QUEDA SUBORBITAL'; cor = '#94A3B8';
      } else if (eNorm < -0.004) {
        if (Math.abs(v0kms - vOrbTorre) / vOrbTorre < 0.03) {
          regime = 'ÓRBITA CIRCULAR'; cor = '#4ADE80';
        } else {
          regime = 'ÓRBITA ELÍPTICA'; cor = '#FBBF24';
        }
      } else if (eNorm <= 0.015) {
        regime = 'ESCAPE PARABÓLICO'; cor = '#FB923C';
      } else {
        regime = 'ESCAPE HIPERBÓLICO'; cor = '#F87171';
      }
      var vInf = eNorm > 0 ? Math.sqrt(2 * eNorm) * vUnit : 0;
      var eMJ = eNorm * Math.abs(pl.u0MJ);
      return {
        pl: pl, v0kms: v0kms, vNorm: vNorm, eNorm: eNorm, eMJ: eMJ,
        vOrbTorre: vOrbTorre, vEscTorre: vEscTorre,
        vInf: vInf, regime: regime, cor: cor, sim: sim
      };
    }

    function recomputar(autoPlay) {
      var p = getP();
      traj = p.sim.pts;
      if (autoPlay) {
        idxAnim = 0;
        playing = true;
        btnPlay.textContent = '⏸ Pausar';
        if (raf) cancelAnimationFrame(raf);
        raf = requestAnimationFrame(tick);
      } else {
        idxAnim = traj.length - 1;
        desenhar(p);
      }
    }

    function desenhar(pOpt) {
      var p = pOpt || getP();
      var esconder = (modo === 'desafio' && !revelar);

      byId('m5e-v-lbl').textContent = fmt(p.v0kms, 2) + ' km/s';
      byId('m5e-out-vorb').textContent = esconder ? '?' : (fmt(p.pl.vOrb, 2) + ' km/s');
      byId('m5e-out-vesc').textContent = esconder ? '?' : (fmt(p.pl.vEsc, 2) + ' km/s');
      byId('m5e-out-e').textContent = esconder ? '?' : ((p.eMJ >= 0 ? '+' : '') + fmt(p.eMJ, 1) + ' MJ/kg');
      byId('m5e-out-reg').textContent = esconder ? '?' : p.regime;
      byId('m5e-out-vinf').textContent = esconder ? '?' : (p.eNorm > 0.005 ? (fmt(p.vInf, 2) + ' km/s') : '—');

      var c = setupHiDPI(cv), ctx = c.ctx, w = c.w, h = c.h;
      ctx.fillStyle = '#0F172A'; ctx.fillRect(0, 0, w, h);

      // Estrelas
      ctx.fillStyle = 'rgba(255,255,255,0.28)';
      for (var s = 0; s < 60; s++) {
        ctx.beginPath();
        ctx.arc((s * 163 + 23) % w, (s * 89 + 47) % h, (s % 5 === 0) ? 1.5 : 0.85, 0, Math.PI * 2);
        ctx.fill();
      }

      // Auto-escala inteligente para manter planeta grande e legível
      var maxExtent = 1.65;
      for (var i = 0; i < traj.length; i++) {
        var d = Math.min(3.5, Math.hypot(traj[i].x, traj[i].y));
        if (d > maxExtent) maxExtent = d;
      }
      var scale = Math.min(w, h) * 0.43 / maxExtent;
      // Mantém o planeta no centro visual
      var cx = w * 0.46;
      var cy = h * 0.54;
      if (maxExtent > 2.2) {
        cx = w * 0.42; cy = h * 0.58;
      }

      // Trajetória completa prevista (tracejada suave)
      ctx.save();
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = p.cor;
      ctx.globalAlpha = 0.35;
      ctx.lineWidth = 2;
      ctx.beginPath();
      traj.forEach(function (pt, idx) {
        var sx = cx + pt.x * scale, sy = cy - pt.y * scale;
        if (idx === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
      });
      ctx.stroke();
      ctx.restore();

      // Trajetória animada percorrida
      var iEnd = Math.min(traj.length - 1, Math.max(0, Math.floor(idxAnim)));
      ctx.strokeStyle = p.cor;
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      for (var k = 0; k <= iEnd; k++) {
        var tx = cx + traj[k].x * scale, ty = cy - traj[k].y * scale;
        if (k === 0) ctx.moveTo(tx, ty); else ctx.lineTo(tx, ty);
      }
      ctx.stroke();

      // Planeta
      var rPx = Math.max(24, scale);
      var grad = ctx.createRadialGradient(cx - rPx * 0.25, cy - rPx * 0.25, rPx * 0.1, cx, cy, rPx);
      grad.addColorStop(0, p.pl.corBorda);
      grad.addColorStop(0.55, p.pl.cor);
      grad.addColorStop(1, '#0F172A');
      ctx.fillStyle = grad;
      ctx.beginPath(); ctx.arc(cx, cy, rPx, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = p.pl.corBorda; ctx.lineWidth = 1.8; ctx.stroke();

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 ' + Math.max(10, Math.min(13, Math.round(rPx * 0.26))) + 'px -apple-system, sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(p.pl.nome, cx, cy);

      // Torre do Canhão de Newton no polo norte
      ctx.strokeStyle = '#F8FAFC'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(cx, cy - rPx); ctx.lineTo(cx, cy - r0Norm * scale); ctx.stroke();

      // Projétil atual
      var cur = traj[iEnd];
      var px = cx + cur.x * scale, py = cy - cur.y * scale;
      ctx.fillStyle = p.cor; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(px, py, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      // Selo informativo no canto superior direito
      ctx.fillStyle = 'rgba(15,23,42,0.82)';
      ctx.strokeStyle = 'rgba(148,163,184,0.35)';
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.roundRect(w - 236, 14, 222, 74, 10); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#F8FAFC'; ctx.font = '800 11.5px -apple-system, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText(p.pl.nome + ' • g₀ = ' + fmt(p.pl.g0, 2) + ' m/s²', w - 222, 33);
      ctx.fillStyle = p.cor; ctx.font = '800 11px -apple-system, sans-serif';
      ctx.fillText(esconder ? 'Regime oculto no Desafio' : p.regime, w - 222, 53);
      ctx.fillStyle = '#CBD5E1'; ctx.font = '600 10.5px -apple-system, sans-serif';
      ctx.fillText('v₀ = ' + fmt(p.v0kms, 2) + ' / v_esc = ' + (esconder ? '?' : fmt(p.pl.vEsc, 2)) + ' km/s', w - 222, 72);

      // Legenda inferior esquerda
      ctx.fillStyle = 'rgba(203,213,225,0.85)'; ctx.font = '600 10px -apple-system, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText('Integração RK4 • Torre em r₀ = 1,035 R (sem arrasto atmosférico)', 16, h - 14);

      if (window.CFIS && window.CFIS.desenharMarcaDagua) {
        ctx.save(); ctx.globalAlpha = 0.55;
        window.CFIS.desenharMarcaDagua(ctx, w, h);
        ctx.restore();
      }
    }

    function tick() {
      if (!playing) return;
      idxAnim += Math.max(2, traj.length / 190);
      if (idxAnim >= traj.length - 1) {
        idxAnim = traj.length - 1;
        playing = false;
        btnPlay.textContent = '▶ Disparar';
      }
      desenhar();
      if (playing) raf = requestAnimationFrame(tick);
    }

    function novoDesafio() {
      revelar = false; chuteIn.value = ''; feedbackEl.textContent = '';
      var chaves = Object.keys(PLANETAS);
      planetaKey = chaves[Math.floor(Math.random() * chaves.length)];
      document.querySelectorAll('[data-m5e-planeta]').forEach(function (x) {
        x.classList.toggle('ativo', x.getAttribute('data-m5e-planeta') === planetaKey);
      });
      syncSliderToPlanet(1.0);
      var pl = PLANETAS[planetaKey];
      desafioTxt.innerHTML = 'No planeta <strong>' + pl.nome + '</strong> ($g_0 = ' + fmt(pl.g0, 2) + '\\,\\text{m/s}^2$, $R = ' + fmt(pl.R / 1000, 0) + '\\,\\text{km}$), calcule $v_{\\text{esc}}$ em km/s:';
      rM(desafioTxt);
      recomputar(false);
    }

    document.querySelectorAll('[data-m5e-planeta]').forEach(function (b) {
      b.addEventListener('click', function () {
        planetaKey = b.getAttribute('data-m5e-planeta');
        document.querySelectorAll('[data-m5e-planeta]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        syncSliderToPlanet(1.0);
        recomputar(true);
      });
    });

    document.querySelectorAll('[data-m5e-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-m5e-preset');
        var pl = PLANETAS[planetaKey];
        var vOrbT = pl.vOrb / Math.sqrt(r0Norm);
        var vEscT = pl.vEsc / Math.sqrt(r0Norm);
        if (k === 'sub') sV.value = (vOrbT * 0.72).toFixed(2);
        else if (k === 'circ') sV.value = vOrbT.toFixed(2);
        else if (k === 'elip') sV.value = (vOrbT * 1.18).toFixed(2);
        else if (k === 'esc') sV.value = vEscT.toFixed(2);
        else sV.value = (vEscT * 1.22).toFixed(2);
        recomputar(true);
      });
    });

    btnPlay.addEventListener('click', function () {
      if (playing) { playing = false; if (raf) cancelAnimationFrame(raf); btnPlay.textContent = '▶ Disparar'; return; }
      recomputar(true);
    });
    btnReset.addEventListener('click', function () {
      playing = false; if (raf) cancelAnimationFrame(raf);
      btnPlay.textContent = '▶ Disparar';
      idxAnim = 0; desenhar();
    });
    btnExp.addEventListener('click', function () { exportarPNG(cv, 'cfis2-m5-canhao-escape'); });
    sV.addEventListener('input', function () { recomputar(false); });

    document.querySelectorAll('[data-m5e-mode]').forEach(function (b) {
      b.addEventListener('click', function () {
        modo = b.getAttribute('data-m5e-mode');
        document.querySelectorAll('[data-m5e-mode]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        desafioBox.style.display = modo === 'desafio' ? '' : 'none';
        if (modo === 'desafio') novoDesafio();
        else { revelar = true; desenhar(); }
      });
    });

    byId('btn-m5e-novo').addEventListener('click', novoDesafio);
    byId('btn-m5e-check').addEventListener('click', function () {
      var val = parseFloat(String(chuteIn.value).replace(',', '.')), pl = PLANETAS[planetaKey];
      if (!isFinite(val)) { feedbackEl.textContent = 'Digite a velocidade em km/s.'; feedbackEl.style.color = COR.red; return; }
      revelar = true;
      var ok = Math.abs(val - pl.vEsc) <= Math.max(0.15, pl.vEsc * 0.04);
      feedbackEl.style.color = ok ? COR.green : COR.red;
      feedbackEl.textContent = (ok ? '✓ Excelente! ' : 'Confira √(2g₀R): ') + 'v_esc(' + pl.nome + ') = ' + fmt(pl.vEsc, 2) + ' km/s.';
      desenhar();
    });

    window.addEventListener('resize', function () { desenhar(); });
    syncSliderToPlanet(1.0);
    recomputar(false);
  }

  document.addEventListener('DOMContentLoaded', function () {
    initConceitoM5();
    if (window.CFIS && typeof window.CFIS.iniciarExemploDesafio === 'function') {
      window.CFIS.iniciarExemploDesafio(EXDES_M5);
    }
    document.querySelectorAll('[data-lab-guia]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-lab-guia');
        if (window.CFIS && typeof window.CFIS.abrirGuiaBancada === 'function' && GUIAS_M5[id]) {
          window.CFIS.abrirGuiaBancada(GUIAS_M5[id]);
        }
      });
    });
    initTabsLab();
    initLabPoco();
    initLabEscape();
  });
})();
