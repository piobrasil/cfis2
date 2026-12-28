/* =========================================================================
   CFIS II — Módulo M6 • Conceito Interativo, ExDes (5 pares/tópico) e
   Laboratórios Virtuais Animados (Stevin, Prensa de Pascal e Tubo em U)
   Marca d'água obrigatória: CFIS.desenharMarcaDagua(ctx, w, h)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var G = 9.81;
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

  var FLUIDOS = {
    agua:      { nome: 'Água',      rho: 1000,  fill: 'rgba(59, 130, 246, 0.34)', top: '#2563EB', stroke: '#1D4ED8' },
    oleo:      { nome: 'Óleo',      rho: 850,   fill: 'rgba(245, 158, 11, 0.38)', top: '#D97706', stroke: '#B45309' },
    glicerina: { nome: 'Glicerina', rho: 1260,  fill: 'rgba(16, 185, 129, 0.32)', top: '#059669', stroke: '#047857' },
    mercurio:  { nome: 'Mercúrio',  rho: 13600, fill: 'rgba(100, 116, 139, 0.58)', top: '#475569', stroke: '#334155' }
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

  function initConceitoM6() {
    var st = { rho: 0, pressao: 0, stevin: 0, torr: 0, pascal: 0 };
    var map = {
      'm6-rho': function () {
        st.rho = (st.rho + 1) % 3;
        stepG('m6-rho', st.rho, true);
        var info = [
          { l: '1. Fluidos imiscíveis se estratificam: menor $\\rho$ no topo', i: 'Camadas (1/3)' },
          { l: '2. Mesmo material $\\rho$ igual; cavidade reduz a <em>densidade média</em> $d$', i: 'Maciço vs Oco (2/3)' },
          { l: '3. Conversão SI: $1\\,\\text{g/cm}^3 = 10^3\\,\\text{kg/m}^3$', i: 'Conversão (3/3)' }
        ];
        byId('ltx-m6-rho').innerHTML = info[st.rho].l;
        byId('ind-m6-rho').textContent = info[st.rho].i;
        rM(byId('ltx-m6-rho'));
      },
      'm6-pressao': function () {
        st.pressao = (st.pressao + 1) % 3;
        stepG('m6-pressao', st.pressao, true);
        var info = [
          { l: '1. Base larga: mesma força $F$ distribuída em maior área $A_1$', i: 'Base larga (1/3)' },
          { l: '2. Ponta fina: $A_2 \\ll A_1 \\implies p_2 \\gg p_1$ (corta/perfura)', i: 'Ponta fina (2/3)' },
          { l: '3. $1\\,\\text{atm} = 101{,}3\\,\\text{kPa} = 1{,}013\\,\\text{bar} = 760\\,\\text{mmHg} \\approx 10{,}3\\,\\text{mca}$', i: 'Unidades (3/3)' }
        ];
        byId('ltx-m6-pressao').innerHTML = info[st.pressao].l;
        byId('ind-m6-pressao').textContent = info[st.pressao].i;
        rM(byId('ltx-m6-pressao'));
      },
      'm6-stevin': function () {
        st.stevin = (st.stevin + 1) % 3;
        stepG('m6-stevin', st.stevin, true);
        var info = [
          { l: '1. Aberto ao ar: mesmo fluido atinge a mesma altura em todos os vasos', i: 'Nível livre (1/3)' },
          { l: '2. Na mesma horizontal contínua: $A, B, C$ têm igual profundidade $h$', i: 'Isóbara (2/3)' },
          { l: '3. $p_A = p_B = p_C = p_0 + \\rho g h$ (paradoxo hidrostático)', i: 'Stevin (3/3)' }
        ];
        byId('ltx-m6-stevin').innerHTML = info[st.stevin].l;
        byId('ind-m6-stevin').textContent = info[st.stevin].i;
        rM(byId('ltx-m6-stevin'));
      },
      'm6-torr': function () {
        st.torr = (st.torr + 1) % 3;
        var hg = byId('m6-t-hg'), hlbl = byId('m6-t-hlbl');
        var loc = byId('m6-t-loc'), v1 = byId('m6-t-val1'), v2 = byId('m6-t-val2'), v3 = byId('m6-t-val3');
        if (st.torr === 0) {
          hg.setAttribute('y', '60'); hg.setAttribute('height', '114'); hg.setAttribute('fill', '#64748B');
          hlbl.textContent = 'h = 760 mmHg'; loc.textContent = 'Nível do Mar';
          v1.textContent = '101,3 kPa'; v2.textContent = '≈ 1,00 atm'; v3.textContent = 'água: 10,3 mca';
          byId('ltx-m6-torr').innerHTML = 'Nível do mar: $760\\,\\text{mmHg} \\approx 101{,}3\\,\\text{kPa} \\approx 10{,}3\\,\\text{mca}$';
          byId('ind-m6-torr').textContent = 'Nível do mar (1/3)';
        } else if (st.torr === 1) {
          hg.setAttribute('y', '94'); hg.setAttribute('height', '80'); hg.setAttribute('fill', '#64748B');
          hlbl.textContent = 'h = 540 mmHg'; loc.textContent = '3 000 m (Andes)';
          v1.textContent = '72,0 kPa'; v2.textContent = '≈ 0,71 atm'; v3.textContent = 'água: 7,3 mca';
          byId('ltx-m6-torr').innerHTML = 'Altitude $3\\,000\\,\\text{m}$: menor coluna de ar $\\implies h \\approx 540\\,\\text{mmHg}$';
          byId('ind-m6-torr').textContent = 'Montanha (2/3)';
        } else {
          hg.setAttribute('y', '128'); hg.setAttribute('height', '46'); hg.setAttribute('fill', '#64748B');
          hlbl.textContent = 'h = 250 mmHg'; loc.textContent = 'Everest (8 848 m)';
          v1.textContent = '33,3 kPa'; v2.textContent = '≈ 0,33 atm'; v3.textContent = 'água: 3,4 mca';
          byId('ltx-m6-torr').innerHTML = 'Topo do Everest: $p \\approx 0{,}33\\,\\text{atm} \\approx 250\\,\\text{mmHg}$';
          byId('ind-m6-torr').textContent = 'Everest (3/3)';
        }
        rM(byId('ltx-m6-torr'));
      },
      'm6-pascal': function () {
        st.pascal = (st.pascal + 1) % 3;
        var e1 = byId('m6-p-e1'), e2 = byId('m6-p-e2'), msg = byId('m6-p-msg');
        if (st.pascal === 0) {
          e1.style.transform = 'translateY(0px)'; e2.style.transform = 'translateY(0px)';
          msg.textContent = 'Δp = F₁/A₁ = F₂/A₂  •  d₁ = 4·d₂';
          byId('ltx-m6-pascal').innerHTML = '1. Repouso: $F_1/A_1 = F_2/A_2$ com $A_2 = 4A_1$';
          byId('ind-m6-pascal').textContent = 'Equilíbrio (1/3)';
        } else if (st.pascal === 1) {
          e1.style.transform = 'translateY(24px)'; e2.style.transform = 'translateY(-6px)';
          msg.textContent = 'd₁ desce 24 px → d₂ sobe 6 px (A₁·d₁ = A₂·d₂)';
          byId('ltx-m6-pascal').innerHTML = '2. Aplique $F_1$: $\\Delta p$ igual em todo o fluido, $F_2 = 4F_1$';
          byId('ind-m6-pascal').textContent = 'Acionada (2/3)';
        } else {
          e1.style.transform = 'translateY(40px)'; e2.style.transform = 'translateY(-10px)';
          msg.textContent = 'W₁ = F₁·d₁ = (4F₁)·(d₁/4) = F₂·d₂ = W₂';
          byId('ltx-m6-pascal').innerHTML = '3. Conservação de energia: $W_1 = W_2$ (não cria trabalho!)';
          byId('ind-m6-pascal').textContent = 'Energia (3/3)';
        }
        rM(byId('ltx-m6-pascal'));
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

  /* ==================== BARALHOS EXEMPLO RESOLVIDO / DESAFIO (25 PARES) ==================== */
  var EXDES_M6 = {
    'm6-t1': [
      {
        ex: 'Um bloco de $2{,}5\\,\\text{kg}$ ocupa $0{,}002\\,\\text{m}^3$: $\\rho = 2{,}5/0{,}002 = 1\\,250\\,\\text{kg/m}^3$.',
        ch: 'Um líquido tem massa $425\\,\\text{g}$ em $500\\,\\text{cm}^3$. Qual é $\\rho$ no SI?',
        re: '$\\rho = 425/500 = 0{,}85\\,\\text{g/cm}^3 = \\mathbf{850\\,\\text{kg/m}^3}$.'
      },
      {
        ex: 'Conversão direta: $\\rho_{\\text{Hg}} = 13{,}6\\,\\text{g/cm}^3 = 13\\,600\\,\\text{kg/m}^3$.',
        ch: 'Quantos quilogramas pesam $10\\,\\text{L}$ de mercúrio?',
        re: '$V = 0{,}010\\,\\text{m}^3 \\implies m = 13\\,600 \\times 0{,}010 = \\mathbf{136\\,\\text{kg}}$!'
      },
      {
        ex: 'A água doce tem $d = 1{,}00$ e o gelo $d \\approx 0{,}92$: por isso o gelo flutua.',
        ch: 'Se um óleo tem densidade relativa $0{,}80$, ele fica acima ou abaixo da água?',
        re: '<strong>Acima da água</strong> (menor massa específica: $800 < 1000\\,\\text{kg/m}^3$).'
      },
      {
        ex: 'Esfera de aço oca pode flutuar mesmo com $\\rho_{\\text{aço}} = 7\\,850\\,\\text{kg/m}^3$.',
        ch: 'O que determina se a esfera flutua: $\\rho$ do aço ou a densidade média $d$ da esfera?',
        re: 'A <strong>densidade média</strong> $d = m/V_{\\text{externo}}$ (incluindo o ar interno).'
      },
      {
        ex: 'Fluido não suporta tensão de cisalhamento em repouso: ele escoa até anulá-la.',
        ch: 'Por que a superfície livre de um lago em repouso é sempre horizontal?',
        re: 'Se estivesse inclinada, haveria componente tangencial da gravidade e o fluido escoaria até nivelar.'
      }
    ],
    'm6-t2': [
      {
        ex: 'Força de $600\\,\\text{N}$ sobre $0{,}03\\,\\text{m}^2$: $p = 600/0{,}03 = 20\\,\\text{kPa}$.',
        ch: 'Uma pessoa de $700\\,\\text{N}$ apoia-se em um salto de área $1{,}0\\,\\text{cm}^2$. Calcule $p$ em MPa.',
        re: '$A = 10^{-4}\\,\\text{m}^2 \\implies p = 700/10^{-4} = 7\\times 10^6\\,\\text{Pa} = \\mathbf{7{,}0\\,\\text{MPa}}$ (~70 atm!).'
      },
      {
        ex: 'Pneu calibrado em $2{,}0\\,\\text{bar}$ equivale a $2{,}0\\times 10^5\\,\\text{Pa} = 200\\,\\text{kPa}$.',
        ch: 'Converta $2{,}0\\,\\text{atm}$ para $\\text{mmHg}$ e para $\\text{kPa}$.',
        re: '$2 \\times 760 = \\mathbf{1\\,520\\,\\text{mmHg}}$ e $2 \\times 101{,}3 = \\mathbf{202{,}6\\,\\text{kPa}}$.'
      },
      {
        ex: 'Em hidráulica predial, $1\\,\\text{mca} \\approx 9{,}81\\,\\text{kPa}$ (coluna de $1\\,\\text{m}$ de água).',
        ch: 'Uma caixa d’água a $15\\,\\text{m}$ acima da torneira gera que pressão manométrica aproximada?',
        re: '$15\\,\\text{mca} \\approx 15 \\times 9{,}81 \\approx \\mathbf{147\\,\\text{kPa}}$ ($1{,}47\\,\\text{bar}$).'
      },
      {
        ex: 'Um bloco de $40\\,\\text{N}$ apoiado numa face $10\\times 20\\,\\text{cm}$ ($0{,}02\\,\\text{m}^2$) faz $2\\,\\text{kPa}$.',
        ch: 'Se o bloco for virado para a face $5\\times 10\\,\\text{cm}$, o que ocorre com a pressão?',
        re: 'A área caiu $4\\times$, logo a pressão <strong>quadruplica</strong>: $\\mathbf{8\\,\\text{kPa}}$.'
      },
      {
        ex: 'Pressão é escalar: em um ponto dentro do fluido, atua com igual módulo em todas as direções.',
        ch: 'A pressão atmosférica empurra a tampa de uma garrafa apenas para baixo?',
        re: '<strong>Não!</strong> Ela age perpendicularmente a todas as superfícies — para baixo, lados e cima.'
      }
    ],
    'm6-t3': [
      {
        ex: 'Na água ($\\rho = 1000$, $g = 10$), a $5\\,\\text{m}$: $p_{\\text{man}} = 50\\,\\text{kPa}$ e $p_{\\text{abs}} \\approx 151{,}3\\,\\text{kPa}$.',
        ch: 'A cada $10\\,\\text{m}$ de profundidade no mar ($\\rho \\approx 1030$), quanto aumenta a pressão?',
        re: '$\\Delta p = 1030 \\times 9{,}81 \\times 10 \\approx \\mathbf{101\\,\\text{kPa}} \\approx \\mathbf{1\\,\\text{atm}}$!'
      },
      {
        ex: 'Num tubo em U, óleo ($800$) e água ($1000$): se $h_{\\text{óleo}} = 25\\,\\text{cm}$, então $h_{\\text{água}} = 20\\,\\text{cm}$.',
        ch: 'Se $h_{\\text{água}} = 12\\,\\text{cm}$ e $h_{\\text{óleo}} = 15\\,\\text{cm}$, qual é $\\rho_{\\text{óleo}}$?',
        re: '$\\rho_{\\text{óleo}} = 1000 \\times 12/15 = \\mathbf{800\\,\\text{kg/m}^3}$.'
      },
      {
        ex: 'Paradoxo hidrostático: dois tanques de $10\\,\\text{m}$ de altura (um fino e um enorme) têm a mesma pressão na base.',
        ch: 'O que muda na barragem se o reservatório atrás dela for $10\\times$ mais comprido, mantendo a profundidade?',
        re: 'A <strong>pressão e a força</strong> na parede da barragem <strong>não mudam</strong> (dependem só de $h$ e da área da parede)!'
      },
      {
        ex: 'Pressão manométrica é $p_{\\text{abs}} - p_0$: é o que o calibrador de pneu mostra.',
        ch: 'Um pneu marca $200\\,\\text{kPa}$ no calibrador ao nível do mar. Qual é sua pressão absoluta?',
        re: '$p_{\\text{abs}} = 200 + 101{,}3 = \\mathbf{301{,}3\\,\\text{kPa}}$.'
      },
      {
        ex: 'Para aplicar $p_A = p_B$, a trajetória entre $A$ e $B$ deve atravessar um <em>único fluido contínuo</em>.',
        ch: 'Podemos igualar pressões na mesma horizontal se um lado for óleo e o outro água?',
        re: '<strong>Somente na interface</strong> (ou abaixo dela, onde há apenas o fluido mais denso contínuo).'
      }
    ],
    'm6-t4': [
      {
        ex: 'No nível do mar, $p_{\\text{atm}}$ equilibra $760\\,\\text{mm}$ de Hg ou $10{,}3\\,\\text{m}$ de água.',
        ch: 'Um canudo vertical conseguiria sugar água até $15\\,\\text{m}$ de altura?',
        re: '<strong>Não!</strong> Mesmo com vácuo perfeito no topo, a atmosfera só empurra água até $\\mathbf{\\approx 10{,}3\\,\\text{m}}$.'
      },
      {
        ex: 'Inclinar o tubo de Torricelli aumenta o comprimento molhado, mas mantém a altura vertical $h = 76\\,\\text{cm}$.',
        ch: 'E se dobrarmos o diâmetro do tubo de vidro?',
        re: 'A altura $h$ <strong>não muda</strong> — continua $760\\,\\text{mmHg}$ (Stevin independe da largura).'
      },
      {
        ex: 'Em Araras/SP (~630 m de altitude), $p_{\\text{atm}}$ é cerca de $705\\,\\text{mmHg}$ ($94\\,\\text{kPa}$).',
        ch: 'Por que a água ferve a menos de $100\\,\\text{°C}$ no topo de montanhas?',
        re: 'Porque a menor pressão atmosférica facilita a passagem das moléculas para a fase gasosa.'
      },
      {
        ex: 'Ventosas de borracha “grudam” no vidro porque retiram o ar de dentro e a atmosfera empurra de fora.',
        ch: 'Qual é a força máxima teórica numa ventosa de $10\\,\\text{cm}^2$ ao nível do mar?',
        re: '$F = p_0 A = 10^5 \\times 10^{-3} = \\mathbf{100\\,\\text{N}}$ (~10 kgf)!'
      },
      {
        ex: 'Uma bolha de gás no topo do tubo de Torricelli exerce pressão e faz a coluna de Hg descer.',
        ch: 'Se um barômetro defeituoso marca $740\\,\\text{mmHg}$ quando o real é $760$, qual a pressão do ar preso?',
        re: '$p_{\\text{ar}} = 760 - 740 = \\mathbf{20\\,\\text{mmHg}}$ (~2,7 kPa).'
      }
    ],
    'm6-t5': [
      {
        ex: 'Se $A_1 = 10\\,\\text{cm}^2$ e $A_2 = 200\\,\\text{cm}^2$, uma força $F_1 = 50\\,\\text{N}$ ergue $F_2 = 1\\,000\\,\\text{N}$.',
        ch: 'Se o êmbolo maior tem diâmetro $5\\times$ maior que o menor, qual é o fator de multiplicação de força?',
        re: '$A_2/A_1 = (D_2/D_1)^2 = 5^2 = \\mathbf{25\\times}$!'
      },
      {
        ex: 'Com ganho de $20\\times$, para subir um carro em $0{,}20\\,\\text{m}$, o êmbolo pequeno precisa descer $4{,}0\\,\\text{m}$.',
        ch: 'Por que o mecânico não empurra $4\\,\\text{m}$ de uma só vez?',
        re: 'Ele usa uma <strong>bomba com válvulas de retenção</strong>, dando vários pequenos bombeamentos.'
      },
      {
        ex: 'No freio a disco automotivo, a pressão no pedal propaga-se igual para as quatro rodas pelo fluido de freio.',
        ch: 'Por que uma pequena bolha de ar no fluido estraga a frenagem?',
        re: 'O ar é <strong>compressível</strong>: parte do curso do pedal apenas comprime o ar em vez de transmitir pressão!'
      },
      {
        ex: 'Balanço de energia: $F_1 = 100\\,\\text{N}$, $d_1 = 0{,}5\\,\\text{m} \\implies W_1 = 50\\,\\text{J}$.',
        ch: 'Se $F_2 = 1\\,000\\,\\text{N}$, qual foi a subida $d_2$ do êmbolo maior (caso ideal)?',
        re: '$d_2 = W_2/F_2 = 50/1000 = \\mathbf{0{,}05\\,\\text{m}}$ ($5\\,\\text{cm}$).'
      },
      {
        ex: 'As unidades de $A_1$ e $A_2$ cancelam em $F_1/A_1 = F_2/A_2$ desde que sejam iguais.',
        ch: 'Precisamos converter $\\text{cm}^2$ para $\\text{m}^2$ ao usar a razão $F_2 = F_1(A_2/A_1)$?',
        re: '<strong>Não</strong> para achar $F_2$ (basta mesma unidade); <strong>sim</strong> se quiser calcular $\\Delta p$ em pascal (Pa)!'
      }
    ]
  };

  /* ==================== GUIAS "ⓘ SOBRE" ==================== */
  var GUIAS_M6 = {
    stevin: {
      titulo: 'Tanque de Stevin & Gráfico p × h',
      subtitulo: 'Sonda interativa de pressão absoluta, manométrica e conversões',
      conceitos: [
        '<strong>Equação de Stevin:</strong> $p = p_0 + \\rho g h$ ($g = 9{,}81\\,\\text{m/s}^2$).',
        '<strong>Gráfico linear:</strong> a inclinação da reta $p\\times h$ vale $\\rho g$ e o intercepto em $h=0$ vale $p_0$.'
      ],
      passos: [
        { titulo: 'Selecione o fluido do tanque', subitens: ['Alterne entre <em>Água</em>, <em>Óleo</em>, <em>Glicerina</em> e <em>Mercúrio</em> observando a inclinação de $p(h)$.'] },
        { titulo: 'Meça a pressão com a sonda', subitens: ['<strong>Arraste a sonda</strong> diretamente no tanque ou mova o slider de profundidade $h$.'] },
        { titulo: 'Calcule no modo <strong>Desafio</strong>', subitens: ['Obtenha a pressão absoluta $p_{\\text{abs}}$ em $\\text{kPa}$ e valide.'] }
      ],
      interacoes: [
        { nome: 'Arraste vertical', desc: 'Mova a sonda dentro do tanque com o mouse ou toque.' },
        { nome: 'Conversor simultâneo', desc: 'Mostra $p$ em kPa, atm e mmHg em tempo real.' }
      ],
      dica: 'No <strong>Mercúrio</strong>, apenas $0{,}76\\,\\text{m}$ já soma mais de $101\\,\\text{kPa}$ ($1\\,\\text{atm}$ inteiro)!'
    },
    pascal: {
      titulo: 'Prensa Hidráulica de Pascal',
      subtitulo: 'Multiplicação de força, conservação de volume e trabalho',
      conceitos: [
        '<strong>Pascal:</strong> $F_1/A_1 = F_2/A_2 = \\Delta p$, com $A = \\pi D^2/4$.',
        '<strong>Conservação:</strong> $A_1 d_1 = A_2 d_2 \\implies W_1 = F_1 d_1 = F_2 d_2 = W_2$.'
      ],
      passos: [
        { titulo: 'Carregue um sistema de Pascal', subitens: ['Teste <em>Elevador Carro</em>, <em>Freio Hidráulico</em> e <em>Macaco 25×</em>.'] },
        { titulo: 'Acione a prensa e compare trabalhos', subitens: ['Pressione <strong>▶ Aplicar F₁</strong> para ver os êmbolos se moverem conservando o volume deslocado.', 'Confirme nos KPIs que $W_1$ e $W_2$ são rigorosamente iguais.'] }
      ],
      interacoes: [
        { nome: 'Êmbolos animados', desc: 'Mostram proporcionalmente o curso maior $d_1$ e menor $d_2$.' },
        { nome: 'Ganho quadrático', desc: 'Observe como $A_2/A_1 = (D_2/D_1)^2$ cresce com o diâmetro.' }
      ],
      dica: 'A prensa nunca cria energia — ela troca <strong>grande deslocamento</strong> por <strong>grande força</strong>!'
    },
    tubo_u: {
      titulo: 'Tubo em U — Fluidos Imiscíveis',
      subtitulo: 'Equilíbrio hidrostático na interface: ρ₁·h₁ = ρ₂·h₂',
      conceitos: [
        '<strong>Isóbara na interface:</strong> $p_0 + \\rho_1 g h_1 = p_0 + \\rho_2 g h_2 \\implies \\rho_1 h_1 = \\rho_2 h_2$.',
        '<strong>Menor $\\rho$, maior coluna:</strong> o líquido menos denso fica sempre mais alto acima da interface.'
      ],
      passos: [
        { titulo: 'Escolha o par de fluidos imiscíveis', subitens: ['Use os presets <em>Óleo / Água</em>, <em>Água / Glicerina</em> e <em>Água / Mercúrio</em>.'] },
        { titulo: 'Ajuste densidades e coluna $h_1$', subitens: ['Varie $\\rho_1$, $\\rho_2$ e $h_1$ acompanhando o recalculo animado de $h_2$ por $\\rho_1 h_1 = \\rho_2 h_2$.'] }
      ],
      interacoes: [
        { nome: 'Linha isobárica', desc: 'Tracejado verde mostra os dois pontos com mesma pressão.' },
        { nome: 'Desafio numérico', desc: 'Pratique encontrar a altura desconhecida $h_2$ em cm.' }
      ],
      dica: 'Se dobrar a densidade $\\rho_2$, a coluna $h_2$ necessária cai exatamente pela metade!'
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

  /* ==================== BANCADA 1: STEVIN ==================== */
  function initLabStevin() {
    var cv = byId('cv-m6-stevin');
    if (!cv) return;
    var sH = byId('m6s-h'), sP0 = byId('m6s-p0');
    var btnPlay = byId('btn-m6s-play'), btnReset = byId('btn-m6s-reset'), btnExp = byId('btn-m6s-exp');
    var dBox = byId('m6s-desafio-box'), dTxt = byId('m6s-desafio-txt'), chute = byId('m6s-chute'), fb = byId('m6s-feedback');
    var flKey = 'agua', modo = 'explorar', revelar = false, playing = false, raf = null, lastTs = 0, dragging = false;
    var tankGeo = { x: 42, y: 54, w: 220, h: 270 };

    function getP() {
      var f = FLUIDOS[flKey];
      var h = parseFloat(sH.value);
      var p0 = parseFloat(sP0.value);
      var pMan = (f.rho * G * h) / 1000;
      var pAbs = p0 + pMan;
      return { f: f, h: h, p0: p0, pMan: pMan, pAbs: pAbs, atm: pAbs / 101.325, mmhg: pAbs * (760 / 101.325) };
    }

    function desenhar() {
      var p = getP();
      var esc = (modo === 'desafio' && !revelar);

      byId('m6s-h-lbl').textContent = fmt(p.h, 2) + ' m';
      byId('m6s-p0-lbl').textContent = fmt(p.p0, 1) + ' kPa';
      byId('m6s-out-rho').textContent = fmt(p.f.rho, 0);
      byId('m6s-out-pman').textContent = esc ? '?' : (fmt(p.pMan, 1) + ' kPa');
      byId('m6s-out-pabs').textContent = esc ? '?' : (fmt(p.pAbs, 1) + ' kPa');
      byId('m6s-out-atm').textContent = esc ? '?' : (fmt(p.atm, 2) + ' atm');
      byId('m6s-out-mmhg').textContent = esc ? '?' : (fmt(p.mmhg, 0) + ' mmHg');

      var c = setupHiDPI(cv), ctx = c.ctx, w = c.w, h = c.h;
      ctx.fillStyle = COR.bg; ctx.fillRect(0, 0, w, h);

      var tw = Math.min(250, Math.round(w * 0.34));
      var tx = 48, ty = 64, th = h - 108;
      tankGeo = { x: tx, y: ty, w: tw, h: th };

      // Pressão atmosférica sobre o tanque
      ctx.fillStyle = '#B45309'; ctx.font = '800 11px -apple-system, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('p₀ = ' + fmt(p.p0, 1) + ' kPa', tx + tw / 2, ty - 34);
      seta(ctx, tx + tw * 0.25, ty - 24, tx + tw * 0.25, ty - 3, COR.amber, 2.2);
      seta(ctx, tx + tw * 0.50, ty - 24, tx + tw * 0.50, ty - 3, COR.amber, 2.2);
      seta(ctx, tx + tw * 0.75, ty - 24, tx + tw * 0.75, ty - 3, COR.amber, 2.2);

      // Fluido e gradiente de pressão sutil
      var grad = ctx.createLinearGradient(0, ty, 0, ty + th);
      grad.addColorStop(0, p.f.fill);
      grad.addColorStop(1, p.f.top + '99');
      ctx.fillStyle = grad;
      ctx.fillRect(tx + 2, ty + 2, tw - 4, th - 4);
      ctx.strokeStyle = p.f.stroke; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(tx + 2, ty + 2); ctx.lineTo(tx + tw - 2, ty + 2); ctx.stroke();

      // Paredes do tanque
      ctx.strokeStyle = COR.pri; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(tx, ty - 8); ctx.lineTo(tx, ty + th); ctx.lineTo(tx + tw, ty + th); ctx.lineTo(tx + tw, ty - 8); ctx.stroke();

      // Escala lateral de profundidade (0 a 5 m)
      ctx.fillStyle = COR.muted; ctx.font = '700 10.5px -apple-system, sans-serif'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      for (var m = 0; m <= 5; m++) {
        var my = ty + (m / 5) * th;
        ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(tx - 6, my); ctx.lineTo(tx, my); ctx.stroke();
        ctx.fillText(m + 'm', tx - 10, my);
      }

      // Sonda de pressão
      var py = ty + (p.h / 5) * th;
      var px = tx + tw / 2;
      ctx.save(); ctx.setLineDash([4, 3]); ctx.strokeStyle = COR.red; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(tx, py); ctx.lineTo(tx + tw, py); ctx.stroke(); ctx.restore();
      ctx.strokeStyle = '#334155'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(px, ty - 14); ctx.lineTo(px, py); ctx.stroke();
      ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = COR.red; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(px, py, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = COR.red; ctx.beginPath(); ctx.arc(px, py, 3.8, 0, Math.PI * 2); ctx.fill();

      // Vetores radiais proporcionais à profundidade (isotropia!)
      var vLen = 16 + (p.h / 5) * 26;
      if (p.h > 0.05) {
        seta(ctx, px - 12 - vLen, py, px - 12, py, COR.red, 1.9);
        seta(ctx, px + 12 + vLen, py, px + 12, py, COR.red, 1.9);
        seta(ctx, px, py + 12 + Math.min(vLen, ty + th - py - 14), px, py + 12, COR.red, 1.9);
      }
      ctx.fillStyle = '#1E293B'; ctx.font = '800 11px -apple-system, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(p.f.nome + ' • ρ = ' + fmt(p.f.rho, 0) + ' kg/m³', tx + tw / 2, ty + th + 20);

      // Gráfico ao vivo p × h à direita
      var gx = tx + tw + 68, gy = 54, gw = Math.max(180, w - gx - 28), gh = h - 108;
      var pMaxBase = Math.max(180, p.p0 + (p.f.rho * G * 5) / 1000) * 1.08;
      function X(hv) { return gx + (hv / 5) * gw; }
      function Y(pv) { return gy + gh - (pv / pMaxBase) * gh; }

      ctx.strokeStyle = COR.grid; ctx.lineWidth = 1;
      for (var i = 0; i <= 5; i++) {
        ctx.beginPath(); ctx.moveTo(X(i), gy); ctx.lineTo(X(i), gy + gh); ctx.stroke();
        var pyGrid = gy + (gh * i) / 5;
        ctx.beginPath(); ctx.moveTo(gx, pyGrid); ctx.lineTo(gx + gw, pyGrid); ctx.stroke();
      }
      ctx.strokeStyle = COR.axis; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx, gy + gh); ctx.lineTo(gx + gw, gy + gh); ctx.stroke();

      // Rótulos e título
      ctx.fillStyle = COR.text; ctx.font = '800 12.5px -apple-system, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText('Gráfico ao vivo: p(h) = p₀ + ρ·g·h', gx, gy - 16);
      ctx.fillStyle = COR.muted; ctx.font = '600 10.5px -apple-system, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      for (var ix = 0; ix <= 5; ix++) ctx.fillText(ix + ' m', X(ix), gy + gh + 7);
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      ctx.fillText(fmt(pMaxBase, 0), gx - 7, gy);
      ctx.fillText(fmt(pMaxBase / 2, 0), gx - 7, gy + gh / 2);
      ctx.fillText('0', gx - 7, gy + gh);
      ctx.fillText('kPa', gx - 7, gy - 14);

      if (!esc) {
        // Linha p0 tracejada
        ctx.save(); ctx.setLineDash([5, 4]); ctx.strokeStyle = COR.amber; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(gx, Y(p.p0)); ctx.lineTo(gx + gw, Y(p.p0)); ctx.stroke(); ctx.restore();
        // Área manométrica
        ctx.fillStyle = p.f.fill;
        ctx.beginPath(); ctx.moveTo(X(0), Y(p.p0)); ctx.lineTo(X(p.h), Y(p.pAbs)); ctx.lineTo(X(p.h), Y(p.p0)); ctx.closePath(); ctx.fill();
        // Reta total de Stevin
        ctx.strokeStyle = p.f.stroke; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(X(0), Y(p.p0)); ctx.lineTo(X(5), Y(p.p0 + (p.f.rho * G * 5) / 1000)); ctx.stroke();
        // Ponto atual
        ctx.fillStyle = COR.red;
        ctx.beginPath(); ctx.arc(X(p.h), Y(p.pAbs), 6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = COR.red; ctx.font = '800 11px -apple-system, sans-serif'; ctx.textAlign = 'left';
        var lx = Math.min(gx + gw - 98, X(p.h) + 10);
        ctx.fillText(fmt(p.pAbs, 1) + ' kPa', lx, Math.max(gy + 12, Y(p.pAbs) - 10));
      } else {
        ctx.fillStyle = COR.amber; ctx.font = '800 13px -apple-system, sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('Curva oculta no modo Desafio', gx + gw / 2, gy + gh / 2);
      }

      if (window.CFIS && window.CFIS.desenharMarcaDagua) window.CFIS.desenharMarcaDagua(ctx, w, h);
    }

    function updateFromPointer(ev) {
      var rect = cv.getBoundingClientRect();
      var y = (ev.touches ? ev.touches[0].clientY : ev.clientY) - rect.top;
      var frac = Math.max(0, Math.min(1, (y - tankGeo.y) / tankGeo.h));
      sH.value = (frac * 5).toFixed(2);
      desenhar();
    }
    cv.addEventListener('pointerdown', function (ev) {
      if (modo === 'desafio' || ev.pointerType === 'touch' || ev.isPrimary === false) return;
      var rect = cv.getBoundingClientRect();
      var x = ev.clientX - rect.left;
      if (x >= tankGeo.x && x <= tankGeo.x + tankGeo.w) { dragging = true; parar(); updateFromPointer(ev); }
    });
    window.addEventListener('pointermove', function (ev) { if (dragging) updateFromPointer(ev); });
    window.addEventListener('pointerup', function () { dragging = false; });
    window.addEventListener('pointercancel', function () { dragging = false; });

    function tick(ts) {
      if (!playing) return;
      if (document.hidden) { lastTs = ts; raf = requestAnimationFrame(tick); return; }
      if (!lastTs) lastTs = ts;
      var dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
      var hv = parseFloat(sH.value) + dt * 1.4;
      if (hv >= 5) { hv = 5; playing = false; btnPlay.textContent = '▶ Descer Sonda'; }
      sH.value = hv.toFixed(2);
      desenhar();
      if (playing) raf = requestAnimationFrame(tick);
    }
    function parar() { playing = false; if (raf) cancelAnimationFrame(raf); btnPlay.textContent = '▶ Descer Sonda'; }

    function novoDesafio() {
      revelar = false; chute.value = ''; fb.textContent = '';
      var keys = ['agua', 'oleo', 'glicerina', 'mercurio'];
      flKey = keys[Math.floor(Math.random() * keys.length)];
      document.querySelectorAll('[data-m6s-fluido]').forEach(function (x) { x.classList.toggle('ativo', x.getAttribute('data-m6s-fluido') === flKey); });
      var hv = [1, 1.5, 2, 2.5, 3, 4][Math.floor(Math.random() * 6)];
      sH.value = hv; sP0.value = 101.3;
      dTxt.innerHTML = 'Fluido: <strong>' + FLUIDOS[flKey].nome + '</strong> ($\\rho=' + FLUIDOS[flKey].rho + '\\,\\text{kg/m}^3$), $h=' + fmt(hv, 1) + '\\,\\text{m}$, $p_0=101{,}3\\,\\text{kPa}$. Calcule $p_{\\text{abs}}$ (kPa):';
      rM(dTxt);
      desenhar();
    }

    document.querySelectorAll('[data-m6s-fluido]').forEach(function (b) {
      b.addEventListener('click', function () {
        flKey = b.getAttribute('data-m6s-fluido');
        document.querySelectorAll('[data-m6s-fluido]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        if (modo === 'desafio') novoDesafio(); else desenhar();
      });
    });
    document.querySelectorAll('[data-m6s-mode]').forEach(function (b) {
      b.addEventListener('click', function () {
        modo = b.getAttribute('data-m6s-mode');
        document.querySelectorAll('[data-m6s-mode]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        dBox.style.display = modo === 'desafio' ? '' : 'none';
        byId('m6s-sliders').style.display = modo === 'desafio' ? 'none' : '';
        if (modo === 'desafio') novoDesafio(); else { revelar = true; desenhar(); }
      });
    });
    btnPlay.addEventListener('click', function () {
      if (playing) { parar(); return; }
      if (parseFloat(sH.value) >= 4.95) sH.value = 0;
      playing = true; lastTs = 0; btnPlay.textContent = '⏸ Pausar'; raf = requestAnimationFrame(tick);
    });
    btnReset.addEventListener('click', function () { parar(); sH.value = 0; desenhar(); });
    btnExp.addEventListener('click', function () { exportarPNG(cv, 'cfis2-m6-stevin'); });
    [sH, sP0].forEach(function (el) { el.addEventListener('input', function () { parar(); desenhar(); }); });
    byId('btn-m6s-novo').addEventListener('click', novoDesafio);
    byId('btn-m6s-check').addEventListener('click', function () {
      var val = parseFloat(chute.value), p = getP();
      if (!isFinite(val)) { fb.textContent = 'Digite um valor em kPa.'; fb.style.color = COR.red; return; }
      revelar = true;
      var ok = Math.abs(val - p.pAbs) <= Math.max(1.5, p.pAbs * 0.03);
      fb.style.color = ok ? COR.green : COR.red;
      fb.textContent = (ok ? '✓ Exato! ' : 'Quase! ') + 'p = ' + fmt(p.p0, 1) + ' + (' + p.f.rho + '×9,81×' + fmt(p.h, 2) + ')/1000 = ' + fmt(p.pAbs, 1) + ' kPa.';
      desenhar();
    });
    window.addEventListener('resize', desenhar);
    desenhar();
  }

  /* ==================== BANCADA 2: PASCAL ==================== */
  function initLabPascal() {
    var cv = byId('cv-m6-pascal');
    if (!cv) return;
    var sF1 = byId('m6p-f1'), sD1 = byId('m6p-d1'), sD2 = byId('m6p-d2'), sS1 = byId('m6p-s1');
    var btnPlay = byId('btn-m6p-play'), btnReset = byId('btn-m6p-reset'), btnExp = byId('btn-m6p-exp');
    var dBox = byId('m6p-desafio-box'), dTxt = byId('m6p-desafio-txt'), chute = byId('m6p-chute'), fb = byId('m6p-feedback');
    var modo = 'explorar', prog = 0.65, playing = false, raf = null, lastTs = 0, revelar = false;

    function getP() {
      var F1 = parseFloat(sF1.value), D1 = parseFloat(sD1.value) / 100, D2 = parseFloat(sD2.value) / 100, d1 = parseFloat(sS1.value);
      var A1 = Math.PI * D1 * D1 / 4, A2 = Math.PI * D2 * D2 / 4;
      var ganho = A2 / A1, dp = (F1 / A1) / 1000, F2 = F1 * ganho, d2 = d1 / ganho, W = F1 * d1;
      return { F1: F1, D1: D1 * 100, D2: D2 * 100, A1: A1, A2: A2, ganho: ganho, dp: dp, F2: F2, d1: d1, d2: d2, W: W };
    }

    function desenhar() {
      var p = getP();
      var esc = (modo === 'desafio' && !revelar);

      byId('m6p-f1-lbl').textContent = fmt(p.F1, 0) + ' N';
      byId('m6p-d1-lbl').textContent = fmt(p.D1, 0) + ' cm';
      byId('m6p-d2-lbl').textContent = fmt(p.D2, 0) + ' cm';
      byId('m6p-s1-lbl').textContent = fmt(p.d1, 2) + ' m';
      byId('m6p-out-dp').textContent = fmt(p.dp, 1) + ' kPa';
      byId('m6p-out-ganho').textContent = fmt(p.ganho, 1) + '×';
      byId('m6p-out-f2').textContent = esc ? '?' : (fmt(p.F2, 0) + ' N');
      byId('m6p-out-s2').textContent = esc ? '?' : (fmt(p.d2 * 100, 1) + ' cm');
      byId('m6p-out-w').textContent = esc ? '?' : (fmt(p.W, 1) + ' J');

      var c = setupHiDPI(cv), ctx = c.ctx, w = c.w, h = c.h;
      ctx.fillStyle = COR.bg; ctx.fillRect(0, 0, w, h);

      var baseY = h - 46, chamberTop = 180;
      var w1 = Math.max(46, Math.min(110, 26 + p.D1 * 3.8));
      var w2 = Math.max(90, Math.min(260, 40 + p.D2 * 3.6));
      var x1 = Math.max(66, Math.round(w * 0.24 - w1 / 2));
      var x2 = Math.min(w - w2 - 66, Math.round(w * 0.68 - w2 / 2));

      var d1Px = (p.d1 / 0.8) * 66 * prog;
      var d2Px = Math.min(72, (p.d2 / 0.8) * 66 * prog);
      var y1 = chamberTop + d1Px;
      var y2 = chamberTop - d2Px;

      // Líquido hidráulico (incompressível)
      ctx.fillStyle = 'rgba(59, 130, 246, 0.30)';
      ctx.beginPath();
      ctx.moveTo(x1, y1); ctx.lineTo(x1, baseY); ctx.lineTo(x2 + w2, baseY); ctx.lineTo(x2 + w2, y2);
      ctx.lineTo(x2, y2); ctx.lineTo(x2, baseY - 46); ctx.lineTo(x1 + w1, baseY - 46); ctx.lineTo(x1 + w1, y1);
      ctx.closePath(); ctx.fill();

      // Paredes do cilindro
      ctx.strokeStyle = COR.pri; ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x1, 132); ctx.lineTo(x1, baseY); ctx.lineTo(x2 + w2, baseY); ctx.lineTo(x2 + w2, 132);
      ctx.moveTo(x1 + w1, 132); ctx.lineTo(x1 + w1, baseY - 46); ctx.lineTo(x2, baseY - 46); ctx.lineTo(x2, 132);
      ctx.stroke();

      // Linha de referência inicial
      ctx.save(); ctx.setLineDash([4, 3]); ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(x1 - 24, chamberTop); ctx.lineTo(x2 + w2 + 24, chamberTop); ctx.stroke(); ctx.restore();

      // Êmbolos
      ctx.fillStyle = COR.pri;
      ctx.fillRect(x1 + 2, y1 - 12, w1 - 4, 14);
      ctx.fillRect(x2 + 2, y2 - 12, w2 - 4, 14);
      // Hastes
      ctx.fillStyle = '#64748B';
      ctx.fillRect(x1 + w1 / 2 - 5, y1 - 54, 10, 42);
      // Carga sobre êmbolo 2
      ctx.fillStyle = '#FEF2F2'; ctx.strokeStyle = COR.red; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.roundRect(x2 + w2 * 0.2, y2 - 56, w2 * 0.6, 44, 6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = COR.red; ctx.font = '800 12px -apple-system, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(esc ? 'F₂ = ?' : (fmt(p.F2, 0) + ' N'), x2 + w2 / 2, y2 - 34);

      // Vetores F1 e F2
      seta(ctx, x1 + w1 / 2, y1 - 92, x1 + w1 / 2, y1 - 56, COR.amber, 3.2, 'F₁ = ' + fmt(p.F1, 0) + ' N', 0, -44);
      seta(ctx, x2 + w2 / 2, y2 + 54, x2 + w2 / 2, y2 + 8, COR.green, 3.6, esc ? 'F₂ = ?' : ('F₂ = ' + fmt(p.F2, 0) + ' N'), 0, 58);

      // Rótulos de curso
      ctx.fillStyle = COR.text; ctx.font = '700 11px -apple-system, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('d₁ = ' + fmt(p.d1 * prog * 100, 1) + ' cm ↓', x1 + w1 / 2, baseY + 18);
      ctx.fillText('d₂ = ' + (esc ? '?' : fmt(p.d2 * prog * 100, 1) + ' cm ↑'), x2 + w2 / 2, baseY + 18);

      // Selo de energia conservada
      ctx.fillStyle = '#F0FDF4'; ctx.strokeStyle = '#86EFAC'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(w - 220, 22, 198, 52, 9); ctx.fill(); ctx.stroke();
      ctx.fillStyle = COR.green; ctx.font = '800 11.5px -apple-system, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('Conservação de Trabalho', w - 121, 40);
      ctx.font = '700 11px monospace';
      ctx.fillText(esc ? 'W₁ = W₂ = ?' : ('W₁ = W₂ = ' + fmt(p.W * prog, 1) + ' J'), w - 121, 59);

      if (window.CFIS && window.CFIS.desenharMarcaDagua) window.CFIS.desenharMarcaDagua(ctx, w, h);
    }

    function tick(ts) {
      if (!playing) return;
      if (document.hidden) { lastTs = ts; raf = requestAnimationFrame(tick); return; }
      if (!lastTs) lastTs = ts;
      var dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
      prog += dt * 0.6;
      if (prog >= 1) { prog = 1; playing = false; btnPlay.textContent = '▶ Aplicar F₁'; }
      desenhar();
      if (playing) raf = requestAnimationFrame(tick);
    }
    function parar() { playing = false; if (raf) cancelAnimationFrame(raf); btnPlay.textContent = '▶ Aplicar F₁'; }

    function novoDesafio() {
      revelar = false; chute.value = ''; fb.textContent = '';
      var D1 = [6, 8, 10][Math.floor(Math.random() * 3)];
      var mult = [2, 3, 4, 5][Math.floor(Math.random() * 4)];
      var F1 = [100, 150, 200, 300][Math.floor(Math.random() * 4)];
      sD1.value = D1; sD2.value = Math.min(60, D1 * mult); sF1.value = F1; prog = 0.85;
      dTxt.innerHTML = 'Dados: $F_1=' + F1 + '\\,\\text{N}$, $D_1=' + D1 + '\\,\\text{cm}$, $D_2=' + (D1 * mult) + '\\,\\text{cm}$. Qual é $F_2$ (N)?';
      rM(dTxt);
      desenhar();
    }

    document.querySelectorAll('[data-m6p-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        parar(); prog = 0;
        var k = b.getAttribute('data-m6p-preset');
        if (k === 'elevador') { sF1.value = 600; sD1.value = 8; sD2.value = 40; sS1.value = 0.5; }
        else if (k === 'freio') { sF1.value = 250; sD1.value = 4; sD2.value = 12; sS1.value = 0.2; }
        else { sF1.value = 160; sD1.value = 6; sD2.value = 30; sS1.value = 0.4; }
        playing = true; lastTs = 0; btnPlay.textContent = '⏸ Pausar'; raf = requestAnimationFrame(tick);
      });
    });
    document.querySelectorAll('[data-m6p-mode]').forEach(function (b) {
      b.addEventListener('click', function () {
        modo = b.getAttribute('data-m6p-mode');
        document.querySelectorAll('[data-m6p-mode]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        dBox.style.display = modo === 'desafio' ? '' : 'none';
        byId('m6p-sliders').style.display = modo === 'desafio' ? 'none' : '';
        if (modo === 'desafio') novoDesafio(); else { revelar = true; desenhar(); }
      });
    });
    btnPlay.addEventListener('click', function () {
      if (playing) { parar(); return; }
      if (prog >= 0.98) prog = 0;
      playing = true; lastTs = 0; btnPlay.textContent = '⏸ Pausar'; raf = requestAnimationFrame(tick);
    });
    btnReset.addEventListener('click', function () { parar(); prog = 0; desenhar(); });
    btnExp.addEventListener('click', function () { exportarPNG(cv, 'cfis2-m6-pascal'); });
    [sF1, sD1, sD2, sS1].forEach(function (el) { el.addEventListener('input', function () { parar(); prog = 0.85; desenhar(); }); });
    byId('btn-m6p-novo').addEventListener('click', novoDesafio);
    byId('btn-m6p-check').addEventListener('click', function () {
      var val = parseFloat(chute.value), p = getP();
      if (!isFinite(val)) { fb.textContent = 'Digite um número em N.'; fb.style.color = COR.red; return; }
      revelar = true;
      var ok = Math.abs(val - p.F2) <= Math.max(5, p.F2 * 0.03);
      fb.style.color = ok ? COR.green : COR.red;
      fb.textContent = (ok ? '✓ Perfeito! ' : 'Quase! ') + 'F₂ = F₁·(D₂/D₁)² = ' + fmt(p.F1, 0) + '×' + fmt(p.ganho, 1) + ' = ' + fmt(p.F2, 0) + ' N.';
      desenhar();
    });
    window.addEventListener('resize', desenhar);
    desenhar();
  }

  /* ==================== BANCADA 3: TUBO EM U ==================== */
  function initLabTuboU() {
    var cv = byId('cv-m6-tubo');
    if (!cv) return;
    var sR1 = byId('m6u-r1'), sR2 = byId('m6u-r2'), sH1 = byId('m6u-h1');
    var btnPlay = byId('btn-m6u-play'), btnExp = byId('btn-m6u-exp');
    var dBox = byId('m6u-desafio-box'), dTxt = byId('m6u-desafio-txt'), chute = byId('m6u-chute'), fb = byId('m6u-feedback');
    var modo = 'explorar', revelar = false, osc = 0, raf = null, t0 = 0;

    function getP() {
      var r1 = parseFloat(sR1.value), r2 = parseFloat(sR2.value), h1 = parseFloat(sH1.value);
      var h2 = h1 * (r1 / r2);
      var dp = (r1 * G * (h1 / 100)) / 1000;
      return { r1: r1, r2: r2, h1: h1, h2: h2, dh: h1 - h2, prod: r1 * (h1 / 100), dp: dp };
    }

    function desenhar() {
      var p = getP();
      var esc = (modo === 'desafio' && !revelar);

      byId('m6u-r1-lbl').textContent = fmt(p.r1, 0) + ' kg/m³';
      byId('m6u-r2-lbl').textContent = fmt(p.r2, 0) + ' kg/m³';
      byId('m6u-h1-lbl').textContent = fmt(p.h1, 1) + ' cm';
      byId('m6u-out-p1').textContent = fmt(p.prod, 1);
      byId('m6u-out-h2').textContent = esc ? '?' : (fmt(p.h2, 1) + ' cm');
      byId('m6u-out-dh').textContent = esc ? '?' : (fmt(p.dh, 1) + ' cm');
      byId('m6u-out-dp').textContent = fmt(p.dp, 2) + ' kPa';

      var c = setupHiDPI(cv), ctx = c.ctx, w = c.w, h = c.h;
      ctx.fillStyle = COR.bg; ctx.fillRect(0, 0, w, h);

      var cx = w / 2, baseY = h - 72, sep = 150, tw = 44;
      var xL = cx - sep / 2, xR = cx + sep / 2;
      var ifaceY = baseY - 38;
      var pxPerCm = Math.min(5.8, (ifaceY - 58) / Math.max(32, p.h2 * 1.05));
      var wobble = osc * Math.sin(osc * 18) * 18;
      var top1 = ifaceY - p.h1 * pxPerCm + wobble;
      var top2 = ifaceY - p.h2 * pxPerCm - wobble;

      // Fundo do tubo em U
      ctx.lineWidth = tw + 6; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = COR.pri;
      ctx.beginPath(); ctx.moveTo(xL, 42); ctx.lineTo(xL, baseY); ctx.lineTo(xR, baseY); ctx.lineTo(xR, 42); ctx.stroke();
      ctx.lineWidth = tw; ctx.strokeStyle = '#F8FAFC';
      ctx.beginPath(); ctx.moveTo(xL, 40); ctx.lineTo(xL, baseY); ctx.lineTo(xR, baseY); ctx.lineTo(xR, 40); ctx.stroke();

      // Fluido 2 (base + ramo direito)
      ctx.strokeStyle = 'rgba(59, 130, 246, 0.52)'; ctx.lineWidth = tw - 2; ctx.lineCap = 'butt';
      ctx.beginPath(); ctx.moveTo(xL, ifaceY); ctx.lineTo(xL, baseY); ctx.lineTo(xR, baseY); ctx.lineTo(xR, Math.max(46, top2)); ctx.stroke();
      // Fluido 1 (ramo esquerdo)
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.62)';
      ctx.beginPath(); ctx.moveTo(xL, Math.max(46, top1)); ctx.lineTo(xL, ifaceY); ctx.stroke();

      // Linha isobárica (interface)
      ctx.save(); ctx.setLineDash([6, 4]); ctx.strokeStyle = COR.green; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(xL - 60, ifaceY); ctx.lineTo(xR + 60, ifaceY); ctx.stroke(); ctx.restore();
      ctx.fillStyle = COR.green; ctx.font = '800 11px -apple-system, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('Interface isobárica (p_esq = p_dir)', cx, ifaceY - 12);

      // Cotas h1 e h2
      ctx.strokeStyle = COR.amber; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(xL - 44, top1); ctx.lineTo(xL - 44, ifaceY); ctx.stroke();
      ctx.fillStyle = '#92400E'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      ctx.fillText('h₁ = ' + fmt(p.h1, 1) + ' cm', xL - 52, (top1 + ifaceY) / 2);
      ctx.fillText('ρ₁ = ' + fmt(p.r1, 0), xL - 52, (top1 + ifaceY) / 2 + 16);

      ctx.strokeStyle = COR.pri; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(xR + 44, Math.max(46, top2)); ctx.lineTo(xR + 44, ifaceY); ctx.stroke();
      ctx.fillStyle = COR.pri; ctx.textAlign = 'left';
      ctx.fillText(esc ? 'h₂ = ?' : ('h₂ = ' + fmt(p.h2, 1) + ' cm'), xR + 52, (Math.max(46, top2) + ifaceY) / 2);
      ctx.fillText('ρ₂ = ' + fmt(p.r2, 0), xR + 52, (Math.max(46, top2) + ifaceY) / 2 + 16);

      // Equação rodapé
      ctx.fillStyle = '#EEF2F9'; ctx.strokeStyle = '#C2CFE6'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(cx - 170, h - 42, 340, 30, 8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = COR.pri; ctx.font = '800 11.5px -apple-system, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(esc ? 'ρ₁ · h₁ = ρ₂ · h₂  →  calcule h₂' : (fmt(p.r1, 0) + ' × ' + fmt(p.h1, 1) + ' = ' + fmt(p.r2, 0) + ' × ' + fmt(p.h2, 1)), cx, h - 27);

      if (window.CFIS && window.CFIS.desenharMarcaDagua) window.CFIS.desenharMarcaDagua(ctx, w, h);
    }

    function animEquil(ts) {
      if (!t0) t0 = ts;
      var el = (ts - t0) / 1000;
      osc = Math.max(0, 1 - el / 1.3);
      desenhar();
      if (osc > 0.01) raf = requestAnimationFrame(animEquil); else osc = 0;
    }

    function novoDesafio() {
      revelar = false; chute.value = ''; fb.textContent = '';
      var pares = [[800, 1000, 20], [850, 1000, 20], [1000, 1250, 25], [750, 1000, 24], [1000, 2000, 30]];
      var pick = pares[Math.floor(Math.random() * pares.length)];
      sR1.value = pick[0]; sR2.value = pick[1]; sH1.value = pick[2];
      dTxt.innerHTML = 'Tubo em U com $\\rho_1=' + pick[0] + '$, $\\rho_2=' + pick[1] + '\\,\\text{kg/m}^3$ e $h_1=' + pick[2] + '\\,\\text{cm}$. Qual é $h_2$ (cm)?';
      rM(dTxt);
      desenhar();
    }

    document.querySelectorAll('[data-m6u-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-m6u-preset');
        if (k === 'oleo-agua') { sR1.value = 850; sR2.value = 1000; sH1.value = 24; }
        else if (k === 'agua-glic') { sR1.value = 1000; sR2.value = 1250; sH1.value = 25; }
        else { sR1.value = 1000; sR2.value = 3000; sH1.value = 30; }
        t0 = 0; if (raf) cancelAnimationFrame(raf); raf = requestAnimationFrame(animEquil);
      });
    });
    document.querySelectorAll('[data-m6u-mode]').forEach(function (b) {
      b.addEventListener('click', function () {
        modo = b.getAttribute('data-m6u-mode');
        document.querySelectorAll('[data-m6u-mode]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        dBox.style.display = modo === 'desafio' ? '' : 'none';
        byId('m6u-sliders').style.display = modo === 'desafio' ? 'none' : '';
        if (modo === 'desafio') novoDesafio(); else { revelar = true; desenhar(); }
      });
    });
    btnPlay.addEventListener('click', function () { t0 = 0; if (raf) cancelAnimationFrame(raf); raf = requestAnimationFrame(animEquil); });
    btnExp.addEventListener('click', function () { exportarPNG(cv, 'cfis2-m6-tubo-u'); });
    [sR1, sR2, sH1].forEach(function (el) { el.addEventListener('input', desenhar); });
    byId('btn-m6u-novo').addEventListener('click', novoDesafio);
    byId('btn-m6u-check').addEventListener('click', function () {
      var val = parseFloat(chute.value), p = getP();
      if (!isFinite(val)) { fb.textContent = 'Digite um número em cm.'; fb.style.color = COR.red; return; }
      revelar = true;
      var ok = Math.abs(val - p.h2) <= Math.max(0.5, p.h2 * 0.03);
      fb.style.color = ok ? COR.green : COR.red;
      fb.textContent = (ok ? '✓ Correto! ' : 'Quase! ') + 'h₂ = h₁·(ρ₁/ρ₂) = ' + fmt(p.h1, 1) + '×(' + p.r1 + '/' + p.r2 + ') = ' + fmt(p.h2, 1) + ' cm.';
      desenhar();
    });
    window.addEventListener('resize', desenhar);
    desenhar();
  }

  document.addEventListener('DOMContentLoaded', function () {
    initConceitoM6();
    if (window.CFIS && typeof window.CFIS.iniciarExemploDesafio === 'function') {
      window.CFIS.iniciarExemploDesafio(EXDES_M6);
    }
    document.querySelectorAll('[data-lab-guia]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-lab-guia');
        if (window.CFIS && typeof window.CFIS.abrirGuiaBancada === 'function' && GUIAS_M6[id]) {
          window.CFIS.abrirGuiaBancada(GUIAS_M6[id]);
        }
      });
    });
    initTabsLab();
    initLabStevin();
    initLabPascal();
    initLabTuboU();
  });
})();
