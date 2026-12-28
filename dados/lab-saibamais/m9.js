/* =========================================================================
   CFIS II — Saiba Mais Detalhado dos Laboratórios • Módulo M9 (Termometria)
   Bancadas: escalas, conducao
   ========================================================================= */
window.CFIS_LAB_SAIBAMAIS = window.CFIS_LAB_SAIBAMAIS || {};

window.CFIS_LAB_SAIBAMAIS['M9:escalas'] = {
  resumo: 'Três termômetros sincronizados — <strong>Celsius (°C)</strong>, <strong>Fahrenheit (°F)</strong> e <strong>Kelvin (K)</strong> — permitem visualizar tanto a conversão direta entre <em>temperaturas</em> quanto a diferença entre <em>variações de temperatura</em> ($\\Delta T$)!',
  svg: '<svg viewBox="0 0 640 150" xmlns="http://www.w3.org/2000/svg" aria-label="Comparação dos pontos fixos em °C, °F e K">' +
    '<rect x="6" y="6" width="628" height="138" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<line x1="120" y1="34" x2="540" y2="34" stroke="#B91C1C" stroke-width="1.8" stroke-dasharray="5,3"/><text x="110" y="38" text-anchor="end" font-size="10.5" font-weight="800" fill="#B91C1C">Ebulição</text>' +
    '<line x1="120" y1="82" x2="540" y2="82" stroke="#0284C7" stroke-width="1.8" stroke-dasharray="5,3"/><text x="110" y="86" text-anchor="end" font-size="10.5" font-weight="800" fill="#0284C7">Fusão</text>' +
    '<line x1="120" y1="122" x2="540" y2="122" stroke="#334155" stroke-width="1.8" stroke-dasharray="5,3"/><text x="110" y="126" text-anchor="end" font-size="10.5" font-weight="800" fill="#334155">Zero abs.</text>' +
    '<text x="190" y="28" text-anchor="middle" font-size="11" font-weight="800" fill="#243E6E">100 °C</text><text x="190" y="76" text-anchor="middle" font-size="11" font-weight="800" fill="#243E6E">0 °C</text><text x="190" y="116" text-anchor="middle" font-size="10.5" fill="#475569">−273,15 °C</text>' +
    '<text x="340" y="28" text-anchor="middle" font-size="11" font-weight="800" fill="#D97706">212 °F</text><text x="340" y="76" text-anchor="middle" font-size="11" font-weight="800" fill="#D97706">32 °F</text><text x="340" y="116" text-anchor="middle" font-size="10.5" fill="#475569">−459,67 °F</text>' +
    '<text x="490" y="28" text-anchor="middle" font-size="11" font-weight="800" fill="#15803D">373,15 K</text><text x="490" y="76" text-anchor="middle" font-size="11" font-weight="800" fill="#15803D">273,15 K</text><text x="490" y="116" text-anchor="middle" font-size="10.5" fill="#15803D">0 K</text>' +
    '</svg>',
  svgLegenda: 'O grau Celsius e o Kelvin têm exatamente o mesmo tamanho ($\\Delta T_C = \\Delta T_K$); já $1\\,{}^{\\circ}\\text{C}$ equivale a $1{,}8\\,{}^{\\circ}\\text{F}$!',
  teoria: [
    {
      titulo: 'Conversão de Temperaturas vs. Variações',
      eq: '$$\\frac{T_C}{5} = \\frac{T_F - 32}{9} = \\frac{T_K - 273{,}15}{5} \\qquad \\Delta T_C = \\Delta T_K = \\frac{5}{9}\\Delta T_F$$',
      html: 'Nunca some $273{,}15$ ao converter uma <em>variação</em> $\\Delta T$! Subir de $20\\,{}^{\\circ}\\text{C}$ para $30\\,{}^{\\circ}\\text{C}$ é $\\Delta T = 10\\,{}^{\\circ}\\text{C} = 10\\,\\text{K} = 18\\,{}^{\\circ}\\text{F}$.'
    }
  ],
  parametros: [
    { nome: 'Arraste no termômetro / Sliders', faixa: 'Zero abs. até ebulição+', efeito: 'Move simultaneamente as três colunas de mercúrio/álcool e os pontos fixos.' }
  ],
  minucias: [
    { titulo: 'Ponto de coincidência −40°', desc: 'Em $-40\\,{}^{\\circ}\\text{C}$, a escala Fahrenheit marca exatamente $-40\\,{}^{\\circ}\\text{F}$!' }
  ],
  experimentos: [
    { titulo: 'Encontre −40°', desc: 'Deslize até $-40\\,{}^{\\circ}\\text{C}$ e confirme a leitura idêntica em °F.' }
  ],
  errosComuns: [
    'Somar $32$ ou $273{,}15$ ao converter $\\Delta T$ em vez de temperaturas absolutas.',
    'Escrever “°K” (Kelvin não usa símbolo de grau!).'
  ],
  conexao: 'Pré-requisito direto para <strong>Calorimetria (M10)</strong> e <strong>Dilatação Térmica (M11)</strong>.'
};

