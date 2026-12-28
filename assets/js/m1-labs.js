/* =========================================================================
   CFIS II — Módulo M1 • Conceito Interativo, ExDes (5 pares/tópico) e
   Laboratórios Virtuais Animados (W = F·d·cosθ, Área F×d + Integral, Potência)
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
      ctx.strokeStyle = 'rgba(255,255,255,0.88)'; ctx.lineWidth = 3.5;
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

  function initConceitoM1() {
    var st = { proj: 0, sinais: 0, area: 0, joule: 0, fluxo: 0 };
    var map = {
      'm1-proj': function () {
        st.proj = (st.proj + 1) % 3;
        stepG('m1-proj', st.proj, true);
        var blk = byId('m1-fig-blk');
        if (blk) blk.style.transform = st.proj === 2 ? 'translateX(118px)' : 'translateX(0px)';
        var info = [
          { l: '1. Força aplicada $\\vec{F}$ formando ângulo $\\theta$ com $\\vec{d}$', i: 'Vetor F (1/3)' },
          { l: '2. Decomposição: $F_t = F\\cos\\theta$ (realiza $W$) e $F_y = F\\sin\\theta$', i: 'Projeção (2/3)' },
          { l: '3. Deslocamento $d$: $W = F_t \\cdot d = F d \\cos\\theta$', i: 'Trabalho (3/3)' }
        ];
        byId('ltx-m1-proj').innerHTML = info[st.proj].l;
        byId('ind-m1-proj').textContent = info[st.proj].i;
        rM(byId('ltx-m1-proj'));
      },
      'm1-sinais': function () {
        st.sinais = (st.sinais + 1) % 3;
        stepG('m1-sinais', st.sinais, false);
        var info = [
          { l: 'Motor: $\\cos\\theta > 0 \\implies W > 0$ (ex.: $W_N = +Nh$ no elevador)', i: 'Motor (1/3)' },
          { l: 'Nulo: $\\theta = 90^\\circ$ ou $d = 0 \\implies W = 0$ (ex.: MCU e repouso)', i: 'Nulo (2/3)' },
          { l: 'Resistente: $\\cos\\theta < 0 \\implies W < 0$ (ex.: atrito e frenagem)', i: 'Resistente (3/3)' }
        ];
        byId('ltx-m1-sinais').innerHTML = info[st.sinais].l;
        byId('ind-m1-sinais').textContent = info[st.sinais].i;
        rM(byId('ltx-m1-sinais'));
      },
      'm1-area': function () {
        st.area = (st.area + 1) % 3;
        stepG('m1-area', st.area, true);
        var info = [
          { l: '1. Acima do eixo $d$: $W_+ = \\dfrac{(B + b)\\cdot h}{2} > 0$', i: 'Área + (1/3)' },
          { l: '2. Abaixo do eixo $d$: $W_- = -\\dfrac{b\\cdot |F|}{2} < 0$', i: 'Área − (2/3)' },
          { l: '3. Balanço final: $W_{\\text{líq}} = W_+ + W_- = \\int F(x)\\,dx$', i: 'Líquido (3/3)' }
        ];
        byId('ltx-m1-area').innerHTML = info[st.area].l;
        byId('ind-m1-area').textContent = info[st.area].i;
        rM(byId('ltx-m1-area'));
      },
      'm1-joule': function () {
        st.joule = (st.joule + 1) % 3;
        var wL = byId('m1-j-w-l'), wR = byId('m1-j-w-r');
        var rL = byId('m1-j-rope-l'), rR = byId('m1-j-rope-r');
        var pEl = byId('m1-j-paddles'), mEl = byId('m1-j-merc'), wat = byId('m1-j-water');
        var spin = byId('m1-j-spin'), hInd = byId('m1-j-h-ind');
        var hBot = byId('m1-j-h-bot'), hBar = byId('m1-j-h-bar'), hLbl = byId('m1-j-h-lbl');
        var dtLbl = byId('m1-j-dt-lbl');

        var dyTarget = st.joule === 0 ? 0 : (st.joule === 1 ? 34 : 68);
        var dyStart = parseFloat(wL.getAttribute('data-dy') || '0');
        var mercTarget = st.joule === 0 ? 102 : (st.joule === 1 ? 82 : 58);
        var mercStart = parseFloat(mEl.getAttribute('y') || '102');
        var t0 = null;
        var dur = 520;

        if (spin) spin.setAttribute('opacity', st.joule > 0 ? '1' : '0');
        if (hInd) hInd.setAttribute('opacity', st.joule > 0 ? '1' : '0');
        if (dtLbl) dtLbl.setAttribute('opacity', st.joule === 2 ? '1' : '0');
        if (wat) wat.setAttribute('fill', st.joule === 0 ? '#BAE6FD' : (st.joule === 1 ? '#93C5FD' : '#FCA5A5'));

        function animFrame(ts) {
          if (!t0) t0 = ts;
          var p = Math.min(1, (ts - t0) / dur);
          var ease = 1 - Math.pow(1 - p, 3);
          var dy = dyStart + (dyTarget - dyStart) * ease;
          var ropeEnd = 76 + dy;
          wL.setAttribute('transform', 'translate(0,' + dy.toFixed(1) + ')');
          wR.setAttribute('transform', 'translate(0,' + dy.toFixed(1) + ')');
          wL.setAttribute('data-dy', dy.toFixed(2));
          if (rL) rL.setAttribute('y2', ropeEnd.toFixed(1));
          if (rR) rR.setAttribute('y2', ropeEnd.toFixed(1));
          if (hBot) { hBot.setAttribute('y1', ropeEnd.toFixed(1)); hBot.setAttribute('y2', ropeEnd.toFixed(1)); }
          if (hBar) hBar.setAttribute('y2', ropeEnd.toFixed(1));
          if (hLbl) hLbl.setAttribute('y', (76 + dy / 2 + 4).toFixed(1));

          // Gira as pás suavemente apenas quando em queda
          if (pEl && st.joule > 0) {
            var sx = Math.cos(ease * Math.PI * 2);
            pEl.setAttribute('transform', 'translate(190,0) scale(' + sx.toFixed(3) + ',1) translate(-190,0)');
          } else if (pEl) {
            pEl.setAttribute('transform', '');
          }

          var my = mercStart + (mercTarget - mercStart) * ease;
          mEl.setAttribute('y', my.toFixed(1));
          mEl.setAttribute('height', (128 - my).toFixed(1));

          if (p < 1) requestAnimationFrame(animFrame);
        }
        requestAnimationFrame(animFrame);

        var info = [
          { l: '1. Massas no alto ($h = 0$): energia disponível $W = 2mgh$', i: 'Início (1/3)' },
          { l: '2. Em queda: $W = 2mgh$ gira as pás e agita as moléculas', i: 'Conversão (2/3)' },
          { l: '3. $W = 2mgh \\rightarrow Q = m_{\\text{água}}\\,c\\,\\Delta T$ &nbsp;•&nbsp; $1\\,\\text{cal} = 4{,}184\\,\\text{J}$', i: '+ΔT medido (3/3)' }
        ];
        byId('ltx-m1-joule').innerHTML = info[st.joule].l;
        byId('ind-m1-joule').textContent = info[st.joule].i;
        rM(byId('ltx-m1-joule'));
      },
      'm1-fluxo': function () {
        st.fluxo = (st.fluxo + 1) % 3;
        stepG('m1-fluxo', st.fluxo, true);
        var info = [
          { l: '1. Entrada: $P_{\\text{total}} = P_{\\text{útil}} + P_{\\text{dissipada}}$', i: 'Entrada (1/3)' },
          { l: '2. Saída aproveitada: $\\eta = \\dfrac{P_{\\text{útil}}}{P_{\\text{total}}}$ (sempre $\\le 100\\%$)', i: 'Útil (2/3)' },
          { l: '3. Perdas inevitáveis em calor, ruído e atrito', i: 'Perdas (3/3)' }
        ];
        byId('ltx-m1-fluxo').innerHTML = info[st.fluxo].l;
        byId('ind-m1-fluxo').textContent = info[st.fluxo].i;
        rM(byId('ltx-m1-fluxo'));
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
  var EXDES_M1 = {
    'm1-t1': [
      {
        ex: 'Força $F = 20\\,\\text{N}$ paralela a $d = 0{,}50\\,\\text{m}$: $W = 20 \\times 0{,}50 = 10\\,\\text{J}$.',
        ch: 'Se $F = 35\\,\\text{N}$ paralela atua por $8\\,\\text{m}$, qual é o trabalho?',
        re: '$W = 35 \\times 8 = \\mathbf{280\\,\\text{J}}$.'
      },
      {
        ex: 'Força de $50\\,\\text{N}$ a $37^\\circ$ ($\\cos 37^\\circ = 0{,}8$) em $d = 4\\,\\text{m}$: $W = 50 \\times 4 \\times 0{,}8 = 160\\,\\text{J}$.',
        ch: 'Uma força de $30\\,\\text{N}$ atua a $60^\\circ$ por $10\\,\\text{m}$. Calcule $W$.',
        re: '$W = 30 \\times 10 \\times 0{,}5 = \\mathbf{150\\,\\text{J}}$.'
      },
      {
        ex: 'O trabalho é escalar: $W_1 = +250\\,\\text{J}$ e $W_2 = -100\\,\\text{J} \\implies W_R = +150\\,\\text{J}$.',
        ch: 'Se o motor faz $+400\\,\\text{J}$ e o atrito faz $-400\\,\\text{J}$, como está a velocidade do bloco?',
        re: 'Como $W_R = 0$, o bloco permanece em <strong>MRU</strong> (velocidade constante).'
      },
      {
        ex: 'Converter distância é essencial: $50\\,\\text{cm} = 0{,}50\\,\\text{m}$ antes de multiplicar por $\\text{N}$.',
        ch: 'Qual o trabalho de $100\\,\\text{N}$ deslocando um pino em $20\\,\\text{cm}$?',
        re: '$W = 100 \\times 0{,}20 = \\mathbf{20\\,\\text{J}}$ (e não $2.000\\,\\text{J}$!).'
      },
      {
        ex: 'Um trator aplica $800\\,\\text{N}$ a $60^\\circ$ por $15\\,\\text{m}$: apenas $F_t = 400\\,\\text{N}$ produz trabalho ($6.000\\,\\text{J}$).',
        ch: 'O que acontece com a componente vertical $F_y = 800\\sin 60^\\circ$?',
        re: 'Não realiza trabalho na horizontal, mas <strong>reduz a normal</strong> ($N = P - F_y$) e diminui o atrito.'
      }
    ],
    'm1-t2': [
      {
        ex: 'Segurar uma mochila de $12\\,\\text{kg}$ parada por $5\\,\\text{min}$ cansa o braço, mas $d = 0 \\implies W = 0\\,\\text{J}$.',
        ch: 'Um halterofilista mantém $150\\,\\text{kg}$ imóveis no alto por $10\\,\\text{s}$. Qual é o trabalho mecânico sobre a barra?',
        re: '$\\mathbf{0\\,\\text{J}}$ — sem deslocamento não há transferência de energia mecânica.'
      },
      {
        ex: 'Na subida de um elevador em MRU ($P = 700\\,\\text{N}$, $h = 15\\,\\text{m}$), a força normal faz $W_N = +10.500\\,\\text{J}$.',
        ch: 'E qual é o trabalho da força <strong>peso</strong> durante essa mesma subida?',
        re: '$\\mathbf{-10.500\\,\\text{J}}$ (peso aponta para baixo, oposto ao deslocamento).'
      },
      {
        ex: 'Na órbita circular da Terra ao redor do Sol, $\\vec{F}_{cp} \\perp \\vec{v}$ em todos os pontos: $W = 0$.',
        ch: 'A força centrípeta aumenta ou diminui a rapidez de um corpo em MCU?',
        re: '<strong>Nunca!</strong> Como $W = 0$, ela apenas muda a direção da velocidade.'
      },
      {
        ex: 'Um carro freia em linha reta horizontal: o atrito dos pneus realiza trabalho <strong>resistente</strong> ($W < 0$).',
        ch: 'Para onde foi a energia cinética retirada pelo freio?',
        re: 'Converteu-se em <strong>energia térmica</strong> (aquecimento dos discos e pastilhas).'
      },
      {
        ex: 'Em MRU rodoviário, $W_R = 0$: se o motor entrega $+50\\,\\text{kJ}$, a resistência total realizou $-50\\,\\text{kJ}$.',
        ch: 'Por que saber que $W_R = 0$ ajuda a medir perdas?',
        re: 'Porque permite calcular imediatamente $W_{\\text{atrito}} = -W_{\\text{motor}}$ sem medir o atrito direto!'
      }
    ],
    'm1-t3': [
      {
        ex: 'Força cresce de $0$ a $40\\,\\text{N}$ em $5\\,\\text{m}$: área do triângulo $= \\frac{5 \\times 40}{2} = 100\\,\\text{J}$.',
        ch: 'Uma mola ($k = 400\\,\\text{N/m}$) é esticada em $0{,}20\\,\\text{m}$. Qual é o trabalho?',
        re: '$F_{\\max} = 80\\,\\text{N} \\implies W = \\dfrac{0{,}20 \\times 80}{2} = \\mathbf{8\\,\\text{J}}$.'
      },
      {
        ex: 'Força cresce de $10$ a $30\\,\\text{N}$ em $4\\,\\text{m}$: trapézio $= \\frac{(10+30)\\times 4}{2} = 80\\,\\text{J}$.',
        ch: 'Se a força fosse constante em $20\\,\\text{N}$ nos mesmos $4\\,\\text{m}$, daria o mesmo trabalho?',
        re: '<strong>Sim!</strong> $20 \\times 4 = \\mathbf{80\\,\\text{J}}$ (valor médio em variação linear).'
      },
      {
        ex: 'Um gráfico $F \\times x$ tem $+50\\,\\text{J}$ acima do eixo e $-18\\,\\text{J}$ abaixo: $W_{\\text{líq}} = +32\\,\\text{J}$.',
        ch: 'O que acontece quando $F(x)$ passa de positiva para negativa?',
        re: 'A força inverte o sentido e passa a realizar <strong>trabalho resistente</strong> (freando o corpo).'
      },
      {
        ex: 'Trapézio simétrico: base maior $12\\,\\text{m}$, base menor $6\\,\\text{m}$, altura $40\\,\\text{N} \\implies W = 360\\,\\text{J}$.',
        ch: 'Se dobrarmos a altura ($F_{\\max} = 80\\,\\text{N}$), o que ocorre com $W$?',
        re: '<strong>Dobra</strong> também: $W = \\mathbf{720\\,\\text{J}}$.'
      },
      {
        ex: 'Em uma mola, $W = \\frac{1}{2}kx^2$ cresce com o <em>quadrado</em> da deformação.',
        ch: 'Triplicando a deformação de uma mola, o trabalho multiplica por quanto?',
        re: 'Por $3^2 = \\mathbf{9}$ vezes!'
      }
    ],
    'm1-t4': [
      {
        ex: 'Joule determinou que $1\\,\\text{cal} = 4{,}184\\,\\text{J}$ ($\\approx 4{,}2\\,\\text{J}$ em contas rápidas).',
        ch: 'Duas fatias de pão têm $100\\,\\text{kcal}$. Quantos joules são aproximadamente?',
        re: '$100 \\times 10^3 \\times 4{,}2 = \\mathbf{420.000\\,\\text{J}}$ ($420\\,\\text{kJ}$).'
      },
      {
        ex: 'Com $420.000\\,\\text{J}$, uma lâmpada de $60\\,\\text{W}$ fica acesa por $420.000 / 60 = 7.000\\,\\text{s} \\approx 117\\,\\text{min}$.',
        ch: 'E uma lâmpada LED de $10\\,\\text{W}$ ficaria acesa por quanto tempo com a mesma energia?',
        re: '$420.000 / 10 = 42.000\\,\\text{s} = \\mathbf{700\\,\\text{min}}$ (~11 h 40 min)!'
      },
      {
        ex: 'No experimento de pás, duas massas de $10\\,\\text{kg}$ descendo $2\\,\\text{m}$ transferem $W = 2 \\times 10 \\times 10 \\times 2 = 400\\,\\text{J}$.',
        ch: 'Em calorias, quanto vale $400\\,\\text{J}$?',
        re: '$400 / 4{,}184 \\approx \\mathbf{95{,}6\\,\\text{cal}}$ — um aquecimento minúsculo (por isso o experimento exigia precisão extrema!).'
      },
      {
        ex: 'O atrito mecânico não “apaga” energia: ele a converte em agitação térmica molecular.',
        ch: 'Por que esfregar as mãos no frio as aquece?',
        re: 'Seu trabalho muscular (força de atrito × deslocamento) é convertido diretamente em <strong>calor</strong>!'
      },
      {
        ex: 'Joule também descobriu o <strong>Efeito Joule</strong>: aquecimento de condutores pela corrente elétrica.',
        ch: 'Qual eletrodoméstico usa o Efeito Joule propositalmente?',
        re: 'Chuveiro elétrico, torradeira, ferro de passar, aquecedor resistivo.'
      }
    ],
    'm1-t5': [
      {
        ex: 'Caixa d’água de $66\\,\\text{kg}$ erguida em $18\\,\\text{m}$ em $120\\,\\text{s}$: $P = \\frac{66\\cdot 10\\cdot 18}{120} = 99\\,\\text{W}$.',
        ch: 'Se quiséssemos erguer a mesma caixa na <em>metade</em> do tempo ($60\\,\\text{s}$), qual potência precisaríamos?',
        re: 'O <strong>dobro</strong>: $\\mathbf{198\\,\\text{W}}$ (o trabalho não muda, mas o tempo caiu pela metade).'
      },
      {
        ex: 'Um carro em velocidade constante $v = 20\\,\\text{m/s}$ vencendo $F = 600\\,\\text{N}$ exige $P = Fv = 12\\,\\text{kW}$.',
        ch: 'Quantos cavalos-vapor ($1\\,\\text{cv} = 735{,}5\\,\\text{W}$) equivalem a $12\\,\\text{kW}$?',
        re: '$12.000 / 735{,}5 \\approx \\mathbf{16{,}3\\,\\text{cv}}$.'
      },
      {
        ex: 'Um chuveiro de $5{,}5\\,\\text{kW}$ ligado por $0{,}2\\,\\text{h}$ ($12\\,\\text{min}$) consome $E = 5{,}5 \\times 0{,}2 = 1{,}1\\,\\text{kWh}$.',
        ch: 'A R&#36; 0,80/kWh, quanto custa esse banho diário em 30 dias?',
        re: '$1{,}1 \\times 30 \\times 0{,}80 = \\mathbf{\\text{R\\$}\\,26{,}40/\\text{mês}}$.'
      },
      {
        ex: 'Motor consome $5.000\\,\\text{W}$ e dissipa $1.250\\,\\text{W}$: $P_{\\text{útil}} = 3.750\\,\\text{W} \\implies \\eta = 75\\%$.',
        ch: 'Se uma bomba tem $\\eta = 20\\%$ e consome $10\\,\\text{hp}$ ($7.500\\,\\text{W}$), quanto vai para elevar a água?',
        re: '$0{,}20 \\times 7.500 = \\mathbf{1.500\\,\\text{W}}$ (80% vira perda térmica/hidráulica!).'
      },
      {
        ex: 'Diferença crucial: $1\\,\\text{cv} = 735{,}5\\,\\text{W}$ (métrico) e $1\\,\\text{hp} = 745{,}7\\,\\text{W}$ (imperial).',
        ch: 'Qual é ligeiramente mais potente: $100\\,\\text{cv}$ ou $100\\,\\text{hp}$?',
        re: '<strong>100 hp</strong> ($74{,}57\\,\\text{kW}$ contra $73{,}55\\,\\text{kW}$ — cerca de 1,4% maior).'
      }
    ]
  };

  /* ==================== GUIAS "ⓘ SOBRE" ==================== */
  var GUIAS_M1 = {
    const: {
      titulo: 'Trabalho de Força Constante (W = F·d·cosθ)',
      subtitulo: 'Projeção vetorial, alívio da normal e barra de energia acumulada',
      conceitos: [
        '<strong>Equação central:</strong> $W = F \\cdot d \\cdot \\cos\\theta$ ($1\\,\\text{J} = 1\\,\\text{N}\\cdot\\text{m}$).',
        '<strong>Sinais:</strong> $\\theta < 90^\\circ$ motor ($+$); $\\theta = 90^\\circ$ nulo ($0$); $\\theta > 90^\\circ$ resistente ($-$).'
      ],
      passos: [
        { titulo: 'Escolha o regime angular da força', subitens: ['Alterne entre <em>Motor 0°</em>, <em>Oblíqua 37°</em>, <em>Nulo 90°</em> e <em>Freio 180°</em> para ver a troca de sinal do trabalho.'] },
        { titulo: 'Anime o deslocamento', subitens: ['Pressione <strong>▶ Puxar Bloco</strong> acompanhando a barra de energia $W(x)$ acumulada metro a metro.'] },
        { titulo: 'Valide no modo <strong>Desafio</strong>', subitens: ['Aplique $W = Fd\\cos\\theta$ em joules (e confira o equivalente em calorias) antes de verificar.'] }
      ],
      interacoes: [
        { nome: 'Animação em tempo real', desc: 'Bloco desliza enquanto a barra de energia $W(x)$ cresce.' },
        { nome: 'Decomposição ao vivo', desc: 'Mostra $F_t = F\\cos\\theta$ e $F_y = F\\sin\\theta$.' },
        { nome: 'Conversão Joule', desc: 'Exibe automaticamente o equivalente em calorias ($4{,}184\\,\\text{J}$).' }
      ],
      dica: 'Em $\\theta = 90^\\circ$, mesmo com $F = 100\\,\\text{N}$ e $d = 12\\,\\text{m}$, o trabalho é rigorosamente <strong>zero</strong>!'
    },
    var: {
      titulo: 'Força Variável & Área do Gráfico F × d',
      subtitulo: 'Integração gráfica ao vivo: F(x) em cima, W(x) acumulado embaixo',
      conceitos: [
        '<strong>Regra gráfica:</strong> $W = \\text{Área}(F \\times d)$ com sinal positivo acima do eixo e negativo abaixo.',
        '<strong>Integral acumulada:</strong> $W(x) = \\int_0^x F(u)\\,du$ — onde $F = 0$, $W(x)$ atinge máximo ou mínimo!'
      ],
      passos: [
        { titulo: 'Selecione o perfil de força $F(x)$', subitens: ['Alterne entre <em>Trapézio</em>, <em>Mola (Hooke)</em> e <em>Com Negativo</em>.'] },
        { titulo: 'Integre graficamente ao vivo', subitens: ['Clique em <strong>▶ Varrer x</strong> para relacionar $F(x)$ no gráfico superior com $W(x)$ acumulado abaixo.'] },
        { titulo: 'Resolva o modo <strong>Desafio</strong>', subitens: ['Calcule o trabalho líquido somando as áreas com sinal e valide sua resposta.'] }
      ],
      interacoes: [
        { nome: 'Gráfico duplo sincronizado', desc: 'Relaciona diretamente $F(x)$ com sua integral $W(x)$.' },
        { nome: 'Áreas coloridas', desc: 'Verde = trabalho motor ($+$); Vermelho = trabalho resistente ($-$).' }
      ],
      dica: 'No perfil <em>Com Negativo</em>, o trabalho total atinge o <strong>pico máximo</strong> exatamente no cruzamento de $F(x)$ com o zero!'
    },
    pot: {
      titulo: 'Potência, Rendimento & Bombas/Elevadores',
      subtitulo: 'Animação de içamento, cronômetro real e balanço de energia',
      conceitos: [
        '<strong>Potência útil:</strong> $P_{\\text{útil}} = \\frac{mgh}{\\Delta t}$.',
        '<strong>Rendimento:</strong> $\\eta = \\frac{P_{\\text{útil}}}{P_{\\text{total}}}$, pois $P_{\\text{total}} = P_{\\text{útil}} + P_{\\text{dissipada}}$.'
      ],
      passos: [
        { titulo: 'Carregue um estudo de caso clássico', subitens: ['Teste os presets <em>Elevador ITA</em>, <em>Bomba 10 hp</em> e <em>Margaria</em> na barra superior.'] },
        { titulo: 'Execute o içamento com cronômetro', subitens: ['Clique em <strong>▶ Acionar Motor</strong> para acompanhar potência, tempo e balanço de energia ao vivo.'] }
      ],
      interacoes: [
        { nome: 'Conversor instantâneo', desc: 'Mostra simultaneamente W, kW, cv, hp e kWh.' },
        { nome: 'Balanço visual', desc: 'Barras proporcionais comparando $P_{\\text{total}}$, $P_{\\text{útil}}$ e perdas.' }
      ],
      dica: 'Reduzir $\\Delta t$ pela metade mantém o mesmo trabalho $W$, mas <strong>dobra</strong> a potência exigida!'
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

  /* ==================== BANCADA 1: W = F·d·cosθ ANIMADO ==================== */
  function initLabConst() {
    var cv = byId('cv-m1-const');
    if (!cv) return;
    var sF = byId('m1-f'), sD = byId('m1-d'), sTheta = byId('m1-theta');
    var btnPlay = byId('btn-m1c-play'), btnReset = byId('btn-m1c-reset'), btnExp = byId('btn-m1c-exp');
    var desafioBox = byId('m1c-desafio-box'), desafioTxt = byId('m1c-desafio-txt'), chuteIn = byId('m1c-chute'), feedbackEl = byId('m1c-feedback');
    var modo = 'explorar', prog = 1, playing = false, raf = null, lastTs = 0, revelar = false;

    function getP() {
      var F = parseFloat(sF.value), d = parseFloat(sD.value), deg = parseFloat(sTheta.value);
      var rad = deg * Math.PI / 180;
      var Ft = F * Math.cos(rad), Fy = F * Math.sin(rad), W = Ft * d;
      return { F: F, d: d, deg: deg, rad: rad, Ft: Ft, Fy: Fy, W: W, cal: W / 4.184 };
    }

    function desenhar() {
      var p = getP();
      var esconder = (modo === 'desafio' && !revelar);
      var tipo = Math.abs(p.W) < 0.05 ? 'NULO' : (p.W > 0 ? 'MOTOR (+)' : 'RESIST. (−)');
      var corW = Math.abs(p.W) < 0.05 ? COR.amber : (p.W > 0 ? COR.green : COR.red);

      byId('m1-f-lbl').textContent = fmt(p.F, 0) + ' N';
      byId('m1-d-lbl').textContent = fmt(p.d, 1) + ' m';
      byId('m1-theta-lbl').textContent = fmt(p.deg, 0) + '°';
      byId('m1-out-ft').textContent = fmt(p.Ft, 1) + ' N';
      byId('m1-out-fy').textContent = fmt(p.Fy, 1) + ' N';
      byId('m1-out-w').textContent = esconder ? '?' : (fmt(p.W, 1) + ' J');
      byId('m1-out-tipo').textContent = esconder ? '?' : tipo;
      byId('m1-out-cal').textContent = esconder ? '?' : (fmt(p.cal, 1) + ' cal');

      var c = setupHiDPI(cv), ctx = c.ctx, w = c.w, h = c.h;
      ctx.fillStyle = COR.bg; ctx.fillRect(0, 0, w, h);

      var floorY = h - 134;
      ctx.fillStyle = '#F1F5F9'; ctx.fillRect(24, floorY, w - 48, 22);
      ctx.strokeStyle = COR.axis; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(24, floorY); ctx.lineTo(w - 24, floorY); ctx.stroke();

      var xStart = 128, maxDxPx = Math.min(w - 280, 380);
      var fullDxPx = (p.d / 12) * maxDxPx;
      var curDxPx = fullDxPx * prog;

      // Posição fantasma inicial
      ctx.save(); ctx.setLineDash([5, 4]); ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.6;
      ctx.strokeRect(xStart - 28, floorY - 48, 56, 48); ctx.restore();

      // Seta de deslocamento d
      seta(ctx, xStart, floorY + 34, xStart + fullDxPx, floorY + 34, COR.pri, 2.2, '', 0, 0);
      ctx.fillStyle = COR.pri; ctx.font = '800 12px -apple-system, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('x = ' + fmt(p.d * prog, 1) + ' m  /  d = ' + fmt(p.d, 1) + ' m', xStart + fullDxPx / 2, floorY + 52);

      // Bloco móvel
      var bx = xStart + curDxPx, by = floorY - 24;
      ctx.fillStyle = '#EEF2F9'; ctx.strokeStyle = COR.pri; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.roundRect(bx - 28, floorY - 48, 56, 48, 6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = COR.pri; ctx.font = '800 12px -apple-system, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('m', bx, by);

      // Vetores
      var fLen = 36 + (p.F / 100) * 76;
      var fx = bx + fLen * Math.cos(p.rad), fy = by - fLen * Math.sin(p.rad);
      ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx, by); ctx.moveTo(fx, fy); ctx.lineTo(bx, fy); ctx.stroke(); ctx.restore();

      if (Math.abs(p.Ft) > 0.5) seta(ctx, bx, by, fx, by, corW, 2.8, 'Ft', 0, -15);
      if (Math.abs(p.Fy) > 0.5) seta(ctx, bx, by, bx, fy, COR.amber, 2.2, 'Fy', -18, 0);
      seta(ctx, bx, by, fx, fy, COR.pri, 3.4, 'F', 15 * Math.cos(p.rad), -15 * Math.sin(p.rad));

      if (p.deg > 0) {
        ctx.strokeStyle = COR.amber; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(bx, by, 28, -p.rad, 0); ctx.stroke();
      }

      // Barra inferior: Trabalho acumulado W(x)
      var barX = 48, barY = h - 54, barW = w - 96;
      ctx.fillStyle = '#F8FAFC'; ctx.strokeStyle = '#E2E8F0'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.roundRect(barX - 14, barY - 24, barW + 28, 56, 10); ctx.fill(); ctx.stroke();
      ctx.fillStyle = COR.text; ctx.font = '800 12px -apple-system, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText('Trabalho acumulado W(x):', barX, barY - 8);
      ctx.textAlign = 'right'; ctx.fillStyle = esconder ? COR.amber : corW;
      ctx.fillText(esconder ? '? J' : (fmt(p.W * prog, 1) + ' J • ' + tipo), barX + barW, barY - 8);

      var midX = barX + barW / 2;
      ctx.fillStyle = '#E2E8F0'; ctx.beginPath(); ctx.roundRect(barX, barY + 4, barW, 16, 6); ctx.fill();
      var fracW = Math.min(1, Math.abs(p.W * prog) / 1200);
      var fillW = fracW * (barW / 2);
      ctx.fillStyle = corW;
      if (p.W >= 0) ctx.fillRect(midX, barY + 4, Math.max(0, fillW), 16);
      else ctx.fillRect(midX - Math.max(0, fillW), barY + 4, Math.max(0, fillW), 16);
      ctx.strokeStyle = COR.axis; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(midX, barY + 1); ctx.lineTo(midX, barY + 23); ctx.stroke();

      if (window.CFIS && window.CFIS.desenharMarcaDagua) window.CFIS.desenharMarcaDagua(ctx, w, h);
    }

    function tick(ts) {
      if (!playing) return;
      if (document.hidden) { lastTs = ts; raf = requestAnimationFrame(tick); return; }
      if (!lastTs) lastTs = ts;
      var dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      prog += dt * 0.42;
      if (prog >= 1) { prog = 1; playing = false; btnPlay.textContent = '▶ Puxar Bloco'; }
      desenhar();
      if (playing) raf = requestAnimationFrame(tick);
    }
    function parar() { playing = false; if (raf) cancelAnimationFrame(raf); btnPlay.textContent = '▶ Puxar Bloco'; }

    function novoDesafio() {
      revelar = false; chuteIn.value = ''; feedbackEl.textContent = '';
      var F = [20, 40, 50, 60, 80, 100][Math.floor(Math.random() * 6)];
      var d = [2, 4, 5, 6, 8, 10][Math.floor(Math.random() * 6)];
      var angs = [0, 60, 90, 120, 180];
      var deg = angs[Math.floor(Math.random() * angs.length)];
      sF.value = F; sD.value = d; sTheta.value = deg; prog = 1;
      desafioTxt.innerHTML = 'Dados: $F = ' + F + '\\,\\text{N}$, $d = ' + d + '\\,\\text{m}$, $\\theta = ' + deg + '^\\circ$. Calcule $W$ (J):';
      rM(desafioTxt);
      desenhar();
    }

    btnPlay.addEventListener('click', function () {
      if (playing) { parar(); return; }
      if (prog >= 0.99) prog = 0;
      playing = true; lastTs = 0; btnPlay.textContent = '⏸ Pausar'; raf = requestAnimationFrame(tick);
    });
    btnReset.addEventListener('click', function () { parar(); prog = 0; desenhar(); });
    btnExp.addEventListener('click', function () { exportarPNG(cv, 'cfis2-m1-trabalho-constante'); });
    [sF, sD, sTheta].forEach(function (el) { el.addEventListener('input', function () { parar(); prog = 1; desenhar(); }); });

    document.querySelectorAll('[data-m1c-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        parar(); prog = 0;
        var k = b.getAttribute('data-m1c-preset');
        if (k === 'motor') { sF.value = 60; sD.value = 8; sTheta.value = 0; }
        else if (k === 'obl') { sF.value = 80; sD.value = 6; sTheta.value = 37; }
        else if (k === 'nulo') { sF.value = 60; sD.value = 6; sTheta.value = 90; }
        else { sF.value = 60; sD.value = 6; sTheta.value = 180; }
        desenhar();
        playing = true; lastTs = 0; btnPlay.textContent = '⏸ Pausar'; raf = requestAnimationFrame(tick);
      });
    });

    document.querySelectorAll('[data-m1c-mode]').forEach(function (b) {
      b.addEventListener('click', function () {
        modo = b.getAttribute('data-m1c-mode');
        document.querySelectorAll('[data-m1c-mode]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        desafioBox.style.display = modo === 'desafio' ? '' : 'none';
        byId('m1c-sliders').style.display = modo === 'desafio' ? 'none' : '';
        if (modo === 'desafio') novoDesafio();
        else { revelar = true; desenhar(); }
      });
    });

    byId('btn-m1c-novo').addEventListener('click', novoDesafio);
    byId('btn-m1c-check').addEventListener('click', function () {
      var val = parseFloat(chuteIn.value), p = getP();
      if (!isFinite(val)) { feedbackEl.textContent = 'Digite um valor em joules.'; feedbackEl.style.color = COR.red; return; }
      revelar = true;
      var ok = Math.abs(val - p.W) <= Math.max(2, Math.abs(p.W) * 0.03);
      feedbackEl.style.color = ok ? COR.green : COR.red;
      feedbackEl.textContent = (ok ? '✓ Perfeito! ' : 'Confira o sinal/cosseno: ') + 'W = ' + fmt(p.F, 0) + '×' + fmt(p.d, 1) + '×cos(' + fmt(p.deg, 0) + '°) = ' + fmt(p.W, 1) + ' J.';
      desenhar();
    });

    window.addEventListener('resize', desenhar);
    desenhar();
  }

  /* ==================== BANCADA 2: FORÇA VARIÁVEL + INTEGRAL W(x) ==================== */
  function initLabVar() {
    var cv = byId('cv-m1-var');
    if (!cv) return;
    var sFmax = byId('m1-var-fmax'), sXmax = byId('m1-var-xmax');
    var btnPlay = byId('btn-m1v-play'), btnReset = byId('btn-m1v-reset'), btnExp = byId('btn-m1v-exp');
    var desafioBox = byId('m1v-desafio-box'), desafioTxt = byId('m1v-desafio-txt'), chuteIn = byId('m1v-chute'), feedbackEl = byId('m1v-feedback');
    var perfil = 'trapezio', modo = 'explorar', prog = 1, playing = false, raf = null, lastTs = 0, revelar = false;

    function fVal(x, Fmax, Xmax) {
      if (perfil === 'mola') return (Fmax / Xmax) * x;
      if (perfil === 'linear-neg') return Fmax - (1.6 * Fmax / Xmax) * x;
      var x1 = Xmax * 0.25, x2 = Xmax * 0.75;
      if (x <= x1) return (x / x1) * Fmax;
      if (x <= x2) return Fmax;
      return ((Xmax - x) / (Xmax - x2)) * Fmax;
    }

    function calc() {
      var Fmax = parseFloat(sFmax.value), Xmax = parseFloat(sXmax.value), N = 240, dx = Xmax / N;
      var pts = [], cum = [0], pos = 0, neg = 0;
      for (var i = 0; i <= N; i++) {
        var x = i * dx, y = fVal(x, Fmax, Xmax);
        pts.push([x, y]);
        if (i > 0) {
          var ym = 0.5 * (pts[i - 1][1] + y), dW = ym * dx;
          if (ym >= 0) pos += dW; else neg += dW;
          cum.push(cum[i - 1] + dW);
        }
      }
      return { Fmax: Fmax, Xmax: Xmax, pts: pts, cum: cum, pos: pos, neg: neg, tot: pos + neg, fm: (pos + neg) / Xmax };
    }

    function desenhar() {
      var d = calc();
      var esconder = (modo === 'desafio' && !revelar);
      var iMax = Math.max(1, Math.round((d.pts.length - 1) * prog));
      var xCur = d.pts[iMax][0], wCur = d.cum[iMax];

      byId('m1-var-fmax-lbl').textContent = fmt(d.Fmax, 0) + ' N';
      byId('m1-var-xmax-lbl').textContent = fmt(d.Xmax, 1) + ' m';
      byId('m1-var-out-pos').textContent = esconder ? '?' : ('+' + fmt(d.pos, 1) + ' J');
      byId('m1-var-out-neg').textContent = esconder ? '?' : (fmt(d.neg, 1) + ' J');
      byId('m1-var-out-tot').textContent = esconder ? '?' : (fmt(d.tot, 1) + ' J');
      byId('m1-var-out-fm').textContent = esconder ? '?' : (fmt(d.fm, 1) + ' N');

      var c = setupHiDPI(cv), ctx = c.ctx, w = c.w, h = c.h;
      ctx.fillStyle = COR.bg; ctx.fillRect(0, 0, w, h);

      var pL = 56, pR = 26, gw = w - pL - pR;
      // Gráfico superior: F(x)
      var topT = 28, topH = Math.round((h - 90) * 0.58);
      var fMin = Math.min(0, d.pts.reduce(function (a, p) { return Math.min(a, p[1]); }, 0));
      var fMaxP = Math.max(10, d.Fmax * 1.15);
      fMin = fMin < 0 ? fMin * 1.2 : -fMaxP * 0.05;
      function X(val) { return pL + (val / d.Xmax) * gw; }
      function Y1(val) { return topT + ((fMaxP - val) / (fMaxP - fMin)) * topH; }
      var y0 = Y1(0);

      ctx.strokeStyle = COR.grid; ctx.lineWidth = 1;
      for (var k = 0; k <= 5; k++) {
        var gx = pL + (gw * k) / 5;
        ctx.beginPath(); ctx.moveTo(gx, topT); ctx.lineTo(gx, topT + topH); ctx.stroke();
      }
      // Áreas sombreadas até iMax
      for (var j = 1; j <= iMax; j++) {
        var xa = X(d.pts[j - 1][0]), ya = Y1(d.pts[j - 1][1]), xb = X(d.pts[j][0]), yb = Y1(d.pts[j][1]);
        ctx.fillStyle = (d.pts[j - 1][1] + d.pts[j][1] >= 0) ? COR.greenSoft : COR.redSoft;
        ctx.beginPath(); ctx.moveTo(xa, y0); ctx.lineTo(xa, ya); ctx.lineTo(xb, yb); ctx.lineTo(xb, y0); ctx.closePath(); ctx.fill();
      }
      ctx.strokeStyle = COR.axis; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(pL, topT); ctx.lineTo(pL, topT + topH); ctx.moveTo(pL, y0); ctx.lineTo(pL + gw, y0); ctx.stroke();
      ctx.strokeStyle = COR.pri; ctx.lineWidth = 3;
      ctx.beginPath(); d.pts.forEach(function (pt, idx) { if (idx === 0) ctx.moveTo(X(pt[0]), Y1(pt[1])); else ctx.lineTo(X(pt[0]), Y1(pt[1])); }); ctx.stroke();
      // Cursor vertical
      ctx.save(); ctx.setLineDash([4, 3]); ctx.strokeStyle = COR.amber; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(X(xCur), topT); ctx.lineTo(X(xCur), h - 38); ctx.stroke(); ctx.restore();
      ctx.fillStyle = COR.text; ctx.font = '800 11.5px -apple-system, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText('F(x) — N', pL + 6, topT - 12);

      // Gráfico inferior: Integral acumulada W(x)
      var botT = topT + topH + 34, botH = h - botT - 34;
      var wMin = Math.min(0, d.cum.reduce(function (a, v) { return Math.min(a, v); }, 0));
      var wMax = Math.max(10, d.cum.reduce(function (a, v) { return Math.max(a, v); }, 0)) * 1.15;
      function Y2(val) { return botT + ((wMax - val) / (wMax - wMin)) * botH; }
      ctx.strokeStyle = COR.grid; ctx.lineWidth = 1;
      for (var k2 = 0; k2 <= 5; k2++) {
        var gx2 = pL + (gw * k2) / 5;
        ctx.beginPath(); ctx.moveTo(gx2, botT); ctx.lineTo(gx2, botT + botH); ctx.stroke();
      }
      ctx.strokeStyle = COR.axis; ctx.lineWidth = 1.7;
      ctx.beginPath(); ctx.moveTo(pL, botT); ctx.lineTo(pL, botT + botH); ctx.moveTo(pL, Y2(0)); ctx.lineTo(pL + gw, Y2(0)); ctx.stroke();
      if (!esconder) {
        ctx.strokeStyle = COR.green; ctx.lineWidth = 2.8;
        ctx.beginPath();
        for (var q = 0; q <= iMax; q++) {
          if (q === 0) ctx.moveTo(X(d.pts[q][0]), Y2(d.cum[q]));
          else ctx.lineTo(X(d.pts[q][0]), Y2(d.cum[q]));
        }
        ctx.stroke();
        ctx.fillStyle = COR.amber;
        ctx.beginPath(); ctx.arc(X(xCur), Y2(wCur), 5.5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = COR.text; ctx.font = '800 11.5px -apple-system, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText(esconder ? 'W(x) oculto no modo Desafio' : ('W(x) = ∫F(u)du  •  W(' + fmt(xCur, 1) + ' m) = ' + fmt(wCur, 1) + ' J'), pL + 6, botT - 12);

      // Eixo x labels
      ctx.fillStyle = COR.muted; ctx.font = '600 10.5px -apple-system, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      for (var r = 0; r <= 5; r++) ctx.fillText(fmt((d.Xmax * r) / 5, 1) + 'm', pL + (gw * r) / 5, botT + botH + 7);
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      ctx.fillText(fmt(fMaxP / 1.15, 0), pL - 8, Y1(fMaxP / 1.15));
      ctx.fillText('0', pL - 8, y0);

      if (window.CFIS && window.CFIS.desenharMarcaDagua) window.CFIS.desenharMarcaDagua(ctx, w, h);
    }

    function tick(ts) {
      if (!playing) return;
      if (document.hidden) { lastTs = ts; raf = requestAnimationFrame(tick); return; }
      if (!lastTs) lastTs = ts;
      var dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
      prog += dt * 0.34;
      if (prog >= 1) { prog = 1; playing = false; btnPlay.textContent = '▶ Varrer x'; }
      desenhar();
      if (playing) raf = requestAnimationFrame(tick);
    }
    function parar() { playing = false; if (raf) cancelAnimationFrame(raf); btnPlay.textContent = '▶ Varrer x'; }

    function novoDesafio() {
      revelar = false; chuteIn.value = ''; feedbackEl.textContent = '';
      var Fmax = [20, 40, 60, 80, 100][Math.floor(Math.random() * 5)];
      var Xmax = [4, 8, 10, 12][Math.floor(Math.random() * 4)];
      sFmax.value = Fmax; sXmax.value = Xmax; prog = 1;
      desafioTxt.innerHTML = 'Perfil <strong>' + (perfil === 'mola' ? 'Mola' : (perfil === 'linear-neg' ? 'Com Negativo' : 'Trapézio')) + '</strong> com $F_{\\max}=' + Fmax + '\\,\\text{N}$ e $x_{\\max}=' + Xmax + '\\,\\text{m}$. Qual é $W$ líquido (J)?';
      rM(desafioTxt);
      desenhar();
    }

    document.querySelectorAll('[data-m1v-perfil]').forEach(function (b) {
      b.addEventListener('click', function () {
        parar(); perfil = b.getAttribute('data-m1v-perfil'); prog = 1;
        document.querySelectorAll('[data-m1v-perfil]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        if (modo === 'desafio') novoDesafio(); else desenhar();
      });
    });
    btnPlay.addEventListener('click', function () {
      if (playing) { parar(); return; }
      if (prog >= 0.99) prog = 0;
      playing = true; lastTs = 0; btnPlay.textContent = '⏸ Pausar'; raf = requestAnimationFrame(tick);
    });
    btnReset.addEventListener('click', function () { parar(); prog = 0; desenhar(); });
    btnExp.addEventListener('click', function () { exportarPNG(cv, 'cfis2-m1-forca-variavel'); });
    [sFmax, sXmax].forEach(function (el) { el.addEventListener('input', function () { parar(); prog = 1; desenhar(); }); });

    document.querySelectorAll('[data-m1v-mode]').forEach(function (b) {
      b.addEventListener('click', function () {
        modo = b.getAttribute('data-m1v-mode');
        document.querySelectorAll('[data-m1v-mode]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        desafioBox.style.display = modo === 'desafio' ? '' : 'none';
        if (modo === 'desafio') novoDesafio();
        else { revelar = true; desenhar(); }
      });
    });
    byId('btn-m1v-novo').addEventListener('click', novoDesafio);
    byId('btn-m1v-check').addEventListener('click', function () {
      var val = parseFloat(chuteIn.value), d = calc();
      if (!isFinite(val)) { feedbackEl.textContent = 'Digite um número em joules.'; feedbackEl.style.color = COR.red; return; }
      revelar = true;
      var ok = Math.abs(val - d.tot) <= Math.max(2, Math.abs(d.tot) * 0.04);
      feedbackEl.style.color = ok ? COR.green : COR.red;
      feedbackEl.textContent = (ok ? '✓ Excelente! ' : 'Quase! ') + 'Área(+) = +' + fmt(d.pos, 1) + ' J, Área(−) = ' + fmt(d.neg, 1) + ' J → W = ' + fmt(d.tot, 1) + ' J.';
      desenhar();
    });

    window.addEventListener('resize', desenhar);
    desenhar();
  }

  /* ==================== BANCADA 3: POTÊNCIA & RENDIMENTO ANIMADOS ==================== */
  function initLabPot() {
    var cv = byId('cv-m1-pot');
    if (!cv) return;
    var sM = byId('m1-pm'), sH = byId('m1-ph'), sDt = byId('m1-pdt'), sEta = byId('m1-peta');
    var btnPlay = byId('btn-m1p-play'), btnReset = byId('btn-m1p-reset'), btnExp = byId('btn-m1p-exp');
    var desafioBox = byId('m1p-desafio-box'), desafioTxt = byId('m1p-desafio-txt'), chuteIn = byId('m1p-chute'), feedbackEl = byId('m1p-feedback');
    var modo = 'explorar', prog = 1, playing = false, raf = null, lastTs = 0, revelar = false;

    function getP() {
      var m = parseFloat(sM.value), hgt = parseFloat(sH.value), dt = parseFloat(sDt.value), eta = parseFloat(sEta.value) / 100;
      var Wutil = m * 10 * hgt, Putil = Wutil / dt, Ptot = Putil / eta, Pdiss = Ptot - Putil;
      return { m: m, hgt: hgt, dt: dt, eta: eta, Wutil: Wutil, Putil: Putil, Ptot: Ptot, Pdiss: Pdiss, cv: Ptot / 735.5, hp: Ptot / 745.7, kwh: (Ptot * dt) / 3600000 };
    }

    function desenhar() {
      var p = getP();
      var esconder = (modo === 'desafio' && !revelar);

      byId('m1-pm-lbl').textContent = fmt(p.m, 0) + ' kg';
      byId('m1-ph-lbl').textContent = fmt(p.hgt, 1) + ' m';
      byId('m1-pdt-lbl').textContent = fmt(p.dt, 0) + ' s';
      byId('m1-peta-lbl').textContent = Math.round(p.eta * 100) + '%';

      byId('m1-out-putil').textContent = esconder ? '?' : (fmt(p.Putil, 0) + ' W');
      byId('m1-out-ptot').textContent = esconder ? '?' : (fmt(p.Ptot, 0) + ' W');
      byId('m1-out-cv').textContent = esconder ? '?' : (fmt(p.cv, 2) + ' cv');
      byId('m1-out-hp').textContent = esconder ? '?' : (fmt(p.hp, 2) + ' hp');
      byId('m1-out-kwh').textContent = esconder ? '?' : (fmt(p.kwh, 4) + ' kWh');

      var c = setupHiDPI(cv), ctx = c.ctx, w = c.w, h = c.h;
      ctx.fillStyle = COR.bg; ctx.fillRect(0, 0, w, h);

      // Torre animada
      var tx = 96, tyBot = h - 52, tyTop = 52, towerH = tyBot - tyTop;
      ctx.fillStyle = '#F8FAFC'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(tx - 38, tyTop - 10, 76, towerH + 14, 10); ctx.fill(); ctx.stroke();
      // Polia no topo
      ctx.fillStyle = '#EEF2F9'; ctx.strokeStyle = COR.pri; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(tx, tyTop, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      var fracH = Math.min(1, p.hgt / 32) * prog;
      var loadY = tyBot - fracH * (towerH - 42);
      ctx.strokeStyle = '#64748B'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(tx, tyTop + 11); ctx.lineTo(tx, loadY - 28); ctx.stroke();
      ctx.fillStyle = '#EEF2F9'; ctx.strokeStyle = COR.pri; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.roundRect(tx - 24, loadY - 28, 48, 28, 6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = COR.pri; ctx.font = '800 10.5px -apple-system, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(p.m + ' kg', tx, loadY - 14);

      ctx.fillStyle = COR.muted; ctx.font = '700 11px monospace';
      ctx.fillText('t = ' + fmt(p.dt * prog, 1) + ' / ' + fmt(p.dt, 0) + ' s', tx, h - 22);
      ctx.fillText('h = ' + fmt(p.hgt * prog, 1) + ' m', tx, 26);

      // Barras de potência à direita
      var bx = 200, bw = Math.max(180, w - bx - 40);
      ctx.fillStyle = COR.text; ctx.font = '800 13.5px -apple-system, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText('Balanço de Potência & Conversões Industriais', bx, 46);

      function drawBar(y, lbl, val, maxVal, cor, bg) {
        var f = (!esconder && maxVal > 0) ? Math.min(1, val / maxVal) : 0;
        ctx.fillStyle = COR.text; ctx.font = '700 12px -apple-system, sans-serif'; ctx.textAlign = 'left';
        ctx.fillText(lbl, bx, y);
        ctx.textAlign = 'right'; ctx.fillStyle = cor;
        ctx.fillText(esconder ? '? W' : (fmt(val, 0) + ' W'), bx + bw, y);
        ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(bx, y + 10, bw, 24, 7); ctx.fill();
        ctx.fillStyle = cor; ctx.beginPath(); ctx.roundRect(bx, y + 10, Math.max(f > 0 ? 8 : 0, bw * f), 24, 7); ctx.fill();
      }
      drawBar(88, 'Potência Total (rede / combustível)', p.Ptot, p.Ptot, COR.pri, '#E2E8F0');
      drawBar(152, 'Potência Útil (elevação mgh/Δt)', p.Putil, p.Ptot, COR.green, '#DCFCE7');
      drawBar(216, 'Perdas (calor / atrito)', p.Pdiss, p.Ptot, COR.red, '#FEE2E2');

      ctx.fillStyle = '#FFFBEB'; ctx.strokeStyle = '#FDE68A'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(bx, 276, bw, 46, 10); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#92400E'; ctx.font = '700 12px -apple-system, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(esconder ? 'Calcule P_útil = m·g·h / Δt' : (fmt(p.cv, 2) + ' cv  •  ' + fmt(p.hp, 2) + ' hp  •  η = ' + Math.round(p.eta * 100) + '%  •  W = ' + fmt(p.Wutil / 1000, 1) + ' kJ'), bx + bw / 2, 299);

      if (window.CFIS && window.CFIS.desenharMarcaDagua) window.CFIS.desenharMarcaDagua(ctx, w, h);
    }

    function tick(ts) {
      if (!playing) return;
      if (document.hidden) { lastTs = ts; raf = requestAnimationFrame(tick); return; }
      if (!lastTs) lastTs = ts;
      var dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
      prog += dt * 0.35;
      if (prog >= 1) { prog = 1; playing = false; btnPlay.textContent = '▶ Acionar Motor'; }
      desenhar();
      if (playing) raf = requestAnimationFrame(tick);
    }
    function parar() { playing = false; if (raf) cancelAnimationFrame(raf); btnPlay.textContent = '▶ Acionar Motor'; }

    function novoDesafio() {
      revelar = false; chuteIn.value = ''; feedbackEl.textContent = '';
      var m = [100, 200, 500, 800, 1000][Math.floor(Math.random() * 5)];
      var hgt = [4, 6, 10, 12, 20][Math.floor(Math.random() * 5)];
      var dt = [10, 20, 25, 40][Math.floor(Math.random() * 4)];
      sM.value = m; sH.value = hgt; sDt.value = dt; prog = 1;
      desafioTxt.innerHTML = 'Elevar $m=' + m + '\\,\\text{kg}$ por $h=' + hgt + '\\,\\text{m}$ em $\\Delta t=' + dt + '\\,\\text{s}$ ($g=10$). Calcule $P_{\\text{útil}}$ (W):';
      rM(desafioTxt);
      desenhar();
    }

    document.querySelectorAll('[data-m1p-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        parar(); prog = 0;
        var k = b.getAttribute('data-m1p-preset');
        if (k === 'elevador') { sM.value = 1000; sH.value = 32; sDt.value = 40; sEta.value = 95; }
        else if (k === 'bomba') { sM.value = 1500; sH.value = 20; sDt.value = 120; sEta.value = 25; }
        else if (k === 'margaria') { sM.value = 70; sH.value = 2; sDt.value = 5; sEta.value = 100; }
        else { sM.value = 600; sH.value = 15; sDt.value = 30; sEta.value = 90; }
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
    btnExp.addEventListener('click', function () { exportarPNG(cv, 'cfis2-m1-potencia-rendimento'); });
    [sM, sH, sDt, sEta].forEach(function (el) { el.addEventListener('input', function () { parar(); prog = 1; desenhar(); }); });

    document.querySelectorAll('[data-m1p-mode]').forEach(function (b) {
      b.addEventListener('click', function () {
        modo = b.getAttribute('data-m1p-mode');
        document.querySelectorAll('[data-m1p-mode]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        desafioBox.style.display = modo === 'desafio' ? '' : 'none';
        if (modo === 'desafio') novoDesafio();
        else { revelar = true; desenhar(); }
      });
    });
    byId('btn-m1p-novo').addEventListener('click', novoDesafio);
    byId('btn-m1p-check').addEventListener('click', function () {
      var val = parseFloat(chuteIn.value), p = getP();
      if (!isFinite(val)) { feedbackEl.textContent = 'Digite um número em watts.'; feedbackEl.style.color = COR.red; return; }
      revelar = true;
      var ok = Math.abs(val - p.Putil) <= Math.max(10, p.Putil * 0.03);
      feedbackEl.style.color = ok ? COR.green : COR.red;
      feedbackEl.textContent = (ok ? '✓ Correto! ' : 'Quase! ') + 'P_útil = (' + p.m + '×10×' + p.hgt + ')/' + p.dt + ' = ' + fmt(p.Putil, 0) + ' W.';
      desenhar();
    });

    window.addEventListener('resize', desenhar);
    desenhar();
  }

  document.addEventListener('DOMContentLoaded', function () {
    initConceitoM1();
    if (window.CFIS && typeof window.CFIS.iniciarExemploDesafio === 'function') {
      window.CFIS.iniciarExemploDesafio(EXDES_M1);
    }
    document.querySelectorAll('[data-lab-guia]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-lab-guia');
        if (window.CFIS && typeof window.CFIS.abrirGuiaBancada === 'function' && GUIAS_M1[id]) {
          window.CFIS.abrirGuiaBancada(GUIAS_M1[id]);
        }
      });
    });
    initTabsLab();
    initLabConst();
    initLabVar();
    initLabPot();
  });
})();
