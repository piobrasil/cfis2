/* =========================================================================
   CFIS II — Saiba Mais Detalhado dos Laboratórios • Módulo M8 (Hidrodinâmica)
   Bancadas: venturi, torricelli, usina
   ========================================================================= */
window.CFIS_LAB_SAIBAMAIS = window.CFIS_LAB_SAIBAMAIS || {};

window.CFIS_LAB_SAIBAMAIS['M8:venturi'] = {
  resumo: 'O <strong>Tubo de Venturi</strong> combina duas leis fundamentais do escoamento ideal: a <strong>Equação da Continuidade</strong> ($A_1 v_1 = A_2 v_2$) acelera o fluido na garganta estreita, e a <strong>Equação de Bernoulli</strong> transforma parte da energia de pressão em energia cinética — fazendo a coluna manométrica <strong>descer</strong> onde a velocidade sobe!',
  svg: '<svg viewBox="0 0 640 150" xmlns="http://www.w3.org/2000/svg" aria-label="Tubo de Venturi e queda de pressão na garganta">' +
    '<rect x="6" y="6" width="628" height="138" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<path d="M50 72 L190 72 L250 86 L370 86 L430 72 L570 72 L570 116 L430 116 L370 102 L250 102 L190 116 L50 116 Z" fill="rgba(2,132,199,0.22)" stroke="#243E6E" stroke-width="2.4"/>' +
    '<rect x="118" y="24" width="16" height="48" fill="rgba(2,132,199,0.35)" stroke="#243E6E" stroke-width="1.6"/>' +
    '<rect x="302" y="54" width="16" height="32" fill="rgba(217,119,6,0.42)" stroke="#D97706" stroke-width="1.6"/>' +
    '<text x="126" y="18" text-anchor="middle" font-size="10" font-weight="800" fill="#243E6E">p₁ alta (v₁ baixa)</text>' +
    '<text x="310" y="47" text-anchor="middle" font-size="10" font-weight="800" fill="#B45309">p₂ baixa (v₂ alta!)</text>' +
    '<line x1="78" y1="94" x2="152" y2="94" stroke="#243E6E" stroke-width="2.6"/><polygon points="160,94 150,89 150,99" fill="#243E6E"/>' +
    '<line x1="264" y1="94" x2="352" y2="94" stroke="#B91C1C" stroke-width="3"/><polygon points="360,94 350,89 350,99" fill="#B91C1C"/>' +
    '<text x="310" y="136" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">A₁·v₁ = A₂·v₂   e   p₁ + ½ρv₁² = p₂ + ½ρv₂²</text>' +
    '</svg>',
  svgLegenda: 'Onde o fluido escoa mais rápido, a pressão estática cai!',
  teoria: [
    {
      titulo: 'Continuidade e Bernoulli (tubo horizontal)',
      eq: '$$Q = A_1 v_1 = A_2 v_2 \\qquad p_1 - p_2 = \\frac{1}{2}\\rho\\,(v_2^2 - v_1^2)$$',
      html: 'Se o diâmetro cai pela metade ($D_2 = D_1/2$), a área cai por $4$, a velocidade multiplica por $4$ e a parcela cinética $\\tfrac{1}{2}\\rho v^2$ cresce $16\\times$!'
    }
  ],
  parametros: [
    { nome: 'Vazão $Q$, áreas/diâmetros e $\\rho$', faixa: 'Controles do painel', efeito: 'Altera a velocidade das partículas, o nível das colunas manométricas e a queda $\\Delta p$.' }
  ],
  minucias: [
    { titulo: 'Fluido ideal (sem viscosidade)', desc: 'Bernoulli assume escoamento estacionário, incompressível e sem perdas por atrito viscoso.' }
  ],
  experimentos: [
    { titulo: 'Risco de cavitação', desc: 'Estreite a garganta e aumente a vazão até notar $p_2$ cair drasticamente — na prática, se $p_2$ cair abaixo da pressão de vapor, a água ferve a frio!' }
  ],
  errosComuns: [
    'Achar que “no trecho apertado a pressão é maior” (na verdade, a velocidade é maior e a pressão é <strong>menor</strong>!).'
  ],
  conexao: 'Explica medidores de vazão industrial, pulverizadores, carburadores e sustentação aerodinâmica.'
};

