/* =========================================================================
   CFIS II — Saiba Mais Detalhado dos Laboratórios • Módulo M3 (Conservação)
   Bancadas: pista, mola_bloco, pendulo
   ========================================================================= */
window.CFIS_LAB_SAIBAMAIS = window.CFIS_LAB_SAIBAMAIS || {};

window.CFIS_LAB_SAIBAMAIS['M3:pista'] = {
  resumo: 'Nesta bancada você compara em tempo real uma <strong>pista ideal conservativa ($\\mu = 0$)</strong> com uma <strong>pista dissipativa ($\\mu > 0$)</strong>. Enquanto as barras de $E_c$ e $U_g$ trocam de altura, a soma total $E_{\\text{mec}}$ só permanece constante quando não há atrito!',
  svg: '<svg viewBox="0 0 640 150" xmlns="http://www.w3.org/2000/svg" aria-label="Pista conservativa versus dissipativa">' +
    '<rect x="6" y="6" width="628" height="138" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<path d="M52 38 Q160 128 290 116 Q420 104 540 38" fill="none" stroke="#243E6E" stroke-width="3.2"/>' +
    '<line x1="52" y1="38" x2="540" y2="38" stroke="#15803D" stroke-width="1.8" stroke-dasharray="5,3"/>' +
    '<circle cx="152" cy="96" r="7" fill="#D97706"/><text x="165" y="100" font-size="10.5" font-weight="800" fill="#B45309">E<tspan dy="2.4" font-size="74%">c</tspan><tspan dy="-2.4"> + U</tspan><tspan dy="2.4" font-size="74%">g</tspan><tspan dy="-2.4"> + E</tspan><tspan dy="2.4" font-size="74%">térm</tspan><tspan dy="-2.4"> = cte</tspan></text>' +
    '<text x="300" y="28" text-anchor="middle" font-size="11" font-weight="800" fill="#15803D">Altura máxima (μ = 0): mesma altura h₀!</text>' +
    '<text x="300" y="136" text-anchor="middle" font-size="10.5" font-weight="700" fill="#B91C1C">Com atrito (μ &gt; 0): cada ciclo perde altura → energia térmica Q = |W<tspan dy="2.4" font-size="74%">at</tspan><tspan dy="-2.4">|</tspan></text>' +
    '</svg>',
  svgLegenda: 'A energia nunca some: no sistema dissipativo, a parcela perdida em $E_{\\text{mec}}$ aparece exatamente como $E_{\\text{térm}}$!',
  teoria: [
    {
      titulo: 'Conservação vs. Dissipação',
      eq: '$$E_{m} = E_c + U_g = \\text{cte} \\;(\\mu = 0) \\qquad E_{mf} - E_{mi} = W_{at} = -E_{\\text{térm}}$$',
      html: 'Sem atrito, a velocidade no ponto mais baixo vale $v = \\sqrt{2gh_0}$, completamente <strong>independente da massa e do formato da pista</strong>!'
    }
  ],
  parametros: [
    { nome: 'Atrito $\\mu$, altura $h_0$ e massa $m$', faixa: 'Controles do painel', efeito: 'Controla a troca entre $E_c$, $U_g$ e a perda térmica $E_{\\text{térm}}$.' }
  ],
  minucias: [
    { titulo: 'Altura máxima decrescente', desc: 'A cada ida e volta com $\\mu > 0$, a diferença $mgh_0 - mgh_{\\max}$ mede exatamente o calor gerado no percurso.' }
  ],
  experimentos: [
    { titulo: 'Conservação perfeita', desc: 'Zere $\\mu = 0$ e confira se o carrinho retorna exatamente à altura inicial $h_0$ com a barra de energia térmica zerada.' }
  ],
  errosComuns: [
    'Aplicar $E_{mi} = E_{mf}$ esquecendo de descontar $|W_{at}|$ quando há atrito.'
  ],
  conexao: 'Aplicado em montanhas-russas, pistas de skate e análise de eficiência mecânica.'
};

