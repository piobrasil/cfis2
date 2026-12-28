/* =========================================================================
   CFIS II — Saiba Mais Detalhado dos Laboratórios • Módulo M0 (Revisão)
   Bancadas: vt, rampa, vet
   ========================================================================= */
window.CFIS_LAB_SAIBAMAIS = window.CFIS_LAB_SAIBAMAIS || {};

window.CFIS_LAB_SAIBAMAIS['M0:vt'] = {
  resumo: 'Antes de entrar em Trabalho e Energia, dominar a <strong>leitura gráfica de $v \\times t$</strong> é essencial: a inclinação mede a aceleração $a = \\Delta v/\\Delta t$ e a <strong>área com sinal</strong> fornece diretamente o deslocamento $\\Delta s$.',
  svg: '<svg viewBox="0 0 640 150" xmlns="http://www.w3.org/2000/svg" aria-label="Área com sinal sob o gráfico v por t">' +
    '<rect x="6" y="6" width="628" height="138" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<line x1="60" y1="82" x2="574" y2="82" stroke="#334155" stroke-width="2"/><polygon points="582,82 572,77 572,87" fill="#334155"/>' +
    '<line x1="60" y1="126" x2="60" y2="24" stroke="#334155" stroke-width="2"/><polygon points="60,18 55,27 65,27" fill="#334155"/>' +
    '<polygon points="60,82 60,34 320,82" fill="rgba(36,62,110,0.18)"/>' +
    '<polygon points="320,82 530,120 530,82" fill="rgba(185,28,28,0.18)"/>' +
    '<line x1="60" y1="34" x2="530" y2="120" stroke="#243E6E" stroke-width="3"/>' +
    '<text x="148" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="#243E6E">Área + (Δs₁ &gt; 0)</text>' +
    '<text x="456" y="101" text-anchor="middle" font-size="11" font-weight="800" fill="#B91C1C">Área − (Δs₂ &lt; 0)</text>' +
    '<text x="320" y="136" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">Δs = A₁ − A₂   •   Distância total: d = A₁ + A₂</text>' +
    '</svg>',
  svgLegenda: 'Regiões abaixo do eixo t representam recuo (deslocamento negativo), mas somam positivamente na distância percorrida.',
  teoria: [
    {
      titulo: 'Deslocamento vs. Distância pela Área',
      eq: '$$\\Delta s = \\int_{t_0}^{t_f} v(t)\\,dt = A_+ - A_- \\qquad d = A_+ + A_- \\qquad a = \\frac{\\Delta v}{\\Delta t}$$',
      html: 'Esta mesma ideia de <strong>área com sinal</strong> reaparecerá imediatamente em <strong>M1</strong> (trabalho $W = \\int F\\,dx$ como área sob $F \\times x$)!'
    }
  ],
  parametros: [
    { nome: 'Cenário / Velocidade / Aceleração', faixa: 'Controles do painel', efeito: 'Altera a reta $v(t)$, a pista sincronizada e o varrimento progressivo da área.' },
    { nome: 'Botão Iniciar / Reset', faixa: 'Animação em tempo real', efeito: 'Mostra o carrinho avançando ou recuando conforme a área muda de sinal.' }
  ],
  minucias: [
    { titulo: 'Inversão no cruzamento com zero', desc: 'Quando $v(t)$ cruza o eixo horizontal, a área passa a acumular com sinal negativo e o móvel inverte o sentido na pista.' },
    { titulo: 'Ponte com Trabalho', desc: 'Interpretar área sob curva aqui torna trivial calcular trabalho de força variável (molas e empuxo variável) em M1–M2.' }
  ],
  experimentos: [
    { titulo: 'Área total nula', desc: 'Ajuste $v_0 > 0$ e $a < 0$ de modo que a reta cruze zero exatamente na metade do intervalo: observe $\\Delta s = 0$, mas $d > 0$!' }
  ],
  errosComuns: [
    'Somar $A_1 + A_2$ quando o exercício pede <strong>deslocamento vetorial</strong> $\\Delta s$.',
    'Confundir inclinação da reta ($a$) com área sob a reta ($\\Delta s$).'
  ],
  conexao: 'Pré-requisito direto para o gráfico $F \\times x$ de <strong>Trabalho de Força Variável (M1)</strong>.'
};

