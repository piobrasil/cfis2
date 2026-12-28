/* =========================================================================
   CFIS II — Saiba Mais Detalhado dos Laboratórios • Módulo M6 (Hidrostática)
   Bancadas: stevin, pascal, tubo_u
   ========================================================================= */
window.CFIS_LAB_SAIBAMAIS = window.CFIS_LAB_SAIBAMAIS || {};

window.CFIS_LAB_SAIBAMAIS['M6:stevin'] = {
  resumo: 'O <strong>Teorema de Stevin</strong> ($p = p_0 + \\rho g h$) mostra que a pressão dentro de um fluido em equilíbrio cresce <strong>linearmente</strong> com a profundidade $h$ e <em>não</em> depende do formato do recipiente. A sonda interativa exibe pressão absoluta, manométrica e conversões em $\\text{atm}$, $\\text{Pa}$ e $\\text{mmHg}$.',
  svg: '<svg viewBox="0 0 640 150" xmlns="http://www.w3.org/2000/svg" aria-label="Pressão hidrostática crescente com a profundidade">' +
    '<rect x="6" y="6" width="628" height="138" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<rect x="70" y="34" width="180" height="94" fill="rgba(2,132,199,0.18)" stroke="#243E6E" stroke-width="2.4"/>' +
    '<line x1="70" y1="34" x2="250" y2="34" stroke="#0284C7" stroke-width="2.4"/>' +
    '<text x="160" y="27" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0284C7">p₀ = 1 atm = 101,3 kPa</text>' +
    '<line x1="112" y1="34" x2="112" y2="96" stroke="#B91C1C" stroke-width="2.4"/><polygon points="112,103 107,93 117,93" fill="#B91C1C"/><text x="124" y="70" font-size="10.5" font-weight="800" fill="#B91C1C">h</text>' +
    '<circle cx="112" cy="106" r="5.5" fill="#D97706"/>' +
    '<line x1="330" y1="124" x2="574" y2="124" stroke="#334155" stroke-width="2"/><polygon points="582,124 572,119 572,129" fill="#334155"/>' +
    '<line x1="330" y1="124" x2="330" y2="26" stroke="#334155" stroke-width="2"/><polygon points="330,19 325,28 335,28" fill="#334155"/>' +
    '<line x1="330" y1="96" x2="554" y2="34" stroke="#243E6E" stroke-width="3"/>' +
    '<text x="322" y="99" text-anchor="end" font-size="9.5" font-weight="800" fill="#243E6E">p₀</text>' +
    '<text x="455" y="48" font-size="11" font-weight="800" fill="#243E6E">inclinação = ρ·g</text>' +
    '<text x="455" y="138" text-anchor="middle" font-size="10" fill="#475569">p(h) = p₀ + ρ·g·h</text>' +
    '</svg>',
  svgLegenda: 'A cada ~10 m de profundidade em água, a pressão aumenta em aproximadamente +1 atm!',
  teoria: [
    {
      titulo: 'Pressão Absoluta vs. Manométrica',
      eq: '$$p_{\\text{abs}} = p_0 + \\rho\\,g\\,h \\qquad p_{\\text{man}} = \\Delta p = \\rho\\,g\\,h$$',
      html: 'Lembre as conversões rápidas: $1\\,\\text{atm} \\approx 1{,}013\\times 10^5\\,\\text{Pa} = 760\\,\\text{mmHg} \\approx 10{,}3\\,\\text{m}$ de água.'
    }
  ],
  parametros: [
    { nome: 'Fluido / Densidade $\\rho$ e sonda $h$', faixa: 'Água, Óleo, Mercúrio, etc.', efeito: 'Altera a inclinação $\\rho g$ da reta $p \\times h$ e a leitura da sonda.' }
  ],
  minucias: [
    { titulo: 'Paradoxo Hidrostático', desc: 'A pressão no fundo depende somente de $\\rho g h$, não da área nem do volume total acima do ponto.' }
  ],
  experimentos: [
    { titulo: 'Regra dos 10 m', desc: 'Selecione água, desça a sonda para $h = 10\\,\\text{m}$ e confira $p_{\\text{abs}} \\approx 2\\,\\text{atm}$!' }
  ],
  errosComuns: [
    'Esquecer de somar a pressão atmosférica $p_0$ ao calcular pressão <em>absoluta</em>.',
    'Usar densidade em $\\text{g/cm}^3$ sem multiplicar por $1\\,000$ para $\\text{kg/m}^3$.'
  ],
  conexao: 'Fundamental em barragens, mergulho submarino e cálculo de empuxo (<strong>M7</strong>).'
};