window.CFIS_LAB_SAIBAMAIS['M3:mola_bloco'] = {
  resumo: 'O sistema <strong>Mola + Bloco</strong> demonstra a conversão direta de energia potencial elástica ($\\tfrac{1}{2}kx^2$) em energia cinética ($\\tfrac{1}{2}mv^2$) — e em trabalho de atrito/altura quando há dissipação ou rampa!',
  svg: '<svg viewBox="0 0 640 144" xmlns="http://www.w3.org/2000/svg" aria-label="Conversão de energia elástica em cinética">' +
    '<rect x="6" y="6" width="628" height="132" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<line x1="60" y1="104" x2="580" y2="104" stroke="#334155" stroke-width="2.5"/>' +
    '<rect x="60" y="54" width="16" height="50" fill="#334155"/>' +
    '<polyline points="76,78 96,64 116,92 136,64 156,92 176,78" fill="none" stroke="#243E6E" stroke-width="3"/>' +
    '<rect x="176" y="56" width="56" height="48" rx="6" fill="#FEF3C7" stroke="#D97706" stroke-width="2.4"/><text x="204" y="85" text-anchor="middle" font-size="11.5" font-weight="800" fill="#B45309">m</text>' +
    '<line x1="242" y1="80" x2="320" y2="80" stroke="#15803D" stroke-width="3"/><polygon points="328,80 318,75 318,85" fill="#15803D"/><text x="285" y="70" text-anchor="middle" font-size="11" font-weight="800" fill="#15803D">v<tspan dy="2.4" font-size="74%">max</tspan></text>' +
    '<text x="468" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="#243E6E">½k x² = ½m v²</text>' +
    '<text x="468" y="92" text-anchor="middle" font-size="11" font-family="monospace" fill="#15803D">v<tspan dy="2.4" font-size="74%">max</tspan><tspan dy="-2.4"> = x · √(k / m)</tspan></text>' +
    '</svg>',
  svgLegenda: 'Ao passar pelo ponto de equilíbrio (x = 0), toda a energia elástica virou energia cinética!',
  teoria: [
    {
      titulo: 'Velocidade de Lançamento e Alcance com Atrito',
      eq: '$$\\frac{1}{2}k\\,x^2 = \\frac{1}{2}m\\,v^2 \\implies v = x\\sqrt{\\frac{k}{m}} \\qquad d_{\\text{parada}} = \\frac{k\\,x^2}{2\\mu_c mg}$$',
      html: 'Com atrito após soltar a mola, toda a energia inicial armazenada é consumida pelo trabalho resistente $F_{at} d = \\mu_c mg d$.'
    }
  ],
  parametros: [
    { nome: '$k$, compressão $x$, massa $m$ e $\\mu$', faixa: 'Controles do painel', efeito: 'Altera a energia inicial $\\tfrac{1}{2}kx^2$, a velocidade de disparo e a distância percorrida.' }
  ],
  minucias: [
    { titulo: 'Velocidade independe do tempo de descompressão', desc: 'A conservação da energia encontra $v_{\\max}$ e $d_{\\text{parada}}$ instantaneamente, evitando resolver a equação diferencial da mola.' }
  ],
  experimentos: [
    { titulo: 'Dobre a compressão', desc: 'Dobre $x$ mantendo $k, m, \\mu$ fixos: $v_{\\max}$ dobra, mas a distância de parada com atrito <strong>quadruplica</strong>!' }
  ],
  errosComuns: [
    'Esquecer o fator $\\tfrac{1}{2}$ ou não converter $x$ de $\\text{cm}$ para $\\text{m}$.'
  ],
  conexao: 'Explica catapultas elásticas, amortecedores e molas de disparo.'
};