window.CFIS_LAB_SAIBAMAIS['M9:conducao'] = {
  resumo: 'A <strong>Lei de Fourier</strong> quantifica a taxa de calor que atravessa uma parede ou barra por condução térmica: quanto maior a condutividade $k$, a área $A$ e a diferença de temperatura $\\Delta T$ (e quanto menor a espessura $L$), maior o fluxo térmico $\\Phi$!',
  svg: '<svg viewBox="0 0 640 144" xmlns="http://www.w3.org/2000/svg" aria-label="Fluxo de calor por condução — Lei de Fourier">' +
    '<rect x="6" y="6" width="628" height="132" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<rect x="70" y="34" width="64" height="76" rx="4" fill="#FEE2E2" stroke="#B91C1C" stroke-width="2"/><text x="102" y="76" text-anchor="middle" font-size="11.5" font-weight="800" fill="#B91C1C">T₁ quente</text>' +
    '<rect x="134" y="34" width="160" height="76" fill="#E2E8F0" stroke="#334155" stroke-width="2"/><text x="214" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">Material (k, L, A)</text>' +
    '<line x1="150" y1="88" x2="270" y2="88" stroke="#D97706" stroke-width="3.2"/><polygon points="278,88 268,83 268,93" fill="#D97706"/>' +
    '<rect x="294" y="34" width="64" height="76" rx="4" fill="#E0F2FE" stroke="#0284C7" stroke-width="2"/><text x="326" y="76" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0284C7">T₂ fria</text>' +
    '<text x="500" y="66" text-anchor="middle" font-size="12" font-weight="800" fill="#243E6E">Φ = Q/Δt = k·A·ΔT / L</text>' +
    '<text x="500" y="92" text-anchor="middle" font-size="10.5" fill="#475569">Resistência térmica: R = L / (k·A)</text>' +
    '</svg>',
  svgLegenda: 'O calor flui espontaneamente do lado quente para o lado frio.',
  teoria: [
    {
      titulo: 'Lei de Fourier e Resistência Térmica',
      eq: '$$\\Phi = \\frac{Q}{\\Delta t} = \\frac{k\\,A\\,(T_1 - T_2)}{L} = \\frac{\\Delta T}{R_t} \\qquad R_t = \\frac{L}{k\\,A}$$',
      html: 'Metais ($k$ alto, ex.: cobre $\\approx 400\\,\\text{W/m}\\cdot\\text{K}$) são ótimos condutores; isopor, lã de vidro e ar parado ($k \\approx 0{,}025$–$0{,}04$) são excelentes isolantes!'
    }
  ],
  parametros: [
    { nome: 'Material ($k$), espessura $L$, área $A$, $\\Delta T$', faixa: 'Controles do painel', efeito: 'Altera o gradiente térmico interno e o fluxo $\\Phi$ em Watts (J/s).' }
  ],
  minucias: [
    { titulo: 'Sensação térmica ao toque', desc: 'A barra de metal parece “mais fria” que a madeira na mesma temperatura ambiente porque o metal tem $k$ enorme e rouba calor da sua mão muito mais rápido!' }
  ],
  experimentos: [
    { titulo: 'Compare cobre vs. isopor', desc: 'Troque o material mantendo $A, L, \\Delta T$ fixos e note a variação de milhares de vezes no fluxo $\\Phi$!' }
  ],
  errosComuns: [
    'Esquecer de converter espessura $L$ de $\\text{cm}$ para $\\text{m}$ e área $A$ para $\\text{m}^2$.'
  ],
  conexao: 'Aplicado em isolamento térmico de edificações, trocadores de calor e eficiência energética.'
};
