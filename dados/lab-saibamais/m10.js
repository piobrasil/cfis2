/* =========================================================================
   CFIS II — Saiba Mais Detalhado dos Laboratórios • Módulo M10 (Calorimetria)
   Bancadas: curva, mistura
   ========================================================================= */
window.CFIS_LAB_SAIBAMAIS = window.CFIS_LAB_SAIBAMAIS || {};

window.CFIS_LAB_SAIBAMAIS['M10:curva'] = {
  resumo: 'A <strong>Curva de Aquecimento da Água</strong> revela os dois tipos de calor: nas <strong>rampas inclinadas</strong> há mudança de temperatura (calor sensível, $Q = mc\\Delta T$); nos <strong>patamares horizontais</strong> toda a energia é usada para quebrar ligações intermoleculares (calor latente, $Q = mL$) sem alterar $T$!',
  svg: '<svg viewBox="0 0 640 150" xmlns="http://www.w3.org/2000/svg" aria-label="Curva de aquecimento da água em 5 trechos">' +
    '<rect x="6" y="6" width="628" height="138" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<line x1="64" y1="122" x2="584" y2="122" stroke="#334155" stroke-width="2"/><polygon points="592,122 582,117 582,127" fill="#334155"/>' +
    '<line x1="64" y1="122" x2="64" y2="24" stroke="#334155" stroke-width="2"/><polygon points="64,18 59,27 69,27" fill="#334155"/>' +
    '<polyline points="70,114 130,90 230,90 340,46 490,46 565,24" fill="none" stroke="#243E6E" stroke-width="3.2"/>' +
    '<text x="180" y="82" text-anchor="middle" font-size="10" font-weight="800" fill="#0284C7">Fusão (0°C): mL<tspan dy="2.4" font-size="74%">f</tspan></text>' +
    '<text x="275" y="64" text-anchor="middle" font-size="10" font-weight="800" fill="#243E6E">Líq.: mcΔT</text>' +
    '<text x="415" y="38" text-anchor="middle" font-size="10" font-weight="800" fill="#B91C1C">Ebulição (100°C): mL<tspan dy="2.4" font-size="74%">v</tspan></text>' +
    '<text x="320" y="138" text-anchor="middle" font-size="10" fill="#475569">Q acumulado (kcal ou kJ) — note como o patamar de vaporização (540 cal/g) é quase 7× maior que o de fusão (80 cal/g)!</text>' +
    '</svg>',
  svgLegenda: 'Durante uma mudança de fase pura a pressão constante, a temperatura permanece absolutamente fixa!',
  teoria: [
    {
      titulo: 'As Duas Equações da Calorimetria',
      eq: '$$Q_{\\text{sens}} = m\\,c\\,\\Delta T \\qquad Q_{\\text{lat}} = m\\,L \\qquad (c_{\\text{água}} = 1\\,\\text{cal/g}\\,{}^{\\circ}\\text{C},\\; L_f = 80,\\; L_v = 540\\,\\text{cal/g})$$',
      html: 'Quanto menor o calor específico $c$, mais íngreme é a rampa (ex.: o gelo tem $c \\approx 0{,}5$, subindo o dobro mais rápido que a água líquida!).'
    }
  ],
  parametros: [
    { nome: 'Massa / Energia fornecida', faixa: 'Controles do painel', efeito: 'Percorre os 5 trechos (gelo, fusão, líquido, vaporização, vapor) tanto no aquecimento quanto no resfriamento.' }
  ],
  minucias: [
    { titulo: 'Conversão cal ↔ J', desc: '$1\\,\\text{cal} \\approx 4{,}186\\,\\text{J}$ (frequentemente arredondado para $4{,}2\\,\\text{J}$).' }
  ],
  experimentos: [
    { titulo: 'Compare fusão e vaporização', desc: 'Avance ao longo do gráfico e note que ferver toda a água consome $5{,}4\\times$ mais energia do que aquecê-la de $0$ a $100\\,{}^{\\circ}\\text{C}$!' }
  ],
  errosComuns: [
    'Esquecer de somar os patamares latentes ao calcular o calor total de gelo até vapor.',
    'Usar $c_{\\text{água}}$ no trecho do gelo ou do vapor.'
  ],
  conexao: 'Explica por que queimaduras de vapor a $100\\,{}^{\\circ}\\text{C}$ são muito mais graves que de água líquida a $100\\,{}^{\\circ}\\text{C}$!'
};