window.CFIS_LAB_SAIBAMAIS['M8:torricelli'] = {
  resumo: 'No <strong>Teorema de Torricelli</strong> (não confundir com a equação de MUV!), um jato saindo de um pequeno orifício a profundidade $h$ abaixo da superfície tem exatamente a mesma velocidade de um corpo em queda livre de $h$: $v = \\sqrt{2gh}$!',
  svg: '<svg viewBox="0 0 640 148" xmlns="http://www.w3.org/2000/svg" aria-label="Jato de Torricelli em reservatório">' +
    '<rect x="6" y="6" width="628" height="136" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<rect x="80" y="28" width="120" height="96" fill="rgba(2,132,199,0.22)" stroke="#243E6E" stroke-width="2.4"/>' +
    '<line x1="80" y1="28" x2="200" y2="28" stroke="#0284C7" stroke-width="2.2"/>' +
    '<line x1="200" y1="74" x2="254" y2="74" stroke="#B91C1C" stroke-width="2.6"/><polygon points="262,74 252,69 252,79" fill="#B91C1C"/>' +
    '<path d="M200 74 Q320 74 390 124" fill="none" stroke="#0284C7" stroke-width="3"/>' +
    '<text x="140" y="54" text-anchor="middle" font-size="11" font-weight="800" fill="#243E6E">h (prof.)</text>' +
    '<text x="140" y="102" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">H − h</text>' +
    '<text x="480" y="58" text-anchor="middle" font-size="12" font-weight="800" fill="#243E6E">v = √(2·g·h)</text>' +
    '<text x="480" y="84" text-anchor="middle" font-size="11" font-family="monospace" fill="#15803D">Alcance: x = 2√(h·(H−h))</text>' +
    '<text x="480" y="106" text-anchor="middle" font-size="10.5" fill="#B45309">Máximo em h = H / 2!</text>' +
    '</svg>',
  svgLegenda: 'Dois furos simétricos em torno da metade da altura (h e H − h) têm exatamente o mesmo alcance horizontal!',
  teoria: [
    {
      titulo: 'Dedução via Bernoulli e Alcance Máximo',
      eq: '$$v = \\sqrt{2gh} \\qquad t_q = \\sqrt{\\frac{2(H-h)}{g}} \\qquad x = v\\,t_q = 2\\sqrt{h(H-h)}$$',
      html: 'Como o produto $h(H - h)$ é máximo exatamente no meio ($h = H/2$), o jato mais distante sai do orifício central e vale $x_{\\max} = H$!'
    }
  ],
  parametros: [
    { nome: 'Nível $H$ e profundidade do furo $h$', faixa: 'Controles do painel', efeito: 'Altera a velocidade horizontal de saída e a parábola do jato d’água.' }
  ],
  minucias: [
    { titulo: 'Condição de orifício pequeno', desc: 'Supõe-se área do furo muito menor que a superfície do tanque ($A_{\\text{furo}} \\ll A_{\\text{tanque}}$), logo $v_1 \\approx 0$.' }
  ],
  experimentos: [
    { titulo: 'Simetria em H/2', desc: 'Teste $h = 0{,}25H$ e $h = 0{,}75H$: confirme que ambos acertam o mesmo ponto no piso!' }
  ],
  errosComuns: [
    'Usar a altura $H-h$ em vez da profundidade $h$ dentro de $v = \\sqrt{2gh}$.'
  ],
  conexao: 'Une <strong>Bernoulli (M8)</strong> com <strong>Lançamento Horizontal (CFIS I M5)</strong>!'
};

