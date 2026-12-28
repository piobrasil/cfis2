/* =========================================================================
   CFIS II — Saiba Mais Detalhado dos Laboratórios • Módulo M11 (Dilatação)
   Bancadas: linear, liquidos
   ========================================================================= */
window.CFIS_LAB_SAIBAMAIS = window.CFIS_LAB_SAIBAMAIS || {};

window.CFIS_LAB_SAIBAMAIS['M11:linear'] = {
  resumo: 'Ao aquecer uma barra metálica, seu comprimento cresce proporcionalmente a $L_0$, $\\Delta T$ e ao coeficiente linear $\\alpha$: $\\Delta L = L_0\\alpha\\Delta T$. Quando dois metais de $\\alpha$ diferentes são soldados (<strong>lâmina bimetálica</strong>), ela se <strong>curva</strong> automaticamente para o lado do menor $\\alpha$!',
  svg: '<svg viewBox="0 0 640 144" xmlns="http://www.w3.org/2000/svg" aria-label="Dilatação linear e encurvamento de lâmina bimetálica">' +
    '<rect x="6" y="6" width="628" height="132" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<rect x="60" y="42" width="220" height="22" rx="3" fill="#CBD5E1" stroke="#334155" stroke-width="1.8"/>' +
    '<rect x="280" y="42" width="44" height="22" rx="2" fill="rgba(217,119,6,0.45)" stroke="#D97706" stroke-width="1.8"/>' +
    '<text x="170" y="57" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1E293B">L₀</text><text x="302" y="57" text-anchor="middle" font-size="10" font-weight="800" fill="#B45309">ΔL</text>' +
    '<text x="190" y="88" text-anchor="middle" font-size="11" font-weight="800" fill="#243E6E">ΔL = L₀ · α · ΔT</text>' +
    '<path d="M400 100 Q480 34 560 76" fill="none" stroke="#D97706" stroke-width="6"/><path d="M404 106 Q480 42 556 82" fill="none" stroke="#243E6E" stroke-width="6"/>' +
    '<text x="480" y="122" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">Lâmina curva p/ o lado do menor α!</text>' +
    '</svg>',
  svgLegenda: 'Como as variações reais são da ordem de milímetros, o desenho exagera visualmente ΔL mas exibe o valor exato em mm.',
  teoria: [
    {
      titulo: 'Dilatação Linear, Superficial e Volumétrica',
      eq: '$$\\Delta L = L_0\\,\\alpha\\,\\Delta T \\qquad \\beta \\approx 2\\alpha \\qquad \\gamma \\approx 3\\alpha$$',
      html: 'Para um sólido isotrópico com um furo interno, ao aquecer <strong>o furo também dilata</strong> (como se fosse feito do mesmo material da placa!).'
    }
  ],
  parametros: [
    { nome: 'Comprimento $L_0$, $\\Delta T$ e par metálico', faixa: 'Controles do painel', efeito: 'Calcula $\\Delta L$ exato em $\\text{mm}$ e anima a curvatura da lâmina bimetálica.' }
  ],
  minucias: [
    { titulo: 'Fator de escala visual', desc: 'Uma barra de $1\\,\\text{m}$ de aço aquecida em $100\\,{}^{\\circ}\\text{C}$ dilata apenas $\\sim 1{,}2\\,\\text{mm}$ — por isso o canvas amplifica o efeito sem falsear a leitura numérica.' }
  ],
  experimentos: [
    { titulo: 'Termostato bimetálico', desc: 'Aqueça o par aço + latão e observe para qual metal a lâmina curva (sempre para o de <strong>menor</strong> $\\alpha$!).' }
  ],
  errosComuns: [
    'Achar que um furo diminui quando a chapa é aquecida.',
    'Confundir $\\alpha$ (linear) com $\\gamma = 3\\alpha$ (volumétrico).'
  ],
  conexao: 'Explica juntas de dilatação em pontes, trilhos ferroviários e termostatos de ferros de passar.'
};

