/* =========================================================================
   CFIS II — Saiba Mais Detalhado dos Laboratórios • Módulo M4 (Gravitação)
   Bancadas: kepler, orbita
   ========================================================================= */
window.CFIS_LAB_SAIBAMAIS = window.CFIS_LAB_SAIBAMAIS || {};

window.CFIS_LAB_SAIBAMAIS['M4:kepler'] = {
  resumo: 'O simulador resolve numericamente a <strong>Equação de Kepler</strong> ($M = E - e\\sin E$) para desenhar uma órbita elíptica verdadeira! Você comprova ao vivo as três leis: forma elíptica com o Sol em um foco, <strong>áreas iguais em tempos iguais</strong> (rápido no periélio, lento no afélio) e a relação harmônica $T^2 \\propto a^3$.',
  svg: '<svg viewBox="0 0 640 150" xmlns="http://www.w3.org/2000/svg" aria-label="Órbita elíptica e Segunda Lei de Kepler">' +
    '<rect x="6" y="6" width="628" height="138" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<ellipse cx="260" cy="76" rx="160" ry="54" fill="#F8FAFC" stroke="#243E6E" stroke-width="2.4"/>' +
    '<path d="M168 76 L100 76 A160 54 0 0 1 118 52 Z" fill="rgba(217,119,6,0.28)" stroke="#D97706" stroke-width="1.4"/>' +
    '<path d="M168 76 L412 64 A160 54 0 0 1 412 88 Z" fill="rgba(21,128,61,0.25)" stroke="#15803D" stroke-width="1.4"/>' +
    '<circle cx="168" cy="76" r="10" fill="#F59E0B" stroke="#B45309" stroke-width="2"/><text x="168" y="99" text-anchor="middle" font-size="9.5" font-weight="800" fill="#B45309">Sol (foco)</text>' +
    '<text x="86" y="79" text-anchor="end" font-size="10" font-weight="800" fill="#B45309">Periélio</text>' +
    '<text x="428" y="80" font-size="10" font-weight="800" fill="#15803D">Afélio</text>' +
    '<text x="530" y="58" text-anchor="middle" font-size="11" font-weight="800" fill="#243E6E">2ª Lei: Áreas iguais</text>' +
    '<text x="530" y="80" text-anchor="middle" font-size="10.5" font-family="monospace" fill="#15803D">A₁ = A₂  (mesmo Δt)</text>' +
    '<text x="530" y="102" text-anchor="middle" font-size="10.5" font-family="monospace" fill="#B45309">r<tspan dy="2.4" font-size="74%">p</tspan><tspan dy="-2.4">·v</tspan><tspan dy="2.4" font-size="74%">p</tspan><tspan dy="-2.4"> = r</tspan><tspan dy="2.4" font-size="74%">a</tspan><tspan dy="-2.4">·v</tspan><tspan dy="2.4" font-size="74%">a</tspan></text>' +
    '</svg>',
  svgLegenda: 'A conservação do momento angular L = m·r·v⊥ obriga o planeta a acelerar perto do Sol (periélio).',
  teoria: [
    {
      titulo: 'As Três Leis de Kepler',
      eq: '$$r_p = a(1-e) \\qquad r_a = a(1+e) \\qquad \\frac{dA}{dt} = \\frac{L}{2m} = \\text{cte} \\qquad \\frac{T^2}{a^3} = \\frac{4\\pi^2}{GM}$$',
      html: 'A excentricidade $e \\in [0, 1)$ mede o achatamento da elipse ($e = 0$ é círculo perfeito). A 3ª Lei conecta o período $T$ diretamente ao semieixo maior $a$ e à massa do astro central $M$!'
    }
  ],
  parametros: [
    { nome: 'Excentricidade $e$ e semieixo $a$', faixa: 'Controles do painel', efeito: 'Altera o formato da elipse, a distância dos focos e a diferença entre $v_{\\text{peri}}$ e $v_{\\text{afé}}$.' }
  ],
  minucias: [
    { titulo: 'Equação de Kepler numérica', desc: 'A posição orbital é resolvida via iteração de Newton-Raphson em $M = E - e\\sin E$, garantindo movimento fisicamente fiel (e não velocidade angular constante falsa!).' }
  ],
  experimentos: [
    { titulo: 'Comprove $r_p \\cdot v_p = r_a \\cdot v_a$', desc: 'Aumente $e$ para $0{,}6$ e compare os valores lidos no periélio e no afélio.' }
  ],
  errosComuns: [
    'Achar que o Sol fica no centro da elipse (ele fica em um dos <strong>focos</strong>!).',
    'Usar a fórmula $T^2/a^3 = 1$ (em anos²/UA³) para planetas orbitando <em>outra estrela</em> que não o Sol.'
  ],
  conexao: 'Base da mecânica celeste e da análise energética orbital em <strong>M5 (Poço & Velocidade de Escape)</strong>.'
};