window.CFIS_LAB_SAIBAMAIS['M6:pascal'] = {
  resumo: 'O <strong>Princípio de Pascal</strong> afirma que um acréscimo de pressão aplicado em um líquido incompressível fechado é transmitido <strong>integralmente a todos os pontos</strong>. Na prensa hidráulica, uma pequena força em um êmbolo estreito ergue um carro no êmbolo largo!',
  svg: '<svg viewBox="0 0 640 150" xmlns="http://www.w3.org/2000/svg" aria-label="Prensa hidráulica e multiplicação de força">' +
    '<rect x="6" y="6" width="628" height="138" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<path d="M90 54 L154 54 L154 114 L320 114 L320 54 L460 54 L460 130 L90 130 Z" fill="rgba(2,132,199,0.22)" stroke="#243E6E" stroke-width="2.4"/>' +
    '<rect x="92" y="46" width="60" height="12" fill="#D97706"/><line x1="122" y1="16" x2="122" y2="39" stroke="#B91C1C" stroke-width="3"/><polygon points="122,46 117,36 127,36" fill="#B91C1C"/><text x="135" y="28" font-size="11" font-weight="800" fill="#B91C1C">F₁</text>' +
    '<rect x="322" y="46" width="136" height="12" fill="#15803D"/><line x1="390" y1="46" x2="390" y2="20" stroke="#15803D" stroke-width="3.6"/><polygon points="390,12 384,22 396,22" fill="#15803D"/><text x="408" y="28" font-size="11" font-weight="800" fill="#15803D">F₂ = F₁·(A₂/A₁)</text>' +
    '<text x="548" y="68" text-anchor="middle" font-size="11.5" font-weight="800" fill="#243E6E">Energia conserva!</text>' +
    '<text x="548" y="92" text-anchor="middle" font-size="10.5" font-family="monospace" fill="#334155">F₁·d₁ = F₂·d₂</text>' +
    '<text x="548" y="112" text-anchor="middle" font-size="10.5" font-family="monospace" fill="#B45309">V₁ = V₂ ⇒ d₁ &gt; d₂</text>' +
    '</svg>',
  svgLegenda: 'A força se multiplica por A₂/A₁, mas o deslocamento se divide exatamente pelo mesmo fator — não há ganho grátis de energia!',
  teoria: [
    {
      titulo: 'Multiplicação de Força e Conservação de Volume',
      eq: '$$\\frac{F_1}{A_1} = \\frac{F_2}{A_2} \\implies F_2 = F_1\\left(\\frac{D_2}{D_1}\\right)^2 \\qquad A_1 d_1 = A_2 d_2$$',
      html: 'Como a área circular é proporcional a $D^2$, <strong>dobrar o diâmetro</strong> do êmbolo maior quadruplica a força obtida!'
    }
  ],
  parametros: [
    { nome: 'Força $F_1$ e áreas/diâmetros', faixa: 'Controles do painel', efeito: 'Exibe simultaneamente o ganho mecânico $F_2/F_1$ e a razão inversa de deslocamentos $d_1/d_2$.' }
  ],
  minucias: [
    { titulo: 'Conservação do trabalho', desc: 'A bancada comprova que $W_1 = F_1 d_1 = F_2 d_2 = W_2$ (sem perdas): paga-se a força extra com maior curso no êmbolo menor.' }
  ],
  experimentos: [
    { titulo: 'Dobre o diâmetro', desc: 'Compare $D_2 = 2D_1$ e verifique que $F_2 = 4F_1$ enquanto $d_2 = d_1/4$.' }
  ],
  errosComuns: [
    'Usar a razão linear $D_2/D_1$ em vez de $(D_2/D_1)^2$ para êmbolos circulares.'
  ],
  conexao: 'Aplicado em freios hidráulicos, macacos de oficina, escavadeiras e elevadores automotivos.'
};