window.CFIS_LAB_SAIBAMAIS['M0:rampa'] = {
  resumo: 'No plano inclinado, a decomposição do peso ($P_x = mg\\sin\\theta$, $N = P_y = mg\\cos\\theta$) e o atrito ($F_{at} \\le \\mu_e N$, $F_{at,c} = \\mu_c N$) determinam se o bloco fica parado ou escorrega — e qual força paralela realiza trabalho em M1–M3!',
  svg: '<svg viewBox="0 0 640 150" xmlns="http://www.w3.org/2000/svg" aria-label="Decomposição de forças na rampa">' +
    '<rect x="6" y="6" width="628" height="138" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<polygon points="78,128 338,128 338,34" fill="#E2E8F0" stroke="#334155" stroke-width="2.2"/>' +
    '<g transform="translate(226,75) rotate(-20)"><rect x="-24" y="-26" width="48" height="26" rx="4" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>' +
    '<line x1="0" y1="-26" x2="0" y2="-56" stroke="#0284C7" stroke-width="2.6"/><polygon points="0,-63 -5,-53 5,-53" fill="#0284C7"/>' +
    '<line x1="-24" y1="-13" x2="-56" y2="-13" stroke="#243E6E" stroke-width="2.6"/><polygon points="-63,-13 -53,-18 -53,-8" fill="#243E6E"/>' +
    '<line x1="24" y1="-6" x2="50" y2="-6" stroke="#B91C1C" stroke-width="2.4"/><polygon points="57,-6 47,-11 47,-1" fill="#B91C1C"/></g>' +
    '<text x="495" y="54" text-anchor="middle" font-size="11.5" font-weight="800" fill="#243E6E">Rampa: θ, μₑ e μc</text>' +
    '<text x="495" y="78" text-anchor="middle" font-size="11" font-family="monospace" fill="#243E6E">Pₓ = mg·sin θ</text>' +
    '<text x="495" y="98" text-anchor="middle" font-size="11" font-family="monospace" fill="#0284C7">N = mg·cos θ</text>' +
    '<text x="495" y="118" text-anchor="middle" font-size="11" font-family="monospace" fill="#15803D">Iminência: μₑ = tan θ</text>' +
    '</svg>',
  svgLegenda: 'A Normal é perpendicular ao plano; apenas Pₓ e o atrito atuam ao longo do deslocamento.',
  teoria: [
    {
      titulo: 'Dinâmica e Condição de Iminência',
      eq: '$$P_x = mg\\sin\\theta \\qquad N = mg\\cos\\theta \\qquad a = g(\\sin\\theta - \\mu_c\\cos\\theta)$$',
      html: 'Se $\\tan\\theta \\le \\mu_e$, o bloco permanece em repouso. Em movimento, a força Normal <strong>não realiza trabalho</strong> ($\\vec{N} \\perp \\vec{d}$), enquanto o peso ($W_P = mgh$) e o atrito ($W_{at} = -F_{at}d$) realizam trabalho!'
    }
  ],
  parametros: [
    { nome: 'Ângulo $\\theta$ e Atrito $\\mu$', faixa: 'Controles do simulador', efeito: 'Altera a inclinação da rampa, as componentes $P_x, N, F_{at}$ e a aceleração resultante.' }
  ],
  minucias: [
    { titulo: 'Trabalho do peso independente do ângulo', desc: 'Para uma mesma altura $h = d\\sin\\theta$, o trabalho $P_x d = mg(d\\sin\\theta) = mgh$ depende só do desnível vertical!' }
  ],
  experimentos: [
    { titulo: 'Descubra o ângulo limite', desc: 'Fixe um $\\mu_e$ e aumente $\\theta$ até o bloco começar a escorregar: verifique $\\tan\\theta_{\\lim} \\approx \\mu_e$.' }
  ],
  errosComuns: [
    'Usar $N = mg$ em superfícies inclinadas.',
    'Trocar $\\sin\\theta$ por $\\cos\\theta$ em $P_x$.'
  ],
  conexao: 'Base direta para o cálculo de trabalho em rampas (<strong>M1</strong>) e para a pista dissipativa de energia (<strong>M3</strong>).'
};

