/* =========================================================================
   CFIS II — Módulo M4 • Conceito Interativo, ExDes (5 pares/tópico) e
   Laboratórios Virtuais HiDPI (Órbita de Kepler & Satélite Orbital)
   Marca d'água obrigatória: CFIS.desenharMarcaDagua(ctx, w, h)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var COR = {
    pri: '#243E6E',
    priSoft: 'rgba(36, 62, 110, 0.14)',
    amber: '#D97706',
    amberSoft: 'rgba(217, 119, 6, 0.18)',
    green: '#15803D',
    greenSoft: 'rgba(21, 128, 61, 0.22)',
    red: '#B91C1C',
    redSoft: 'rgba(185, 28, 28, 0.18)',
    text: '#1E293B',
    muted: '#64748B',
    grid: '#E2E8F0',
    axis: '#334155',
    bg: '#FFFFFF'
  };

  // Constantes reais (SI) — Terra e Sol
  var MU_SOL = 1.3271244e20;    // GM_Sol (m^3/s^2)
  var UA = 1.495978707e11;      // 1 UA (m)
  var MU_TERRA = 3.9860044e14;  // GM_Terra (m^3/s^2)
  var R_TERRA_KM = 6371;        // km
  var G0_TERRA = MU_TERRA / Math.pow(R_TERRA_KM * 1000, 2); // ~9.82 m/s^2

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

  function seta(ctx, x1, y1, x2, y2, cor, lw, rotulo, offX, offY) {
    var dx = x2 - x1, dy = y2 - y1;
    if (Math.hypot(dx, dy) < 4) return;
    var ang = Math.atan2(dy, dx);
    ctx.save();
    ctx.strokeStyle = cor; ctx.fillStyle = cor; ctx.lineWidth = lw || 2.8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    var head = 9;
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - head * Math.cos(ang - 0.42), y2 - head * Math.sin(ang - 0.42));
    ctx.lineTo(x2 - head * Math.cos(ang + 0.42), y2 - head * Math.sin(ang + 0.42));
    ctx.closePath(); ctx.fill();
    if (rotulo) {
      ctx.font = '800 12px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.strokeStyle = 'rgba(255,255,255,0.92)'; ctx.lineWidth = 3.5;
      ctx.strokeText(rotulo, x2 + (offX || 0), y2 + (offY || 0));
      ctx.fillText(rotulo, x2 + (offX || 0), y2 + (offY || 0));
    }
    ctx.restore();
  }

  function solveKepler(M, e) {
    var E = M;
    for (var i = 0; i < 8; i++) {
      var f = E - e * Math.sin(E) - M;
      var fp = 1 - e * Math.cos(E);
      E = E - f / fp;
    }
    return E;
  }

  function formatarPeriodo(seg) {
    if (seg < 3600) return fmt(seg / 60, 1) + ' min';
    if (seg < 86400 * 1.5) {
      var h = Math.floor(seg / 3600);
      var m = Math.round((seg - h * 3600) / 60);
      if (m === 60) { h += 1; m = 0; }
      return h + ' h ' + (m < 10 ? '0' : '') + m + ' min';
    }
    return fmt(seg / 86400, 1) + ' dias';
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

  function initConceitoM4() {
    var st = { kepler: 0, newton: 0, grav: 0, orb: 0 };
    var map = {
      'm4-kepler': function () {
        st.kepler = (st.kepler + 1) % 3;
        stepG('m4-kepler', st.kepler, true);
        var info = [
          { l: '1ª Lei: órbita <strong>elíptica</strong> com o Sol em um dos focos ($F_1$)', i: '1ª Lei (1/3)' },
          { l: '2ª Lei: áreas iguais em tempos iguais ($A_1 = A_2 \\implies v_p > v_a$)', i: '2ª Lei (2/3)' },
          { l: '3ª Lei: $\\dfrac{T^2}{a^3} = K = \\dfrac{4\\pi^2}{GM}$ (mesmo para todo o sistema)', i: '3ª Lei (3/3)' }
        ];
        byId('ltx-m4-kepler').innerHTML = info[st.kepler].l;
        byId('ind-m4-kepler').textContent = info[st.kepler].i;
        rM(byId('ltx-m4-kepler'));
      },
      'm4-newton': function () {
        st.newton = (st.newton + 1) % 3;
        stepG('m4-newton', st.newton, false);
        var info = [
          { l: 'Distância $r_0$: atração mútua $F_0 = G\\dfrac{Mm}{r_0^2}$ (ação e reação)', i: 'r₀ → F₀ (1/3)' },
          { l: 'Distância $2r_0$: a força cai por $2^2 = 4 \\implies F = F_0/4$', i: '2r₀ → F₀/4 (2/3)' },
          { l: 'Distância $3r_0$: a força cai por $3^2 = 9 \\implies F = F_0/9$', i: '3r₀ → F₀/9 (3/3)' }
        ];
        byId('ltx-m4-newton').innerHTML = info[st.newton].l;
        byId('ind-m4-newton').textContent = info[st.newton].i;
        rM(byId('ltx-m4-newton'));
      },
      'm4-grav': function () {
        st.grav = (st.grav + 1) % 3;
        stepG('m4-grav', st.grav, true);
        var info = [
          { l: 'Superfície ($h = 0$): $g_0 = \\dfrac{GM}{R^2} \\approx 9{,}82\\,\\text{m/s}^2$', i: 'Solo (1/3)' },
          { l: 'ISS ($h = 408\\,\\text{km}$): $g \\approx 88\\%\\,g_0$ — imponderabilidade é queda livre!', i: 'ISS (2/3)' },
          { l: 'Altitude $h = R$ ($r = 2R$): $g = g_0/4 \\approx 2{,}45\\,\\text{m/s}^2$', i: 'r = 2R (3/3)' }
        ];
        byId('ltx-m4-grav').innerHTML = info[st.grav].l;
        byId('ind-m4-grav').textContent = info[st.grav].i;
        rM(byId('ltx-m4-grav'));
      },
      'm4-orb': function () {
        st.orb = (st.orb + 1) % 3;
        stepG('m4-orb', st.orb, false);
        var info = [
          { l: 'LEO / ISS ($408\\,\\text{km}$): $v \\approx 7{,}67\\,\\text{km/s}$ • $T \\approx 92{,}6\\,\\text{min}$', i: 'LEO / ISS (1/3)' },
          { l: 'MEO / GPS ($20.200\\,\\text{km}$): $v \\approx 3{,}87\\,\\text{km/s}$ • $T \\approx 11\\text{ h }58\\text{ min}$', i: 'GPS (2/3)' },
          { l: 'GEO ($35.786\\,\\text{km}$): $v \\approx 3{,}07\\,\\text{km/s}$ • $T \\approx 23\\text{ h }56\\text{ min}$', i: 'GEO (3/3)' }
        ];
        byId('ltx-m4-orb').innerHTML = info[st.orb].l;
        byId('ind-m4-orb').textContent = info[st.orb].i;
        rM(byId('ltx-m4-orb'));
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
  var EXDES_M4 = {
    'm4-t1': [
      {
        ex: 'Um planeta tem $a = 4\\,\\text{UA}$. Pela 3ª Lei: $T = \\sqrt{4^3} = \\sqrt{64} = 8\\,\\text{anos}$.',
        ch: 'Se um asteroide tem $a = 9\\,\\text{UA}$, qual é o seu período orbital em anos?',
        re: '$T = \\sqrt{9^3} = 3^3 = \\mathbf{27\\,\\text{anos}}$.'
      },
      {
        ex: 'Um cometa tem $r_p = 0{,}5\\,\\text{UA}$, $v_p = 60\\,\\text{km/s}$ e $r_a = 3{,}0\\,\\text{UA}$: $v_a = (0{,}5\\times 60)/3{,}0 = 10\\,\\text{km/s}$.',
        ch: 'Se $r_p = 1\\,\\text{UA}$ e $r_a = 4\\,\\text{UA}$, quantas vezes $v_p$ é maior que $v_a$?',
        re: '$v_p / v_a = r_a / r_p = \\mathbf{4}$ vezes maior.'
      },
      {
        ex: 'A Terra tem excentricidade $e = 0{,}017$: $r_p = 0{,}983\\,\\text{UA}$ e $r_a = 1{,}017\\,\\text{UA}$ (órbita quase circular!).',
        ch: 'Por que existem estações do ano se a distância ao Sol varia tão pouco?',
        re: 'Pela <strong>inclinação de $23{,}4^\\circ$ do eixo terrestre</strong>, que muda o ângulo de incidência solar!'
      },
      {
        ex: 'Em uma elipse com $e = 0{,}6$, $r_p = a(1 - 0{,}6) = 0{,}4a$ e $r_a = a(1 + 0{,}6) = 1{,}6a$.',
        ch: 'Para essa elipse, quanto vale a razão $v_p / v_a$?',
        re: '$\\dfrac{v_p}{v_a} = \\dfrac{1+0{,}6}{1-0{,}6} = \\dfrac{1{,}6}{0{,}4} = \\mathbf{4}$.'
      },
      {
        ex: 'A área varrida em $20\\,\\text{dias}$ vale $A_1$; em $60\\,\\text{dias}$ vale $3A_1$ (independente da região da órbita).',
        ch: 'Em que fração do período orbital o planeta varre $25\\%$ da área total da elipse?',
        re: 'Em exatamente $\\mathbf{25\\%}$ do período ($T/4$)!'
      }
    ],
    'm4-t2': [
      {
        ex: 'Se dobrarmos a distância entre duas massas ($r \\to 2r$), a força cai por $2^2 = 4$ ($F \\to F/4$).',
        ch: 'Se a distância cair pela metade ($r \\to r/2$), o que acontece com a força?',
        re: 'Ela fica $\\mathbf{4}$ vezes maior ($1/(1/2)^2 = 4$).'
      },
      {
        ex: 'Duas esferas de $2\\,\\text{kg}$ a $0{,}5\\,\\text{m}$ atraem-se com $F = 1{,}07\\times 10^{-9}\\,\\text{N}$ — um bilionésimo de newton!',
        ch: 'Por que a gravidade domina o cosmos apesar de $G = 6{,}67\\times 10^{-11}$ ser tão pequeno?',
        re: 'Porque as massas de planetas e estrelas são gigantescas ($10^{24}$ a $10^{30}\\,\\text{kg}$) e a gravidade é sempre atrativa.'
      },
      {
        ex: 'A Terra puxa a Lua com a mesma força $F$ com que a Lua puxa a Terra (par ação e reação).',
        ch: 'Então por que a Lua orbita a Terra e não o contrário?',
        re: 'Porque a massa da Terra é $\\sim 81$ vezes maior, logo sua aceleração ($a = F/M$) é $81$ vezes menor!'
      },
      {
        ex: 'Dobrando ambas as massas e triplicando $r$: $F\' = \\frac{2\\times 2}{3^2}F = \\frac{4}{9}F$.',
        ch: 'Se uma massa triplicar e a outra dobrar, mantendo $r$ fixo, qual o novo $F\'$?',
        re: '$F\' = 3\\times 2\\,F = \\mathbf{6F}$.'
      },
      {
        ex: 'Pelo teorema das cascas de Newton, fora de uma esfera homogênea medimos $r$ sempre de <strong>centro a centro</strong>.',
        ch: 'Um satélite voa a $300\\,\\text{km}$ da superfície terrestre ($R_T = 6.371\\,\\text{km}$). Qual $r$ vai na fórmula?',
        re: '$r = 6.371 + 300 = \\mathbf{6.671\\,\\text{km}}$ ($6{,}671\\times 10^6\\,\\text{m}$).'
      }
    ],
    'm4-t3': [
      {
        ex: 'Na superfície ($r = R_T$), $g_0 \\approx 9{,}82\\,\\text{m/s}^2$. A $h = R_T$ ($r = 2R_T$), $g = g_0/4 \\approx 2{,}45\\,\\text{m/s}^2$.',
        ch: 'A que altitude $h$ (em múltiplos de $R_T$) a gravidade cai para $g_0/9$?',
        re: 'Precisamos $r = 3R_T \\implies h = r - R_T = \\mathbf{2R_T}$.'
      },
      {
        ex: 'Na altitude da ISS ($h = 408\\,\\text{km}$), $g/g_0 = (6371/6779)^2 \\approx 0{,}883$ ($88{,}3\\%$!).',
        ch: 'Se ainda existe $88\\%$ de gravidade lá em cima, por que os astronautas flutuam?',
        re: 'Porque estação e astronautas estão em <strong>queda livre contínua</strong> ($N = 0$, imponderabilidade).'
      },
      {
        ex: 'Um planeta com $2M_T$ e $2R_T$ tem $g = \\frac{2}{2^2}g_T = 0{,}5\\,g_T$.',
        ch: 'E se um planeta tiver mesma massa da Terra ($M_T$), mas metade do raio ($R_T/2$)?',
        re: '$g = \\dfrac{1}{(1/2)^2}g_T = \\mathbf{4g_T}$ (~39 m/s²!).'
      },
      {
        ex: 'Um corpo pesa $900\\,\\text{N}$ no solo. A $h = 2R_T$ ($r = 3R_T$), seu peso cai para $900/9 = 100\\,\\text{N}$.',
        ch: 'A massa desse corpo mudou ao subir para $h = 2R_T$?',
        re: '<strong>Não!</strong> A massa permanece constante (~$90\\,\\text{kg}$); apenas o peso ($mg$) diminuiu.'
      },
      {
        ex: 'Para baixas altitudes ($h \\ll R$), $g(h) \\approx g_0(1 - 2h/R)$.',
        ch: 'A $10\\,\\text{km}$ de altitude (avião comercial), quanto aproximadamente cai $g$?',
        re: '$2\\times 10 / 6371 \\approx 0{,}0031 = \\mathbf{0{,}31\\%}$ (praticamente imperceptível!).'
      }
    ],
    'm4-t4': [
      {
        ex: 'Órbita rasante ($h \\approx 0$): $v_1 = \\sqrt{g_0 R_T} \\approx 7{,}91\\,\\text{km/s}$ e $T_0 \\approx 84{,}4\\,\\text{min}$.',
        ch: 'Se o raio orbital quadruplicar ($r \\to 4r$), o que acontece com $v$ e com $T$?',
        re: '$v$ cai pela <strong>metade</strong> ($1/\\sqrt{4}$) e $T$ multiplica por $\\mathbf{8}$ ($4^{3/2}$).'
      },
      {
        ex: 'Satélite GEO tem período $T = 23\\text{ h }56\\text{ min}$ (dia sideral) e altitude $h \\approx 35.786\\,\\text{km}$.',
        ch: 'Um satélite em órbita polar baixa ($h = 500\\,\\text{km}$) pode ser geoestacionário?',
        re: '<strong>Nunca!</strong> Só existe uma altitude e um plano (equatorial, oeste→leste) com período igual ao da Terra.'
      },
      {
        ex: 'A força gravitacional em órbita circular é sempre perpendicular a $\\vec{v}$: $W_g = 0$.',
        ch: 'Por que a velocidade escalar da ISS não aumenta mesmo sob atração gravitacional contínua?',
        re: 'Porque a força centrípeta só muda a <strong>direção</strong> de $\\vec{v}$ (trabalho nulo).'
      },
      {
        ex: 'A velocidade orbital $v = \\sqrt{GM/r}$ não contém a massa $m$ do satélite.',
        ch: 'Dois satélites de $100\\,\\text{kg}$ e $5.000\\,\\text{kg}$ na mesma órbita circular têm velocidades diferentes?',
        re: '<strong>Não!</strong> Ambos precisam da exata mesma velocidade $v$ para permanecerem naquela órbita.'
      },
      {
        ex: 'Latência mínima de ida e volta (RTT $= 2h/c$) para GEO ($35.786\\,\\text{km}$): $\\approx 239\\,\\text{ms}$.',
        ch: 'Quanto vale a latência RTT aproximada para um satélite LEO a $550\\,\\text{km}$?',
        re: '$2\\times 550\\times 10^3 / (3\\times 10^8) \\approx \\mathbf{3{,}7\\,\\text{ms}}$ (65 vezes menor!).'
      }
    ]
  };

  /* ==================== GUIAS "ⓘ SOBRE" ==================== */
  var GUIAS_M4 = {
    kepler: {
      titulo: 'Leis de Kepler — Órbita Elíptica & Áreas Iguais',
      subtitulo: 'Solução numérica exata da equação de Kepler M = E − e·sen(E)',
      conceitos: [
        '<strong>1ª Lei:</strong> órbita elíptica com o Sol em um foco ($r_p = a(1-e)$, $r_a = a(1+e)$).',
        '<strong>2ª Lei:</strong> dois setores com o mesmo $\\Delta t$ têm exatamente a <strong>mesma área</strong> ($dA/dt = L/2m$).',
        '<strong>3ª Lei:</strong> $T^2/a^3 = 1\\,\\text{ano}^2/\\text{UA}^3$ (para o Sistema Solar).'
      ],
      passos: [
        { titulo: 'Configure a órbita elíptica', subitens: ['Escolha <em>Terra</em>, <em>Marte</em>, <em>Mercúrio</em> ou <em>Elipse Excêntrica</em> — ou arraste o controle de excentricidade $e$.'] },
        { titulo: 'Comprove a Lei das Áreas', subitens: ['Compare o setor verde no <strong>periélio</strong> (largo e curto) com o setor âmbar no <strong>afélio</strong> (estreito e longo).'] },
        { titulo: 'Pratique no modo <strong>Desafio</strong>', subitens: ['Use as Leis de Kepler para calcular $v_p$ ou o período $T$ e valide.'] }
      ],
      interacoes: [
        { nome: 'Equação vis-viva ao vivo', desc: 'Calcula $v = \\sqrt{\\mu(2/r - 1/a)}$ a cada instante.' },
        { nome: 'Vetor velocidade em escala', desc: 'Compara visualmente a aceleração no periélio vs afélio.' },
        { nome: 'Exportar PNG 2x', desc: 'Salva o diagrama com marca d’água CFIS II.' }
      ],
      dica: 'Aumente $e$ para $0{,}70$ e veja como o planeta “dispara” perto do Sol e arrasta-se devagar longe dele!'
    },
    orbita: {
      titulo: 'Satélite ao Redor da Terra — Altitude, g(h) & Órbitas',
      subtitulo: 'Regimes LEO/ISS, MEO/GPS e Geoestacionária com vetores v e Fg',
      conceitos: [
        '<strong>Gravidade com altitude:</strong> $g(h) = g_0\\left(\\dfrac{R_T}{R_T + h}\\right)^2$.',
        '<strong>Velocidade orbital:</strong> $v = \\sqrt{\\dfrac{GM_T}{R_T + h}}$ • <strong>Período:</strong> $T = 2\\pi\\sqrt{\\dfrac{r^3}{GM_T}}$.'
      ],
      passos: [
        { titulo: 'Compare regimes orbitais reais', subitens: ['Clique em <em>ISS / LEO</em>, <em>GPS</em> ou <em>GEO</em> para comparar instantaneamente $g$, $v$ e $T$.'] },
        { titulo: 'Varie a altitude $h$', subitens: ['Observe o vetor $\\vec{F}_g$ (centrípeto) permanecer sempre perpendicular à velocidade orbital $\\vec{v}$.'] },
        { titulo: 'Estime no modo <strong>Desafio</strong>', subitens: ['Calcule $g(h)$ ou $v_{\\text{orb}}$ em altitudes sorteadas e confira.'] }
      ],
      interacoes: [
        { nome: 'Latência RTT ao vivo', desc: 'Exibe o tempo mínimo de ida e volta de um sinal de rádio ($2h/c$).' },
        { nome: 'Animação em tempo real', desc: 'Órbitas mais baixas completam voltas visivelmente mais rápido.' }
      ],
      dica: 'Compare ISS ($88\\%$ de $g_0$) e GEO ($2{,}3\\%$ de $g_0$): a gravidade nunca chega a zero!'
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

  /* ==================== BANCADA 1: ÓRBITA DE KEPLER ==================== */
  function initLabKepler() {
    var cv = byId('cv-m4-kepler');
    if (!cv) return;
    var sE = byId('m4k-e'), sA = byId('m4k-a');
    var btnPlay = byId('btn-m4k-play'), btnReset = byId('btn-m4k-reset'), btnExp = byId('btn-m4k-exp');
    var desafioBox = byId('m4k-desafio-box'), desafioTxt = byId('m4k-desafio-txt'), chuteIn = byId('m4k-chute'), feedbackEl = byId('m4k-feedback');
    var modo = 'explorar', M = 0.25, playing = true, raf = null, lastTs = 0, revelar = false;
    var desafioAlvo = null;

    function getP() {
      var e = parseFloat(sE.value);
      var aUA = parseFloat(sA.value);
      var aM = aUA * UA;
      var T_anos = Math.pow(aUA, 1.5);
      var rp = aUA * (1 - e);
      var ra = aUA * (1 + e);
      var E = solveKepler(M, e);
      var xUA = aUA * (Math.cos(E) - e);
      var yUA = aUA * Math.sqrt(1 - e * e) * Math.sin(E);
      var rUA = aUA * (1 - e * Math.cos(E));
      var rM_val = rUA * UA;
      var v_kms = Math.sqrt(MU_SOL * (2 / rM_val - 1 / aM)) / 1000;
      var vp_kms = Math.sqrt(MU_SOL * (2 / (rp * UA) - 1 / aM)) / 1000;
      var va_kms = Math.sqrt(MU_SOL * (2 / (ra * UA) - 1 / aM)) / 1000;
      // Direção tangente (dE/dt > 0)
      var dx = -aUA * Math.sin(E);
      var dy = aUA * Math.sqrt(1 - e * e) * Math.cos(E);
      var mag = Math.hypot(dx, dy) || 1;
      return {
        e: e, aUA: aUA, T_anos: T_anos, rp: rp, ra: ra,
        xUA: xUA, yUA: yUA, rUA: rUA,
        v_kms: v_kms, vp_kms: vp_kms, va_kms: va_kms,
        tx: dx / mag, ty: dy / mag
      };
    }

    function drawWedge(ctx, cx, cy, scale, aUA, e, Mstart, Mend, fill, stroke) {
      var steps = 28;
      ctx.save();
      ctx.fillStyle = fill;
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      for (var i = 0; i <= steps; i++) {
        var mi = Mstart + ((Mend - Mstart) * i) / steps;
        var Ei = solveKepler(mi, e);
        var px = cx + aUA * (Math.cos(Ei) - e) * scale;
        var py = cy - aUA * Math.sqrt(1 - e * e) * Math.sin(Ei) * scale;
        ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    function desenhar() {
      var p = getP();
      var esconder = (modo === 'desafio' && !revelar);

      byId('m4k-e-lbl').textContent = fmt(p.e, 2);
      byId('m4k-a-lbl').textContent = fmt(p.aUA, 2) + ' UA';
      byId('m4k-out-t').textContent = esconder ? '?' : (fmt(p.T_anos, 2) + ' anos');
      byId('m4k-out-r').textContent = fmt(p.rUA, 2) + ' UA';
      byId('m4k-out-v').textContent = esconder ? '?' : (fmt(p.v_kms, 1) + ' km/s');
      byId('m4k-out-vp').textContent = esconder ? '?' : (fmt(p.vp_kms, 1) + ' km/s');
      byId('m4k-out-va').textContent = esconder ? '?' : (fmt(p.va_kms, 1) + ' km/s');

      var c = setupHiDPI(cv), ctx = c.ctx, w = c.w, h = c.h;
      ctx.fillStyle = '#0F172A';
      ctx.fillRect(0, 0, w, h);

      // Fundo sutil estelar determinístico
      ctx.fillStyle = 'rgba(255,255,255,0.28)';
      for (var s = 0; s < 55; s++) {
        var sx = ((s * 173 + 29) % w);
        var sy = ((s * 97 + 41) % h);
        var sr = (s % 5 === 0) ? 1.5 : 0.9;
        ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
      }

      var bUA = p.aUA * Math.sqrt(1 - p.e * p.e);
      var padX = 86, padY = 66;
      var scale = Math.min((w - 2 * padX) / (2 * p.aUA), (h - 2 * padY) / (2 * Math.max(bUA, 0.35)));
      // Centro geométrico da elipse no canvas
      var ox = w / 2;
      var oy = h / 2;
      // Sol está no foco direito: x_sol = ox + c_px
      var cPx = p.aUA * p.e * scale;
      var sunX = ox + cPx;
      var sunY = oy;

      // Eixo maior tracejado
      ctx.save();
      ctx.strokeStyle = 'rgba(148,163,184,0.35)';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(ox - p.aUA * scale - 18, oy);
      ctx.lineTo(ox + p.aUA * scale + 18, oy);
      ctx.stroke();
      ctx.restore();

      // Dois setores de áreas iguais (ΔM = 0.55 rad)
      var dM = 0.55;
      drawWedge(ctx, sunX, sunY, scale, p.aUA, p.e, -dM / 2, dM / 2, 'rgba(34,197,94,0.30)', '#22C55E');
      drawWedge(ctx, sunX, sunY, scale, p.aUA, p.e, Math.PI - dM / 2, Math.PI + dM / 2, 'rgba(245,158,11,0.30)', '#F59E0B');

      // Elipse orbital
      ctx.strokeStyle = 'rgba(147,197,253,0.85)';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.ellipse(ox, oy, p.aUA * scale, bUA * scale, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Foco vazio F2
      var f2X = ox - cPx;
      ctx.strokeStyle = 'rgba(148,163,184,0.65)';
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(f2X, oy, 4, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#94A3B8'; ctx.font = '700 10px -apple-system, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('F₂', f2X, oy + 16);

      // Sol no foco F1
      var grad = ctx.createRadialGradient(sunX, sunY, 3, sunX, sunY, 26);
      grad.addColorStop(0, '#FEF08A');
      grad.addColorStop(0.55, '#F59E0B');
      grad.addColorStop(1, 'rgba(245,158,11,0)');
      ctx.fillStyle = grad;
      ctx.beginPath(); ctx.arc(sunX, sunY, 26, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath(); ctx.arc(sunX, sunY, 11, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FDE68A'; ctx.font = '800 10.5px -apple-system, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('Sol (F₁)', sunX, sunY + 24);

      // Rótulos periélio / afélio
      ctx.font = '700 10.5px -apple-system, sans-serif';
      ctx.fillStyle = '#86EFAC';
      ctx.textAlign = 'left';
      ctx.fillText('Periélio (A₁)', ox + p.aUA * scale + 10, oy - 10);
      ctx.fillStyle = '#FCD34D';
      ctx.textAlign = 'right';
      ctx.fillText('Afélio (A₂ = A₁)', ox - p.aUA * scale - 10, oy - 10);

      // Posição do planeta
      var px = sunX + p.xUA * scale;
      var py = sunY - p.yUA * scale;

      // Raio vetor r (do Sol ao planeta, ponta na borda do planeta)
      var rDx = px - sunX, rDy = py - sunY, rLen = Math.hypot(rDx, rDy);
      if (rLen > 18) {
        var rUx = rDx / rLen, rUy = rDy / rLen;
        if (window.CFIS && window.CFIS.desenharSeta) {
          window.CFIS.desenharSeta(ctx, sunX, sunY, sunX + rUx * (rLen - 9), sunY + rUy * (rLen - 9), {
            cor: 'rgba(255,255,255,0.72)', largura: 1.8, cabeca: 8, halo: false,
            rotulo: 'r', offX: -rDx * 0.5 + rUy * 12, offY: -rDy * 0.5 - rUx * 12,
            corRotulo: 'rgba(255,255,255,0.85)', font: '700 11px ui-monospace, monospace'
          });
        } else {
          ctx.strokeStyle = 'rgba(255,255,255,0.55)';
          ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.moveTo(sunX, sunY); ctx.lineTo(px, py); ctx.stroke();
        }
      }

      // Vetor velocidade tangencial proporcional a v
      var vScale = Math.min(76, Math.max(20, (p.v_kms / Math.max(p.vp_kms, 1)) * 66));
      seta(ctx, px, py, px + p.tx * vScale, py - p.ty * vScale, '#38BDF8', 2.8, 'v', 10 * p.tx, -12 * p.ty);

      // Planeta
      ctx.fillStyle = '#60A5FA';
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(px, py, 7.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      // Legenda superior esquerda
      ctx.fillStyle = 'rgba(15,23,42,0.78)';
      ctx.strokeStyle = 'rgba(148,163,184,0.35)';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.roundRect(14, 14, 248, 52, 9); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#F8FAFC'; ctx.font = '800 11.5px -apple-system, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText('e = ' + fmt(p.e, 2) + '  •  a = ' + fmt(p.aUA, 2) + ' UA  •  T = ' + (esconder ? '?' : fmt(p.T_anos, 2) + ' a'), 26, 33);
      ctx.fillStyle = '#93C5FD'; ctx.font = '600 10.5px -apple-system, sans-serif';
      ctx.fillText('Setores verde e âmbar: mesmo Δt → A₁ = A₂', 26, 52);

      if (window.CFIS && window.CFIS.desenharMarcaDagua) {
        ctx.save(); ctx.globalAlpha = 0.55;
        window.CFIS.desenharMarcaDagua(ctx, w, h);
        ctx.restore();
      }
    }

    function tick(ts) {
      if (!playing) return;
      if (document.hidden) { lastTs = ts; raf = requestAnimationFrame(tick); return; }
      if (!lastTs) lastTs = ts;
      var dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      var p = getP();
      // Velocidade angular média proporcional a 1/T (limitada para boa visualização)
      var omega = 1.05 / Math.pow(Math.max(p.aUA, 0.4), 0.7);
      M = (M + dt * omega) % (Math.PI * 2);
      desenhar();
      raf = requestAnimationFrame(tick);
    }

    function novoDesafio() {
      revelar = false; chuteIn.value = ''; feedbackEl.textContent = '';
      var opcoesA = [1.0, 1.52, 2.5, 4.0, 5.2];
      var aVal = opcoesA[Math.floor(Math.random() * opcoesA.length)];
      var eVal = [0.02, 0.20, 0.40, 0.60][Math.floor(Math.random() * 4)];
      sA.value = aVal; sE.value = eVal;
      var tipo = Math.random() < 0.5 ? 'T' : 'ratio';
      if (tipo === 'T') {
        desafioAlvo = { tipo: 'T', ans: Math.pow(aVal, 1.5) };
        desafioTxt.innerHTML = 'Pela 3ª Lei de Kepler, para $a = ' + fmt(aVal, 2) + '\\,\\text{UA}$, calcule o período orbital $T$ (em anos):';
      } else {
        desafioAlvo = { tipo: 'ratio', ans: (1 + eVal) / (1 - eVal) };
        desafioTxt.innerHTML = 'Para uma órbita com excentricidade $e = ' + fmt(eVal, 2) + '$, calcule a razão $v_p / v_a$:';
      }
      rM(desafioTxt);
      desenhar();
    }

    btnPlay.addEventListener('click', function () {
      playing = !playing;
      btnPlay.textContent = playing ? '⏸ Pausar' : '▶ Animar Órbita';
      if (playing) { lastTs = 0; raf = requestAnimationFrame(tick); }
      else if (raf) cancelAnimationFrame(raf);
    });
    btnReset.addEventListener('click', function () { M = 0; desenhar(); });
    btnExp.addEventListener('click', function () { exportarPNG(cv, 'cfis2-m4-kepler'); });
    [sE, sA].forEach(function (el) { el.addEventListener('input', desenhar); });

    document.querySelectorAll('[data-m4k-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-m4k-preset');
        if (k === 'terra') { sE.value = 0.02; sA.value = 1.00; }
        else if (k === 'marte') { sE.value = 0.09; sA.value = 1.52; }
        else if (k === 'mercurio') { sE.value = 0.21; sA.value = 0.39; }
        else { sE.value = 0.70; sA.value = 3.20; }
        desenhar();
      });
    });

    document.querySelectorAll('[data-m4k-mode]').forEach(function (b) {
      b.addEventListener('click', function () {
        modo = b.getAttribute('data-m4k-mode');
        document.querySelectorAll('[data-m4k-mode]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        desafioBox.style.display = modo === 'desafio' ? '' : 'none';
        if (modo === 'desafio') novoDesafio();
        else { revelar = true; desenhar(); }
      });
    });

    byId('btn-m4k-novo').addEventListener('click', novoDesafio);
    byId('btn-m4k-check').addEventListener('click', function () {
      var val = parseFloat(String(chuteIn.value).replace(',', '.'));
      if (!desafioAlvo || !isFinite(val)) {
        feedbackEl.textContent = 'Digite um número válido.'; feedbackEl.style.color = COR.red; return;
      }
      revelar = true;
      var ok = Math.abs(val - desafioAlvo.ans) <= Math.max(0.08, desafioAlvo.ans * 0.04);
      feedbackEl.style.color = ok ? COR.green : COR.red;
      if (desafioAlvo.tipo === 'T') {
        feedbackEl.textContent = (ok ? '✓ Perfeito! ' : 'Confira T = a^(3/2): ') + 'T = ' + fmt(desafioAlvo.ans, 2) + ' anos.';
      } else {
        feedbackEl.textContent = (ok ? '✓ Perfeito! ' : 'Confira (1+e)/(1−e): ') + 'v_p / v_a = ' + fmt(desafioAlvo.ans, 2) + '.';
      }
      desenhar();
    });

    window.addEventListener('resize', desenhar);
    desenhar();
    raf = requestAnimationFrame(tick);
  }

  /* ==================== BANCADA 2: SATÉLITE ORBITAL ==================== */
  function initLabOrbita() {
    var cv = byId('cv-m4-orbita');
    if (!cv) return;
    var sH = byId('m4o-h');
    var btnPlay = byId('btn-m4o-play'), btnReset = byId('btn-m4o-reset'), btnExp = byId('btn-m4o-exp');
    var desafioBox = byId('m4o-desafio-box'), desafioTxt = byId('m4o-desafio-txt'), chuteIn = byId('m4o-chute'), feedbackEl = byId('m4o-feedback');
    var modo = 'explorar', ang = 0.4, playing = true, raf = null, lastTs = 0, revelar = false;

    function getP() {
      var hKm = parseFloat(sH.value);
      var rKm = R_TERRA_KM + hKm;
      var rM_val = rKm * 1000;
      var g = MU_TERRA / (rM_val * rM_val);
      var gPct = (g / G0_TERRA) * 100;
      var v_kms = Math.sqrt(MU_TERRA / rM_val) / 1000;
      var T_s = (2 * Math.PI * rM_val) / (v_kms * 1000);
      var rtt_ms = (2 * hKm * 1000 / 3e8) * 1000;
      return { hKm: hKm, rKm: rKm, g: g, gPct: gPct, v_kms: v_kms, T_s: T_s, rtt_ms: rtt_ms };
    }

    function desenhar() {
      var p = getP();
      var esconder = (modo === 'desafio' && !revelar);

      byId('m4o-h-lbl').textContent = fmt(p.hKm, 0) + ' km';
      byId('m4o-out-g').textContent = esconder ? '?' : (fmt(p.g, 2) + ' m/s²');
      byId('m4o-out-gpct').textContent = esconder ? '?' : (fmt(p.gPct, 1) + '% de g₀');
      byId('m4o-out-v').textContent = esconder ? '?' : (fmt(p.v_kms, 2) + ' km/s');
      byId('m4o-out-t').textContent = esconder ? '?' : formatarPeriodo(p.T_s);
      byId('m4o-out-rtt').textContent = fmt(p.rtt_ms, 1) + ' ms';

      var c = setupHiDPI(cv), ctx = c.ctx, w = c.w, h = c.h;
      ctx.fillStyle = '#0F172A';
      ctx.fillRect(0, 0, w, h);

      // Estrelas
      ctx.fillStyle = 'rgba(255,255,255,0.24)';
      for (var s = 0; s < 50; s++) {
        ctx.beginPath();
        ctx.arc((s * 149 + 19) % w, (s * 83 + 37) % h, (s % 4 === 0) ? 1.4 : 0.8, 0, Math.PI * 2);
        ctx.fill();
      }

      // Centro deslocado à esquerda para caber painel de comparação à direita
      var panelW = w > 640 ? 225 : 0;
      var cx = (w - panelW) / 2;
      var cy = h / 2;
      var maxRpx = Math.min(cx - 46, cy - 34);
      var rEarthPx = Math.max(26, Math.round(maxRpx * 0.24));
      // Escala suave para mostrar LEO, GPS e GEO simultaneamente sem esmagar LEO
      function hToPx(hKm) {
        return rEarthPx + 10 + (Math.sqrt(hKm / 40000)) * (maxRpx - rEarthPx - 12);
      }

      // Anéis de referência (ISS, GPS, GEO)
      var refs = [
        { h: 408, lbl: 'ISS', cor: 'rgba(34,197,94,0.38)' },
        { h: 20200, lbl: 'GPS', cor: 'rgba(245,158,11,0.38)' },
        { h: 35786, lbl: 'GEO', cor: 'rgba(239,68,68,0.38)' }
      ];
      refs.forEach(function (ref) {
        var rp = hToPx(ref.h);
        ctx.save();
        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = ref.cor;
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(cx, cy, rp, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
        ctx.fillStyle = ref.cor.replace('0.38', '0.9');
        ctx.font = '700 9.5px -apple-system, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(ref.lbl, cx, cy - rp - 4);
      });

      // Órbita ativa
      var rOrbPx = hToPx(p.hKm);
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(cx, cy, rOrbPx, 0, Math.PI * 2); ctx.stroke();

      // Terra
      var eGrad = ctx.createRadialGradient(cx - 8, cy - 8, 4, cx, cy, rEarthPx);
      eGrad.addColorStop(0, '#3B82F6');
      eGrad.addColorStop(0.65, '#1D4ED8');
      eGrad.addColorStop(1, '#1E3A8A');
      ctx.fillStyle = eGrad;
      ctx.beginPath(); ctx.arc(cx, cy, rEarthPx, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(147,197,253,0.65)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 10.5px -apple-system, sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('Terra', cx, cy);

      // Posição do satélite
      var sx = cx + rOrbPx * Math.cos(ang);
      var sy = cy - rOrbPx * Math.sin(ang);

      // Vetor força centrípeta Fg (apontando para o centro da Terra)
      var fgLen = Math.max(22, Math.min(54, 18 + (p.g / G0_TERRA) * 38));
      var ux = -Math.cos(ang), uy = Math.sin(ang);
      seta(ctx, sx, sy, sx + ux * fgLen, sy + uy * fgLen, '#F87171', 2.8, 'Fg', ux * 12, uy * 12);

      // Vetor velocidade tangencial (perpendicular)
      var vLen = Math.max(28, Math.min(68, (p.v_kms / 7.91) * 64));
      var tx = -Math.sin(ang), ty = -Math.cos(ang);
      seta(ctx, sx, sy, sx + tx * vLen, sy + ty * vLen, '#4ADE80', 2.8, 'v', tx * 12, ty * 12);

      // Satélite (painéis solares + corpo)
      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(-ang);
      ctx.fillStyle = '#60A5FA'; ctx.fillRect(-3, -12, 6, 7); ctx.fillRect(-3, 5, 6, 7);
      ctx.fillStyle = '#F8FAFC'; ctx.strokeStyle = '#0F172A'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(-5, -5, 10, 10, 2); ctx.fill(); ctx.stroke();
      ctx.restore();

      // Painel lateral de resumo visual (em telas largas)
      if (panelW > 0) {
        var px = w - panelW - 14, py = 18, pw = panelW, ph = h - 36;
        ctx.fillStyle = 'rgba(30,41,59,0.88)';
        ctx.strokeStyle = 'rgba(148,163,184,0.35)';
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.roundRect(px, py, pw, ph, 12); ctx.fill(); ctx.stroke();

        ctx.fillStyle = '#F8FAFC'; ctx.font = '800 12px -apple-system, sans-serif'; ctx.textAlign = 'left';
        ctx.fillText('Parâmetros da Órbita', px + 14, py + 24);
        ctx.fillStyle = '#94A3B8'; ctx.font = '600 10.5px -apple-system, sans-serif';
        ctx.fillText('r = R_T + h = ' + fmt(p.rKm, 0) + ' km', px + 14, py + 44);

        // Barra de g(h)/g0
        ctx.fillStyle = '#E2E8F0'; ctx.font = '700 11px -apple-system, sans-serif';
        ctx.fillText('Gravidade local g(h)', px + 14, py + 76);
        ctx.fillStyle = 'rgba(148,163,184,0.22)';
        ctx.beginPath(); ctx.roundRect(px + 14, py + 86, pw - 28, 14, 6); ctx.fill();
        ctx.fillStyle = '#F87171';
        ctx.beginPath(); ctx.roundRect(px + 14, py + 86, Math.max(4, (pw - 28) * (esconder ? 0 : p.gPct / 100)), 14, 6); ctx.fill();
        ctx.fillStyle = '#FCA5A5'; ctx.font = '700 10.5px -apple-system, sans-serif';
        ctx.fillText(esconder ? '? % de g₀' : (fmt(p.g, 2) + ' m/s² (' + fmt(p.gPct, 1) + '%)'), px + 14, py + 114);

        // Barra de velocidade
        ctx.fillStyle = '#E2E8F0'; ctx.font = '700 11px -apple-system, sans-serif';
        ctx.fillText('Velocidade orbital v', px + 14, py + 146);
        ctx.fillStyle = 'rgba(148,163,184,0.22)';
        ctx.beginPath(); ctx.roundRect(px + 14, py + 156, pw - 28, 14, 6); ctx.fill();
        ctx.fillStyle = '#4ADE80';
        ctx.beginPath(); ctx.roundRect(px + 14, py + 156, Math.max(4, (pw - 28) * (esconder ? 0 : Math.min(1, p.v_kms / 7.91))), 14, 6); ctx.fill();
        ctx.fillStyle = '#86EFAC'; ctx.font = '700 10.5px -apple-system, sans-serif';
        ctx.fillText(esconder ? '? km/s' : (fmt(p.v_kms, 2) + ' km/s'), px + 14, py + 184);

        // Regime textual
        var regime = p.hKm < 2000 ? 'LEO — Órbita Baixa' : (p.hKm < 35000 ? 'MEO — Órbita Média' : (p.hKm <= 36500 ? 'GEO — Geoestacionária' : 'HEO / Alta'));
        ctx.fillStyle = 'rgba(56,189,248,0.16)';
        ctx.strokeStyle = 'rgba(56,189,248,0.45)';
        ctx.beginPath(); ctx.roundRect(px + 14, py + 210, pw - 28, 42, 8); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#7DD3FC'; ctx.font = '800 11px -apple-system, sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(regime, px + pw / 2, py + 228);
        ctx.fillStyle = '#CBD5E1'; ctx.font = '600 10px -apple-system, sans-serif';
        ctx.fillText('T = ' + (esconder ? '?' : formatarPeriodo(p.T_s)), px + pw / 2, py + 243);
        ctx.textAlign = 'left';
        ctx.fillStyle = '#94A3B8'; ctx.font = '600 10px -apple-system, sans-serif';
        ctx.fillText('Escala radial não linear (√h)', px + 14, py + ph - 22);
        ctx.fillText('para mostrar ISS, GPS e GEO', px + 14, py + ph - 9);
      }

      if (window.CFIS && window.CFIS.desenharMarcaDagua) {
        ctx.save(); ctx.globalAlpha = 0.55;
        window.CFIS.desenharMarcaDagua(ctx, w, h);
        ctx.restore();
      }
    }

    function tick(ts) {
      if (!playing) return;
      if (document.hidden) { lastTs = ts; raf = requestAnimationFrame(tick); return; }
      if (!lastTs) lastTs = ts;
      var dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      var p = getP();
      // Velocidade angular animada proporcional a 1/T^(0.55)
      var omega = 1.6 * Math.pow(5500 / Math.max(p.T_s, 4500), 0.55);
      ang = (ang + dt * omega) % (Math.PI * 2);
      desenhar();
      raf = requestAnimationFrame(tick);
    }

    function novoDesafio() {
      revelar = false; chuteIn.value = ''; feedbackEl.textContent = '';
      var alts = [408, 6371, 12742, 20200, 35786];
      sH.value = alts[Math.floor(Math.random() * alts.length)];
      var p = getP();
      desafioTxt.innerHTML = 'A uma altitude $h = ' + fmt(p.hKm, 0) + '\\,\\text{km}$ ($r = ' + fmt(p.rKm, 0) + '\\,\\text{km}$), calcule $v_{\\text{orb}}$ em km/s ($GM_T = 3{,}986\\times 10^{14}$ SI):';
      rM(desafioTxt);
      desenhar();
    }

    btnPlay.addEventListener('click', function () {
      playing = !playing;
      btnPlay.textContent = playing ? '⏸ Pausar' : '▶ Animar Satélite';
      if (playing) { lastTs = 0; raf = requestAnimationFrame(tick); }
      else if (raf) cancelAnimationFrame(raf);
    });
    btnReset.addEventListener('click', function () { ang = 0.4; desenhar(); });
    btnExp.addEventListener('click', function () { exportarPNG(cv, 'cfis2-m4-orbita-satelite'); });
    sH.addEventListener('input', desenhar);

    document.querySelectorAll('[data-m4o-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-m4o-preset');
        if (k === 'iss') sH.value = 408;
        else if (k === 'gps') sH.value = 20200;
        else if (k === 'geo') sH.value = 35786;
        else sH.value = 6371;
        desenhar();
      });
    });

    document.querySelectorAll('[data-m4o-mode]').forEach(function (b) {
      b.addEventListener('click', function () {
        modo = b.getAttribute('data-m4o-mode');
        document.querySelectorAll('[data-m4o-mode]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        desafioBox.style.display = modo === 'desafio' ? '' : 'none';
        if (modo === 'desafio') novoDesafio();
        else { revelar = true; desenhar(); }
      });
    });

    byId('btn-m4o-novo').addEventListener('click', novoDesafio);
    byId('btn-m4o-check').addEventListener('click', function () {
      var val = parseFloat(String(chuteIn.value).replace(',', '.')), p = getP();
      if (!isFinite(val)) { feedbackEl.textContent = 'Digite a velocidade em km/s.'; feedbackEl.style.color = COR.red; return; }
      revelar = true;
      var ok = Math.abs(val - p.v_kms) <= Math.max(0.18, p.v_kms * 0.04);
      feedbackEl.style.color = ok ? COR.green : COR.red;
      feedbackEl.textContent = (ok ? '✓ Excelente! ' : 'Quase lá! ') + 'v_orb = √(GM_T / r) = ' + fmt(p.v_kms, 2) + ' km/s (g = ' + fmt(p.g, 2) + ' m/s²).';
      desenhar();
    });

    window.addEventListener('resize', desenhar);
    desenhar();
    raf = requestAnimationFrame(tick);
  }

  document.addEventListener('DOMContentLoaded', function () {
    initConceitoM4();
    if (window.CFIS && typeof window.CFIS.iniciarExemploDesafio === 'function') {
      window.CFIS.iniciarExemploDesafio(EXDES_M4);
    }
    document.querySelectorAll('[data-lab-guia]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-lab-guia');
        if (window.CFIS && typeof window.CFIS.abrirGuiaBancada === 'function' && GUIAS_M4[id]) {
          window.CFIS.abrirGuiaBancada(GUIAS_M4[id]);
        }
      });
    });
    initTabsLab();
    initLabKepler();
    initLabOrbita();
  });
})();
