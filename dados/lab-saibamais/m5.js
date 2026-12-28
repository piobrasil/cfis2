/* =========================================================================
   CFIS II — Saiba Mais Detalhado dos Laboratórios • Módulo M5 (Energia & Escape)
   Bancadas: poco, escape
   ========================================================================= */
window.CFIS_LAB_SAIBAMAIS = window.CFIS_LAB_SAIBAMAIS || {};

window.CFIS_LAB_SAIBAMAIS['M5:poco'] = {
  resumo: 'Em escalas planetárias, $g$ não é constante e o zero de energia potencial fica no <strong>infinito</strong> ($U(\\infty) = 0$). Assim, a energia potencial é sempre negativa: $U(r) = -GMm/r$, formando um <strong>poço gravitacional</strong> que define se a sonda fica presa ou escapa!',
  svg: '<svg viewBox="0 0 640 150" xmlns="http://www.w3.org/2000/svg" aria-label="Poço de potencial gravitacional U(r) = -GMm/r">' +
    '<rect x="6" y="6" width="628" height="138" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<line x1="64" y1="42" x2="574" y2="42" stroke="#334155" stroke-width="2"/><text x="560" y="34" text-anchor="end" font-size="10.5" font-weight="800" fill="#334155">E = 0 (limiar parabólico)</text>' +
    '<path d="M90 130 Q140 50 560 46" fill="none" stroke="#243E6E" stroke-width="3"/>' +
    '<line x1="64" y1="86" x2="400" y2="86" stroke="#15803D" stroke-width="2" stroke-dasharray="5,3"/><text x="410" y="90" font-size="10.5" font-weight="800" fill="#15803D">E &lt; 0: órbita ligada!</text>' +
    '<line x1="64" y1="24" x2="540" y2="24" stroke="#B91C1C" stroke-width="2" stroke-dasharray="5,3"/><text x="540" y="18" text-anchor="end" font-size="10.5" font-weight="800" fill="#B91C1C">E &gt; 0: escape hiperbólico!</text>' +
    '<text x="155" y="124" font-size="10.5" font-weight="800" fill="#243E6E">U(r) = −GMm / r</text>' +
    '</svg>',
  svgLegenda: 'A distância vertical entre a linha horizontal $E$ e a curva $U(r)$ é exatamente a energia cinética $E_c(r) \\ge 0$!',
  teoria: [
    {
      titulo: 'Classificação Energética de Trajetórias',
      eq: '$$E = \\frac{1}{2}mv^2 - \\frac{GMm}{r} \\qquad \\begin{cases} E < 0 \\implies \\text{Elipse / Círculo (ligada)} \\\\ E = 0 \\implies \\text{Parábola (escape exato)} \\\\ E > 0 \\implies \\text{Hipérbole (escapa com } v_\\infty > 0\\text{)} \\end{cases}$$',
      html: 'Em uma órbita circular, $E_c = -\\frac{1}{2}U = +\\frac{GMm}{2r}$ e a energia total vale $E = -\\frac{GMm}{2r} < 0$ (Teorema do Virial).'
    }
  ],
  parametros: [
    { nome: 'Energia mecânica $E$ / Velocidade inicial', faixa: 'Controles do painel', efeito: 'Alterna os regimes ligado ($E<0$), parabólico ($E=0$) e hiperbólico ($E>0$).' }
  ],
  minucias: [
    { titulo: 'Por que U é negativa?', desc: 'Porque $U = 0$ no infinito e a gravidade é atrativa: ao cair em direção ao planeta, a sonda perde energia potencial (valores mais negativos) e ganha cinética.' }
  ],
  experimentos: [
    { titulo: 'Ponto de retorno', desc: 'No regime $E < 0$, observe o ponto onde a linha horizontal $E$ cruza a curva $U(r)$: ali $E_c = 0$ (afélio máximo).' }
  ],
  errosComuns: [
    'Usar $U = mgh$ para altitudes muito grandes (só vale perto da superfície, quando $h \\ll R$!).'
  ],
  conexao: 'Explica por que sondas interplanetárias precisam sair do poço de potencial terrestre (<strong>M5 2.2</strong>).'
};