window.CFIS_LAB_SAIBAMAIS['M10:mistura'] = {
  resumo: 'No <strong>Calorímetro Virtual</strong> (sistema termicamente isolado), a soma de todos os calores trocados é zero: $\\sum Q_i = 0$. O simulador detecta automaticamente até casos sutis de <strong>fusão parcial do gelo</strong> (quando o equilíbrio estaciona exatamente em $0\\,{}^{\\circ}\\text{C}$)!',
  svg: '<svg viewBox="0 0 640 144" xmlns="http://www.w3.org/2000/svg" aria-label="Balanço térmico em calorímetro ideal">' +
    '<rect x="6" y="6" width="628" height="132" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<rect x="90" y="34" width="180" height="76" rx="10" fill="#FEE2E2" stroke="#B91C1C" stroke-width="2"/><text x="180" y="68" text-anchor="middle" font-size="11.5" font-weight="800" fill="#B91C1C">Corpo quente</text><text x="180" y="90" text-anchor="middle" font-size="10.5" fill="#991B1B">Q<tspan dy="2.4" font-size="74%">cedido</tspan><tspan dy="-2.4"> &lt; 0</tspan></text>' +
    '<line x1="276" y1="72" x2="358" y2="72" stroke="#D97706" stroke-width="3.2"/><polygon points="366,72 356,67 356,77" fill="#D97706"/><text x="320" y="60" text-anchor="middle" font-size="10" font-weight="800" fill="#B45309">fluxo Q</text>' +
    '<rect x="370" y="34" width="180" height="76" rx="10" fill="#E0F2FE" stroke="#0284C7" stroke-width="2"/><text x="460" y="68" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0284C7">Corpo frio / gelo</text><text x="460" y="90" text-anchor="middle" font-size="10.5" fill="#0369A1">Q<tspan dy="2.4" font-size="74%">recebido</tspan><tspan dy="-2.4"> &gt; 0</tspan></text>' +
    '<text x="320" y="130" text-anchor="middle" font-size="11" font-weight="800" fill="#243E6E">Sistema isolado: Q<tspan dy="2.4" font-size="74%">cedido</tspan><tspan dy="-2.4"> + Q</tspan><tspan dy="2.4" font-size="74%">recebido</tspan><tspan dy="-2.4"> = 0</tspan></text>' +
    '</svg>',
  svgLegenda: 'Sempre verifique primeiro se o calor disponível é suficiente para derreter todo o gelo antes de resolver para $T_f$!',
  teoria: [
    {
      titulo: 'Equilíbrio Térmico e Caso de Fusão Parcial',
      eq: '$$\\sum Q_i = 0 \\qquad T_{\\text{eq}} = \\frac{m_1 c_1 T_1 + m_2 c_2 T_2}{m_1 c_1 + m_2 c_2} \\;(\\text{sem mudança de fase})$$',
      html: 'Se houver gelo a $0\\,{}^{\\circ}\\text{C}$ e água quente a $T_q$: compare $Q_{\\text{disp}} = m_a c_a T_q$ com $Q_{\\text{fusão}} = m_g L_f$. Se $Q_{\\text{disp}} < Q_{\\text{fusão}}$, a mistura estaciona em <strong>$T_{\\text{eq}} = 0\\,{}^{\\circ}\\text{C}$</strong> com massa derretida $m_{\\text{der}} = Q_{\\text{disp}}/L_f$!'
    }
  ],
  parametros: [
    { nome: 'Massas e temperaturas iniciais', faixa: 'Controles do painel', efeito: 'Calcula automaticamente se há fusão parcial, total ou equilíbrio líquido simples.' }
  ],
  minucias: [
    { titulo: 'Capacidade térmica do calorímetro', desc: 'Em um calorímetro real, o próprio recipiente troca calor ($C = m c$); no modelo ideal despreza-se essa parcela.' }
  ],
  experimentos: [
    { titulo: 'Fusão parcial', desc: 'Adicione bastante gelo com pouca água morna e confirme $T_f = 0\\,{}^{\\circ}\\text{C}$ com parte do gelo ainda sólido!' }
  ],
  errosComuns: [
    'Obter $T_f < 0\\,{}^{\\circ}\\text{C}$ ao misturar água quente e gelo a $0\\,{}^{\\circ}\\text{C}$ (impossível — esqueceu de checar fusão parcial!).'
  ],
  conexao: 'Aplicado em engenharia química, climatização e experimentos clássicos de calor específico.'
};