window.CFIS_LAB_SAIBAMAIS['M11:liquidos'] = {
  resumo: 'Um líquido <strong>sempre está dentro de um recipiente</strong> que também dilata! Por isso, o volume que transborda é apenas a <strong>dilatação aparente</strong> — e a dilatação real do líquido é sempre a soma da aparente com a do frasco.',
  svg: '<svg viewBox="0 0 640 144" xmlns="http://www.w3.org/2000/svg" aria-label="Dilatação real, aparente e do recipiente">' +
    '<rect x="6" y="6" width="628" height="132" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<text x="320" y="34" text-anchor="middle" font-size="12.5" font-weight="800" fill="#243E6E">ΔV<tspan dy="2.4" font-size="74%">real</tspan><tspan dy="-2.4"> = ΔV</tspan><tspan dy="2.4" font-size="74%">aparente</tspan><tspan dy="-2.4"> + ΔV</tspan><tspan dy="2.4" font-size="74%">recipiente</tspan></text>' +
    '<rect x="64" y="56" width="160" height="52" rx="8" fill="#E0F2FE" stroke="#0284C7" stroke-width="2"/><text x="144" y="80" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0284C7">ΔV<tspan dy="2.4" font-size="74%">ap</tspan><tspan dy="-2.4"> (transb.)</tspan></text><text x="144" y="98" text-anchor="middle" font-size="10" fill="#475569">γ<tspan dy="2.4" font-size="74%">ap</tspan><tspan dy="-2.4"> = γ</tspan><tspan dy="2.4" font-size="74%">real</tspan><tspan dy="-2.4"> − γ</tspan><tspan dy="2.4" font-size="74%">rec</tspan></text>' +
    '<text x="248" y="87" text-anchor="middle" font-size="20" font-weight="900" fill="#334155">+</text>' +
    '<rect x="272" y="56" width="144" height="52" rx="8" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/><text x="344" y="80" text-anchor="middle" font-size="11.5" font-weight="800" fill="#B45309">ΔV<tspan dy="2.4" font-size="74%">rec</tspan></text><text x="344" y="98" text-anchor="middle" font-size="10" fill="#475569">3α<tspan dy="2.4" font-size="74%">frasco</tspan></text>' +
    '<text x="440" y="87" text-anchor="middle" font-size="20" font-weight="900" fill="#334155">=</text>' +
    '<rect x="464" y="56" width="128" height="52" rx="8" fill="#DCFCE7" stroke="#15803D" stroke-width="2"/><text x="528" y="80" text-anchor="middle" font-size="11.5" font-weight="800" fill="#15803D">ΔV<tspan dy="2.4" font-size="74%">real</tspan></text><text x="528" y="98" text-anchor="middle" font-size="10" fill="#166534">γ<tspan dy="2.4" font-size="74%">líq</tspan></text>' +
    '</svg>',
  svgLegenda: 'Como líquidos costumam ter γ muito maior que o vidro ou metal, o nível sobe (e pode transbordar) ao aquecer!',
  teoria: [
    {
      titulo: 'Relação Fundamental dos Coeficientes',
      eq: '$$\\Delta V_{\\text{real}} = \\Delta V_{\\text{ap}} + \\Delta V_{\\text{rec}} \\qquad \\gamma_{\\text{real}} = \\gamma_{\\text{ap}} + \\gamma_{\\text{rec}}$$',
      html: 'Um caso fascinante é a <strong>dilatação anômala da água</strong> entre $0\\,{}^{\\circ}\\text{C}$ e $4\\,{}^{\\circ}\\text{C}$: ao aquecer nesse intervalo, ela <em>contrai</em> em vez de dilatar — atingindo densidade máxima em $4\\,{}^{\\circ}\\text{C}$!'
    }
  ],
  parametros: [
    { nome: 'Líquido, recipiente, $V_0$ e $\\Delta T$', faixa: 'Controles do painel', efeito: 'Exibe simultaneamente o volume expandido do frasco, o volume real e o volume derramado.' }
  ],
  minucias: [
    { titulo: 'Usar 3α para o recipiente', desc: 'Mesmo sendo oco, um recipiente de vidro/metal dilata como se fosse maciço: $\\gamma_{\\text{rec}} = 3\\alpha_{\\text{rec}}$.' }
  ],
  experimentos: [
    { titulo: 'Tanque de combustível', desc: 'Compare gasolina ($\\gamma$ muito alto) em tanque de aço: veja quanto volume extra precisa existir no reservatório!' }
  ],
  errosComuns: [
    'Esquecer de multiplicar $\\alpha$ do frasco por $3$ ao calcular $\\gamma_{\\text{rec}}$.',
    'Confundir o volume transbordado com a dilatação real.'
  ],
  conexao: 'Explica por que lagos congelam por cima (preservando a vida aquática) e por que tanques de combustível precisam de folga de expansão.'
};