window.CFIS_LAB_SAIBAMAIS['M5:escape'] = {
  resumo: 'A <strong>velocidade de escape</strong> ($v_{\\text{esc}} = \\sqrt{2GM/R}$) é a velocidade mínima para que um objeto saia do campo gravitacional do astro e chegue ao infinito com velocidade nula ($E = 0$), <strong>independentemente da massa do foguete</strong>!',
  svg: '<svg viewBox="0 0 640 144" xmlns="http://www.w3.org/2000/svg" aria-label="Comparação entre velocidade orbital e de escape">' +
    '<rect x="6" y="6" width="628" height="132" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<text x="320" y="34" text-anchor="middle" font-size="12.5" font-weight="800" fill="#243E6E">v<tspan dy="2.4" font-size="74%">esc</tspan><tspan dy="-2.4"> = √2 · v</tspan><tspan dy="2.4" font-size="74%">orb</tspan><tspan dy="-2.4">  ≈  1,414 × v</tspan><tspan dy="2.4" font-size="74%">orb</tspan><tspan dy="-2.4"> (independe de m!)</tspan></text>' +
    '<text x="48" y="66" font-size="11" font-family="monospace" font-weight="700" fill="#334155">Terra (v<tspan dy="2.4" font-size="74%">esc</tspan><tspan dy="-2.4">)</tspan></text><rect x="168" y="52" width="180" height="20" rx="4" fill="#243E6E"/><text x="358" y="66" font-size="11" font-family="monospace" font-weight="800" fill="#243E6E">11,2 km/s</text>' +
    '<text x="48" y="96" font-size="11" font-family="monospace" font-weight="700" fill="#334155">Lua (v<tspan dy="2.4" font-size="74%">esc</tspan><tspan dy="-2.4">)</tspan></text><rect x="168" y="82" width="38" height="20" rx="4" fill="#64748B"/><text x="216" y="96" font-size="11" font-family="monospace" font-weight="800" fill="#64748B">2,4 km/s</text>' +
    '<text x="48" y="124" font-size="11" font-family="monospace" font-weight="700" fill="#334155">Júpiter (v<tspan dy="2.4" font-size="74%">esc</tspan><tspan dy="-2.4">)</tspan></text><rect x="168" y="110" width="420" height="20" rx="4" fill="#D97706"/><text x="596" y="124" text-anchor="end" font-size="11" font-family="monospace" font-weight="800" fill="#FFFFFF">59,5 km/s</text>' +
    '</svg>',
  svgLegenda: 'A baixa velocidade de escape da Lua explica por que ela não consegue reter uma atmosfera espessa!',
  teoria: [
    {
      titulo: 'Dedução pela Conservação da Energia',
      eq: '$$\\frac{1}{2}m\\,v_{\\text{esc}}^2 - \\frac{GMm}{R} = 0 \\implies v_{\\text{esc}} = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2gR} = \\sqrt{2}\\,v_{\\text{orb}}$$',
      html: 'Se for lançada com $v_0 > v_{\\text{esc}}$, a sonda ainda conserva velocidade no infinito: $v_\\infty = \\sqrt{v_0^2 - v_{\\text{esc}}^2}$.'
    }
  ],
  parametros: [
    { nome: 'Astro / Velocidade de lançamento', faixa: 'Controles do painel', efeito: 'Testa queda de volta, órbita circular, elíptica, parabólica e escape hiperbólico.' }
  ],
  minucias: [
    { titulo: 'Ausência de atmosfera no modelo', desc: 'A fórmula desconsidera arrasto atmosférico; foguetes reais aceleram progressivamente durante a subida para reduzir perdas aerodinâmicas.' }
  ],
  experimentos: [
    { titulo: 'Regra do $\\sqrt{2}$', desc: 'Compare $v_{\\text{orb}}$ ($7{,}9\\,\\text{km/s}$) e $v_{\\text{esc}}$ ($11{,}2\\,\\text{km/s}$) na Terra e confirme $11{,}2 / 7{,}9 \\approx 1{,}41$.' }
  ],
  errosComuns: [
    'Achar que um foguete mais pesado exige maior velocidade de escape (a massa $m$ se cancela!).'
  ],
  conexao: 'Aplicado em missões espaciais, retenção de atmosferas planetárias e definição do raio de Schwarzschild (buracos negros).'
};