window.CFIS_LAB_SAIBAMAIS['M4:orbita'] = {
  resumo: 'Em uma órbita circular, a própria <strong>força gravitacional</strong> faz o papel de força centrípeta: $GMm/r^2 = mv^2/r$. Quanto mais alto o satélite orbita, <strong>menor</strong> é sua velocidade orbital e <strong>maior</strong> é seu período!',
  svg: '<svg viewBox="0 0 640 144" xmlns="http://www.w3.org/2000/svg" aria-label="Equilíbrio entre força gravitacional e aceleração centrípeta">' +
    '<rect x="6" y="6" width="628" height="132" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<circle cx="170" cy="72" r="26" fill="#0284C7" stroke="#243E6E" stroke-width="2"/><text x="170" y="76" text-anchor="middle" font-size="10.5" font-weight="800" fill="#FFFFFF">Terra</text>' +
    '<circle cx="170" cy="72" r="56" fill="none" stroke="#243E6E" stroke-width="2" stroke-dasharray="5,3"/>' +
    '<circle cx="226" cy="72" r="6" fill="#D97706"/>' +
    '<line x1="226" y1="72" x2="226" y2="34" stroke="#15803D" stroke-width="2.6"/><polygon points="226,27 221,37 231,37" fill="#15803D"/>' +
    '<line x1="226" y1="72" x2="198" y2="72" stroke="#B91C1C" stroke-width="2.6"/><polygon points="191,72 201,67 201,77" fill="#B91C1C"/>' +
    '<text x="235" y="42" font-size="10.5" font-weight="800" fill="#15803D">v<tspan dy="2.4" font-size="74%">orb</tspan></text><text x="210" y="88" text-anchor="middle" font-size="10" font-weight="800" fill="#B91C1C">F<tspan dy="2.4" font-size="74%">g</tspan></text>' +
    '<text x="455" y="54" text-anchor="middle" font-size="12" font-weight="800" fill="#243E6E">v<tspan dy="2.4" font-size="74%">orb</tspan><tspan dy="-2.4"> = √(G·M / r)</tspan></text>' +
    '<text x="455" y="80" text-anchor="middle" font-size="11" font-family="monospace" fill="#334155">LEO (~400 km): v ≈ 7,7 km/s • T ≈ 92 min</text>' +
    '<text x="455" y="102" text-anchor="middle" font-size="11" font-family="monospace" fill="#15803D">Geoest. (~35.800 km): v ≈ 3,1 km/s • T = 24 h</text>' +
    '</svg>',
  svgLegenda: 'A velocidade orbital independe completamente da massa m do satélite!',
  teoria: [
    {
      titulo: 'Gravitação Universal e Velocidade Orbital',
      eq: '$$F_g = \\frac{G\\,M\\,m}{r^2} = \\frac{m\\,v^2}{r} \\implies v_{\\text{orb}} = \\sqrt{\\frac{GM}{r}} \\qquad r = R_{\\text{planeta}} + h$$',
      html: 'Um satélite em órbita está na verdade em <strong>queda livre permanente</strong> em torno do planeta — sua velocidade tangencial faz a superfície curvar-se na mesma taxa em que ele cai!'
    }
  ],
  parametros: [
    { nome: 'Altitude $h$ / Planeta', faixa: 'Controles do painel', efeito: 'Altera $r = R + h$, $v_{\\text{orb}}$, $T$ e a gravidade local $g(h) = GM/r^2$.' }
  ],
  minucias: [
    { titulo: 'Atenção ao raio total r', desc: 'Nunca substitua apenas a altitude $h$ em $GM/r^2$: é obrigatório somar o raio do planeta ($r = R + h$).' }
  ],
  experimentos: [
    { titulo: 'Satélite geoestacionário', desc: 'Aumente a altitude até encontrar $T \\approx 24\\,\\text{h}$ ($h \\approx 35\\,786\\,\\text{km}$): o satélite acompanha exatamente a rotação da Terra!' }
  ],
  errosComuns: [
    'Esquecer de somar $R_{\\text{Terra}}$ à altitude $h$.',
    'Dizer que astronautas na ISS estão “sem gravidade” (lá $g \\approx 8{,}7\\,\\text{m/s}^2$ — eles estão em queda livre junto com a estação!).'
  ],
  conexao: 'Conecta diretamente à <strong>Velocidade de Escape ($v_{\\text{esc}} = \\sqrt{2}\\,v_{\\text{orb}}$, M5)</strong>.'
};