window.CFIS_LAB_SAIBAMAIS['M6:tubo_u'] = {
  resumo: 'No <strong>Tubo em U</strong> com dois líquidos imiscíveis (ex.: água e óleo), a pressão só pode ser igualada em pontos situados no <strong>mesmo líquido contínuo e na mesma horizontal</strong> (a interface inferior).',
  svg: '<svg viewBox="0 0 640 148" xmlns="http://www.w3.org/2000/svg" aria-label="Equilíbrio de dois líquidos imiscíveis em tubo em U">' +
    '<rect x="6" y="6" width="628" height="136" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<path d="M120 26 L120 120 L290 120 L290 26" fill="none" stroke="#334155" stroke-width="3"/>' +
    '<rect x="122" y="42" width="38" height="54" fill="rgba(217,119,6,0.45)"/>' +
    '<rect x="122" y="96" width="166" height="22" fill="rgba(2,132,199,0.45)"/>' +
    '<rect x="250" y="62" width="38" height="34" fill="rgba(2,132,199,0.45)"/>' +
    '<line x1="100" y1="96" x2="310" y2="96" stroke="#B91C1C" stroke-width="2" stroke-dasharray="5,3"/>' +
    '<text x="325" y="100" font-size="10.5" font-weight="800" fill="#B91C1C">Nível de referência (p<tspan dy="2.4" font-size="74%">A</tspan><tspan dy="-2.4"> = p</tspan><tspan dy="2.4" font-size="74%">B</tspan><tspan dy="-2.4">)</tspan></text>' +
    '<text x="480" y="60" text-anchor="middle" font-size="12" font-weight="800" fill="#243E6E">ρ₁ · h₁ = ρ₂ · h₂</text>' +
    '<text x="480" y="84" text-anchor="middle" font-size="10.5" fill="#475569">Líquido menos denso fica com coluna mais alta!</text>' +
    '</svg>',
  svgLegenda: 'A linha tracejada passa sempre pela interface entre os dois líquidos — nunca acima dela!',
  teoria: [
    {
      titulo: 'Igualdade de Pressões na Interface',
      eq: '$$p_0 + \\rho_1 g h_1 = p_0 + \\rho_2 g h_2 \\implies \\rho_1\\,h_1 = \\rho_2\\,h_2$$',
      html: 'Como $p_0$ e $g$ se cancelam, a razão das alturas é exatamente o inverso da razão das densidades: $h_1/h_2 = \\rho_2/\\rho_1$.'
    }
  ],
  parametros: [
    { nome: 'Densidades $\\rho_1, \\rho_2$ e altura $h_1$', faixa: 'Controles do painel', efeito: 'Atualiza os níveis das duas colunas e calcula $h_2 = h_1(\\rho_1/\\rho_2)$.' }
  ],
  minucias: [
    { titulo: 'Linha tracejada de igualdade', desc: 'Os pontos na mesma horizontal abaixo da interface estão ambos no líquido mais denso contínuo, garantindo $p_A = p_B$.' }
  ],
  experimentos: [
    { titulo: 'Água e óleo', desc: 'Com óleo ($\\rho \\approx 800\\,\\text{kg/m}^3$) e água ($1\\,000\\,\\text{kg/m}^3$), confirme que a coluna de óleo é $25\\%$ mais alta.' }
  ],
  errosComuns: [
    'Medir $h_1$ e $h_2$ a partir do fundo do tubo em vez da <strong>interface entre os líquidos</strong>.'
  ],
  conexao: 'É o princípio de funcionamento de manômetros em U e barômetros.'
};