window.CFIS_LAB_SAIBAMAIS['M8:usina'] = {
  resumo: 'Em uma <strong>usina hidrelétrica</strong>, a energia potencial gravitacional da água ($\\Delta U = mgh$) converte-se em energia elétrica com rendimento global $\\eta$. A potência gerada é diretamente proporcional à <strong>vazão volumétrica $Q$</strong> e à <strong>queda líquida $h$</strong>!',
  svg: '<svg viewBox="0 0 640 144" xmlns="http://www.w3.org/2000/svg" aria-label="Cadeia energética de uma usina hidrelétrica">' +
    '<rect x="6" y="6" width="628" height="132" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<rect x="34" y="42" width="118" height="60" rx="8" fill="#E0F2FE" stroke="#243E6E" stroke-width="2"/><text x="93" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="#243E6E">Barragem</text><text x="93" y="86" text-anchor="middle" font-size="10" fill="#475569">E<tspan dy="2.4" font-size="74%">pot</tspan><tspan dy="-2.4"> = mgh</tspan></text>' +
    '<line x1="152" y1="72" x2="188" y2="72" stroke="#243E6E" stroke-width="2.6"/><polygon points="196,72 186,67 186,77" fill="#243E6E"/>' +
    '<rect x="202" y="42" width="118" height="60" rx="8" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/><text x="261" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="#B45309">Turbina</text><text x="261" y="86" text-anchor="middle" font-size="10" fill="#475569">E<tspan dy="2.4" font-size="74%">cinética</tspan><tspan dy="-2.4"> / rot.</tspan></text>' +
    '<line x1="320" y1="72" x2="356" y2="72" stroke="#D97706" stroke-width="2.6"/><polygon points="364,72 354,67 354,77" fill="#D97706"/>' +
    '<rect x="370" y="42" width="118" height="60" rx="8" fill="#DCFCE7" stroke="#15803D" stroke-width="2"/><text x="429" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="#15803D">Gerador</text><text x="429" y="86" text-anchor="middle" font-size="10" fill="#166534">P = η·ρ·g·Q·h</text>' +
    '<line x1="488" y1="72" x2="524" y2="72" stroke="#15803D" stroke-width="2.6"/><polygon points="532,72 522,67 522,77" fill="#15803D"/>' +
    '<rect x="538" y="42" width="70" height="60" rx="8" fill="#243E6E"/><text x="573" y="76" text-anchor="middle" font-size="11" font-weight="800" fill="#FFFFFF">MW</text>' +
    '</svg>',
  svgLegenda: 'A potência elétrica útil multiplica o rendimento global (tipicamente 80%–90%) pela potência hidráulica bruta ρgQh.',
  teoria: [
    {
      titulo: 'Equação Fundamental da Geração Hidrelétrica',
      eq: '$$P_{\\text{el}} = \\eta\\,\\rho\\,g\\,Q\\,h \\qquad \\left(Q = \\frac{V}{\\Delta t}\\text{ em m}^3/\\text{s}\\right)$$',
      html: 'Como $\\rho_{\\text{água}} = 1\\,000\\,\\text{kg/m}^3$ e $g \\approx 10\\,\\text{m/s}^2$, cada $1\\,\\text{m}^3/\\text{s}$ caindo de $1\\,\\text{m}$ gera cerca de $10\\,\\text{kW}$ brutos!'
    }
  ],
  parametros: [
    { nome: 'Queda $h$, vazão $Q$ e rendimento $\\eta$', faixa: 'Controles do painel', efeito: 'Calcula potência em $\\text{MW}$, perdas e estimativa de residências atendidas.' }
  ],
  minucias: [
    { titulo: 'Usinas de grande queda vs. grande vazão', desc: 'Itaipu combina alta vazão e grande queda (~120 m); usinas a fio d’água dependem sobretudo da vazão do rio.' }
  ],
  experimentos: [
    { titulo: 'Impacto do rendimento', desc: 'Reduza $\\eta$ de $90\\%$ para $75\\%$ e calcule quantos $\\text{MW}$ se perdem em atrito hidráulico e efeito Joule.' }
  ],
  errosComuns: [
    'Esquecer de converter vazão de $\\text{L/s}$ para $\\text{m}^3/\\text{s}$ ($\\div 1\\,000$).',
    'Usar porcentagem inteira ($85$) em vez de fração ($0{,}85$).'
  ],
  conexao: 'Conecta <strong>M1 (Potência & Rendimento)</strong>, <strong>M2 (Energia Potencial)</strong> e <strong>Matriz Energética Brasileira (ODS 7)</strong>.'
};
