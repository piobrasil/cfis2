/* =========================================================================
   CFIS II — Módulo M8 • Conceito Interativo, ExDes (5 pares/tópico) e
   3 Laboratórios Virtuais HiDPI Animados: Venturi, Torricelli e Usina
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
    water: '#38BDF8',
    waterDeep: '#0284C7',
    waterSoft: '#E0F2FE',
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
    ctx.strokeStyle = cor; ctx.fillStyle = cor; ctx.lineWidth = lw || 2.6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    var head = 8.5;
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - head * Math.cos(ang - 0.42), y2 - head * Math.sin(ang - 0.42));
    ctx.lineTo(x2 - head * Math.cos(ang + 0.42), y2 - head * Math.sin(ang + 0.42));
    ctx.closePath(); ctx.fill();
    if (rotulo) {
      ctx.font = '800 11.5px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 3.2;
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

  function initConceitoM8() {
    var st = { cont: 0, bern: 0, torr: 0, usina: 0 };
    var map = {
      'm8-cont': function () {
        st.cont = (st.cont + 1) % 3;
        stepG('m8-cont', st.cont, true);
        var info = [
          { l: '1. Entrada larga: área $A_1$ e velocidade $v_1$ ($Q = A_1 v_1$)', i: 'Seção 1 (1/3)' },
          { l: '2. Estreitamento: $A_2 < A_1 \\implies v_2 > v_1$ para conservar $Q$', i: 'Aceleração (2/3)' },
          { l: '3. Conservação: $Q_1 = Q_2 \\iff A_1 v_1 = A_2 v_2$ (SI: $\\text{m}^3/\\text{s}$)', i: 'Continuidade (3/3)' }
        ];
        byId('ltx-m8-cont').innerHTML = info[st.cont].l;
        byId('ind-m8-cont').textContent = info[st.cont].i;
        rM(byId('ltx-m8-cont'));
      },
      'm8-bern': function () {
        st.bern = (st.bern + 1) % 3;
        stepG('m8-bern', st.bern, false);
        var col1 = byId('m8-b-col1'), col2 = byId('m8-b-col2');
        if (col1 && col2) {
          if (st.bern === 0) {
            col1.setAttribute('y', '40'); col1.setAttribute('height', '68');
            col2.setAttribute('y', '40'); col2.setAttribute('height', '68');
          } else if (st.bern === 1) {
            col1.setAttribute('y', '36'); col1.setAttribute('height', '72');
            col2.setAttribute('y', '74'); col2.setAttribute('height', '48');
          } else {
            col1.setAttribute('y', '32'); col1.setAttribute('height', '76');
            col2.setAttribute('y', '94'); col2.setAttribute('height', '28');
          }
        }
        var info = [
          { l: '1. Fluido parado ($v=0$): colunas niveladas (Teorema de Stevin)', i: 'Estático (1/3)' },
          { l: '2. Escoamento médio: $v_2 > v_1 \\implies$ coluna cai na garganta ($p_2 < p_1$)', i: 'Venturi (2/3)' },
          { l: '3. Alta vazão: $\\Delta p = \\frac{1}{2}\\rho(v_2^2 - v_1^2)$ muito maior!', i: 'Queda Δp (3/3)' }
        ];
        byId('ltx-m8-bern').innerHTML = info[st.bern].l;
        byId('ind-m8-bern').textContent = info[st.bern].i;
        rM(byId('ltx-m8-bern'));
      },
      'm8-torr': function () {
        st.torr = (st.torr + 1) % 3;
        stepG('m8-torr', st.torr, false);
        var info = [
          { l: '1. Furo raso ($h = 0{,}2H$): sai devagar, mas cai por mais tempo → $x = 0{,}8H$', i: 'Furo raso (1/3)' },
          { l: '2. Furo central ($h = H/2$): equilíbrio ótimo → $x_{\\max} = H$!', i: 'Alcance máx (2/3)' },
          { l: '3. Furo fundo ($h = 0{,}8H$): sai rápido, mas toca o solo logo → $x = 0{,}8H$', i: 'Furo fundo (3/3)' }
        ];
        byId('ltx-m8-torr').innerHTML = info[st.torr].l;
        byId('ind-m8-torr').textContent = info[st.torr].i;
        rM(byId('ltx-m8-torr'));
      },
      'm8-usina': function () {
        st.usina = (st.usina + 1) % 3;
        stepG('m8-usina', st.usina, true);
        var info = [
          { l: '1. Queda $H$ e vazão $Q$: energia potencial $P_{\\text{hid}} = \\rho g Q H$', i: 'Barragem (1/3)' },
          { l: '2. Turbina gira: energia cinética vira trabalho mecânico no eixo', i: 'Turbina (2/3)' },
          { l: '3. Gerador entrega $P = \\eta \\rho g Q H$ (hidrelétricas: $\\eta \\approx 85\\%$–$92\\%$)', i: 'Rede (3/3)' }
        ];
        byId('ltx-m8-usina').innerHTML = info[st.usina].l;
        byId('ind-m8-usina').textContent = info[st.usina].i;
        rM(byId('ltx-m8-usina'));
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
  var EXDES_M8 = {
    'm8-t1': [
      {
        ex: 'Um tubo de área $A = 0{,}02\\,\\text{m}^2$ conduz água a $v = 3{,}0\\,\\text{m/s}$: $Q = 0{,}02 \\times 3{,}0 = 0{,}06\\,\\text{m}^3/\\text{s} = 60\\,\\text{L/s}$.',
        ch: 'Se $A = 0{,}05\\,\\text{m}^2$ e $v = 4{,}0\\,\\text{m/s}$, qual é a vazão em $\\text{L/s}$?',
        re: '$Q = 0{,}05 \\times 4{,}0 = 0{,}20\\,\\text{m}^3/\\text{s} = \\mathbf{200\\,\\text{L/s}}$.'
      },
      {
        ex: 'Reduzindo a área transversal de $8\\,\\text{cm}^2$ para $2\\,\\text{cm}^2$, a velocidade quadruplica: $v_2 = 4v_1$.',
        ch: 'Se um cano reduz o <strong>diâmetro</strong> pela metade, por quanto multiplica a velocidade?',
        re: 'Como $A \\propto d^2$, a área cai $4\\times$ e a velocidade <strong>quadruplica</strong> ($4\\times$)!'
      },
      {
        ex: 'Um reservatório de $3.000\\,\\text{L}$ enche em $100\\,\\text{s}$: $Q = 30\\,\\text{L/s} = 0{,}03\\,\\text{m}^3/\\text{s}$.',
        ch: 'Em quanto tempo uma torneira de $25\\,\\text{L/min}$ enche uma caixa de $500\\,\\text{L}$?',
        re: '$\\Delta t = 500 / 25 = \\mathbf{20\\,\\text{min}}$.'
      },
      {
        ex: 'Numa ramificação em $5$ tubos iguais de $A_c = 1\\,\\text{cm}^2$, $Q_{\\text{tot}} = 5 \\cdot A_c v_c$.',
        ch: 'Se o tubo principal tem $A_1 = 5\\,\\text{cm}^2$ e $v_1 = 2\\,\\text{m/s}$, qual é $v_c$ em cada ramo?',
        re: 'Área total final $= 5\\,\\text{cm}^2 = A_1 \\implies v_c = \\mathbf{2\\,\\text{m/s}}$.'
      },
      {
        ex: 'Água a $\\rho = 1.000\\,\\text{kg/m}^3$ e $Q = 0{,}02\\,\\text{m}^3/\\text{s}$ gera vazão mássica $\\dot{m} = \\rho Q = 20\\,\\text{kg/s}$.',
        ch: 'Qual é a massa de água que passa por uma turbina com $Q = 100\\,\\text{m}^3/\\text{s}$ em $1$ segundo?',
        re: '$100 \\times 1.000 = \\mathbf{100.000\\,\\text{kg/s}}$ ($100$ toneladas por segundo!).'
      }
    ],
    'm8-t2': [
      {
        ex: 'Tubo horizontal: $v_1 = 0$, $v_2 = 4\\,\\text{m/s}$, $\\rho = 1.000\\,\\text{kg/m}^3 \\implies \\Delta p = \\frac{1}{2}(1000)(16) = 8\\,\\text{kPa}$.',
        ch: 'Se a velocidade do ar ($\\rho \\approx 1{,}2\\,\\text{kg/m}^3$) sobe de $0$ para $50\\,\\text{m/s}$, qual é $\\Delta p$?',
        re: '$\\Delta p = 0{,}5 \\times 1{,}2 \\times 2.500 = \\mathbf{1.500\\,\\text{Pa}}$ ($1{,}5\\,\\text{kPa}$).'
      },
      {
        ex: 'Em um Venturi, $p_1 = 150\\,\\text{kPa}$ e $\\Delta p = 18\\,\\text{kPa} \\implies p_2 = 132\\,\\text{kPa}$ na garganta.',
        ch: 'Na saída do Venturi, onde a área volta a ser $A_1$, o que acontece com a pressão ideal?',
        re: 'Retorna a $\\mathbf{150\\,\\text{kPa}}$ (sem atrito viscoso, a energia mecânica se conserva integralmente).'
      },
      {
        ex: 'Na asa do avião, o ar acelera sobre o dorso curvo: $p_{\\text{acima}} < p_{\\text{abaixo}}$, gerando sustentação.',
        ch: 'Por que vendavais podem arrancar telhados mesmo sem vento entrando embaixo?',
        re: 'O ar rápido acima do telhado reduz a pressão externa enquanto o ar parado dentro mantém $p_{\\text{atm}}$, empurrando o telhado para cima!'
      },
      {
        ex: 'Se $v = 0$ em todo o fluido, $p_1 + \\rho g h_1 = p_2 + \\rho g h_2$ recupera o Teorema de Stevin.',
        ch: 'Qual termo de Bernoulli representa a energia cinética por unidade de volume?',
        re: 'O termo $\\mathbf{\\frac{1}{2}\\rho v^2}$ (também chamado de <em>pressão dinâmica</em>).'
      },
      {
        ex: 'Água desce $10\\,\\text{m}$ sem ganhar velocidade ($v_1 = v_2$): $p_2 - p_1 = \\rho g \\Delta h = +100\\,\\text{kPa}$.',
        ch: 'Se o tubo tem atrito real (não ideal), o que acontece com a soma $p + \\frac{1}{2}\\rho v^2 + \\rho g h$?',
        re: 'Ela <strong>diminui</strong> ao longo do escoamento devido à <em>perda de carga</em> (calor/atrito).'
      }
    ],
    'm8-t3': [
      {
        ex: 'Orifício a $h = 5{,}0\\,\\text{m}$ abaixo da superfície ($g = 10$): $v = \\sqrt{2\\cdot 10\\cdot 5} = 10\\,\\text{m/s}$.',
        ch: 'A que velocidade sai a água de um furo a $h = 1{,}25\\,\\text{m}$ abaixo do nível?',
        re: '$v = \\sqrt{2 \\times 10 \\times 1{,}25} = \\sqrt{25} = \\mathbf{5{,}0\\,\\text{m/s}}$.'
      },
      {
        ex: 'Para $H = 6\\,\\text{m}$, o alcance máximo ocorre em $h = H/2 = 3\\,\\text{m}$ e vale $x_{\\max} = H = 6\\,\\text{m}$.',
        ch: 'Para um reservatório de $H = 12\\,\\text{m}$, qual é o alcance máximo possível do jato?',
        re: '$x_{\\max} = H = \\mathbf{12\\,\\text{m}}$ (com furo a $h = 6\\,\\text{m}$).'
      },
      {
        ex: 'Furos a $h = 1\\,\\text{m}$ e $h = 4\\,\\text{m}$ num tanque de $H = 5\\,\\text{m}$ dão ambos $x = 2\\sqrt{4} = 4\\,\\text{m}$.',
        ch: 'Qual desses dois jatos sai com maior velocidade inicial?',
        re: 'O mais profundo ($h = 4\\,\\text{m}$): $v = \\sqrt{80} \\approx 8{,}9\\,\\text{m/s}$, contra $\\sqrt{20} \\approx 4{,}5\\,\\text{m/s}$!'
      },
      {
        ex: 'A velocidade ideal de Torricelli não depende de $\\rho$: água e mercúrio saem na mesma velocidade.',
        ch: 'Isso continua valendo para um fluido muito viscoso como o mel?',
        re: '<strong>Não!</strong> A viscosidade dissipa energia em atrito interno e reduz muito a velocidade real.'
      },
      {
        ex: 'Se o tanque for <strong>fechado</strong> e pressurizado no topo, $v$ aumenta pois entra o termo $\\frac{2\\Delta p}{\\rho}$.',
        ch: 'Por que uma garrafa PET fechada com furinho embaixo para de vazar?',
        re: 'O ar acima da água se expande, a pressão interna cai abaixo de $p_{\\text{atm}}$ e equilibra a coluna!'
      }
    ],
    'm8-t4': [
      {
        ex: 'PCH com $H = 20\\,\\text{m}$, $Q = 10\\,\\text{m}^3/\\text{s}$ e $\\eta = 80\\%$: $P = 0{,}8\\cdot 1000\\cdot 10\\cdot 10\\cdot 20 = 1{,}6\\,\\text{MW}$.',
        ch: 'Se a queda dobrar para $H = 40\\,\\text{m}$ com mesmo $Q$ e $\\eta$, qual é a nova potência?',
        re: '<strong>Dobra</strong>: $\\mathbf{3{,}2\\,\\text{MW}}$!'
      },
      {
        ex: 'Uma hidrelétrica de $100\\,\\text{MW}$ atende cerca de $200.000$ casas (a $0{,}5\\,\\text{kW}$ médios cada).',
        ch: 'Quantas casas uma usina de $10\\,\\text{MW}$ atende nesse mesmo critério?',
        re: '$10.000 / 0{,}5 = \\mathbf{20.000}$ residências.'
      },
      {
        ex: 'Termelétrica de $100\\,\\text{MW}$ com $\\eta = 40\\%$ consome $100/0{,}4 = 250\\,\\text{MW}$ térmicos e rejeita $150\\,\\text{MW}$.',
        ch: 'Por que hidrelétricas têm rendimento tão maior que termelétricas?',
        re: 'Porque convertem energia <strong>mecânica</strong> direto em elétrica, sem o limite de Carnot dos ciclos térmicos!'
      },
      {
        ex: 'Em Itaipu ($H \\approx 118\\,\\text{m}$), cada unidade geradora de $700\\,\\text{MW}$ turbina cerca de $650\\,\\text{m}^3/\\text{s}$.',
        ch: 'A água que passa pela turbina é “consumida” quimicamente?',
        re: '<strong>Não!</strong> Ela devolve sua energia potencial/cinética e segue pelo rio (uso não consuntivo).'
      },
      {
        ex: 'A vazão mássica em $P = \\eta \\dot{m} g H$ é $\\dot{m} = \\rho Q$ (kg/s).',
        ch: 'Com $Q = 50\\,\\text{m}^3/\\text{s}$ e $\\rho = 1.000\\,\\text{kg/m}^3$, quanto vale $\\dot{m}$?',
        re: '$\\mathbf{50.000\\,\\text{kg/s}}$ ($50$ t/s).'
      }
    ]
  };

  /* ==================== GUIAS "ⓘ SOBRE" ==================== */
  var GUIAS_M8 = {
    venturi: {
      titulo: 'Tubo de Venturi & Equação de Bernoulli',
      subtitulo: 'Partículas animadas acelerando na garganta e colunas manométricas ao vivo',
      conceitos: [
        '<strong>Continuidade:</strong> $Q = A_1 v_1 = A_2 v_2$ — onde a área diminui, o fluido acelera.',
        '<strong>Bernoulli (horizontal):</strong> $p_1 + \\frac{1}{2}\\rho v_1^2 = p_2 + \\frac{1}{2}\\rho v_2^2$ — maior velocidade significa <strong>menor pressão estática</strong>!'
      ],
      passos: [
        { titulo: 'Altere a geometria e a vazão do Venturi', subitens: ['Varie o diâmetro da garganta ($d_2$) e a vazão ($Q$) para ver as partículas acelerarem na seção estreita.'] },
        { titulo: 'Leia a queda de pressão', subitens: ['Observe as colunas piezométricas baixarem drasticamente na garganta (efeito Bernoulli).'] },
        { titulo: 'Calcule $p_2$ no modo <strong>Desafio</strong>', subitens: ['Combine continuidade e Bernoulli para achar a pressão $p_2$ em $\\text{kPa}$ e valide.'] }
      ],
      interacoes: [
        { nome: 'Partículas em tempo real', desc: 'A rapidez de cada traço reflete exatamente $v(x) = Q / A(x)$.' },
        { nome: 'Colunas manométricas', desc: 'Alturas proporcionais às pressões estáticas $p_1$, $p_2$ e $p_3$.' }
      ],
      dica: 'Reduzir $d_2$ pela metade quadruplica $v_2$ e faz $\\frac{1}{2}\\rho v_2^2$ crescer <strong>16 vezes</strong>!'
    },
    torricelli: {
      titulo: 'Equação de Torricelli & Alcance do Jato',
      subtitulo: 'Simulação parabólica em tempo real com comparação do alcance máximo em h = H/2',
      conceitos: [
        '<strong>Velocidade ideal:</strong> $v = \\sqrt{2gh}$ (depende apenas da profundidade $h$ abaixo da superfície).',
        '<strong>Alcance horizontal:</strong> $x = 2\\sqrt{h(H - h)}$, máximo em $h = H/2$ com $x_{\\max} = H$.'
      ],
      passos: [
        { titulo: 'Varie a profundidade do orifício', subitens: ['Mova o slider $h$ acompanhando a trajetória parabólica do jato em tempo real.'] },
        { titulo: 'Comprove a simetria do alcance', subitens: ['Teste os presets <em>Raso</em>, <em>Máximo (H/2)</em> e <em>Fundo</em> e compare os alcances.'] },
        { titulo: 'Pratique no modo <strong>Desafio</strong>', subitens: ['Calcule $v = \\sqrt{2gh}$ ou o alcance $x$ e confira sua resposta.'] }
      ],
      interacoes: [
        { nome: 'Curva fantasma de referência', desc: 'Mostra tracejada a trajetória ótima ($h = H/2$) para comparação.' },
        { nome: 'Gotas animadas', desc: 'Acompanham a cinemática exata de queda livre + MRU horizontal.' }
      ],
      dica: 'O furo em $h = 0{,}2H$ e o furo em $h = 0{,}8H$ tocam o solo exatamente no mesmo ponto!'
    },
    usina: {
      titulo: 'Simulador de Usina Hidrelétrica',
      subtitulo: 'Balanço de potência P = η·ρ·g·Q·H, rotação da turbina e residências abastecidas',
      conceitos: [
        '<strong>Potência bruta:</strong> $P_{\\text{hid}} = \\rho g Q H$ (energia potencial da água por segundo).',
        '<strong>Potência útil elétrica:</strong> $P_{\\text{el}} = \\eta \\cdot P_{\\text{hid}}$ (MW).'
      ],
      passos: [
        { titulo: 'Compare escalas de usinas hidrelétricas', subitens: ['Teste <em>PCH Rural</em>, <em>Médio Porte</em> e <em>Unidade Itaipu</em> na barra superior.'] },
        { titulo: 'Varie vazão, queda e rendimento', subitens: ['Ajuste $Q$, $H$ e $\\eta$ acompanhando a rotação da turbina, a potência $P$ e as residências abastecidas.'] }
      ],
      interacoes: [
        { nome: 'Turbina animada', desc: 'A velocidade angular da roda acompanha a potência gerada.' },
        { nome: 'Comparador térmico', desc: 'Mostra quanta energia de combustível uma termelétrica ($\\eta=35\\%$) exigiria.' }
      ],
      dica: 'Hidrelétricas convertem energia mecânica direto em eletricidade — por isso superam 85% de rendimento!'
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

  /* ==================== BANCADA 1: TUBO DE VENTURI ANIMADO ==================== */
  function initLabVenturi() {
    var cv = byId('cv-m8-venturi');
    if (!cv) return;
    var sQ = byId('m8v-q'), sD2 = byId('m8v-d2'), sP1 = byId('m8v-p1');
    var btnPlay = byId('btn-m8v-play'), btnReset = byId('btn-m8v-reset'), btnExp = byId('btn-m8v-exp');
    var desafioBox = byId('m8v-desafio-box'), desafioTxt = byId('m8v-desafio-txt'), chuteIn = byId('m8v-chute'), feedbackEl = byId('m8v-feedback');
    var modo = 'explorar', playing = true, revelar = false, raf = null, lastTs = 0;

    // Partículas com posição normalizada u ∈ [0,1] e faixa radial r ∈ [-0.82, 0.82]
    var parts = [];
    for (var i = 0; i < 48; i++) {
      parts.push({ u: (i / 48), r: (((i * 37) % 100) / 100 - 0.5) * 1.64 });
    }

    function getP() {
      var Q_Ls = parseFloat(sQ.value);
      var Q = Q_Ls / 1000; // m³/s
      var d1 = 0.20; // m fixo
      var d2 = parseFloat(sD2.value) / 100; // cm → m
      var A1 = Math.PI * Math.pow(d1 / 2, 2);
      var A2 = Math.PI * Math.pow(d2 / 2, 2);
      var v1 = Q / A1;
      var v2 = Q / A2;
      var p1 = parseFloat(sP1.value) * 1000; // Pa
      var dp = 0.5 * 1000 * (v2 * v2 - v1 * v1);
      var p2 = p1 - dp;
      return { Q_Ls: Q_Ls, Q: Q, d1: d1, d2: d2, A1: A1, A2: A2, v1: v1, v2: v2, p1: p1, p2: p2, dp: dp, cavitacao: p2 <= 0 };
    }

    function raioNorm(u, ratio) {
      // ratio = d2/d1 ∈ [0.35, 0.90]
      if (u < 0.25 || u > 0.75) return 1.0;
      if (u >= 0.42 && u <= 0.58) return ratio;
      var t = u < 0.42 ? (u - 0.25) / 0.17 : (0.75 - u) / 0.17;
      var smooth = 0.5 - 0.5 * Math.cos(t * Math.PI);
      return 1.0 - (1.0 - ratio) * smooth;
    }

    function desenhar() {
      var p = getP();
      var esconder = (modo === 'desafio' && !revelar);

      byId('m8v-q-lbl').textContent = fmt(p.Q_Ls, 0) + ' L/s';
      byId('m8v-d2-lbl').textContent = fmt(p.d2 * 100, 1) + ' cm';
      byId('m8v-p1-lbl').textContent = fmt(p.p1 / 1000, 0) + ' kPa';

      byId('m8v-out-v1').textContent = fmt(p.v1, 2) + ' m/s';
      byId('m8v-out-v2').textContent = esconder ? '?' : (fmt(p.v2, 2) + ' m/s');
      byId('m8v-out-dp').textContent = esconder ? '?' : (fmt(p.dp / 1000, 1) + ' kPa');
      byId('m8v-out-p2').textContent = esconder ? '?' : (p.cavitacao ? 'Cavitação!' : (fmt(p.p2 / 1000, 1) + ' kPa'));
      byId('m8v-out-p2').style.color = p.cavitacao && !esconder ? COR.red : COR.pri;
      byId('m8v-out-ratio').textContent = fmt(p.v2 / p.v1, 2) + '×';

      var c = setupHiDPI(cv), ctx = c.ctx, w = c.w, h = c.h;
      ctx.fillStyle = COR.bg; ctx.fillRect(0, 0, w, h);

      var xL = 44, xR = w - 44, spanX = xR - xL;
      var pipeCY = h - 98;
      var maxR = 62;
      var ratio = p.d2 / p.d1;

      // Título discreto
      ctx.fillStyle = COR.text; ctx.font = '800 13px -apple-system, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText('Tubo de Venturi (d₁ = 20,0 cm fixo • ρ = 1.000 kg/m³)', xL, 24);

      // Colunas piezométricas (acima do tubo)
      var colTop = 44;
      var colMaxH = 128;
      var pScale = 260000; // 260 kPa → altura máx
      function drawManometro(uPos, pVal, lbl, cor) {
        var mx = xL + uPos * spanX;
        var rPx = raioNorm(uPos, ratio) * maxR;
        var baseY = pipeCY - rPx;
        var tubeH = baseY - colTop;
        var hCol = Math.max(0, Math.min(1, pVal / pScale)) * colMaxH;
        // Tubo de vidro
        ctx.fillStyle = '#F8FAFC'; ctx.strokeStyle = COR.axis; ctx.lineWidth = 2;
        ctx.fillRect(mx - 12, colTop, 24, tubeH + 4);
        ctx.strokeRect(mx - 12, colTop, 24, tubeH + 4);
        // Água
        if (!esconder || uPos < 0.3) {
          var yFill = baseY - Math.min(tubeH, hCol);
          ctx.fillStyle = pVal <= 0 ? 'rgba(185,28,28,0.35)' : COR.water;
          ctx.fillRect(mx - 10, yFill, 20, baseY - yFill + 3);
        }
        // Rótulo
        ctx.fillStyle = cor; ctx.font = '800 11px -apple-system, sans-serif'; ctx.textAlign = 'center';
        var valTxt = (esconder && uPos > 0.3 && uPos < 0.7) ? '?' : (pVal <= 0 ? '≤0 kPa' : fmt(pVal / 1000, 0) + ' kPa');
        ctx.fillText(lbl + ': ' + valTxt, mx, colTop - 8);
      }

      drawManometro(0.14, p.p1, 'p₁', COR.pri);
      drawManometro(0.50, p.p2, 'p₂', p.cavitacao ? COR.red : COR.amber);
      drawManometro(0.86, p.p1, 'p₃', COR.pri);

      // Linha tracejada mostrando queda Δp entre p1 e p2
      if (!esconder) {
        var y1 = (pipeCY - maxR) - Math.max(0, Math.min(1, p.p1 / pScale)) * colMaxH;
        var y2 = (pipeCY - maxR * ratio) - Math.max(0, Math.min(1, p.p2 / pScale)) * colMaxH;
        y1 = Math.max(colTop, y1); y2 = Math.max(colTop, Math.min(pipeCY - maxR * ratio, y2));
        ctx.save();
        ctx.strokeStyle = COR.amber; ctx.lineWidth = 1.8; ctx.setLineDash([5, 4]);
        ctx.beginPath(); ctx.moveTo(xL + 0.14 * spanX + 12, y1); ctx.lineTo(xL + 0.50 * spanX - 12, y2); ctx.stroke();
        ctx.restore();
      }

      // Corpo do tubo de Venturi
      ctx.beginPath();
      var steps = 80;
      for (var i = 0; i <= steps; i++) {
        var u = i / steps;
        var x = xL + u * spanX;
        var y = pipeCY - raioNorm(u, ratio) * maxR;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      for (var j = steps; j >= 0; j--) {
        var u2 = j / steps;
        var x2 = xL + u2 * spanX;
        var y2b = pipeCY + raioNorm(u2, ratio) * maxR;
        ctx.lineTo(x2, y2b);
      }
      ctx.closePath();
      ctx.fillStyle = COR.waterSoft;
      ctx.fill();
      ctx.strokeStyle = COR.pri; ctx.lineWidth = 2.6;
      ctx.stroke();

      // Partículas de fluido acelerando no estreitamento
      for (var k = 0; k < parts.length; k++) {
        var pt = parts[k];
        var rn = raioNorm(pt.u, ratio);
        var px = xL + pt.u * spanX;
        var py = pipeCY + pt.r * (rn * maxR - 6);
        var speedFactor = 1 / (rn * rn);
        var streak = Math.min(26, 5 + speedFactor * 3.5 * (p.v1 / 1.5));
        ctx.strokeStyle = rn < 0.8 ? COR.green : COR.waterDeep;
        ctx.lineWidth = 2.4; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(px - streak, py); ctx.lineTo(px, py); ctx.stroke();
        ctx.fillStyle = rn < 0.8 ? COR.green : COR.pri;
        ctx.beginPath(); ctx.arc(px, py, 2.3, 0, Math.PI * 2); ctx.fill();
      }

      // Vetores velocidade v1 e v2
      seta(ctx, xL + 0.08 * spanX, pipeCY + maxR + 24, xL + 0.08 * spanX + Math.min(90, 22 + p.v1 * 18), pipeCY + maxR + 24, COR.pri, 3, 'v₁ = ' + fmt(p.v1, 2) + ' m/s', 28, 0);
      seta(ctx, xL + 0.44 * spanX, pipeCY + maxR + 24, xL + 0.44 * spanX + Math.min(130, 24 + p.v2 * 10), pipeCY + maxR + 24, COR.green, 3, esconder ? 'v₂ = ?' : ('v₂ = ' + fmt(p.v2, 2) + ' m/s'), 34, 0);

      // Aviso de cavitação se p2 <= 0
      if (p.cavitacao && !esconder) {
        ctx.fillStyle = '#FEF2F2'; ctx.strokeStyle = COR.red; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.roundRect(w / 2 - 175, h - 38, 350, 28, 7); ctx.fill(); ctx.stroke();
        ctx.fillStyle = COR.red; ctx.font = '800 11.5px -apple-system, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('⚠ p₂ atingiu ≤ 0 kPa: risco real de cavitação (vaporização)!', w / 2, h - 24);
      }

      if (window.CFIS && window.CFIS.desenharMarcaDagua) window.CFIS.desenharMarcaDagua(ctx, w, h);
    }

    function tick(ts) {
      if (!playing) return;
      if (document.hidden) { lastTs = ts; raf = requestAnimationFrame(tick); return; }
      if (!lastTs) lastTs = ts;
      var dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
      var p = getP();
      var ratio = p.d2 / p.d1;
      for (var i = 0; i < parts.length; i++) {
        var rn = raioNorm(parts[i].u, ratio);
        var vLocal = (p.v1 / (rn * rn));
        parts[i].u += dt * 0.095 * Math.max(0.25, vLocal);
        if (parts[i].u > 1) parts[i].u -= 1;
      }
      desenhar();
      raf = requestAnimationFrame(tick);
    }

    function novoDesafio() {
      revelar = false; chuteIn.value = ''; feedbackEl.textContent = '';
      var qList = [30, 40, 50, 60];
      var d2List = [10, 12, 14];
      var p1List = [150, 180, 200, 220];
      sQ.value = qList[Math.floor(Math.random() * qList.length)];
      sD2.value = d2List[Math.floor(Math.random() * d2List.length)];
      sP1.value = p1List[Math.floor(Math.random() * p1List.length)];
      var p = getP();
      desafioTxt.innerHTML = 'Tubo horizontal: $d_1=20\\,\\text{cm}$, $d_2=' + fmt(p.d2 * 100, 0) + '\\,\\text{cm}$, $Q=' + p.Q_Ls + '\\,\\text{L/s}$, $p_1=' + (p.p1 / 1000) + '\\,\\text{kPa}$. Calcule $p_2$ (kPa):';
      rM(desafioTxt);
      desenhar();
    }

    document.querySelectorAll('[data-m8v-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-m8v-preset');
        if (k === 'suave') { sQ.value = 35; sD2.value = 14; sP1.value = 160; }
        else if (k === 'forte') { sQ.value = 60; sD2.value = 10; sP1.value = 180; }
        else if (k === 'cavit') { sQ.value = 95; sD2.value = 8; sP1.value = 130; }
        else { sQ.value = 50; sD2.value = 12; sP1.value = 180; }
        desenhar();
      });
    });

    btnPlay.addEventListener('click', function () {
      playing = !playing;
      btnPlay.textContent = playing ? '⏸ Pausar' : '▶ Animar Fluxo';
      if (playing) { lastTs = 0; raf = requestAnimationFrame(tick); }
      else if (raf) cancelAnimationFrame(raf);
    });
    btnReset.addEventListener('click', function () { sQ.value = 45; sD2.value = 11; sP1.value = 180; desenhar(); });
    btnExp.addEventListener('click', function () { exportarPNG(cv, 'cfis2-m8-venturi-bernoulli'); });
    [sQ, sD2, sP1].forEach(function (el) { el.addEventListener('input', desenhar); });

    document.querySelectorAll('[data-m8v-mode]').forEach(function (b) {
      b.addEventListener('click', function () {
        modo = b.getAttribute('data-m8v-mode');
        document.querySelectorAll('[data-m8v-mode]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        desafioBox.style.display = modo === 'desafio' ? '' : 'none';
        if (modo === 'desafio') novoDesafio();
        else { revelar = true; desenhar(); }
      });
    });
    byId('btn-m8v-novo').addEventListener('click', novoDesafio);
    byId('btn-m8v-check').addEventListener('click', function () {
      var val = parseFloat(chuteIn.value), p = getP();
      if (!isFinite(val)) { feedbackEl.textContent = 'Digite um valor em kPa.'; feedbackEl.style.color = COR.red; return; }
      revelar = true;
      var target = p.p2 / 1000;
      var ok = Math.abs(val - target) <= Math.max(2.5, Math.abs(target) * 0.04);
      feedbackEl.style.color = ok ? COR.green : COR.red;
      feedbackEl.textContent = (ok ? '✓ Excelente! ' : 'Quase! ') + 'Δp = ½ρ(v₂² − v₁²) = ' + fmt(p.dp / 1000, 1) + ' kPa → p₂ = ' + fmt(target, 1) + ' kPa.';
      desenhar();
    });

    window.addEventListener('resize', desenhar);
    raf = requestAnimationFrame(tick);
  }

  /* ==================== BANCADA 2: TORRICELLI & JATO PARABÓLICO ==================== */
  function initLabTorricelli() {
    var cv = byId('cv-m8-torr');
    if (!cv) return;
    var sH = byId('m8t-htot'), sDepth = byId('m8t-h');
    var btnPlay = byId('btn-m8t-play'), btnReset = byId('btn-m8t-reset'), btnExp = byId('btn-m8t-exp');
    var desafioBox = byId('m8t-desafio-box'), desafioTxt = byId('m8t-desafio-txt'), chuteIn = byId('m8t-chute'), feedbackEl = byId('m8t-feedback');
    var modo = 'explorar', playing = true, revelar = false, raf = null, phase = 0, lastTs = 0;

    function getP() {
      var H = parseFloat(sH.value);
      sDepth.max = (H - 0.5).toFixed(1);
      var h = Math.min(H - 0.5, Math.max(0.5, parseFloat(sDepth.value)));
      sDepth.value = h.toFixed(1);
      var y = H - h;
      var v = Math.sqrt(2 * 10 * h);
      var tq = Math.sqrt((2 * y) / 10);
      var x = v * tq;
      return { H: H, h: h, y: y, v: v, tq: tq, x: x, xmax: H };
    }

    function desenhar() {
      var p = getP();
      var esconder = (modo === 'desafio' && !revelar);

      byId('m8t-htot-lbl').textContent = fmt(p.H, 1) + ' m';
      byId('m8t-h-lbl').textContent = fmt(p.h, 1) + ' m';

      byId('m8t-out-v').textContent = esconder ? '?' : (fmt(p.v, 2) + ' m/s');
      byId('m8t-out-y').textContent = fmt(p.y, 1) + ' m';
      byId('m8t-out-t').textContent = fmt(p.tq, 2) + ' s';
      byId('m8t-out-x').textContent = esconder ? '?' : (fmt(p.x, 2) + ' m');
      byId('m8t-out-xmax').textContent = fmt(p.xmax, 1) + ' m';

      var c = setupHiDPI(cv), ctx = c.ctx, w = c.w, h = c.h;
      ctx.fillStyle = COR.bg; ctx.fillRect(0, 0, w, h);

      var floorY = h - 54;
      var tankX = 64, tankW = 128;
      var maxPxH = h - 104;
      var scale = Math.min(maxPxH / Math.max(4, p.H), (w - tankX - tankW - 56) / Math.max(4, p.H));
      var tankHpx = p.H * scale;
      var tankTopY = floorY - tankHpx;
      var holeX = tankX + tankW;
      var holeY = tankTopY + p.h * scale;

      // Chão e grade horizontal
      ctx.strokeStyle = COR.grid; ctx.lineWidth = 1;
      for (var m = 1; m <= Math.floor(p.H); m++) {
        var gx = holeX + m * scale;
        if (gx < w - 20) {
          ctx.beginPath(); ctx.moveTo(gx, tankTopY); ctx.lineTo(gx, floorY); ctx.stroke();
          ctx.fillStyle = COR.muted; ctx.font = '700 10px monospace'; ctx.textAlign = 'center';
          ctx.fillText(m + 'm', gx, floorY + 15);
        }
      }
      ctx.strokeStyle = COR.axis; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(28, floorY); ctx.lineTo(w - 20, floorY); ctx.stroke();

      // Reservatório e água
      ctx.fillStyle = '#BAE6FD';
      ctx.fillRect(tankX + 2, tankTopY + 2, tankW - 4, tankHpx - 3);
      ctx.strokeStyle = COR.waterDeep; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(tankX + 2, tankTopY + 2); ctx.lineTo(tankX + tankW - 2, tankTopY + 2); ctx.stroke();

      // Paredes (abertas no topo)
      ctx.strokeStyle = COR.pri; ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(tankX, tankTopY); ctx.lineTo(tankX, floorY);
      ctx.lineTo(holeX, floorY); ctx.lineTo(holeX, tankTopY);
      ctx.stroke();

      // Rótulo H total
      ctx.strokeStyle = COR.pri; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(tankX - 18, tankTopY); ctx.lineTo(tankX - 18, floorY); ctx.stroke();
      ctx.fillStyle = COR.pri; ctx.font = '800 11px -apple-system, sans-serif'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      ctx.fillText('H=' + fmt(p.H, 1) + 'm', tankX - 24, (tankTopY + floorY) / 2);

      // Profundidade h até o furo
      ctx.strokeStyle = COR.amber; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(tankX + 22, tankTopY + 2); ctx.lineTo(tankX + 22, holeY); ctx.stroke();
      ctx.fillStyle = COR.amber; ctx.font = '800 11px -apple-system, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText('h = ' + fmt(p.h, 1) + ' m', tankX + 28, (tankTopY + holeY) / 2);

      // Orifício
      ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = COR.red; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(holeX, holeY, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      // Trajetória fantasma de alcance máximo (h = H/2)
      var hOpt = p.H / 2;
      var holeOptY = tankTopY + hOpt * scale;
      var vOpt = Math.sqrt(2 * 10 * hOpt);
      var tOpt = Math.sqrt(2 * (p.H - hOpt) / 10);
      ctx.save();
      ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.8; ctx.setLineDash([5, 5]);
      ctx.beginPath();
      for (var s = 0; s <= 40; s++) {
        var f = s / 40;
        var ts = f * tOpt;
        var px = holeX + vOpt * ts * scale;
        var py = holeOptY + 0.5 * 10 * ts * ts * scale;
        if (s === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = COR.muted; ctx.font = '700 10.5px -apple-system, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('x_máx = H (' + fmt(p.H, 1) + ' m)', holeX + p.H * scale, floorY + 32);

      // Jato parabólico atual
      var isMax = Math.abs(p.h - p.H / 2) <= 0.15;
      var jatoCor = isMax ? COR.green : COR.waterDeep;
      ctx.strokeStyle = jatoCor; ctx.lineWidth = 4; ctx.lineCap = 'round';
      ctx.beginPath();
      for (var s2 = 0; s2 <= 50; s2++) {
        var f2 = s2 / 50;
        var t2 = f2 * p.tq;
        var jx = holeX + p.v * t2 * scale;
        var jy = holeY + 0.5 * 10 * t2 * t2 * scale;
        if (s2 === 0) ctx.moveTo(jx, jy); else ctx.lineTo(jx, jy);
      }
      ctx.stroke();

      // Gotas animadas ao longo da parábola
      for (var d = 0; d < 10; d++) {
        var fd = ((d / 10) + phase) % 1;
        var td = fd * p.tq;
        var dx = holeX + p.v * td * scale;
        var dy = holeY + 0.5 * 10 * td * td * scale;
        ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = jatoCor; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(dx, dy, 3.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }

      // Marcador de impacto x
      var ix = holeX + p.x * scale;
      ctx.fillStyle = jatoCor;
      ctx.beginPath(); ctx.arc(ix, floorY, 6, 0, Math.PI * 2); ctx.fill();
      if (!esconder) {
        ctx.font = '800 11.5px -apple-system, sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('x = ' + fmt(p.x, 2) + ' m' + (isMax ? ' (MÁX!)' : ''), ix, floorY - 14);
      }

      // Badge no canto superior direito
      ctx.fillStyle = '#EEF2F9'; ctx.strokeStyle = '#C2CFE6'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.roundRect(w - 224, 16, 206, 48, 9); ctx.fill(); ctx.stroke();
      ctx.fillStyle = COR.pri; ctx.font = '800 12.5px -apple-system, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(esconder ? 'Calcule v = √(2gh)' : ('v = ' + fmt(p.v, 2) + ' m/s  •  g = 10 m/s²'), w - 121, 34);
      ctx.fillStyle = COR.muted; ctx.font = '700 10.5px -apple-system, sans-serif';
      ctx.fillText('Tracejado: referência ótima h = H/2', w - 121, 52);

      if (window.CFIS && window.CFIS.desenharMarcaDagua) window.CFIS.desenharMarcaDagua(ctx, w, h);
    }

    function tick(ts) {
      if (!playing) return;
      if (document.hidden) { lastTs = ts; raf = requestAnimationFrame(tick); return; }
      if (!lastTs) lastTs = ts;
      var dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
      phase = (phase + dt * 0.85) % 1;
      desenhar();
      raf = requestAnimationFrame(tick);
    }

    function novoDesafio() {
      revelar = false; chuteIn.value = ''; feedbackEl.textContent = '';
      var Hlist = [5, 8, 10];
      var H = Hlist[Math.floor(Math.random() * Hlist.length)];
      var hList = [0.8, 1.8, 3.2, 5.0].filter(function (v) { return v < H - 0.5; });
      var hv = hList[Math.floor(Math.random() * hList.length)];
      sH.value = H; sDepth.max = (H - 0.5).toFixed(1); sDepth.value = hv;
      desafioTxt.innerHTML = 'Reservatório aberto com $H=' + fmt(H, 1) + '\\,\\text{m}$ e furo a profundidade $h=' + fmt(hv, 1) + '\\,\\text{m}$ ($g=10$). Calcule $v$ (m/s):';
      rM(desafioTxt);
      desenhar();
    }

    document.querySelectorAll('[data-m8t-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        var H = parseFloat(sH.value);
        var k = b.getAttribute('data-m8t-preset');
        if (k === 'raso') sDepth.value = (H * 0.2).toFixed(1);
        else if (k === 'max') sDepth.value = (H * 0.5).toFixed(1);
        else sDepth.value = (H * 0.8).toFixed(1);
        desenhar();
      });
    });

    btnPlay.addEventListener('click', function () {
      playing = !playing;
      btnPlay.textContent = playing ? '⏸ Pausar' : '▶ Animar Jato';
      if (playing) { lastTs = 0; raf = requestAnimationFrame(tick); }
      else if (raf) cancelAnimationFrame(raf);
    });
    btnReset.addEventListener('click', function () { sH.value = 8; sDepth.value = 4; desenhar(); });
    btnExp.addEventListener('click', function () { exportarPNG(cv, 'cfis2-m8-torricelli-jato'); });
    [sH, sDepth].forEach(function (el) { el.addEventListener('input', desenhar); });

    document.querySelectorAll('[data-m8t-mode]').forEach(function (b) {
      b.addEventListener('click', function () {
        modo = b.getAttribute('data-m8t-mode');
        document.querySelectorAll('[data-m8t-mode]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        desafioBox.style.display = modo === 'desafio' ? '' : 'none';
        if (modo === 'desafio') novoDesafio();
        else { revelar = true; desenhar(); }
      });
    });
    byId('btn-m8t-novo').addEventListener('click', novoDesafio);
    byId('btn-m8t-check').addEventListener('click', function () {
      var val = parseFloat(chuteIn.value), p = getP();
      if (!isFinite(val)) { feedbackEl.textContent = 'Digite um número em m/s.'; feedbackEl.style.color = COR.red; return; }
      revelar = true;
      var ok = Math.abs(val - p.v) <= Math.max(0.25, p.v * 0.04);
      feedbackEl.style.color = ok ? COR.green : COR.red;
      feedbackEl.textContent = (ok ? '✓ Correto! ' : 'Quase! ') + 'v = √(2×10×' + fmt(p.h, 1) + ') = ' + fmt(p.v, 2) + ' m/s (alcance x = ' + fmt(p.x, 2) + ' m).';
      desenhar();
    });

    window.addEventListener('resize', desenhar);
    raf = requestAnimationFrame(tick);
  }

  /* ==================== BANCADA 3: USINA HIDRELÉTRICA ANIMADA ==================== */
  function initLabUsina() {
    var cv = byId('cv-m8-usina');
    if (!cv) return;
    var sQ = byId('m8u-q'), sH = byId('m8u-h'), sEta = byId('m8u-eta');
    var btnPlay = byId('btn-m8u-play'), btnReset = byId('btn-m8u-reset'), btnExp = byId('btn-m8u-exp');
    var desafioBox = byId('m8u-desafio-box'), desafioTxt = byId('m8u-desafio-txt'), chuteIn = byId('m8u-chute'), feedbackEl = byId('m8u-feedback');
    var modo = 'explorar', playing = true, revelar = false, raf = null, ang = 0, flow = 0, lastTs = 0;

    function getP() {
      var Q = parseFloat(sQ.value);
      var H = parseFloat(sH.value);
      var eta = parseFloat(sEta.value) / 100;
      var Pbruta = 1000 * 10 * Q * H / 1e6; // MW
      var Putil = Pbruta * eta; // MW
      var casas = Math.round((Putil * 1000) / 0.5);
      var Pterm = Putil / 0.35; // combustivel de termelétrica equiv. (η=35%)
      return { Q: Q, H: H, eta: eta, Pbruta: Pbruta, Putil: Putil, casas: casas, Pterm: Pterm };
    }

    function desenhar() {
      var p = getP();
      var esconder = (modo === 'desafio' && !revelar);

      byId('m8u-q-lbl').textContent = fmt(p.Q, 0) + ' m³/s';
      byId('m8u-h-lbl').textContent = fmt(p.H, 0) + ' m';
      byId('m8u-eta-lbl').textContent = Math.round(p.eta * 100) + '%';

      byId('m8u-out-pbruta').textContent = esconder ? '?' : (fmt(p.Pbruta, 1) + ' MW');
      byId('m8u-out-putil').textContent = esconder ? '?' : (fmt(p.Putil, 1) + ' MW');
      byId('m8u-out-casas').textContent = esconder ? '?' : p.casas.toLocaleString('pt-BR');
      byId('m8u-out-term').textContent = esconder ? '?' : (fmt(p.Pterm, 1) + ' MW');

      var c = setupHiDPI(cv), ctx = c.ctx, w = c.w, h = c.h;
      ctx.fillStyle = COR.bg; ctx.fillRect(0, 0, w, h);

      // Reservatório à esquerda (nível proporcional a H)
      var levelFrac = 0.25 + 0.72 * ((p.H - 10) / 140);
      var damX = 162, baseY = h - 54;
      var waterTopY = baseY - (h - 110) * levelFrac;
      ctx.fillStyle = 'rgba(56, 189, 248, 0.55)';
      ctx.fillRect(24, waterTopY, damX - 18, baseY - waterTopY);
      ctx.strokeStyle = COR.waterDeep; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(24, waterTopY); ctx.lineTo(damX - 10, waterTopY); ctx.stroke();

      // Barragem
      ctx.fillStyle = '#64748B'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(damX - 16, 44); ctx.lineTo(damX + 26, 44); ctx.lineTo(damX + 54, baseY); ctx.lineTo(damX - 24, baseY);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      // Duto forçado com água animada
      var tx = 312, ty = baseY - 36;
      var startY = Math.min(baseY - 60, waterTopY + 34);
      ctx.strokeStyle = COR.pri; ctx.lineWidth = 22; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(damX - 10, startY); ctx.lineTo(tx, ty); ctx.stroke();
      ctx.strokeStyle = COR.water; ctx.lineWidth = 14;
      ctx.beginPath(); ctx.moveTo(damX - 10, startY); ctx.lineTo(tx, ty); ctx.stroke();
      ctx.save();
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3; ctx.setLineDash([10, 14]);
      ctx.lineDashOffset = -flow;
      ctx.beginPath(); ctx.moveTo(damX - 10, startY); ctx.lineTo(tx, ty); ctx.stroke();
      ctx.restore();

      // Casa de força + Turbina girando
      ctx.fillStyle = '#EEF2F9'; ctx.strokeStyle = COR.pri; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.roundRect(tx - 46, ty - 62, 118, 98, 10); ctx.fill(); ctx.stroke();
      ctx.save();
      ctx.translate(tx, ty);
      ctx.rotate(ang);
      for (var b = 0; b < 6; b++) {
        ctx.rotate(Math.PI / 3);
        ctx.fillStyle = COR.amber; ctx.strokeStyle = '#92400E'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.roundRect(-5, -28, 10, 28, 3); ctx.fill(); ctx.stroke();
      }
      ctx.fillStyle = COR.pri;
      ctx.beginPath(); ctx.arc(0, 0, 9, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      // Gerador
      ctx.fillStyle = COR.pri;
      ctx.beginPath(); ctx.roundRect(tx + 24, ty - 46, 38, 32, 6); ctx.fill();
      ctx.fillStyle = '#FFFFFF'; ctx.font = '800 10px -apple-system, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('GEN', tx + 43, ty - 30);

      // Linha de energia para barra/painel
      ctx.strokeStyle = COR.green; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(tx + 43, ty - 46); ctx.lineTo(tx + 43, 62); ctx.lineTo(w - 220, 62); ctx.stroke();

      // Rio de saída
      ctx.fillStyle = 'rgba(56, 189, 248, 0.5)';
      ctx.fillRect(tx + 24, baseY - 14, w - tx - 48, 14);
      ctx.strokeStyle = COR.axis; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(20, baseY); ctx.lineTo(w - 20, baseY); ctx.stroke();

      // Cota H
      ctx.strokeStyle = COR.red; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(86, waterTopY); ctx.lineTo(86, baseY); ctx.stroke();
      ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = COR.red; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.roundRect(50, (waterTopY + baseY) / 2 - 12, 72, 24, 6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = COR.red; ctx.font = '800 11px -apple-system, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('H = ' + fmt(p.H, 0) + ' m', 86, (waterTopY + baseY) / 2 + 1);

      // Painel direito: comparação Hidrelétrica vs Termelétrica
      var px = Math.max(410, w - 260), pw = w - px - 24;
      ctx.fillStyle = '#F8FAFC'; ctx.strokeStyle = '#C2CFE6'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(px, 34, pw, h - 102, 12); ctx.fill(); ctx.stroke();
      ctx.fillStyle = COR.pri; ctx.font = '800 12.5px -apple-system, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText('Balanço de Potência', px + 14, 56);

      function drawBar(y, lbl, val, maxVal, cor) {
        var frac = (!esconder && maxVal > 0) ? Math.min(1, val / maxVal) : 0;
        ctx.fillStyle = COR.text; ctx.font = '700 11px -apple-system, sans-serif'; ctx.textAlign = 'left';
        ctx.fillText(lbl, px + 14, y);
        ctx.textAlign = 'right'; ctx.fillStyle = cor;
        ctx.fillText(esconder ? '?' : (fmt(val, 1) + ' MW'), px + pw - 14, y);
        ctx.fillStyle = '#E2E8F0'; ctx.beginPath(); ctx.roundRect(px + 14, y + 8, pw - 28, 18, 6); ctx.fill();
        ctx.fillStyle = cor; ctx.beginPath(); ctx.roundRect(px + 14, y + 8, Math.max(frac > 0 ? 6 : 0, (pw - 28) * frac), 18, 6); ctx.fill();
      }
      var refMax = Math.max(p.Pterm, p.Pbruta, 1);
      drawBar(88, 'P bruta (ρgQH)', p.Pbruta, refMax, COR.pri);
      drawBar(140, 'P elétrica útil (η)', p.Putil, refMax, COR.green);
      drawBar(192, 'Termelétrica equiv. (η=35%)', p.Pterm, refMax, COR.red);

      ctx.fillStyle = COR.green; ctx.font = '800 12px -apple-system, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(esconder ? 'Calcule P = η·ρ·g·Q·H (MW)' : ('≈ ' + p.casas.toLocaleString('pt-BR') + ' residências'), px + pw / 2, h - 84);

      if (window.CFIS && window.CFIS.desenharMarcaDagua) window.CFIS.desenharMarcaDagua(ctx, w, h);
    }

    function tick(ts) {
      if (!playing) return;
      if (document.hidden) { lastTs = ts; raf = requestAnimationFrame(tick); return; }
      if (!lastTs) lastTs = ts;
      var dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
      var p = getP();
      var omega = 1.2 + Math.min(8, p.Putil / 28);
      ang = (ang + dt * omega) % (Math.PI * 2);
      flow = (flow + dt * (40 + p.Q * 0.25)) % 240;
      desenhar();
      raf = requestAnimationFrame(tick);
    }

    function novoDesafio() {
      revelar = false; chuteIn.value = ''; feedbackEl.textContent = '';
      var qList = [40, 80, 100, 150];
      var hList = [25, 50, 80, 100];
      var eList = [75, 80, 85, 90];
      sQ.value = qList[Math.floor(Math.random() * qList.length)];
      sH.value = hList[Math.floor(Math.random() * hList.length)];
      sEta.value = eList[Math.floor(Math.random() * eList.length)];
      desafioTxt.innerHTML = 'Usina com $Q=' + sQ.value + '\\,\\text{m}^3/\\text{s}$, $H=' + sH.value + '\\,\\text{m}$ e $\\eta=' + sEta.value + '\\%$. Calcule $P_{\\text{el}}$ (MW):';
      rM(desafioTxt);
      desenhar();
    }

    document.querySelectorAll('[data-m8u-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-m8u-preset');
        if (k === 'pch') { sQ.value = 15; sH.value = 30; sEta.value = 80; }
        else if (k === 'media') { sQ.value = 150; sH.value = 80; sEta.value = 85; }
        else { sQ.value = 650; sH.value = 120; sEta.value = 92; }
        desenhar();
      });
    });

    btnPlay.addEventListener('click', function () {
      playing = !playing;
      btnPlay.textContent = playing ? '⏸ Pausar' : '▶ Acionar Turbina';
      if (playing) { lastTs = 0; raf = requestAnimationFrame(tick); }
      else if (raf) cancelAnimationFrame(raf);
    });
    btnReset.addEventListener('click', function () { sQ.value = 150; sH.value = 80; sEta.value = 85; desenhar(); });
    btnExp.addEventListener('click', function () { exportarPNG(cv, 'cfis2-m8-usina-hidreletrica'); });
    [sQ, sH, sEta].forEach(function (el) { el.addEventListener('input', desenhar); });

    document.querySelectorAll('[data-m8u-mode]').forEach(function (b) {
      b.addEventListener('click', function () {
        modo = b.getAttribute('data-m8u-mode');
        document.querySelectorAll('[data-m8u-mode]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        desafioBox.style.display = modo === 'desafio' ? '' : 'none';
        if (modo === 'desafio') novoDesafio();
        else { revelar = true; desenhar(); }
      });
    });
    byId('btn-m8u-novo').addEventListener('click', novoDesafio);
    byId('btn-m8u-check').addEventListener('click', function () {
      var val = parseFloat(chuteIn.value), p = getP();
      if (!isFinite(val)) { feedbackEl.textContent = 'Digite um valor em MW.'; feedbackEl.style.color = COR.red; return; }
      revelar = true;
      var ok = Math.abs(val - p.Putil) <= Math.max(0.5, p.Putil * 0.03);
      feedbackEl.style.color = ok ? COR.green : COR.red;
      feedbackEl.textContent = (ok ? '✓ Correto! ' : 'Quase! ') + 'P = ' + fmt(p.eta, 2) + '×1000×10×' + sQ.value + '×' + sH.value + ' = ' + fmt(p.Putil, 1) + ' MW.';
      desenhar();
    });

    window.addEventListener('resize', desenhar);
    raf = requestAnimationFrame(tick);
  }

  document.addEventListener('DOMContentLoaded', function () {
    initConceitoM8();
    if (window.CFIS && typeof window.CFIS.iniciarExemploDesafio === 'function') {
      window.CFIS.iniciarExemploDesafio(EXDES_M8);
    }
    document.querySelectorAll('[data-lab-guia]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-lab-guia');
        if (window.CFIS && typeof window.CFIS.abrirGuiaBancada === 'function' && GUIAS_M8[id]) {
          window.CFIS.abrirGuiaBancada(GUIAS_M8[id]);
        }
      });
    });
    initTabsLab();
    initLabVenturi();
    initLabTorricelli();
    initLabUsina();
  });
})();