window.CFIS_LAB_SAIBAMAIS['M0:vet'] = {
  resumo: 'A <strong>decomposição vetorial</strong> separa uma força $\\vec{F}$ aplicada em ângulo $\\theta$ em duas componentes ortogonais: $F_x = F\\cos\\theta$ (que empurra e realiza trabalho ao longo da horizontal!) e $F_y = F\\sin\\theta$ (que alivia ou comprime a Normal).',
  svg: '<svg viewBox="0 0 640 150" xmlns="http://www.w3.org/2000/svg" aria-label="Decomposição da força F em Fx e Fy">' +
    '<rect x="6" y="6" width="628" height="138" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<line x1="88" y1="120" x2="360" y2="120" stroke="#334155" stroke-width="1.8"/><polygon points="368,120 358,115 358,125" fill="#334155"/>' +
    '<line x1="88" y1="120" x2="88" y2="24" stroke="#334155" stroke-width="1.8"/><polygon points="88,18 83,27 93,27" fill="#334155"/>' +
    '<line x1="250" y1="120" x2="250" y2="42" stroke="#94A3B8" stroke-dasharray="4,3"/>' +
    '<line x1="88" y1="42" x2="250" y2="42" stroke="#94A3B8" stroke-dasharray="4,3"/>' +
    '<line x1="88" y1="120" x2="240" y2="120" stroke="#243E6E" stroke-width="3.6"/><polygon points="250,120 238,114 238,126" fill="#243E6E"/>' +
    '<line x1="88" y1="120" x2="88" y2="52" stroke="#15803D" stroke-width="3.6"/><polygon points="88,42 82,54 94,54" fill="#15803D"/>' +
    '<line x1="88" y1="120" x2="241" y2="46.5" stroke="#D97706" stroke-width="3.8"/><polygon points="250,42 236,42 242,53" fill="#D97706"/>' +
    '<text x="170" y="138" text-anchor="middle" font-size="11" font-weight="800" fill="#243E6E">Fₓ = F cos θ (realiza trabalho!)</text>' +
    '<text x="78" y="84" text-anchor="end" font-size="11" font-weight="800" fill="#15803D">Fᵧ</text>' +
    '<text x="500" y="64" text-anchor="middle" font-size="11.5" font-weight="800" fill="#243E6E">Ângulo θ ∈ [0°, 180°]</text>' +
    '<text x="500" y="88" text-anchor="middle" font-size="10.5" font-family="monospace" fill="#15803D">θ &lt; 90°: Fₓ &gt; 0 (motor)</text>' +
    '<text x="500" y="108" text-anchor="middle" font-size="10.5" font-family="monospace" fill="#B91C1C">θ &gt; 90°: Fₓ &lt; 0 (resistente!)</text>' +
    '</svg>',
  svgLegenda: 'Acima de 90°, cos θ torna-se negativo e a componente horizontal passa a frear o movimento.',
  teoria: [
    {
      titulo: 'Projeção Vetorial e Sinal de cos θ',
      eq: '$$F_x = F\\cos\\theta \\qquad F_y = F\\sin\\theta \\qquad F = \\sqrt{F_x^2 + F_y^2}$$',
      html: 'Para $\\theta = 90^\\circ$, $F_x = 0$ (força perpendicular não altera a rapidez). Para $\\theta > 90^\\circ$, $F_x < 0$ (opõe-se ao deslocamento $+x$).'
    }
  ],
  parametros: [
    { nome: 'Módulo $F$', faixa: '$10$ a $200\\,\\text{N}$', efeito: 'Escala proporcionalmente $\\vec{F}$, $F_x$ e $F_y$.' },
    { nome: 'Ângulo $\\theta$', faixa: '$0^\\circ$ a $180^\\circ$', efeito: 'Cruza o regime motor ($<90^\\circ$), nulo ($90^\\circ$) e resistente ($>90^\\circ$).' }
  ],
  minucias: [
    { titulo: 'Alívio da Normal', desc: 'Quando você puxa um trenó para cima em ângulo $\\theta$, a componente $F_y$ reduz a Normal para $N = mg - F\\sin\\theta$, diminuindo também o atrito!' }
  ],
  experimentos: [
    { titulo: 'Transição em 90°', desc: 'Arraste $\\theta$ de $60^\\circ$ a $120^\\circ$ observando $F_x$ inverter de sinal exatamente ao passar por $90^\\circ$.' }
  ],
  errosComuns: [
    'Ignorar o sinal negativo de $\\cos\\theta$ para ângulos obtusos ($90^\\circ < \\theta \\le 180^\\circ$).'
  ],
  conexao: 'Aplicado imediatamente no produto escalar $W = \\vec{F}\\cdot\\vec{d} = Fd\\cos\\theta$ em <strong>M1 (Trabalho & Potência)</strong>.'
};