window.CFIS_LAB_SAIBAMAIS['M3:pendulo'] = {
  resumo: 'No <strong>pêndulo</strong>, a tração no fio é sempre perpendicular à trajetória e <strong>não realiza trabalho</strong>! Por isso, sem resistência do ar, a energia mecânica se conserva exatamente mesmo com a direção da velocidade mudando a todo instante.',
  svg: '<svg viewBox="0 0 640 150" xmlns="http://www.w3.org/2000/svg" aria-label="Conservação de energia no pêndulo">' +
    '<rect x="6" y="6" width="628" height="138" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<line x1="120" y1="22" x2="290" y2="22" stroke="#1E293B" stroke-width="4"/>' +
    '<path d="M135 84 Q205 130 275 84" fill="none" stroke="#94A3B8" stroke-dasharray="4,3" stroke-width="2"/>' +
    '<line x1="205" y1="22" x2="140" y2="82" stroke="#243E6E" stroke-width="2.2"/><circle cx="140" cy="82" r="9" fill="#D97706"/>' +
    '<line x1="205" y1="22" x2="205" y2="108" stroke="#15803D" stroke-width="2.2"/><circle cx="205" cy="108" r="9" fill="#15803D"/>' +
    '<text x="455" y="54" text-anchor="middle" font-size="11.5" font-weight="800" fill="#243E6E">h = L(1 − cos θ)</text>' +
    '<text x="455" y="78" text-anchor="middle" font-size="11" font-family="monospace" fill="#15803D">v<tspan dy="2.4" font-size="74%">inf</tspan><tspan dy="-2.4"> = √(2gL(1 − cos θ))</tspan></text>' +
    '<text x="455" y="102" text-anchor="middle" font-size="11" font-family="monospace" fill="#B91C1C">T<tspan dy="2.4" font-size="74%">inf</tspan><tspan dy="-2.4"> = mg + mv²/L = mg(3 − 2cos θ)</tspan></text>' +
    '</svg>',
  svgLegenda: 'A tração é máxima no ponto mais baixo porque precisa sustentar o peso E fornecer a força centrípeta!',
  teoria: [
    {
      titulo: 'Desnível, Velocidade e Tração no Ponto Mais Baixo',
      eq: '$$h = L(1 - \\cos\\theta_0) \\qquad v_{\\max} = \\sqrt{2gL(1-\\cos\\theta_0)} \\qquad T_{\\max} = mg(3 - 2\\cos\\theta_0)$$',
      html: 'Para um pêndulo solto da horizontal ($\\theta_0 = 90^\\circ$, $\\cos 90^\\circ = 0$), a tração no ponto mais baixo chega a <strong>$3\\,mg$</strong> (o triplo do peso!)!'
    }
  ],
  parametros: [
    { nome: 'Ângulo inicial $\\theta_0$, comprimento $L$ e massa $m$', faixa: 'Controles do painel', efeito: 'Altera $h$, $v_{\\max}$, as barras de $U_g/E_c$ e a tração máxima no fio.' }
  ],
  minucias: [
    { titulo: 'Trabalho nulo da tração', desc: 'Como $\\vec{T}$ aponta sempre para o centro e $\\vec{v}$ é tangente, $\\vec{T} \\perp \\vec{v} \\implies W_T = 0$ durante todo o arco.' }
  ],
  experimentos: [
    { titulo: 'Teste do 3× mg', desc: 'Solte o pêndulo de $\\theta_0 = 90^\\circ$ e verifique se a tração no ponto mais baixo atinge $3\\times$ o peso.' }
  ],
  errosComuns: [
    'Usar $T = mg$ no ponto mais baixo (esquece a força centrípeta $mv^2/L$!).',
    'Usar $h = L\\cos\\theta$ em vez de $h = L(1 - \\cos\\theta)$.'
  ],
  conexao: 'Combina <strong>Conservação da Energia (M3)</strong> com <strong>Dinâmica Curvilínea</strong>.'
};
