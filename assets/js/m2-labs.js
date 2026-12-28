/* =========================================================================
   CFIS II — Módulo M2 • Conceito Interativo, ExDes (5 pares/tópico) e
   Laboratórios Virtuais Animados (TEC, Peso 3 Trajetórias, Mola/Hooke)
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
      ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 3.5;
      ctx.strokeText(rotulo, x2 + (offX || 0), y2 + (offY || 0));
      ctx.fillText(rotulo, x2 + (offX || 0), y2 + (offY || 0));
    }
    ctx.restore();
  }

  function desenharMolaCanvas(ctx, x1, x2, y, voltas, amp, cor) {
    var len = x2 - x1;
    var lead = Math.min(18, Math.abs(len) * 0.14) * (len >= 0 ? 1 : -1);
    var start = x1 + lead, end = x2 - lead;
    var step = (end - start) / (voltas * 2);
    ctx.save();
    ctx.strokeStyle = cor || COR.pri;
    ctx.lineWidth = 2.6;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x1, y);
    ctx.lineTo(start, y);
    for (var i = 0; i < voltas * 2; i++) {
      var mx = start + (i + 0.5) * step;
      var my = y + (i % 2 === 0 ? -amp : amp);
      ctx.lineTo(mx, my);
    }
    ctx.lineTo(end, y);
    ctx.lineTo(x2, y);
    ctx.stroke();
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

  function buildSpringPath(x1, x2, y, coils, amp) {
    var lead = 12, start = x1 + lead, end = x2 - lead;
    var step = (end - start) / (coils * 2);
    var d = 'M' + x1 + ',' + y + ' L' + start + ',' + y;
    for (var i = 0; i < coils * 2; i++) {
      var mx = (start + (i + 0.5) * step).toFixed(1);
      var my = (y + (i % 2 === 0 ? -amp : amp)).toFixed(1);
      d += ' L' + mx + ',' + my;
    }
    d += ' L' + end.toFixed(1) + ',' + y + ' L' + x2.toFixed(1) + ',' + y;
    return d;
  }

  function initConceitoM2() {
    var st = { tec: 0, peso: 0, mola: 0, transf: 0 };
    var map = {
      'm2-tec': function () {
        st.tec = (st.tec + 1) % 3;
        stepG('m2-tec', st.tec, true);
        var cart = byId('m2-fig-cart');
        var vLine = byId('m2-fig-v-line');
        var vHead = byId('m2-fig-v-head');
        var vLbl = byId('m2-fig-v-lbl');
        var ecBar = byId('m2-fig-ec-bar');
        var wrBar = byId('m2-fig-wr-bar');
        var barLbl = byId('m2-fig-bar-lbl');

        if (cart) cart.style.transform = st.tec === 2 ? 'translateX(146px)' : (st.tec === 1 ? 'translateX(40px)' : 'translateX(0px)');
        if (vLine) vLine.setAttribute('x2', st.tec === 2 ? '132' : (st.tec === 1 ? '114' : '104'));
        if (vHead) vHead.style.transform = st.tec === 2 ? 'translateX(28px)' : (st.tec === 1 ? 'translateX(10px)' : 'translateX(0px)');
        if (vLbl) vLbl.textContent = st.tec === 2 ? 'v > v₀' : (st.tec === 1 ? 'acelerando' : 'v₀');
        if (ecBar) ecBar.setAttribute('width', '46');
        if (wrBar) wrBar.setAttribute('width', st.tec === 2 ? '134' : (st.tec === 1 ? '44' : '0'));
        if (barLbl) barLbl.textContent = st.tec === 2 ? 'E_c = E_c0 + W_R' : (st.tec === 1 ? '+W_R em curso' : 'W_R = 0');

        var info = [
          { l: '1. Estado inicial: $E_{c,0} = \\frac{1}{2}mv_0^2$', i: 'Início (1/3)' },
          { l: '2. Força resultante $\\vec{F}_R$ realiza trabalho motor ($W_R > 0$)', i: 'Força F_R (2/3)' },
          { l: '3. $W_R = F_R\\cdot d = E_c - E_{c,0} = \\Delta E_c$', i: 'TEC (3/3)' }
        ];
        byId('ltx-m2-tec').innerHTML = info[st.tec].l;
        byId('ind-m2-tec').textContent = info[st.tec].i;
        rM(byId('ltx-m2-tec'));
      },
      'm2-peso': function () {
        st.peso = (st.peso + 1) % 3;
        stepG('m2-peso', st.peso, true);
        var info = [
          { l: '1. Queda vertical: $W_{P,1} = +mgh$', i: 'Vertical (1/3)' },
          { l: '2. Rampa inclinada: $W_{P,2} = +mgh$ (mesmo $h$!)', i: 'Rampa (2/3)' },
          { l: '3. Curva qualquer: $W_{P,3} = +mgh$ — independe do caminho!', i: 'Curva (3/3)' }
        ];
        byId('ltx-m2-peso').innerHTML = info[st.peso].l;
        byId('ind-m2-peso').textContent = info[st.peso].i;
        rM(byId('ltx-m2-peso'));
      },
      'm2-mola': function () {
        st.mola = (st.mola + 1) % 3;
        stepG('m2-mola', st.mola, true);
        var spring = byId('m2-fig-spring');
        var mblk = byId('m2-fig-mblk');
        var mlbl = byId('m2-fig-mlbl');
        var fel = byId('m2-fig-fel');
        var epBar = byId('m2-fig-ep-bar');
        var xEnd = st.mola === 0 ? 126 : 176;
        if (spring) spring.setAttribute('d', buildSpringPath(38, xEnd, 76, 6, st.mola === 0 ? 12 : 9));
        if (mblk) mblk.setAttribute('x', xEnd);
        if (mlbl) mlbl.setAttribute('x', xEnd + 19);
        if (fel) fel.setAttribute('opacity', st.mola > 0 ? '1' : '0');
        if (epBar) epBar.setAttribute('width', st.mola === 0 ? '0' : (st.mola === 1 ? '64' : '128'));

        var info = [
          { l: '1. Posição relaxada ($x = 0$): $F_{el} = 0$, $E_{p,el} = 0$', i: 'Equilíbrio (1/3)' },
          { l: '2. Esticada ($+x$): força restauradora $\\vec{F}_{el} = -kx$', i: 'Esticada (2/3)' },
          { l: '3. Área do triângulo: $E_{p,el} = \\frac{1}{2}kx^2$', i: 'Área (3/3)' }
        ];
        byId('ltx-m2-mola').innerHTML = info[st.mola].l;
        byId('ind-m2-mola').textContent = info[st.mola].i;
        rM(byId('ltx-m2-mola'));
      },
      'm2-transf': function () {
        st.transf = (st.transf + 1) % 3;
        stepG('m2-transf', st.transf, false);
        var info = [
          { l: '1. Hidrelétrica: $E_{pg} \\to E_c \\to E_{\\text{el}}$ ($\\eta \\approx 80\\%$)', i: 'Hidrelétrica (1/3)' },
          { l: '2. Combustão: $E_{\\text{quím}} \\to E_{\\text{térm}} \\to E_{\\text{mec}}$ ($\\eta \\approx 30\\%$)', i: 'Combustão (2/3)' },
          { l: '3. Solar PV: $E_{\\text{nuc}} \\to E_{\\text{rad}} \\to E_{\\text{el}}$ ($\\eta \\approx 20\\%$)', i: 'Solar PV (3/3)' }
        ];
        byId('ltx-m2-transf').innerHTML = info[st.transf].l;
        byId('ind-m2-transf').textContent = info[st.transf].i;
        rM(byId('ltx-m2-transf'));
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

  /* ==================== BARALHOS EXDES (5 PARES × 4 TÓPICOS = 20) ==================== */
  var EXDES_M2 = {
    'm2-t1': [
      { ex: 'Corpo de $2\\,\\text{kg}$ a $10\\,\\text{m/s}$: $E_c = \\frac{1}{2}\\cdot 2\\cdot 10^2 = 100\\,\\text{J}$.', ch: 'Se a massa for $4\\,\\text{kg}$ e a velocidade $5\\,\\text{m/s}$, quanto vale $E_c$?', re: '$E_c = \\frac{1}{2}\\cdot 4\\cdot 25 = \\mathbf{50\\,\\text{J}}$ (a velocidade pesa ao quadrado!).' },
      { ex: 'Dobrar $v$ de $10$ para $20\\,\\text{m/s}$ quadruplica $E_c$ (de $100\\,\\text{J}$ para $400\\,\\text{J}$).', ch: 'Um carro a $90\\,\\text{km/h}$ exige qual distância de frenagem em comparação a $45\\,\\text{km/h}$?', re: 'A velocidade dobrou, logo a energia a dissipar é <strong>4 vezes maior</strong>: distância $4\\times$!' },
      { ex: 'Bloco de $4\\,\\text{kg}$ vai de $v_0 = 2$ para $v = 6\\,\\text{m/s}$: $W_R = 72 - 8 = +64\\,\\text{J}$.', ch: 'Se essa variação ocorreu em $8\\,\\text{m}$, qual foi a força resultante média?', re: '$F_R = W_R/d = 64/8 = \\mathbf{8\\,\\text{N}}$.' },
      { ex: 'Bala de $20\\,\\text{g}$ ($0{,}02\\,\\text{kg}$) a $300\\,\\text{m/s}$: $E_c = \\frac{1}{2}\\cdot 0{,}02\\cdot 90.000 = 900\\,\\text{J}$.', ch: 'Se ela para em $0{,}15\\,\\text{m}$ dentro de um bloco, qual é a força média de resistência?', re: '$W_R = -900\\,\\text{J} \\implies F = 900 / 0{,}15 = \\mathbf{6.000\\,\\text{N}}$.' },
      { ex: 'Quando $W_R < 0$, a energia cinética diminui ($v < v_0$).', ch: 'Se $E_c$ permaneceu constante em uma curva, o que podemos afirmar sobre $W_R$?', re: 'Pelo TEC, $W_R = \\Delta E_c = \\mathbf{0\\,\\text{J}}$ (força centrípeta é perpendicular a $\\vec{v}$).' }
    ],
    'm2-t2': [
      { ex: 'Mochila de $10\\,\\text{kg}$ desce $3\\,\\text{m}$ ($g=10$): $W_P = +10\\cdot 10\\cdot 3 = +300\\,\\text{J}$.', ch: 'Se ela desce pela rampa de $6\\,\\text{m}$ com mesmo desnível de $3\\,\\text{m}$, quanto vale $W_P$?', re: 'O mesmo! $\\mathbf{+300\\,\\text{J}}$ — independe da inclinação da rampa.' },
      { ex: 'Na subida de um degrau de $0{,}20\\,\\text{m}$ por pessoa de $70\\,\\text{kg}$: $W_P = -140\\,\\text{J}$.', ch: 'Qual é o trabalho do peso ao subir um lance de $15$ degraus?', re: '$W_P = 15 \\times (-140) = \\mathbf{-2.100\\,\\text{J}}$.' },
      { ex: 'Um atleta pula $2\\,\\text{m}$ e cai de volta no colchão na mesma altura.', ch: 'Qual foi o trabalho total da força peso no trajeto completo?', re: '$\\Delta h = 0 \\implies W_P = \\mathbf{0\\,\\text{J}}$ (subida negativa cancela descida positiva).' },
      { ex: 'No nível de referência $h=0$, $E_{pg}=0$. Acima vale $+mgh$, abaixo vale $-mgh$.', ch: 'Uma pedra cai de $h=+5\\,\\text{m}$ até um poço em $h=-3\\,\\text{m}$. Qual é o desnível usado em $W_P$?', re: '$h = 5 - (-3) = \\mathbf{8\\,\\text{m}}$ (desnível total!).' },
      { ex: 'Na Lua ($g \\approx 1{,}6\\,\\text{m/s}^2$), $W_P$ para a mesma altura é $6\\times$ menor que na Terra.', ch: 'Se $m=10\\,\\text{kg}$ desce $5\\,\\text{m}$ na Lua, quanto vale $W_P$?', re: '$W_P = 10 \\times 1{,}6 \\times 5 = \\mathbf{+80\\,\\text{J}}$.' }
    ],
    'm2-t3': [
      { ex: 'Mola com $k=400\\,\\text{N/m}$ esticada em $0{,}10\\,\\text{m}$: $E_{p,el} = \\frac{1}{2}\\cdot 400\\cdot 0{,}01 = 2\\,\\text{J}$.', ch: 'E se a mesma mola for comprimida em $0{,}20\\,\\text{m}$?', re: '$E_{p,el} = \\frac{1}{2}\\cdot 400\\cdot 0{,}04 = \\mathbf{8\\,\\text{J}}$ (4× maior!).' },
      { ex: 'Para esticar $x$ de $0$ até $0{,}1\\,\\text{m}$, a força externa realiza $+2\\,\\text{J}$ e a mola realiza $-2\\,\\text{J}$.', ch: 'Por que o trabalho da força elástica é negativo ao esticar?', re: 'Porque $\\vec{F}_{el}$ aponta sempre para o equilíbrio, em sentido oposto ao estiramento.' },
      { ex: 'Converter $\\text{cm}$ em $\\text{m}$ é vital: $5\\,\\text{cm} = 0{,}05\\,\\text{m}$, pois $x^2$ amplifica o erro em $10^4\\times$!', ch: 'Com $k=200\\,\\text{N/m}$ e $x=10\\,\\text{cm}$, calcule $E_{p,el}$.', re: '$x = 0{,}10\\,\\text{m} \\implies E_{p,el} = \\frac{1}{2}\\cdot 200\\cdot 0{,}01 = \\mathbf{1{,}0\\,\\text{J}}$.' },
      { ex: 'De $x_i = 0{,}1\\,\\text{m}$ até $x_f = 0{,}2\\,\\text{m}$ ($k=200$): $W_{el} = -\\frac{1}{2}\\cdot 200\\cdot(0{,}04 - 0{,}01) = -3\\,\\text{J}$.', ch: 'É correto usar $\\frac{1}{2}k(x_f - x_i)^2$?', re: '<strong>Não!</strong> Daria apenas $-1\\,\\text{J}$. Sempre use $x_f^2 - x_i^2$!' },
      { ex: 'No gráfico $F\\times x$, a inclinação da reta é a constante elástica $k$.', ch: 'Se uma mola suporta $60\\,\\text{N}$ com $x = 0{,}15\\,\\text{m}$, qual é seu $k$?', re: '$k = F/x = 60/0{,}15 = \\mathbf{400\\,\\text{N/m}}$.' }
    ],
    'm2-t4': [
      { ex: 'Em uma hidrelétrica: $E_{pg} \\to E_c \\to E_{\\text{el}}$ com rendimento global em torno de $80\\%$.', ch: 'Qual é a principal forma de energia de entrada em uma usina eólica?', re: '<strong>Energia cinética</strong> do vento (gerada pelo aquecimento solar desigual da atmosfera).' },
      { ex: 'Duas etapas em série com $\\eta_1 = 80\\%$ e $\\eta_2 = 50\\%$: $\\eta_{\\text{total}} = 0{,}8 \\times 0{,}5 = 40\\%$.', ch: 'Se adicionarmos uma 3ª etapa com $\\eta_3 = 50\\%$, qual será o novo rendimento?', re: '$0{,}40 \\times 0{,}50 = \\mathbf{20\\%}$ (perdas se multiplicam em série!).' },
      { ex: 'Um celular carregando converte energia elétrica em energia <strong>química</strong> na bateria.', ch: 'E ao acender a lanterna do celular, qual é a cadeia de transformação?', re: 'Química (bateria) $\\to$ Elétrica $\\to$ Radiante (luz) + Térmica (perda).' },
      { ex: 'Um chuveiro elétrico converte $E_{\\text{el}} \\to E_{\\text{térm}}$ pelo Efeito Joule.', ch: 'Qual é o rendimento aproximado de um chuveiro para aquecer água?', re: 'Muito alto (~$95\\%$ a $99\\%$), pois quase toda a perda <em>já é</em> calor!' },
      { ex: 'Na fotossíntese, plantas convertem energia radiante (luz) em energia química (glicose).', ch: 'Qual forma de energia mantém os músculos humanos em movimento?', re: '<strong>Energia química</strong> dos alimentos, convertida em mecânica e térmica.' }
    ]
  };

  /* ==================== GUIAS "ⓘ SOBRE" ==================== */
  var GUIAS_M2 = {
    tec: {
      titulo: 'Teorema da Energia Cinética (W_R = ΔE_c)',
      subtitulo: 'Carrinho sob força resultante constante com barras de energia em tempo real',
      conceitos: [
        '<strong>Energia cinética:</strong> $E_c = \\frac{1}{2}mv^2$.',
        '<strong>TEC:</strong> $W_R = F_R\\cdot d = E_{c,f} - E_{c,0}$.'
      ],
      passos: [
        { titulo: 'Compare aceleração e frenagem', subitens: ['Teste os presets <em>Acelerar</em> ($F_R > 0$) e <em>Frenagem</em> ($F_R < 0$).'] },
        { titulo: 'Acompanhe o Teorema Trabalho–Energia', subitens: ['Observe a barra amarela ($W_R$) somando ou subtraindo energia de $E_{c,0}$ em tempo real.'] },
        { titulo: 'Resolva no modo <strong>Desafio</strong>', subitens: ['Calcule $v_f = \\sqrt{v_0^2 + 2F_Rd/m}$ e confirme sua resposta.'] }
      ],
      interacoes: [
        { nome: 'Frenagem realista', desc: 'Se $E_{c,0} + W_R \\le 0$, o carrinho para exatamente onde $E_c = 0$!' },
        { nome: 'KPI instantâneo', desc: 'Exibe $E_{c,0}$, $W_R$, $E_{c,f}$, $v_f$ e aceleração $a$.' }
      ],
      dica: 'Use o preset <strong>Dobrar v</strong> para comprovar que a energia cinética multiplica por <strong>4</strong>!'
    },
    peso: {
      titulo: 'Trabalho da Força Peso em 3 Trajetórias',
      subtitulo: 'Prova visual da independência do caminho em campo gravitacional uniforme',
      conceitos: [
        '<strong>Equação:</strong> $W_P = \\pm mgh$ ($+$ descida, $-$ subida).',
        '<strong>Força conservativa:</strong> em trajeto fechado ($\\Delta h = 0$), $W_P = 0$.'
      ],
      passos: [
        { titulo: 'Compare diferentes trajetórias', subitens: ['Pressione <strong>▶ Soltar Esferas</strong> e compare as 3 barras de trabalho do peso $W_P$ para provar independência do caminho.'] },
        { titulo: 'Verifique a troca de sinal', subitens: ['Alterne entre <em>Descida (+)</em> e <em>Subida (−)</em> e observe a inversão de sinal em $W_P$.'] }
      ],
      interacoes: [
        { nome: 'Gravidade ajustável', desc: 'Teste desde a Lua ($1{,}6\\,\\text{m/s}^2$) até a Terra ($10\\,\\text{m/s}^2$).' }
      ],
      dica: 'A velocidade ou o tempo pode até variar entre os caminhos, mas o <strong>trabalho do peso</strong> é rigorosamente idêntico!'
    },
    mola: {
      titulo: 'Mola de Hooke & Área Triangular F × x',
      subtitulo: 'Simulação sincronizada entre deformação física e gráfico F×x',
      conceitos: [
        '<strong>Lei de Hooke:</strong> $F_{el} = -kx$ (sempre aponta para $x=0$).',
        '<strong>Energia elástica:</strong> $E_{p,el} = \\frac{1}{2}kx^2 = \\text{Área}(F\\times x)$.'
      ],
      passos: [
        { titulo: 'Explore tração e compressão da mola', subitens: ['Arraste o controle de deformação $x$ para valores positivos (estirar) ou negativos (comprimir).'] },
        { titulo: 'Observe o gráfico $F\\times x$ e a oscilação', subitens: ['Clique em <strong>▶ Soltar Mola</strong> para acompanhar a oscilação harmônica em torno de $x = 0$.'] }
      ],
      interacoes: [
        { nome: 'Área sombreada ao vivo', desc: 'O triângulo cresce com $x^2$, mostrando por que pequenas deformações grandes exigem muita energia.' }
      ],
      dica: 'Note que tanto comprimir ($-0{,}3\\,\\text{m}$) quanto esticar ($+0{,}3\\,\\text{m}$) armazenam a <strong>mesma</strong> energia $E_{p,el}$!'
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

  /* ==================== BANCADA 1: TEC ==================== */
  function initLabTEC() {
    var cv = byId('cv-m2-tec');
    if (!cv) return;
    var sM = byId('m2t-m'), sV0 = byId('m2t-v0'), sF = byId('m2t-f'), sD = byId('m2t-d');
    var btnPlay = byId('btn-m2t-play'), btnReset = byId('btn-m2t-reset'), btnExp = byId('btn-m2t-exp');
    var desafioBox = byId('m2t-desafio-box'), desafioTxt = byId('m2t-desafio-txt'), chuteIn = byId('m2t-chute'), feedbackEl = byId('m2t-feedback');
    var modo = 'explorar', prog = 1, playing = false, raf = null, lastTs = 0, revelar = false;

    function getP() {
      var m = parseFloat(sM.value), v0 = parseFloat(sV0.value), F = parseFloat(sF.value), d = parseFloat(sD.value);
      var ec0 = 0.5 * m * v0 * v0;
      var wrMax = F * d;
      var a = F / m;
      var dEfet = d;
      var ecf = ec0 + wrMax;
      if (ecf < 0) {
        ecf = 0;
        dEfet = ec0 / Math.abs(F);
        wrMax = -ec0;
      }
      var vf = Math.sqrt(Math.max(0, (2 * ecf) / m));
      return { m: m, v0: v0, F: F, d: d, dEfet: dEfet, ec0: ec0, wr: wrMax, ecf: ecf, vf: vf, a: a, parou: (ec0 + F * d < 0) };
    }

    function desenhar() {
      var p = getP();
      var esconder = (modo === 'desafio' && !revelar);
      var xCur = p.dEfet * prog;
      var wrCur = p.F * xCur;
      var ecCur = Math.max(0, p.ec0 + wrCur);
      var vCur = Math.sqrt((2 * ecCur) / p.m);

      byId('m2t-m-lbl').textContent = fmt(p.m, 1) + ' kg';
      byId('m2t-v0-lbl').textContent = fmt(p.v0, 1) + ' m/s';
      byId('m2t-f-lbl').textContent = (p.F > 0 ? '+' : '') + fmt(p.F, 0) + ' N';
      byId('m2t-d-lbl').textContent = fmt(p.d, 1) + ' m';

      byId('m2t-out-ec0').textContent = fmt(p.ec0, 1) + ' J';
      byId('m2t-out-wr').textContent = (p.wr > 0 ? '+' : '') + fmt(p.wr, 1) + ' J';
      byId('m2t-out-ecf').textContent = esconder ? '?' : (fmt(p.ecf, 1) + ' J');
      byId('m2t-out-vf').textContent = esconder ? '?' : (fmt(p.vf, 2) + ' m/s');
      byId('m2t-out-a').textContent = (p.a > 0 ? '+' : '') + fmt(p.a, 2) + ' m/s²';

      var c = setupHiDPI(cv), ctx = c.ctx, w = c.w, h = c.h;
      ctx.fillStyle = COR.bg; ctx.fillRect(0, 0, w, h);

      var floorY = 178;
      ctx.fillStyle = '#F1F5F9'; ctx.fillRect(28, floorY, w - 56, 20);
      ctx.strokeStyle = COR.axis; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(28, floorY); ctx.lineTo(w - 28, floorY); ctx.stroke();

      var xStart = 96, trackW = Math.max(220, w - 200);
      var dPx = (p.d / 16) * trackW;
      var xPx = xStart + (xCur / 16) * trackW;

      // Posição fantasma inicial
      ctx.save(); ctx.setLineDash([5, 4]); ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.6;
      ctx.strokeRect(xStart - 26, floorY - 46, 52, 36); ctx.restore();

      // Marcação de distância d
      ctx.strokeStyle = COR.pri; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(xStart, floorY + 30); ctx.lineTo(xStart + dPx, floorY + 30); ctx.stroke();
      ctx.fillStyle = COR.pri; ctx.font = '800 11.5px -apple-system, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('x = ' + fmt(xCur, 1) + ' m  /  d = ' + fmt(p.d, 1) + ' m' + (p.parou ? ' (parou antes!)' : ''), xStart + dPx / 2, floorY + 48);

      // Carrinho
      ctx.fillStyle = '#EEF2F9'; ctx.strokeStyle = COR.pri; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.roundRect(xPx - 26, floorY - 46, 52, 36, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = COR.axis;
      ctx.beginPath(); ctx.arc(xPx - 14, floorY - 6, 6, 0, Math.PI * 2); ctx.arc(xPx + 14, floorY - 6, 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = COR.pri; ctx.font = '800 11px -apple-system, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(fmt(p.m, 0) + ' kg', xPx, floorY - 28);

      // Vetor F_R
      if (Math.abs(p.F) > 0.1) {
        var fLen = Math.max(24, Math.abs(p.F) * 1.15);
        var fDir = p.F >= 0 ? 1 : -1;
        seta(ctx, xPx + fDir * 26, floorY - 28, xPx + fDir * (26 + fLen), floorY - 28, fDir > 0 ? COR.amber : COR.red, 3.2, 'F_R', 0, -14);
      }
      // Vetor v
      var vLen = vCur * 6.5;
      if (vLen > 6 && !esconder) {
        seta(ctx, xPx, floorY - 64, xPx + vLen, floorY - 64, COR.green, 2.8, 'v = ' + fmt(vCur, 1) + ' m/s', 12, -14);
      }

      // Painel de barras de energia
      var bX = 48, bW = w - 96, pTop = 248;
      ctx.fillStyle = '#F8FAFC'; ctx.strokeStyle = '#E2E8F0'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.roundRect(bX - 16, pTop - 16, bW + 32, 120, 12); ctx.fill(); ctx.stroke();

      var eScale = Math.max(100, p.ec0, p.ecf, p.ec0 + Math.abs(p.wr)) * 1.12;
      function bar(y, lbl, val, cor, bg) {
        var f = Math.min(1, Math.max(0, Math.abs(val) / eScale));
        ctx.fillStyle = COR.text; ctx.font = '800 11.5px -apple-system, sans-serif'; ctx.textAlign = 'left';
        ctx.fillText(lbl, bX, y);
        ctx.textAlign = 'right'; ctx.fillStyle = cor;
        ctx.fillText((esconder && lbl.indexOf('Final') >= 0) ? '? J' : ((val > 0 && lbl.indexOf('Trabalho') >= 0 ? '+' : '') + fmt(val, 1) + ' J'), bX + bW, y);
        ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(bX, y + 6, bW, 14, 5); ctx.fill();
        if (!(esconder && lbl.indexOf('Final') >= 0) && f > 0) {
          ctx.fillStyle = cor; ctx.beginPath(); ctx.roundRect(bX, y + 6, Math.max(6, bW * f), 14, 5); ctx.fill();
        }
      }
      bar(pTop + 4, 'E_c0 (energia cinética inicial)', p.ec0, '#64748B', '#E2E8F0');
      bar(pTop + 40, 'Trabalho W_R = F_R · x', wrCur, wrCur >= 0 ? COR.amber : COR.red, wrCur >= 0 ? '#FEF3C7' : '#FEE2E2');
      bar(pTop + 76, 'E_c Final (E_c0 + W_R)', ecCur, COR.green, '#DCFCE7');

      if (window.CFIS && window.CFIS.desenharMarcaDagua) window.CFIS.desenharMarcaDagua(ctx, w, h);
    }

    function tick(ts) {
      if (!playing) return;
      if (document.hidden) { lastTs = ts; raf = requestAnimationFrame(tick); return; }
      if (!lastTs) lastTs = ts;
      var dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
      prog += dt * 0.45;
      if (prog >= 1) { prog = 1; playing = false; btnPlay.textContent = '▶ Acelerar'; }
      desenhar();
      if (playing) raf = requestAnimationFrame(tick);
    }
    function parar() { playing = false; if (raf) cancelAnimationFrame(raf); btnPlay.textContent = '▶ Acelerar'; }

    function novoDesafio() {
      revelar = false; chuteIn.value = ''; feedbackEl.textContent = '';
      var m = [2, 4, 5, 10][Math.floor(Math.random() * 4)];
      var v0 = [0, 2, 4, 6][Math.floor(Math.random() * 4)];
      var F = [10, 20, 30, 40][Math.floor(Math.random() * 4)];
      var d = [4, 5, 8, 10][Math.floor(Math.random() * 4)];
      sM.value = m; sV0.value = v0; sF.value = F; sD.value = d; prog = 1;
      desafioTxt.innerHTML = 'Dados: $m=' + m + '\\,\\text{kg}$, $v_0=' + v0 + '\\,\\text{m/s}$, $F_R=' + F + '\\,\\text{N}$, $d=' + d + '\\,\\text{m}$. Calcule $v_f$ (m/s):';
      rM(desafioTxt);
      desenhar();
    }

    document.querySelectorAll('[data-m2t-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        parar(); prog = 0;
        var k = b.getAttribute('data-m2t-preset');
        if (k === 'acelerar') { sM.value = 4; sV0.value = 2; sF.value = 20; sD.value = 8; }
        else if (k === 'frear') { sM.value = 4; sV0.value = 10; sF.value = -25; sD.value = 10; }
        else if (k === 'repouso') { sM.value = 5; sV0.value = 0; sF.value = 30; sD.value = 12; }
        else { sM.value = 2; sV0.value = 4; sF.value = 12; sD.value = 4; }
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
    btnExp.addEventListener('click', function () { exportarPNG(cv, 'cfis2-m2-tec'); });
    [sM, sV0, sF, sD].forEach(function (el) { el.addEventListener('input', function () { parar(); prog = 1; desenhar(); }); });

    document.querySelectorAll('[data-m2t-mode]').forEach(function (b) {
      b.addEventListener('click', function () {
        modo = b.getAttribute('data-m2t-mode');
        document.querySelectorAll('[data-m2t-mode]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        desafioBox.style.display = modo === 'desafio' ? '' : 'none';
        byId('m2t-sliders').style.display = modo === 'desafio' ? 'none' : '';
        if (modo === 'desafio') novoDesafio(); else { revelar = true; desenhar(); }
      });
    });
    byId('btn-m2t-novo').addEventListener('click', novoDesafio);
    byId('btn-m2t-check').addEventListener('click', function () {
      var val = parseFloat(chuteIn.value), p = getP();
      if (!isFinite(val)) { feedbackEl.textContent = 'Digite um valor em m/s.'; feedbackEl.style.color = COR.red; return; }
      revelar = true;
      var ok = Math.abs(val - p.vf) <= Math.max(0.15, p.vf * 0.03);
      feedbackEl.style.color = ok ? COR.green : COR.red;
      feedbackEl.textContent = (ok ? '✓ Exato! ' : 'Quase! ') + 'E_cf = ' + fmt(p.ecf, 1) + ' J → v_f = √(2×' + fmt(p.ecf, 1) + '/' + p.m + ') = ' + fmt(p.vf, 2) + ' m/s.';
      desenhar();
    });

    window.addEventListener('resize', desenhar);
    desenhar();
  }

  /* ==================== BANCADA 2: FORÇA PESO (3 TRAJETÓRIAS) ==================== */
  function initLabPeso() {
    var cv = byId('cv-m2-peso');
    if (!cv) return;
    var sM = byId('m2p-m'), sH = byId('m2p-h'), sG = byId('m2p-g');
    var btnPlay = byId('btn-m2p-play'), btnReset = byId('btn-m2p-reset'), btnExp = byId('btn-m2p-exp');
    var desafioBox = byId('m2p-desafio-box'), desafioTxt = byId('m2p-desafio-txt'), chuteIn = byId('m2p-chute'), feedbackEl = byId('m2p-feedback');
    var dir = 'descer', modo = 'explorar', prog = 1, playing = false, raf = null, lastTs = 0, revelar = false;

    function getP() {
      var m = parseFloat(sM.value), hgt = parseFloat(sH.value), g = parseFloat(sG.value);
      var mod = m * g * hgt;
      var wp = dir === 'descer' ? mod : -mod;
      return { m: m, hgt: hgt, g: g, mod: mod, wp: wp };
    }

    function ptCurve(t, x0, y0, x1, y1) {
      var u = 1 - t;
      var cx1 = x0 + 110, cy1 = y0 + (y1 - y0) * 0.12;
      var cx2 = x1 - 120, cy2 = y0 + (y1 - y0) * 0.85;
      var x = u * u * u * x0 + 3 * u * u * t * cx1 + 3 * u * t * t * cx2 + t * t * t * x1;
      var y = u * u * u * y0 + 3 * u * u * t * cy1 + 3 * u * t * t * cy2 + t * t * t * y1;
      return { x: x, y: y };
    }

    function desenhar() {
      var p = getP();
      var esconder = (modo === 'desafio' && !revelar);
      var sinal = p.wp >= 0 ? '+' : '';
      byId('m2p-m-lbl').textContent = fmt(p.m, 1) + ' kg';
      byId('m2p-h-lbl').textContent = fmt(p.hgt, 1) + ' m';
      byId('m2p-g-lbl').textContent = fmt(p.g, 1) + ' m/s²';
      var txtWp = esconder ? '?' : (sinal + fmt(p.wp, 1) + ' J');
      byId('m2p-out-w1').textContent = txtWp;
      byId('m2p-out-w2').textContent = txtWp;
      byId('m2p-out-w3').textContent = txtWp;
      byId('m2p-out-mod').textContent = esconder ? '?' : (fmt(p.mod, 1) + ' J');

      var c = setupHiDPI(cv), ctx = c.ctx, w = c.w, h = c.h;
      ctx.fillStyle = COR.bg; ctx.fillRect(0, 0, w, h);

      var yTop = 58, yBot = 252;
      var dyH = 60 + (p.hgt / 25) * (yBot - yTop - 60);
      var yHigh = yBot - dyH;
      var splitX = Math.max(360, w * 0.62);

      // Níveis horizontais
      ctx.save(); ctx.setLineDash([5, 4]); ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(28, yHigh); ctx.lineTo(splitX - 18, yHigh); ctx.stroke(); ctx.restore();
      ctx.strokeStyle = COR.axis; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(28, yBot); ctx.lineTo(splitX - 18, yBot); ctx.stroke();

      ctx.fillStyle = COR.pri; ctx.font = '800 11px -apple-system, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText('h = ' + fmt(p.hgt, 1) + ' m (' + (dir === 'descer' ? 'descendo: +' : 'subindo: −') + ')', 30, yHigh - 12);
      ctx.fillStyle = COR.muted; ctx.fillText('Nível de referência (y = 0)', 30, yBot + 16);

      var t = dir === 'descer' ? prog : (1 - prog);

      // 1. Vertical
      var x1 = 76;
      ctx.strokeStyle = COR.pri; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(x1, yHigh); ctx.lineTo(x1, yBot); ctx.stroke();
      var b1y = yHigh + (yBot - yHigh) * t;
      ctx.fillStyle = COR.pri; ctx.beginPath(); ctx.arc(x1, b1y, 9, 0, Math.PI * 2); ctx.fill();
      ctx.font = '800 10.5px -apple-system, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('1. Vert.', x1, yBot + 34);

      // 2. Rampa
      var x2a = 135, x2b = 225;
      ctx.strokeStyle = COR.amber; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(x2a, yHigh); ctx.lineTo(x2b, yBot); ctx.stroke();
      var b2x = x2a + (x2b - x2a) * t, b2y = yHigh + (yBot - yHigh) * t;
      ctx.fillStyle = COR.amber; ctx.beginPath(); ctx.arc(b2x, b2y, 9, 0, Math.PI * 2); ctx.fill();
      ctx.fillText('2. Rampa', (x2a + x2b) / 2, yBot + 34);

      // 3. Curva
      var x3a = 248, x3b = Math.min(splitX - 40, 360);
      ctx.strokeStyle = COR.green; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(x3a, yHigh);
      ctx.bezierCurveTo(x3a + 110, yHigh + (yBot - yHigh) * 0.12, x3b - 120, yHigh + (yBot - yHigh) * 0.85, x3b, yBot);
      ctx.stroke();
      var b3 = ptCurve(t, x3a, yHigh, x3b, yBot);
      ctx.fillStyle = COR.green; ctx.beginPath(); ctx.arc(b3.x, b3.y, 9, 0, Math.PI * 2); ctx.fill();
      ctx.fillText('3. Curva', (x3a + x3b) / 2, yBot + 34);

      // Barras comparativas à direita
      var bx = splitX + 16, bw = Math.max(120, w - bx - 30);
      ctx.fillStyle = '#F8FAFC'; ctx.strokeStyle = '#E2E8F0'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.roundRect(bx - 10, 38, bw + 20, 260, 12); ctx.fill(); ctx.stroke();
      ctx.fillStyle = COR.text; ctx.font = '800 12.5px -apple-system, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText('Trabalho W_P(t) nas 3 vias', bx + 4, 62);

      var fracH = Math.abs(dir === 'descer' ? prog : prog);
      var rows = [
        { lbl: '1. Vertical', cor: COR.pri, y: 98 },
        { lbl: '2. Rampa inclinada', cor: COR.amber, y: 158 },
        { lbl: '3. Curva suave', cor: COR.green, y: 218 }
      ];
      rows.forEach(function (r) {
        ctx.fillStyle = COR.text; ctx.font = '700 11.5px -apple-system, sans-serif'; ctx.textAlign = 'left';
        ctx.fillText(r.lbl, bx + 4, r.y);
        ctx.textAlign = 'right'; ctx.fillStyle = esconder ? COR.amber : r.cor;
        ctx.fillText(esconder ? '? J' : (sinal + fmt(p.wp * fracH, 0) + ' J'), bx + bw - 4, r.y);
        ctx.fillStyle = '#E2E8F0'; ctx.beginPath(); ctx.roundRect(bx + 4, r.y + 8, bw - 8, 18, 6); ctx.fill();
        if (!esconder) {
          ctx.fillStyle = r.cor; ctx.beginPath(); ctx.roundRect(bx + 4, r.y + 8, Math.max(6, (bw - 8) * fracH), 18, 6); ctx.fill();
        }
      });

      ctx.fillStyle = '#EEF2F9'; ctx.strokeStyle = '#C2CFE6'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.roundRect(40, h - 54, w - 80, 34, 8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = COR.pri; ctx.font = '800 12px -apple-system, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('Mesmo desnível h → mesmo trabalho do peso W_P = ±m·g·h em qualquer trajetória!', w / 2, h - 37);

      if (window.CFIS && window.CFIS.desenharMarcaDagua) window.CFIS.desenharMarcaDagua(ctx, w, h);
    }

    function tick(ts) {
      if (!playing) return;
      if (document.hidden) { lastTs = ts; raf = requestAnimationFrame(tick); return; }
      if (!lastTs) lastTs = ts;
      var dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
      prog += dt * 0.45;
      if (prog >= 1) { prog = 1; playing = false; btnPlay.textContent = '▶ Soltar Esferas'; }
      desenhar();
      if (playing) raf = requestAnimationFrame(tick);
    }
    function parar() { playing = false; if (raf) cancelAnimationFrame(raf); btnPlay.textContent = '▶ Soltar Esferas'; }

    function novoDesafio() {
      revelar = false; chuteIn.value = ''; feedbackEl.textContent = '';
      var m = [2, 5, 8, 10, 12, 20][Math.floor(Math.random() * 6)];
      var hgt = [3, 5, 8, 10, 15][Math.floor(Math.random() * 5)];
      dir = Math.random() < 0.5 ? 'descer' : 'subir';
      sM.value = m; sH.value = hgt; sG.value = 10; prog = 1;
      document.querySelectorAll('[data-m2p-dir]').forEach(function (x) { x.classList.toggle('ativo', x.getAttribute('data-m2p-dir') === dir); });
      desafioTxt.innerHTML = 'Massa $m=' + m + '\\,\\text{kg}$ <strong>' + (dir === 'descer' ? 'desce' : 'sobe') + '</strong> desnível $h=' + hgt + '\\,\\text{m}$ ($g=10$). Calcule $W_P$ (com sinal, em J):';
      rM(desafioTxt);
      desenhar();
    }

    document.querySelectorAll('[data-m2p-dir]').forEach(function (b) {
      b.addEventListener('click', function () {
        parar(); dir = b.getAttribute('data-m2p-dir'); prog = 0;
        document.querySelectorAll('[data-m2p-dir]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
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
    btnExp.addEventListener('click', function () { exportarPNG(cv, 'cfis2-m2-peso-trajetorias'); });
    [sM, sH, sG].forEach(function (el) { el.addEventListener('input', function () { parar(); prog = 1; desenhar(); }); });

    document.querySelectorAll('[data-m2p-mode]').forEach(function (b) {
      b.addEventListener('click', function () {
        modo = b.getAttribute('data-m2p-mode');
        document.querySelectorAll('[data-m2p-mode]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        desafioBox.style.display = modo === 'desafio' ? '' : 'none';
        if (modo === 'desafio') novoDesafio(); else { revelar = true; desenhar(); }
      });
    });
    byId('btn-m2p-novo').addEventListener('click', novoDesafio);
    byId('btn-m2p-check').addEventListener('click', function () {
      var val = parseFloat(chuteIn.value), p = getP();
      if (!isFinite(val)) { feedbackEl.textContent = 'Digite um valor em joules.'; feedbackEl.style.color = COR.red; return; }
      revelar = true;
      var ok = Math.abs(val - p.wp) <= Math.max(2, Math.abs(p.wp) * 0.03);
      feedbackEl.style.color = ok ? COR.green : COR.red;
      feedbackEl.textContent = (ok ? '✓ Correto! ' : 'Confira o sinal: ') + 'W_P = ' + (p.wp >= 0 ? '+' : '') + fmt(p.wp, 1) + ' J nas 3 trajetórias.';
      desenhar();
    });

    window.addEventListener('resize', desenhar);
    desenhar();
  }

  /* ==================== BANCADA 3: MOLA HORIZONTAL + GRÁFICO F×x ==================== */
  function initLabMola() {
    var cv = byId('cv-m2-mola');
    if (!cv) return;
    var sK = byId('m2m-k'), sX = byId('m2m-x');
    var btnPlay = byId('btn-m2m-play'), btnReset = byId('btn-m2m-reset'), btnExp = byId('btn-m2m-exp');
    var desafioBox = byId('m2m-desafio-box'), desafioTxt = byId('m2m-desafio-txt'), chuteIn = byId('m2m-chute'), feedbackEl = byId('m2m-feedback');
    var modo = 'explorar', xAmp = 0.30, xCur = 0.30, phase = 0, playing = false, raf = null, lastTs = 0, revelar = false;

    function getP(xVal) {
      var k = parseFloat(sK.value), x = (typeof xVal === 'number') ? xVal : xCur;
      var Fel = -k * x;
      var Ep = 0.5 * k * x * x;
      return { k: k, x: x, Fel: Fel, Ep: Ep, Wel: -Ep };
    }

    function desenhar() {
      var p = getP(playing ? xCur : parseFloat(sX.value));
      var esconder = (modo === 'desafio' && !revelar);
      byId('m2m-k-lbl').textContent = fmt(p.k, 0) + ' N/m';
      byId('m2m-x-lbl').textContent = (p.x > 0 ? '+' : '') + fmt(p.x, 2) + ' m';
      byId('m2m-out-fel').textContent = (p.Fel > 0 ? '+' : '') + fmt(p.Fel, 1) + ' N';
      byId('m2m-out-ep').textContent = esconder ? '?' : (fmt(p.Ep, 2) + ' J');
      byId('m2m-out-wel').textContent = esconder ? '?' : (fmt(p.Wel, 2) + ' J');
      byId('m2m-out-reg').textContent = Math.abs(p.x) < 0.005 ? 'Equilíbrio' : (p.x > 0 ? 'Distensão' : 'Compressão');

      var c = setupHiDPI(cv), ctx = c.ctx, w = c.w, h = c.h;
      ctx.fillStyle = COR.bg; ctx.fillRect(0, 0, w, h);

      var leftW = Math.round(w * 0.53);
      // Painel esquerdo: Mola física
      var wallX = 44, floorY = 205, spY = 172;
      var eqX = Math.round(leftW * 0.56);
      var pxPerM = Math.min(180, (leftW - 140) * 0.85);
      var blkX = eqX + p.x * pxPerM;

      ctx.fillStyle = '#CBD5E1'; ctx.strokeStyle = COR.axis; ctx.lineWidth = 2;
      ctx.fillRect(wallX - 14, 128, 14, floorY - 128);
      ctx.strokeRect(wallX - 14, 128, 14, floorY - 128);
      ctx.beginPath(); ctx.moveTo(wallX - 14, floorY); ctx.lineTo(leftW - 20, floorY); ctx.stroke();

      // Linha de equilíbrio x = 0
      ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(eqX, 118); ctx.lineTo(eqX, floorY + 22); ctx.stroke(); ctx.restore();
      ctx.fillStyle = COR.muted; ctx.font = '800 11px -apple-system, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('x = 0', eqX, floorY + 34);

      desenharMolaCanvas(ctx, wallX, blkX - 24, spY, 8, 14, COR.pri);

      // Bloco
      ctx.fillStyle = '#EEF2F9'; ctx.strokeStyle = COR.pri; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.roundRect(blkX - 24, floorY - 58, 48, 58, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = COR.pri; ctx.font = '800 12px -apple-system, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('m', blkX, floorY - 29);

      // Vetor força restauradora
      if (Math.abs(p.Fel) > 1) {
        var fLen = Math.min(90, 18 + Math.abs(p.Fel) * 0.28);
        var fDir = p.Fel >= 0 ? 1 : -1;
        seta(ctx, blkX, floorY - 76, blkX + fDir * fLen, floorY - 76, COR.red, 3, 'F_el = ' + fmt(p.Fel, 0) + ' N', 0, -14);
      }

      // Barra de energia potencial elástica abaixo da mola
      var epMax = 0.5 * p.k * 0.25;
      var fracEp = epMax > 0 ? Math.min(1, p.Ep / epMax) : 0;
      ctx.fillStyle = COR.text; ctx.font = '800 11.5px -apple-system, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText('Energia Potencial Elástica (E_p,el):', 34, 282);
      ctx.textAlign = 'right'; ctx.fillStyle = COR.green;
      ctx.fillText(esconder ? '? J' : (fmt(p.Ep, 2) + ' J'), leftW - 26, 282);
      ctx.fillStyle = '#DCFCE7'; ctx.beginPath(); ctx.roundRect(34, 294, leftW - 60, 20, 6); ctx.fill();
      if (!esconder && fracEp > 0) {
        ctx.fillStyle = COR.green; ctx.beginPath(); ctx.roundRect(34, 294, Math.max(6, (leftW - 60) * fracEp), 20, 6); ctx.fill();
      }
      ctx.fillStyle = COR.muted; ctx.font = '700 11px -apple-system, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText('x = ' + (p.x > 0 ? '+' : '') + fmt(p.x, 2) + ' m   •   k = ' + fmt(p.k, 0) + ' N/m', 34, 336);

      // Painel direito: Gráfico F × x com área triangular
      var gx0 = leftW + 42, gy0 = 196, gw = w - gx0 - 30, gh = 140;
      var gMidX = gx0 + gw / 2;
      var fScale = Math.max(100, p.k * 0.55);
      function GX(xVal) { return gMidX + (xVal / 0.55) * (gw / 2); }
      function GY(fVal) { return gy0 - (fVal / fScale) * (gh * 0.85); }

      ctx.fillStyle = '#F8FAFC'; ctx.strokeStyle = '#E2E8F0'; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.roundRect(gx0 - 22, 34, gw + 42, h - 66, 10); ctx.fill(); ctx.stroke();

      ctx.strokeStyle = COR.axis; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(gx0, gy0); ctx.lineTo(gx0 + gw, gy0); ctx.moveTo(gMidX, 62); ctx.lineTo(gMidX, gy0 + 132); ctx.stroke();
      ctx.fillStyle = COR.text; ctx.font = '800 11.5px -apple-system, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText('Gráfico F_ext × x  (área = ½kx²)', gx0 - 8, 52);

      // Área triangular
      ctx.fillStyle = COR.greenSoft; ctx.strokeStyle = COR.green; ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(gMidX, gy0);
      ctx.lineTo(GX(p.x), GY(p.k * p.x));
      ctx.lineTo(GX(p.x), gy0);
      ctx.closePath();
      ctx.fill(); ctx.stroke();

      // Reta F = kx
      ctx.strokeStyle = COR.pri; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(GX(-0.5), GY(-p.k * 0.5)); ctx.lineTo(GX(0.5), GY(p.k * 0.5)); ctx.stroke();
      // Ponto atual
      ctx.fillStyle = COR.amber;
      ctx.beginPath(); ctx.arc(GX(p.x), GY(p.k * p.x), 5.5, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = COR.muted; ctx.font = '700 10.5px -apple-system, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('−0,5 m', GX(-0.5), gy0 + 14);
      ctx.fillText('+0,5 m', GX(0.5), gy0 + 14);
      ctx.fillStyle = COR.green; ctx.font = '800 11.5px -apple-system, sans-serif';
      ctx.fillText(esconder ? 'Área = ?' : ('Área = ' + fmt(p.Ep, 2) + ' J'), gMidX, h - 46);

      if (window.CFIS && window.CFIS.desenharMarcaDagua) window.CFIS.desenharMarcaDagua(ctx, w, h);
    }

    function tick(ts) {
      if (!playing) return;
      if (document.hidden) { lastTs = ts; raf = requestAnimationFrame(tick); return; }
      if (!lastTs) lastTs = ts;
      var dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
      phase += dt * 3.6;
      xCur = xAmp * Math.cos(phase);
      desenhar();
      raf = requestAnimationFrame(tick);
    }
    function parar() { playing = false; if (raf) cancelAnimationFrame(raf); btnPlay.textContent = '▶ Soltar Mola'; }

    function novoDesafio() {
      parar(); revelar = false; chuteIn.value = ''; feedbackEl.textContent = '';
      var k = [100, 200, 400, 500, 800][Math.floor(Math.random() * 5)];
      var xs = [-0.4, -0.2, 0.1, 0.2, 0.3, 0.4];
      var x = xs[Math.floor(Math.random() * xs.length)];
      sK.value = k; sX.value = x; xCur = x;
      desafioTxt.innerHTML = 'Mola de $k=' + k + '\\,\\text{N/m}$ deformada em $x=' + fmt(x, 2) + '\\,\\text{m}$. Calcule $E_{p,el}$ (J):';
      rM(desafioTxt);
      desenhar();
    }

    document.querySelectorAll('[data-m2m-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        parar();
        var key = b.getAttribute('data-m2m-preset');
        if (key === 'esticar') { sK.value = 200; sX.value = 0.40; }
        else if (key === 'comprimir') { sK.value = 300; sX.value = -0.30; }
        else if (key === 'rigida') { sK.value = 800; sX.value = 0.24; }
        else { sK.value = 200; sX.value = 0; }
        xCur = parseFloat(sX.value);
        desenhar();
      });
    });

    btnPlay.addEventListener('click', function () {
      if (playing) { parar(); xCur = parseFloat(sX.value); desenhar(); return; }
      xAmp = parseFloat(sX.value);
      if (Math.abs(xAmp) < 0.04) { xAmp = 0.30; sX.value = 0.30; }
      phase = 0; playing = true; lastTs = 0; btnPlay.textContent = '⏸ Pausar'; raf = requestAnimationFrame(tick);
    });
    btnReset.addEventListener('click', function () { parar(); sX.value = 0; xCur = 0; desenhar(); });
    btnExp.addEventListener('click', function () { exportarPNG(cv, 'cfis2-m2-mola-hooke'); });
    [sK, sX].forEach(function (el) { el.addEventListener('input', function () { parar(); xCur = parseFloat(sX.value); desenhar(); }); });

    document.querySelectorAll('[data-m2m-mode]').forEach(function (b) {
      b.addEventListener('click', function () {
        modo = b.getAttribute('data-m2m-mode');
        document.querySelectorAll('[data-m2m-mode]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        desafioBox.style.display = modo === 'desafio' ? '' : 'none';
        if (modo === 'desafio') novoDesafio(); else { revelar = true; desenhar(); }
      });
    });
    byId('btn-m2m-novo').addEventListener('click', novoDesafio);
    byId('btn-m2m-check').addEventListener('click', function () {
      var val = parseFloat(chuteIn.value), p = getP(parseFloat(sX.value));
      if (!isFinite(val)) { feedbackEl.textContent = 'Digite um valor em joules.'; feedbackEl.style.color = COR.red; return; }
      revelar = true;
      var ok = Math.abs(val - p.Ep) <= Math.max(0.2, p.Ep * 0.04);
      feedbackEl.style.color = ok ? COR.green : COR.red;
      feedbackEl.textContent = (ok ? '✓ Perfeito! ' : 'Quase! ') + 'E_p,el = ½×' + p.k + '×(' + fmt(p.x, 2) + ')² = ' + fmt(p.Ep, 2) + ' J.';
      desenhar();
    });

    window.addEventListener('resize', desenhar);
    desenhar();
  }

  document.addEventListener('DOMContentLoaded', function () {
    initConceitoM2();
    if (window.CFIS && typeof window.CFIS.iniciarExemploDesafio === 'function') {
      window.CFIS.iniciarExemploDesafio(EXDES_M2);
    }
    document.querySelectorAll('[data-lab-guia]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-lab-guia');
        if (window.CFIS && typeof window.CFIS.abrirGuiaBancada === 'function' && GUIAS_M2[id]) {
          window.CFIS.abrirGuiaBancada(GUIAS_M2[id]);
        }
      });
    });
    initTabsLab();
    initLabTEC();
    initLabPeso();
    initLabMola();
  });
})();
