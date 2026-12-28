/* =========================================================================
   CFIS II — Módulo M3 • Conceito Interativo, ExDes (5 pares/tópico) e
   Laboratórios Virtuais Animados (Pista com Atrito, Mola+Rampa, Pêndulo)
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

  function desenharMolaCanvas(ctx, x1, y1, x2, y2, voltas, amp, cor) {
    var dx = x2 - x1, dy = y2 - y1;
    var L = Math.hypot(dx, dy);
    if (L < 6) return;
    var ang = Math.atan2(dy, dx);
    ctx.save();
    ctx.translate(x1, y1);
    ctx.rotate(ang);
    var lead = Math.min(14, L * 0.14);
    var step = (L - 2 * lead) / (voltas * 2);
    ctx.strokeStyle = cor || COR.pri; ctx.lineWidth = 2.5; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(lead, 0);
    for (var i = 0; i < voltas * 2; i++) {
      ctx.lineTo(lead + (i + 0.5) * step, (i % 2 === 0 ? -amp : amp));
    }
    ctx.lineTo(L - lead, 0); ctx.lineTo(L, 0); ctx.stroke();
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

  function initConceitoM3() {
    var st = { em: 0, cons: 0, diss: 0, matriz: 0 };
    var map = {
      'm3-em': function () {
        st.em = (st.em + 1) % 3;
        stepG('m3-em', st.em, true);
        var info = [
          { l: '1. Ponto A (repouso no alto): $E_m = E_{pg} = 100\\,\\text{J}$', i: 'Ponto A (1/3)' },
          { l: '2. Ponto B (metade da altura): $E_{pg} = 50\\,\\text{J}$ + $E_c = 50\\,\\text{J}$', i: 'Ponto B (2/3)' },
          { l: '3. Ponto C (parada na mola): $E_m = E_{pel} = 100\\,\\text{J}$', i: 'Ponto C (3/3)' }
        ];
        byId('ltx-m3-em').innerHTML = info[st.em].l;
        byId('ind-m3-em').textContent = info[st.em].i;
        rM(byId('ltx-m3-em'));
      },
      'm3-cons': function () {
        st.cons = (st.cons + 1) % 3;
        var ball = byId('m3-fig-cball');
        var pts = [{ x: 46, y: 54 }, { x: 190, y: 162 }, { x: 334, y: 54 }];
        if (ball) { ball.setAttribute('cx', pts[st.cons].x); ball.setAttribute('cy', pts[st.cons].y); }
        var info = [
          { l: '1. Em A: $v_A = 0$, $E_m = mgh_0$', i: 'Topo A (1/3)' },
          { l: '2. Em B (fundo): $E_{pg} = 0$, $v_B = \\sqrt{2gh_0}$', i: 'Fundo B (2/3)' },
          { l: '3. Em C (oposto): recupera exatamente $h = h_0$!', i: 'Topo C (3/3)' }
        ];
        byId('ltx-m3-cons').innerHTML = info[st.cons].l;
        byId('ind-m3-cons').textContent = info[st.cons].i;
        rM(byId('ltx-m3-cons'));
      },
      'm3-diss': function () {
        st.diss = (st.diss + 1) % 3;
        var ball = byId('m3-fig-dball');
        var emBar = byId('m3-fig-em-rest');
        var ethBar = byId('m3-fig-eth-bar');
        var pts = [{ x: 48, y: 50 }, { x: 202, y: 146 }, { x: 298, y: 90 }];
        if (ball) { ball.setAttribute('cx', pts[st.diss].x); ball.setAttribute('cy', pts[st.diss].y); }
        var emW = st.diss === 0 ? 276 : (st.diss === 1 ? 210 : 176);
        var ethW = 276 - emW;
        if (emBar) emBar.setAttribute('width', emW);
        if (ethBar) { ethBar.setAttribute('x', 64 + emW); ethBar.setAttribute('width', ethW); }
        var info = [
          { l: '1. Partida em $h_0$: $E_{\\text{térm}} = 0$, $E_m = mgh_0$', i: 'Partida (1/3)' },
          { l: '2. Passando no trecho áspero: atrito gera calor ($W_{\\text{at}} < 0$)', i: 'Atrito (2/3)' },
          { l: '3. Sobe apenas até $h_f < h_0$: $mgh_0 = mgh_f + E_{\\text{térm}}$', i: 'Final (3/3)' }
        ];
        byId('ltx-m3-diss').innerHTML = info[st.diss].l;
        byId('ind-m3-diss').textContent = info[st.diss].i;
        rM(byId('ltx-m3-diss'));
      },
      'm3-matriz': function () {
        st.matriz = (st.matriz + 1) % 3;
        stepG('m3-matriz', st.matriz, false);
        var info = [
          { l: '1. Brasil destaca-se em renováveis (~88% da matriz elétrica)', i: 'Matriz (1/3)' },
          { l: '2. Eficiência: motor elétrico (~88%) supera combustão (~30%)', i: 'Eficiência (2/3)' },
          { l: '3. ODS 7 & 13: eficiência + renováveis + armazenamento', i: 'ODS 7/13 (3/3)' }
        ];
        byId('ltx-m3-matriz').innerHTML = info[st.matriz].l;
        byId('ind-m3-matriz').textContent = info[st.matriz].i;
        rM(byId('ltx-m3-matriz'));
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
  var EXDES_M3 = {
    'm3-t1': [
      { ex: 'Corpo de $2\\,\\text{kg}$ a $h=5\\,\\text{m}$ e $v=4\\,\\text{m/s}$ ($g=10$): $E_m = 100 + 16 = 116\\,\\text{J}$.', ch: 'Se ele está no nível $h=0$ a $10\\,\\text{m/s}$, qual é $E_m$?', re: '$E_{pg}=0$, logo $E_m = \\frac{1}{2}\\cdot 2\\cdot 100 = \\mathbf{100\\,\\text{J}}$.' },
      { ex: 'Mola de $k=200\\,\\text{N/m}$ comprimida em $0{,}20\\,\\text{m}$: $E_{pel} = 4\\,\\text{J}$.', ch: 'Um bloco de $2\\,\\text{kg}$ a $3\\,\\text{m/s}$ preso a ela soma quanto de $E_m$?', re: '$E_c = 9\\,\\text{J} \\implies E_m = 9 + 4 = \\mathbf{13\\,\\text{J}}$.' },
      { ex: 'Escolhendo o piso como $h=0$, um porão a $2\\,\\text{m}$ abaixo tem $E_{pg} = -mg(2)$.', ch: 'A energia cinética $E_c$ pode ser negativa?', re: '<strong>Nunca!</strong> Pois $m > 0$ e $v^2 \\ge 0$ sempre.' },
      { ex: 'Se $E_m = 80\\,\\text{J}$ e $E_{pg} = 30\\,\\text{J}$ (sem mola), então $E_c = 50\\,\\text{J}$.', ch: 'E se o corpo subir até $E_{pg} = 80\\,\\text{J}$?', re: '$E_c = 0$: o corpo atinge a <strong>altura máxima</strong> e para momentaneamente.' },
      { ex: 'Todas as parcelas de $E_m$ têm unidade $\\text{kg}\\cdot\\text{m}^2/\\text{s}^2 = \\text{J}$.', ch: 'Podemos somar $E_{pg}$ em kJ com $E_c$ em J diretamente?', re: '<strong>Não!</strong> Converta tudo para $\\text{J}$ (ou tudo para $\\text{kJ}$) antes.' }
    ],
    'm3-t2': [
      { ex: 'Queda livre sem ar de $h=5\\,\\text{m}$ ($g=10$): $v = \\sqrt{2\\cdot 10\\cdot 5} = 10\\,\\text{m/s}$.', ch: 'De que altura precisa cair para chegar ao solo a $20\\,\\text{m/s}$?', re: '$h = v^2/(2g) = 400/20 = \\mathbf{20\\,\\text{m}}$ (4× mais alto!).' },
      { ex: 'Na montanha-russa ideal, uma esfera de $1\\,\\text{kg}$ e outra de $10\\,\\text{kg}$ chegam em baixo com a mesma velocidade.', ch: 'Por que a massa não altera $v$ no sistema conservativo?', re: 'Porque tanto $E_{pg} = mgh$ quanto $E_c = \\frac{1}{2}mv^2$ são proporcionais a $m$, que cancela!' },
      { ex: 'Um bloco cai de $h=0{,}8\\,\\text{m}$ sobre uma mola ($k=400\\,\\text{N/m}$, $m=2\\,\\text{kg}$, $g=10$): $E_m = 16\\,\\text{J}$.', ch: 'Desprezando a variação extra de altura na compressão, quanto comprime aproximadamente?', re: '$\\frac{1}{2}\\cdot 400\\cdot x^2 = 16 \\implies x^2 = 0{,}08 \\implies x \\approx \\mathbf{0{,}28\\,\\text{m}}$.' },
      { ex: 'No ponto mais baixo de um pêndulo ($\\theta=0^\\circ$), $E_c$ é máxima e $E_{pg}$ é mínima.', ch: 'O que acontece quando o pêndulo passa pela extremidade ($\\theta = \\pm\\theta_0$)?', re: '$v = 0 \\implies E_c = 0$ e $E_{pg}$ é máxima (inversão de sentido).' },
      { ex: 'Uma pedra lançada para cima com $v_0 = 10\\,\\text{m/s}$ atinge $h_{\\max} = 5\\,\\text{m}$ (sem ar).', ch: 'Se for lançada em ângulo de $45^\\circ$ com a mesma rapidez $10\\,\\text{m/s}$, chega a $5\\,\\text{m}$?', re: '<strong>Não!</strong> No ponto mais alto ainda sobra $v_x \\ne 0$ ($E_c > 0$), logo $h_{\\max} < 5\\,\\text{m}$.' }
    ],
    'm3-t3': [
      { ex: 'Esfera de $2\\,\\text{kg}$ desce de $h=5\\,\\text{m}$ ($100\\,\\text{J}$) e chega à base com $E_c = 64\\,\\text{J}$.', ch: 'Quanta energia mecânica foi dissipada pelo atrito?', re: '$E_{\\text{térm}} = 100 - 64 = \\mathbf{36\\,\\text{J}}$ ($W_{\\text{at}} = -36\\,\\text{J}$).' },
      { ex: 'Carrinho a $10\\,\\text{m/s}$ desliza com $\\mu_c = 0{,}25$ no plano ($g=10$): $d = v^2/(2\\mu_c g) = 20\\,\\text{m}$.', ch: 'Se dobrarmos $\\mu_c$ para $0{,}50$, qual será a nova distância de parada?', re: 'Cai pela metade: $d = \\mathbf{10\\,\\text{m}}$.' },
      { ex: 'O paraquedista em velocidade terminal cai com $E_c$ constante enquanto $E_{pg}$ diminui.', ch: 'Para onde está indo a energia potencial gravitacional perdida?', re: 'Converte-se integralmente em <strong>energia térmica</strong> no ar e no paraquedas ($W_{\\text{arrasto}}$).' },
      { ex: 'Com atrito, a altura de retorno numa rampa em U é sempre menor que a inicial ($h_f < h_0$).', ch: 'A diferença $mg(h_0 - h_f)$ equivale a qual grandeza?', re: 'Exatamente à energia dissipada $|W_{\\text{at}}|$ ao longo do trajeto!' },
      { ex: 'Frenagem regenerativa em carros elétricos recupera parte de $E_c$ recarregando a bateria.', ch: 'Por que ela é mais sustentável que o freio a disco comum?', re: 'Porque o freio a disco transforma $E_c$ em calor perdido, enquanto a regeneração reaproveita a energia!' }
    ],
    'm3-t4': [
      { ex: 'A matriz elétrica brasileira tem cerca de $85\\%$–$89\\%$ de participação renovável.', ch: 'Qual é a diferença entre matriz <em>elétrica</em> e matriz <em>energética</em>?', re: 'A elétrica cobre só eletricidade; a energética soma também combustíveis de transporte e indústria.' },
      { ex: 'Uma lâmpada LED de $10\\,\\text{W}$ ilumina tanto quanto uma incandescente de $60\\,\\text{W}$.', ch: 'Em $100\\,\\text{h}$ de uso, quantos kWh a LED economiza?', re: '$(0{,}06 - 0{,}01)\\,\\text{kW} \\times 100\\,\\text{h} = \\mathbf{5{,}0\\,\\text{kWh}}$!' },
      { ex: 'Em um carro a combustão, apenas ~$30\\%$ da energia da gasolina move as rodas.', ch: 'Para onde vão os outros ~$70\\%$?', re: 'Dissipam-se principalmente como <strong>calor</strong> no motor, escapamento, radiador e atrito.' },
      { ex: 'Usinas hidrelétricas reversíveis bombeiam água para cima em horários de sobra de sol/vento.', ch: 'Qual forma de energia fica armazenada no reservatório elevado?', re: '<strong>Energia potencial gravitacional</strong> ($E_{pg} = mgh$), pronta para voltar a girar turbinas.' },
      { ex: 'O ODS 7 busca energia limpa e acessível; o ODS 13 combate as mudanças climáticas.', ch: 'Por que aumentar a eficiência energética ajuda mesmo quem ainda usa fontes fósseis?', re: 'Porque reduz a demanda primária total e, consequentemente, as emissões de $\\text{CO}_2$!' }
    ]
  };

  /* ==================== GUIAS "ⓘ SOBRE" ==================== */
  var GUIAS_M3 = {
    pista: {
      titulo: 'Pista Conservativa vs. Dissipativa',
      subtitulo: 'Compare em tempo real o movimento com μ = 0 e com atrito cinético',
      conceitos: [
        '<strong>Conservativo:</strong> $E_c + E_{pg} = E_{m,0}$ (constante).',
        '<strong>Dissipativo:</strong> $E_c + E_{pg} + E_{\\text{térm}} = E_{\\text{total}}$ (energia sempre conservada, mas $E_m$ cai!).'
      ],
      passos: [
        { titulo: 'Compare pista ideal e com atrito', subitens: ['Alterne entre <em>Sem atrito</em> e <em>Com atrito</em> na barra superior.'] },
        { titulo: 'Monitore a conservação e a perda térmica', subitens: ['Observe a barra vermelha de energia térmica crescer conforme a esfera perde altura máxima.'] },
        { titulo: 'Calcule no modo <strong>Desafio</strong>', subitens: ['Sem atrito, determine $v_{\\max} = \\sqrt{2gh_0}$ no ponto mais baixo e valide.'] }
      ],
      interacoes: [
        { nome: 'Barras empilhadas ao vivo', desc: 'Mostram instantaneamente $E_c$, $E_{pg}$, $E_{\\text{térm}}$ e $E_{\\text{total}}$.' }
      ],
      dica: 'Aumente $\\mu_c$ para $0{,}20$ e veja a bolinha perder energia até parar no vale!'
    },
    mola_bloco: {
      titulo: 'Lançamento por Mola em Rampa com Atrito',
      subtitulo: 'Da energia potencial elástica à altura máxima h_max com perdas térmicas',
      conceitos: [
        '<strong>Balanço completo:</strong> $\\frac{1}{2}kx^2 = mgh_{\\max} + \\mu_c mg\\cos\\theta\\cdot s$, onde $s = h_{\\max}/\\sin\\theta$.',
        '<strong>Fórmula direta:</strong> $h_{\\max} = \\dfrac{kx^2}{2mg(1 + \\mu_c\\cot\\theta)}$.'
      ],
      passos: [
        { titulo: 'Carregue uma configuração de lançamento', subitens: ['Clique em <em>Ideal</em>, <em>Com Atrito</em>, <em>Mola Forte</em> ou <em>Rampa 45°</em> e dispare o bloco.'] },
        { titulo: 'Avalie o rendimento energético', subitens: ['Compare a razão $\\eta = E_{pg}/E_{p,el}$ entre os casos conservativo e dissipativo.'] }
      ],
      interacoes: [
        { nome: 'Animação em 2 fases', desc: 'Descompressão da mola seguida pela subida freada na rampa.' }
      ],
      dica: 'Com $\\mu_c = 0$, o ângulo $\\theta$ não altera $h_{\\max}$; com atrito, rampas mais suaves dissipam <strong>mais</strong> energia!'
    },
    pendulo: {
      titulo: 'Pêndulo Simples & Troca E_c ↔ E_pg',
      subtitulo: 'Oscilação não linear exata com opção de amortecimento pelo ar',
      conceitos: [
        '<strong>Altura inicial:</strong> $h_0 = L(1 - \\cos\\theta_0)$.',
        '<strong>Velocidade máxima (base):</strong> $v_{\\max} = \\sqrt{2gh_0}$ (sem ar).'
      ],
      passos: [
        { titulo: 'Inicie a oscilação do pêndulo', subitens: ['Pressione <strong>▶ Oscilar</strong> acompanhando a troca contínua entre $E_c$ e $E_{pg}$.'] },
        { titulo: 'Ative o amortecimento', subitens: ['Marque <em>Com ar (amortecido)</em> para ver a amplitude decair enquanto $E_{\\text{térm}}$ sobe.'] }
      ],
      interacoes: [
        { nome: 'Integração numérica (RK2)', desc: 'Física precisa mesmo para grandes ângulos como $80^\\circ$!' }
      ],
      dica: 'Compare $h_0$ em $\\theta_0 = 60^\\circ$: como $\\cos 60^\\circ = 0{,}5$, a altura vale exatamente $L/2$!'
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

  /* ==================== BANCADA 1: PISTA CONSERVATIVA / DISSIPATIVA ==================== */
  function initLabPista() {
    var cv = byId('cv-m3-pista');
    if (!cv) return;
    var sH = byId('m3p-h'), sM = byId('m3p-m'), sMu = byId('m3p-mu');
    var btnPlay = byId('btn-m3p-play'), btnReset = byId('btn-m3p-reset'), btnExp = byId('btn-m3p-exp');
    var desafioBox = byId('m3p-desafio-box'), desafioTxt = byId('m3p-desafio-txt'), chuteIn = byId('m3p-chute'), feedbackEl = byId('m3p-feedback');

    var modo = 'explorar', revelar = false, playing = false, raf = null, lastTs = 0;
    var g = 10;
    // Posição adimensional s em [-1, 1]; perfil y(s) = h0 * s^2 (parábola em U suave)
    var sPos = -1, vS = 0, eTherm = 0, fricMode = 'off';

    function yOf(u, h0) { return h0 * u * u; }
    function resetState() {
      sPos = -1; vS = 0; eTherm = 0;
    }

    function stepPhysics(dt) {
      var h0 = parseFloat(sH.value), m = parseFloat(sM.value), mu = parseFloat(sMu.value);
      var xScale = 6.0; // meia largura em metros
      var dyds = 2 * h0 * sPos;
      var dsLen = Math.hypot(xScale, dyds);
      var sinTh = dyds / dsLen;
      var cosTh = xScale / dsLen;
      var aTang = -g * sinTh;
      if (Math.abs(vS) > 0.002 && mu > 0) {
        var dir = vS > 0 ? 1 : -1;
        aTang -= dir * mu * g * cosTh;
      } else if (mu > 0 && Math.abs(g * sinTh) <= mu * g * cosTh) {
        aTang = 0; vS = 0;
      }
      var vOld = vS;
      vS += aTang * dt;
      var dsReal = vS * dt;
      var du = dsReal / dsLen;
      sPos += du;
      if (sPos > 1.02) { sPos = 1.02; vS = -Math.abs(vS) * 0.9; }
      if (sPos < -1.02) { sPos = -1.02; vS = Math.abs(vS) * 0.9; }
      if (mu > 0) {
        eTherm += mu * m * g * cosTh * Math.abs(dsReal);
      }
      var eTot = m * g * h0;
      var ePot = m * g * yOf(sPos, h0);
      if (eTherm > eTot - ePot) eTherm = Math.max(0, eTot - ePot);
      // Sincroniza velocidade exata com energia mecânica disponível
      var ec = Math.max(0, eTot - ePot - eTherm);
      if (ec === 0 && Math.abs(sPos) < 0.06 && mu > 0) { vS = 0; }
      else if (vOld !== 0 || Math.abs(aTang) > 0) {
        var sign = vS >= 0 ? 1 : -1;
        vS = sign * Math.sqrt((2 * ec) / m);
      }
    }

    function desenhar() {
      var h0 = parseFloat(sH.value), m = parseFloat(sM.value), mu = parseFloat(sMu.value);
      var eTot = m * g * h0;
      var hCur = yOf(sPos, h0);
      var ePot = Math.min(eTot, m * g * hCur);
      var ec = Math.max(0, eTot - ePot - eTherm);
      var vCur = Math.sqrt((2 * ec) / m);
      var vMaxTeor = Math.sqrt(2 * g * h0);
      var esconder = (modo === 'desafio' && !revelar);

      byId('m3p-h-lbl').textContent = fmt(h0, 1) + ' m';
      byId('m3p-m-lbl').textContent = fmt(m, 1) + ' kg';
      byId('m3p-mu-lbl').textContent = fmt(mu, 2);

      byId('m3p-out-ec').textContent = esconder ? '?' : (fmt(ec, 1) + ' J');
      byId('m3p-out-ep').textContent = fmt(ePot, 1) + ' J';
      byId('m3p-out-eth').textContent = fmt(eTherm, 1) + ' J';
      byId('m3p-out-etot').textContent = fmt(eTot, 1) + ' J';
      byId('m3p-out-v').textContent = esconder ? '?' : (fmt(vCur, 2) + ' m/s');

      var c = setupHiDPI(cv), ctx = c.ctx, w = c.w, h = c.h;
      ctx.fillStyle = COR.bg; ctx.fillRect(0, 0, w, h);

      var splitX = Math.max(360, Math.round(w * 0.64));
      var pxL = 42, pxR = splitX - 24, pxMid = (pxL + pxR) / 2, halfW = (pxR - pxL) / 2;
      var pyBot = h - 66, pyTop = 64, trackH = pyBot - pyTop;
      var scaleH = trackH * (h0 / 14);
      var yTopCur = pyBot - scaleH;

      // Grade horizontal
      ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(pxL, yTopCur); ctx.lineTo(pxR, yTopCur); ctx.stroke(); ctx.restore();
      ctx.strokeStyle = COR.grid; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(pxL, pyBot); ctx.lineTo(pxR, pyBot); ctx.stroke();

      ctx.fillStyle = COR.muted; ctx.font = '700 10.5px -apple-system, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText('h₀ = ' + fmt(h0, 1) + ' m', pxL, yTopCur - 10);
      ctx.fillText('h = 0 m', pxL, pyBot + 18);

      // Pista em U
      ctx.strokeStyle = mu > 0 ? '#7F1D1D' : COR.pri;
      ctx.lineWidth = 5; ctx.lineCap = 'round';
      ctx.beginPath();
      for (var i = 0; i <= 80; i++) {
        var u = -1 + (2 * i) / 80;
        var xx = pxMid + u * halfW;
        var yy = pyBot - (yOf(u, h0) / h0) * scaleH;
        if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
      }
      ctx.stroke();

      // Bolinha
      var bx = pxMid + sPos * halfW;
      var by = pyBot - (hCur / h0) * scaleH;
      ctx.fillStyle = COR.amber; ctx.strokeStyle = '#92400E'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(bx, by - 9, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      ctx.fillStyle = COR.text; ctx.font = '800 11.5px -apple-system, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(mu === 0 ? 'Sistema Conservativo (μ = 0)' : ('Sistema Dissipativo (μ = ' + fmt(mu, 2) + ')'), pxMid, h - 22);

      // Barras verticais de energia à direita
      var panelX = splitX + 12, panelW = w - panelX - 24;
      ctx.fillStyle = '#F8FAFC'; ctx.strokeStyle = '#E2E8F0'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.roundRect(panelX, 34, panelW, h - 68, 12); ctx.fill(); ctx.stroke();

      ctx.fillStyle = COR.text; ctx.font = '800 12px -apple-system, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('Energia (J)', panelX + panelW / 2, 58);

      var bAreaTop = 82, bAreaBot = h - 78, bMaxH = bAreaBot - bAreaTop;
      var cols = [
        { lbl: 'E_c', val: esconder ? 0 : ec, cor: COR.green },
        { lbl: 'E_pg', val: ePot, cor: COR.pri },
        { lbl: 'Térm', val: eTherm, cor: COR.red },
        { lbl: 'Total', val: eTot, cor: COR.amber }
      ];
      var colW = Math.min(34, Math.floor((panelW - 44) / 4));
      var gap = (panelW - colW * 4) / 5;
      cols.forEach(function (col, idx) {
        var cx = panelX + gap + idx * (colW + gap);
        var bh = eTot > 0 ? Math.max(0, (col.val / eTot) * bMaxH) : 0;
        ctx.fillStyle = '#E2E8F0'; ctx.beginPath(); ctx.roundRect(cx, bAreaTop, colW, bMaxH, 5); ctx.fill();
        if (bh > 1) {
          ctx.fillStyle = col.cor; ctx.beginPath(); ctx.roundRect(cx, bAreaBot - bh, colW, bh, 5); ctx.fill();
        }
        ctx.fillStyle = COR.text; ctx.font = '800 10.5px -apple-system, sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(col.lbl, cx + colW / 2, bAreaBot + 16);
        ctx.fillStyle = col.cor; ctx.font = '700 10px -apple-system, sans-serif';
        ctx.fillText((esconder && col.lbl === 'E_c') ? '?' : fmt(col.val, 0), cx + colW / 2, bAreaTop - 8);
      });

      if (esconder) {
        ctx.fillStyle = COR.amber; ctx.font = '700 10.5px -apple-system, sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('Calcule v_max = √(2·g·h₀)', panelX + panelW / 2, h - 46);
      } else {
        ctx.fillStyle = COR.muted; ctx.font = '700 10px -apple-system, sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('v_max ideal = ' + fmt(vMaxTeor, 2) + ' m/s', panelX + panelW / 2, h - 46);
      }

      if (window.CFIS && window.CFIS.desenharMarcaDagua) window.CFIS.desenharMarcaDagua(ctx, w, h);
    }

    function tick(ts) {
      if (!playing) return;
      if (document.hidden) { lastTs = ts; raf = requestAnimationFrame(tick); return; }
      if (!lastTs) lastTs = ts;
      var dt = Math.min(0.03, (ts - lastTs) / 1000); lastTs = ts;
      for (var k = 0; k < 4; k++) stepPhysics(dt / 4);
      desenhar();
      raf = requestAnimationFrame(tick);
    }
    function parar() { playing = false; if (raf) cancelAnimationFrame(raf); btnPlay.textContent = '▶ Soltar Esfera'; }

    function novoDesafio() {
      parar(); revelar = false; chuteIn.value = ''; feedbackEl.textContent = '';
      var h0 = [2, 3.2, 5, 7.2, 8, 12.8][Math.floor(Math.random() * 6)];
      sH.value = h0; sMu.value = 0; fricMode = 'off'; resetState();
      document.querySelectorAll('[data-m3p-fric]').forEach(function (x) { x.classList.toggle('ativo', x.getAttribute('data-m3p-fric') === 'off'); });
      desafioTxt.innerHTML = 'Pista sem atrito, $h_0=' + fmt(h0, 1) + '\\,\\text{m}$, $g=10\\,\\text{m/s}^2$. Calcule $v_{\\max}$ na base (m/s):';
      rM(desafioTxt);
      desenhar();
    }

    document.querySelectorAll('[data-m3p-fric]').forEach(function (b) {
      b.addEventListener('click', function () {
        fricMode = b.getAttribute('data-m3p-fric');
        document.querySelectorAll('[data-m3p-fric]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        sMu.value = fricMode === 'on' ? 0.12 : 0;
        resetState(); desenhar();
      });
    });

    btnPlay.addEventListener('click', function () {
      if (playing) { parar(); return; }
      playing = true; lastTs = 0; btnPlay.textContent = '⏸ Pausar'; raf = requestAnimationFrame(tick);
    });
    btnReset.addEventListener('click', function () { parar(); resetState(); desenhar(); });
    btnExp.addEventListener('click', function () { exportarPNG(cv, 'cfis2-m3-pista-energia'); });
    [sH, sM, sMu].forEach(function (el) {
      el.addEventListener('input', function () {
        if (el === sMu) {
          var on = parseFloat(sMu.value) > 0;
          document.querySelectorAll('[data-m3p-fric]').forEach(function (x) { x.classList.toggle('ativo', (x.getAttribute('data-m3p-fric') === 'on') === on); });
        }
        resetState(); desenhar();
      });
    });

    document.querySelectorAll('[data-m3p-mode]').forEach(function (b) {
      b.addEventListener('click', function () {
        modo = b.getAttribute('data-m3p-mode');
        document.querySelectorAll('[data-m3p-mode]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        desafioBox.style.display = modo === 'desafio' ? '' : 'none';
        if (modo === 'desafio') novoDesafio(); else { revelar = true; desenhar(); }
      });
    });
    byId('btn-m3p-novo').addEventListener('click', novoDesafio);
    byId('btn-m3p-check').addEventListener('click', function () {
      var val = parseFloat(chuteIn.value), h0 = parseFloat(sH.value);
      var ans = Math.sqrt(2 * g * h0);
      if (!isFinite(val)) { feedbackEl.textContent = 'Digite um valor em m/s.'; feedbackEl.style.color = COR.red; return; }
      revelar = true;
      var ok = Math.abs(val - ans) <= Math.max(0.2, ans * 0.03);
      feedbackEl.style.color = ok ? COR.green : COR.red;
      feedbackEl.textContent = (ok ? '✓ Perfeito! ' : 'Quase! ') + 'v_max = √(2×10×' + fmt(h0, 1) + ') = ' + fmt(ans, 2) + ' m/s.';
      desenhar();
    });

    window.addEventListener('resize', desenhar);
    desenhar();
  }

  /* ==================== BANCADA 2: MOLA + RAMPA COM ATRITO ==================== */
  function initLabMolaBloco() {
    var cv = byId('cv-m3-molabloco');
    if (!cv) return;
    var sK = byId('m3m-k'), sX = byId('m3m-x'), sM = byId('m3m-m'), sTh = byId('m3m-th'), sMu = byId('m3m-mu');
    var btnPlay = byId('btn-m3m-play'), btnReset = byId('btn-m3m-reset'), btnExp = byId('btn-m3m-exp');
    var desafioBox = byId('m3m-desafio-box'), desafioTxt = byId('m3m-desafio-txt'), chuteIn = byId('m3m-chute'), feedbackEl = byId('m3m-feedback');
    var modo = 'explorar', prog = 0, playing = false, raf = null, lastTs = 0, revelar = false, g = 10;

    function getP() {
      var k = parseFloat(sK.value), x = parseFloat(sX.value), m = parseFloat(sM.value);
      var deg = parseFloat(sTh.value), mu = parseFloat(sMu.value);
      var rad = deg * Math.PI / 180;
      var ep0 = 0.5 * k * x * x;
      var denom = m * g * (1 + mu * (Math.cos(rad) / Math.sin(rad)));
      var hMax = ep0 / denom;
      var sMax = hMax / Math.sin(rad);
      var epg = m * g * hMax;
      var diss = Math.max(0, ep0 - epg);
      var eta = ep0 > 0 ? (epg / ep0) * 100 : 100;
      return { k: k, x: x, m: m, deg: deg, rad: rad, mu: mu, ep0: ep0, hMax: hMax, sMax: sMax, epg: epg, diss: diss, eta: eta };
    }

    function desenhar() {
      var p = getP();
      var esconder = (modo === 'desafio' && !revelar);
      byId('m3m-k-lbl').textContent = fmt(p.k, 0) + ' N/m';
      byId('m3m-x-lbl').textContent = fmt(p.x, 2) + ' m';
      byId('m3m-m-lbl').textContent = fmt(p.m, 1) + ' kg';
      byId('m3m-th-lbl').textContent = fmt(p.deg, 0) + '°';
      byId('m3m-mu-lbl').textContent = fmt(p.mu, 2);

      byId('m3m-out-ep0').textContent = fmt(p.ep0, 1) + ' J';
      byId('m3m-out-hmax').textContent = esconder ? '?' : (fmt(p.hMax, 2) + ' m');
      byId('m3m-out-s').textContent = esconder ? '?' : (fmt(p.sMax, 2) + ' m');
      byId('m3m-out-diss').textContent = esconder ? '?' : (fmt(p.diss, 1) + ' J');
      byId('m3m-out-eta').textContent = esconder ? '?' : (fmt(p.eta, 1) + '%');

      var c = setupHiDPI(cv), ctx = c.ctx, w = c.w, h = c.h;
      ctx.fillStyle = COR.bg; ctx.fillRect(0, 0, w, h);

      var floorY = h - 98, wallX = 48, baseX = 210;
      var rampMaxL = Math.min(w - baseX - 60, 340);
      var rTopX = baseX + rampMaxL * Math.cos(p.rad);
      var rTopY = floorY - rampMaxL * Math.sin(p.rad);
      var maxYAllow = 54;
      if (rTopY < maxYAllow) {
        var scale = (floorY - maxYAllow) / (floorY - rTopY);
        rampMaxL *= scale;
        rTopX = baseX + rampMaxL * Math.cos(p.rad);
        rTopY = maxYAllow;
      }

      // Parede + piso + rampa
      ctx.fillStyle = '#CBD5E1'; ctx.strokeStyle = COR.axis; ctx.lineWidth = 2;
      ctx.fillRect(wallX - 12, floorY - 72, 12, 72);
      ctx.strokeRect(wallX - 12, floorY - 72, 12, 72);
      ctx.beginPath(); ctx.moveTo(wallX - 12, floorY); ctx.lineTo(baseX, floorY); ctx.lineTo(rTopX, rTopY); ctx.stroke();
      // Triângulo da rampa preenchido
      ctx.fillStyle = '#F1F5F9';
      ctx.beginPath(); ctx.moveTo(baseX, floorY); ctx.lineTo(rTopX, rTopY); ctx.lineTo(rTopX, floorY); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = COR.axis; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(baseX, floorY); ctx.lineTo(rTopX, rTopY); ctx.lineTo(rTopX, floorY); ctx.lineTo(baseX, floorY); ctx.stroke();

      // Animação 2 fases: 0..0.28 mola empurra; 0.28..1 sobe a rampa
      var pxPerM = rampMaxL / Math.max(4.5, p.sMax * 1.15);
      var spEnd = baseX - 58;
      var bx, by, rot = 0;
      if (prog < 0.28) {
        var f = prog / 0.28;
        var compPx = (p.x / 0.6) * 62 * (1 - f);
        spEnd = (baseX - 58) - compPx;
        bx = spEnd + 18;
        by = floorY - 18;
      } else {
        var f2 = (prog - 0.28) / 0.72;
        var eased = 1 - Math.pow(1 - f2, 2);
        var distPx = Math.min(rampMaxL - 22, p.sMax * pxPerM) * eased;
        bx = baseX + distPx * Math.cos(p.rad) - 18 * Math.sin(p.rad);
        by = floorY - distPx * Math.sin(p.rad) - 18 * Math.cos(p.rad);
        rot = -p.rad;
      }
      desenharMolaCanvas(ctx, wallX, floorY - 18, spEnd, 7, 11, COR.pri);

      // Bloco
      ctx.save(); ctx.translate(bx, by); ctx.rotate(rot);
      ctx.fillStyle = '#EEF2F9'; ctx.strokeStyle = COR.pri; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.roundRect(-18, -18, 36, 36, 5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = COR.pri; ctx.font = '800 10px -apple-system, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('m', 0, 0);
      ctx.restore();

      // Cota h_max se prog > 0.3 e não escondido
      if (!esconder) {
        var targetPx = Math.min(rampMaxL - 22, p.sMax * pxPerM);
        var tx = baseX + targetPx * Math.cos(p.rad);
        var ty = floorY - targetPx * Math.sin(p.rad);
        ctx.save(); ctx.setLineDash([4, 3]); ctx.strokeStyle = COR.green; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(tx, floorY); ctx.stroke(); ctx.restore();
        ctx.fillStyle = COR.green; ctx.font = '800 11px -apple-system, sans-serif'; ctx.textAlign = 'left';
        ctx.fillText('h_max = ' + fmt(p.hMax, 2) + ' m', tx + 6, (ty + floorY) / 2);
      }

      // Barras inferiores de conversão
      var barX = 48, barW = w - 96, barY = h - 54;
      ctx.fillStyle = '#F8FAFC'; ctx.strokeStyle = '#E2E8F0'; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.roundRect(barX - 12, barY - 22, barW + 24, 54, 10); ctx.fill(); ctx.stroke();
      var fEpg = esconder ? 0 : (p.ep0 > 0 ? p.epg / p.ep0 : 0);
      var fDiss = esconder ? 0 : (p.ep0 > 0 ? p.diss / p.ep0 : 0);
      ctx.fillStyle = COR.text; ctx.font = '800 11.5px -apple-system, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText('Conversão de E_p,el (' + fmt(p.ep0, 1) + ' J)  →  E_pg + Calor:', barX, barY - 6);
      ctx.textAlign = 'right'; ctx.fillStyle = COR.green;
      ctx.fillText(esconder ? '? %' : ('η = ' + fmt(p.eta, 1) + '%'), barX + barW, barY - 6);
      ctx.fillStyle = '#E2E8F0'; ctx.beginPath(); ctx.roundRect(barX, barY + 6, barW, 16, 6); ctx.fill();
      if (!esconder) {
        ctx.fillStyle = COR.green; ctx.fillRect(barX, barY + 6, barW * fEpg, 16);
        ctx.fillStyle = COR.red; ctx.fillRect(barX + barW * fEpg, barY + 6, barW * fDiss, 16);
      }

      if (window.CFIS && window.CFIS.desenharMarcaDagua) window.CFIS.desenharMarcaDagua(ctx, w, h);
    }

    function tick(ts) {
      if (!playing) return;
      if (document.hidden) { lastTs = ts; raf = requestAnimationFrame(tick); return; }
      if (!lastTs) lastTs = ts;
      var dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
      prog += dt * 0.48;
      if (prog >= 1) { prog = 1; playing = false; btnPlay.textContent = '▶ Disparar Bloco'; }
      desenhar();
      if (playing) raf = requestAnimationFrame(tick);
    }
    function parar() { playing = false; if (raf) cancelAnimationFrame(raf); btnPlay.textContent = '▶ Disparar Bloco'; }

    function novoDesafio() {
      parar(); revelar = false; chuteIn.value = ''; feedbackEl.textContent = '';
      var k = [400, 800, 1000][Math.floor(Math.random() * 3)];
      var x = [0.2, 0.4, 0.5][Math.floor(Math.random() * 3)];
      var m = [1, 2, 4][Math.floor(Math.random() * 3)];
      sK.value = k; sX.value = x; sM.value = m; sTh.value = 30; sMu.value = 0; prog = 0;
      desafioTxt.innerHTML = 'Sem atrito: $k=' + k + '\\,\\text{N/m}$, $x=' + fmt(x, 2) + '\\,\\text{m}$, $m=' + m + '\\,\\text{kg}$ ($g=10$). Calcule $h_{\\max}$ (m):';
      rM(desafioTxt);
      desenhar();
    }

    document.querySelectorAll('[data-m3m-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        parar(); prog = 0;
        var key = b.getAttribute('data-m3m-preset');
        if (key === 'ideal') { sK.value = 800; sX.value = 0.4; sM.value = 2; sTh.value = 30; sMu.value = 0; }
        else if (key === 'atrito') { sK.value = 800; sX.value = 0.4; sM.value = 2; sTh.value = 30; sMu.value = 0.25; }
        else if (key === 'forte') { sK.value = 1600; sX.value = 0.5; sM.value = 3; sTh.value = 35; sMu.value = 0.10; }
        else { sK.value = 1000; sX.value = 0.4; sM.value = 2; sTh.value = 45; sMu.value = 0.15; }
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
    btnExp.addEventListener('click', function () { exportarPNG(cv, 'cfis2-m3-mola-rampa'); });
    [sK, sX, sM, sTh, sMu].forEach(function (el) { el.addEventListener('input', function () { parar(); prog = 0; desenhar(); }); });

    document.querySelectorAll('[data-m3m-mode]').forEach(function (b) {
      b.addEventListener('click', function () {
        modo = b.getAttribute('data-m3m-mode');
        document.querySelectorAll('[data-m3m-mode]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        desafioBox.style.display = modo === 'desafio' ? '' : 'none';
        if (modo === 'desafio') novoDesafio(); else { revelar = true; desenhar(); }
      });
    });
    byId('btn-m3m-novo').addEventListener('click', novoDesafio);
    byId('btn-m3m-check').addEventListener('click', function () {
      var val = parseFloat(chuteIn.value), p = getP();
      if (!isFinite(val)) { feedbackEl.textContent = 'Digite um valor em metros.'; feedbackEl.style.color = COR.red; return; }
      revelar = true;
      var ok = Math.abs(val - p.hMax) <= Math.max(0.08, p.hMax * 0.04);
      feedbackEl.style.color = ok ? COR.green : COR.red;
      feedbackEl.textContent = (ok ? '✓ Correto! ' : 'Quase! ') + 'h_max = ' + fmt(p.hMax, 2) + ' m (E_p,el = ' + fmt(p.ep0, 1) + ' J).';
      desenhar();
    });

    window.addEventListener('resize', desenhar);
    desenhar();
  }

  /* ==================== BANCADA 3: PÊNDULO SIMPLES ==================== */
  function initLabPendulo() {
    var cv = byId('cv-m3-pendulo');
    if (!cv) return;
    var sL = byId('m3q-l'), sTh = byId('m3q-th'), sM = byId('m3q-m');
    var btnPlay = byId('btn-m3q-play'), btnReset = byId('btn-m3q-reset'), btnExp = byId('btn-m3q-exp');
    var desafioBox = byId('m3q-desafio-box'), desafioTxt = byId('m3q-desafio-txt'), chuteIn = byId('m3q-chute'), feedbackEl = byId('m3q-feedback');
    var modo = 'explorar', damp = false, playing = false, raf = null, lastTs = 0, revelar = false, g = 10;
    var th = 45 * Math.PI / 180, omega = 0;

    function resetP() {
      th = parseFloat(sTh.value) * Math.PI / 180;
      omega = 0;
    }

    function stepPend(dt) {
      var L = parseFloat(sL.value), gamma = damp ? 0.22 : 0;
      function acc(a, w) { return -(g / L) * Math.sin(a) - gamma * w; }
      // RK2
      var k1a = omega, k1w = acc(th, omega);
      var k2a = omega + 0.5 * dt * k1w;
      var k2w = acc(th + 0.5 * dt * k1a, k2a);
      th += dt * k2a;
      omega += dt * k2w;
    }

    function desenhar() {
      var L = parseFloat(sL.value), th0 = parseFloat(sTh.value) * Math.PI / 180, m = parseFloat(sM.value);
      var h0 = L * (1 - Math.cos(th0));
      var eTot = m * g * h0;
      var hCur = L * (1 - Math.cos(th));
      var ePot = Math.min(eTot, m * g * hCur);
      var vCur = Math.abs(omega * L);
      var ec = Math.min(eTot, 0.5 * m * vCur * vCur);
      var eDiss = Math.max(0, eTot - ec - ePot);
      var vMax = Math.sqrt(2 * g * h0);
      var esconder = (modo === 'desafio' && !revelar);

      byId('m3q-l-lbl').textContent = fmt(L, 1) + ' m';
      byId('m3q-th-lbl').textContent = fmt(parseFloat(sTh.value), 0) + '°';
      byId('m3q-m-lbl').textContent = fmt(m, 1) + ' kg';
      byId('m3q-out-h0').textContent = fmt(h0, 2) + ' m';
      byId('m3q-out-ec').textContent = esconder ? '?' : (fmt(ec, 1) + ' J');
      byId('m3q-out-ep').textContent = fmt(ePot, 1) + ' J';
      byId('m3q-out-vmax').textContent = esconder ? '?' : (fmt(vMax, 2) + ' m/s');

      var c = setupHiDPI(cv), ctx = c.ctx, w = c.w, h = c.h;
      ctx.fillStyle = COR.bg; ctx.fillRect(0, 0, w, h);

      var splitX = Math.max(350, Math.round(w * 0.60));
      var pivX = splitX / 2, pivY = 48;
      var lenPx = Math.min(240, 120 + (L / 4) * 120);
      var bobX = pivX + lenPx * Math.sin(th);
      var bobY = pivY + lenPx * Math.cos(th);

      // Suporte
      ctx.strokeStyle = COR.axis; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(pivX - 64, pivY); ctx.lineTo(pivX + 64, pivY); ctx.stroke();
      // Arco de trajetória
      ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(pivX, pivY, lenPx, Math.PI / 2 - th0, Math.PI / 2 + th0); ctx.stroke(); ctx.restore();
      // Vertical de referência
      ctx.save(); ctx.setLineDash([3, 3]); ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(pivX, pivY); ctx.lineTo(pivX, pivY + lenPx + 18); ctx.stroke(); ctx.restore();
      // Fio e esfera
      ctx.strokeStyle = COR.pri; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(pivX, pivY); ctx.lineTo(bobX, bobY); ctx.stroke();
      ctx.fillStyle = COR.amber; ctx.strokeStyle = '#92400E'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(bobX, bobY, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#FFFFFF'; ctx.font = '800 10px -apple-system, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('m', bobX, bobY);

      ctx.fillStyle = COR.muted; ctx.font = '700 11px -apple-system, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('θ = ' + fmt(th * 180 / Math.PI, 1) + '°   •   ' + (damp ? 'Com ar (amortecido)' : 'Vácuo (conservativo)'), pivX, h - 22);

      // Painel de barras à direita
      var panelX = splitX + 12, panelW = w - panelX - 24;
      ctx.fillStyle = '#F8FAFC'; ctx.strokeStyle = '#E2E8F0'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.roundRect(panelX, 34, panelW, h - 68, 12); ctx.fill(); ctx.stroke();
      ctx.fillStyle = COR.text; ctx.font = '800 12px -apple-system, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('Troca de Energia (J)', panelX + panelW / 2, 58);

      var bTop = 82, bBot = h - 78, bMax = bBot - bTop;
      var cols = [
        { lbl: 'E_c', val: esconder ? 0 : ec, cor: COR.green },
        { lbl: 'E_pg', val: ePot, cor: COR.pri },
        { lbl: 'Ar', val: eDiss, cor: COR.red }
      ];
      var colW = Math.min(42, Math.floor((panelW - 44) / 3));
      var gap = (panelW - colW * 3) / 4;
      cols.forEach(function (col, idx) {
        var cx = panelX + gap + idx * (colW + gap);
        var bh = eTot > 0 ? Math.max(0, (col.val / eTot) * bMax) : 0;
        ctx.fillStyle = '#E2E8F0'; ctx.beginPath(); ctx.roundRect(cx, bTop, colW, bMax, 5); ctx.fill();
        if (bh > 1) { ctx.fillStyle = col.cor; ctx.beginPath(); ctx.roundRect(cx, bBot - bh, colW, bh, 5); ctx.fill(); }
        ctx.fillStyle = COR.text; ctx.font = '800 11px -apple-system, sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(col.lbl, cx + colW / 2, bBot + 16);
        ctx.fillStyle = col.cor; ctx.font = '700 10px -apple-system, sans-serif';
        ctx.fillText((esconder && col.lbl === 'E_c') ? '?' : fmt(col.val, 1), cx + colW / 2, bTop - 8);
      });

      ctx.fillStyle = COR.muted; ctx.font = '700 10.5px -apple-system, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('E_tot = ' + fmt(eTot, 1) + ' J', panelX + panelW / 2, h - 46);

      if (window.CFIS && window.CFIS.desenharMarcaDagua) window.CFIS.desenharMarcaDagua(ctx, w, h);
    }

    function tick(ts) {
      if (!playing) return;
      if (document.hidden) { lastTs = ts; raf = requestAnimationFrame(tick); return; }
      if (!lastTs) lastTs = ts;
      var dt = Math.min(0.03, (ts - lastTs) / 1000); lastTs = ts;
      for (var k = 0; k < 4; k++) stepPend(dt / 4);
      desenhar();
      raf = requestAnimationFrame(tick);
    }
    function parar() { playing = false; if (raf) cancelAnimationFrame(raf); btnPlay.textContent = '▶ Oscilar'; }

    function novoDesafio() {
      parar(); revelar = false; chuteIn.value = ''; feedbackEl.textContent = '';
      var L = [1, 1.6, 2, 3.2, 4][Math.floor(Math.random() * 5)];
      var deg = [60][0];
      sL.value = L; sTh.value = deg; damp = false; resetP();
      document.querySelectorAll('[data-m3q-damp]').forEach(function (x) { x.classList.toggle('ativo', x.getAttribute('data-m3q-damp') === 'off'); });
      desafioTxt.innerHTML = 'Pêndulo no vácuo: $L=' + fmt(L, 1) + '\\,\\text{m}$, $\\theta_0=60^\\circ$ ($\\cos 60^\\circ = 0{,}5$), $g=10$. Calcule $v_{\\max}$ (m/s):';
      rM(desafioTxt);
      desenhar();
    }

    document.querySelectorAll('[data-m3q-damp]').forEach(function (b) {
      b.addEventListener('click', function () {
        damp = b.getAttribute('data-m3q-damp') === 'on';
        document.querySelectorAll('[data-m3q-damp]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        resetP(); desenhar();
      });
    });

    btnPlay.addEventListener('click', function () {
      if (playing) { parar(); return; }
      playing = true; lastTs = 0; btnPlay.textContent = '⏸ Pausar'; raf = requestAnimationFrame(tick);
    });
    btnReset.addEventListener('click', function () { parar(); resetP(); desenhar(); });
    btnExp.addEventListener('click', function () { exportarPNG(cv, 'cfis2-m3-pendulo-energia'); });
    [sL, sTh, sM].forEach(function (el) { el.addEventListener('input', function () { parar(); resetP(); desenhar(); }); });

    document.querySelectorAll('[data-m3q-mode]').forEach(function (b) {
      b.addEventListener('click', function () {
        modo = b.getAttribute('data-m3q-mode');
        document.querySelectorAll('[data-m3q-mode]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        desafioBox.style.display = modo === 'desafio' ? '' : 'none';
        if (modo === 'desafio') novoDesafio(); else { revelar = true; desenhar(); }
      });
    });
    byId('btn-m3q-novo').addEventListener('click', novoDesafio);
    byId('btn-m3q-check').addEventListener('click', function () {
      var val = parseFloat(chuteIn.value);
      var L = parseFloat(sL.value), th0 = parseFloat(sTh.value) * Math.PI / 180;
      var ans = Math.sqrt(2 * g * L * (1 - Math.cos(th0)));
      if (!isFinite(val)) { feedbackEl.textContent = 'Digite um valor em m/s.'; feedbackEl.style.color = COR.red; return; }
      revelar = true;
      var ok = Math.abs(val - ans) <= Math.max(0.18, ans * 0.03);
      feedbackEl.style.color = ok ? COR.green : COR.red;
      feedbackEl.textContent = (ok ? '✓ Excelente! ' : 'Quase! ') + 'h₀ = ' + fmt(L * (1 - Math.cos(th0)), 2) + ' m → v_max = ' + fmt(ans, 2) + ' m/s.';
      desenhar();
    });

    window.addEventListener('resize', desenhar);
    resetP();
    desenhar();
  }

  document.addEventListener('DOMContentLoaded', function () {
    initConceitoM3();
    if (window.CFIS && typeof window.CFIS.iniciarExemploDesafio === 'function') {
      window.CFIS.iniciarExemploDesafio(EXDES_M3);
    }
    document.querySelectorAll('[data-lab-guia]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-lab-guia');
        if (window.CFIS && typeof window.CFIS.abrirGuiaBancada === 'function' && GUIAS_M3[id]) {
          window.CFIS.abrirGuiaBancada(GUIAS_M3[id]);
        }
      });
    });
    initTabsLab();
    initLabPista();
    initLabMolaBloco();
    initLabPendulo();
  });
})();
