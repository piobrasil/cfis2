/* =========================================================================
   CFIS II — Saiba Mais Detalhado dos Laboratórios • Módulo M7 (Empuxo)
   Bancadas: tanque, iceberg, coroa
   ========================================================================= */
window.CFIS_LAB_SAIBAMAIS = window.CFIS_LAB_SAIBAMAIS || {};

window.CFIS_LAB_SAIBAMAIS['M7:tanque'] = {
  resumo: 'O <strong>Princípio de Arquimedes</strong> afirma que todo corpo mergulhado em um fluido sofre uma força vertical para cima (<strong>Empuxo</strong>) igual ao peso do volume de fluido deslocado: $E = \\rho_f\\,g\\,V_{\\text{sub}}$. O dinamômetro exibe o <strong>peso aparente</strong> $P_{\\text{ap}} = P - E$!',
  svg: '<svg viewBox="0 0 640 150" xmlns="http://www.w3.org/2000/svg" aria-label="Empuxo versus peso no tanque">' +
    '<rect x="6" y="6" width="628" height="138" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<rect x="80" y="42" width="160" height="88" fill="rgba(2,132,199,0.22)" stroke="#243E6E" stroke-width="2.2"/>' +
    '<rect x="132" y="62" width="56" height="46" rx="6" fill="#FEF3C7" stroke="#D97706" stroke-width="2.2"/>' +
    '<line x1="160" y1="62" x2="160" y2="28" stroke="#15803D" stroke-width="3.2"/><polygon points="160,20 154,30 166,30" fill="#15803D"/><text x="176" y="34" font-size="11" font-weight="800" fill="#15803D">E</text>' +
    '<line x1="160" y1="108" x2="160" y2="128" stroke="#B91C1C" stroke-width="3.2"/><polygon points="160,136 154,126 166,126" fill="#B91C1C"/><text x="176" y="128" font-size="11" font-weight="800" fill="#B91C1C">P</text>' +
    '<text x="435" y="48" text-anchor="middle" font-size="12" font-weight="800" fill="#243E6E">Comparação de densidades</text>' +
    '<text x="435" y="72" text-anchor="middle" font-size="11" font-family="monospace" fill="#15803D">ρ<tspan dy="2.4" font-size="74%">c</tspan><tspan dy="-2.4"> &lt; ρ</tspan><tspan dy="2.4" font-size="74%">f</tspan><tspan dy="-2.4">  ⇒  FLUTUA (V</tspan><tspan dy="2.4" font-size="74%">sub</tspan><tspan dy="-2.4">/V = ρ</tspan><tspan dy="2.4" font-size="74%">c</tspan><tspan dy="-2.4">/ρ</tspan><tspan dy="2.4" font-size="74%">f</tspan><tspan dy="-2.4">)</tspan></text>' +
    '<text x="435" y="94" text-anchor="middle" font-size="11" font-family="monospace" fill="#B45309">ρ<tspan dy="2.4" font-size="74%">c</tspan><tspan dy="-2.4"> = ρ</tspan><tspan dy="2.4" font-size="74%">f</tspan><tspan dy="-2.4">  ⇒  Equilíbrio indiferente</tspan></text>' +
    '<text x="435" y="116" text-anchor="middle" font-size="11" font-family="monospace" fill="#B91C1C">ρ<tspan dy="2.4" font-size="74%">c</tspan><tspan dy="-2.4"> &gt; ρ</tspan><tspan dy="2.4" font-size="74%">f</tspan><tspan dy="-2.4">  ⇒  AFUNDA (P</tspan><tspan dy="2.4" font-size="74%">ap</tspan><tspan dy="-2.4"> = P − E)</tspan></text>' +
    '</svg>',
  svgLegenda: 'Atenção: o empuxo depende da densidade do FLUIDO ($\\rho_f$), nunca da densidade do objeto!',
  teoria: [
    {
      titulo: 'Fórmula de Arquimedes e Peso Aparente',
      eq: '$$E = \\rho_f\\,g\\,V_{\\text{sub}} \\qquad P_{\\text{ap}} = P - E = (\\rho_c - \\rho_f)\\,g\\,V$$',
      html: 'Se o corpo afunda completamente, $V_{\\text{sub}} = V$ (volume total). Se flutua livremente, o equilíbrio impõe $E = P$.'
    }
  ],
  parametros: [
    { nome: 'Material do bloco / Fluido', faixa: 'Presets variados', efeito: 'Altera $\\rho_c$ e $\\rho_f$, animando a flutuação ou afundamento amortecido e atualizando o dinamômetro.' }
  ],
  minucias: [
    { titulo: 'Vetores proporcionais P e E', desc: 'Enquanto o bloco oscila até o equilíbrio, o comprimento de $E$ varia exatamente conforme a fração submersa.' }
  ],
  experimentos: [
    { titulo: 'Empuxo em óleo vs. água', desc: 'Mergulhe o mesmo bloco metálico na água e no óleo: confirme que $E$ é maior na água (mais densa) e $P_{\\text{ap}}$ fica menor!' }
  ],
  errosComuns: [
    'Usar a densidade do <em>corpo</em> na fórmula do empuxo ($E = \\rho_f g V_{\\text{sub}}$ usa $\\rho_f$!).'
  ],
  conexao: 'Explica navios, submarinos, balões atmosféricos e os laboratórios de Iceberg e Coroa de Arquimedes.'
};

window.CFIS_LAB_SAIBAMAIS['M7:iceberg'] = {
  resumo: 'Por que apenas cerca de <strong>10% de um iceberg</strong> aparece acima da superfície do mar? Porque na flutuação livre ($E = P$), a fração submersa é exatamente a razão das densidades: $f_{\\text{sub}} = \\rho_{\\text{gelo}}/\\rho_{\\text{água}}$!',
  svg: '<svg viewBox="0 0 640 148" xmlns="http://www.w3.org/2000/svg" aria-label="Fração submersa de um iceberg">' +
    '<rect x="6" y="6" width="628" height="136" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<rect x="40" y="54" width="260" height="76" fill="rgba(2,132,199,0.24)"/>' +
    '<line x1="40" y1="54" x2="300" y2="54" stroke="#0284C7" stroke-width="2.4"/>' +
    '<polygon points="118,54 148,30 198,34 222,54 206,118 134,116" fill="#E0F2FE" stroke="#243E6E" stroke-width="2.2"/>' +
    '<text x="172" y="48" text-anchor="middle" font-size="9.5" font-weight="800" fill="#243E6E">~10%</text>' +
    '<text x="172" y="88" text-anchor="middle" font-size="11" font-weight="800" fill="#0284C7">~90% submerso!</text>' +
    '<text x="468" y="58" text-anchor="middle" font-size="12" font-weight="800" fill="#243E6E">f<tspan dy="2.4" font-size="74%">sub</tspan><tspan dy="-2.4"> = V</tspan><tspan dy="2.4" font-size="74%">sub</tspan><tspan dy="-2.4"> / V = ρ</tspan><tspan dy="2.4" font-size="74%">c</tspan><tspan dy="-2.4"> / ρ</tspan><tspan dy="2.4" font-size="74%">f</tspan></text>' +
    '<text x="468" y="84" text-anchor="middle" font-size="11" font-family="monospace" fill="#0284C7">Gelo (917) / Mar (1025) ≈ 89,5%</text>' +
    '<text x="468" y="106" text-anchor="middle" font-size="10.5" fill="#475569">Emerso: 1 − f<tspan dy="2.4" font-size="74%">sub</tspan><tspan dy="-2.4"> ≈ 10,5%</tspan></text>' +
    '</svg>',
  svgLegenda: 'Apenas a razão das densidades define quanto fica abaixo da linha d’água — o tamanho total do iceberg não muda a porcentagem!',
  teoria: [
    {
      titulo: 'Dedução da Fração Submersa',
      eq: '$$\\rho_f g V_{\\text{sub}} = \\rho_c g V \\implies \\frac{V_{\\text{sub}}}{V} = \\frac{\\rho_c}{\\rho_f} \\qquad \\frac{V_{\\text{em}}}{V} = 1 - \\frac{\\rho_c}{\\rho_f}$$',
      html: 'Se o gelo derrete em água pura, o nível da água <strong>não sobe</strong> — porque o volume de água formado ao derreter é exatamente igual ao $V_{\\text{sub}}$ que o gelo já deslocava!'
    }
  ],
  parametros: [
    { nome: 'Densidade do corpo e do fluido', faixa: 'Controles do painel', efeito: 'Altera em tempo real a linha d’água e as porcentagens emersa e submersa.' }
  ],
  minucias: [
    { titulo: 'Mar Morto vs. água doce', desc: 'A alta salinidade aumenta $\\rho_f$, diminuindo a fração submersa — por isso é tão fácil boiar no Mar Morto!' }
  ],
  experimentos: [
    { titulo: 'Gelo no álcool vs. água', desc: 'Reduza $\\rho_f$ para baixo de $917\\,\\text{kg/m}^3$ e observe o cubo de gelo afundar!' }
  ],
  errosComuns: [
    'Achar que um bloco maior teria uma porcentagem maior submersa.'
  ],
  conexao: 'Explica flutuação de navios (linha de Plimsoll) e dinâmica de geleiras oceânicas.'
};

window.CFIS_LAB_SAIBAMAIS['M7:coroa'] = {
  resumo: 'Reproduza o experimento lendário de <strong>Arquimedes</strong>: pesando a coroa no ar ($P$) e submersa na água ($P_{\\text{ap}}$), o empuxo revela o volume exato e a <strong>densidade real do material</strong> — desmascarando se é ouro puro ou liga adulterada!',
  svg: '<svg viewBox="0 0 640 144" xmlns="http://www.w3.org/2000/svg" aria-label="Determinação da densidade pela pesagem no ar e na água">' +
    '<rect x="6" y="6" width="628" height="132" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<text x="320" y="34" text-anchor="middle" font-size="12.5" font-weight="800" fill="#243E6E">Truque de Arquimedes: sem precisar medir o volume geométrico!</text>' +
    '<rect x="52" y="54" width="160" height="58" rx="8" fill="#F8FAFC" stroke="#243E6E" stroke-width="2"/><text x="132" y="79" text-anchor="middle" font-size="11.5" font-weight="800" fill="#243E6E">No ar: P</text><text x="132" y="99" text-anchor="middle" font-size="10" fill="#475569">peso real</text>' +
    '<rect x="240" y="54" width="160" height="58" rx="8" fill="#E0F2FE" stroke="#0284C7" stroke-width="2"/><text x="320" y="79" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0284C7">Na água: P<tspan dy="2.4" font-size="74%">ap</tspan></text><text x="320" y="99" text-anchor="middle" font-size="10" fill="#475569">E = P − P<tspan dy="2.4" font-size="74%">ap</tspan></text>' +
    '<rect x="428" y="54" width="160" height="58" rx="8" fill="#DCFCE7" stroke="#15803D" stroke-width="2"/><text x="508" y="79" text-anchor="middle" font-size="11.5" font-weight="800" fill="#15803D">ρ<tspan dy="2.4" font-size="74%">c</tspan><tspan dy="-2.4"> = ρ</tspan><tspan dy="2.4" font-size="74%">f</tspan><tspan dy="-2.4"> · P/E</tspan></text><text x="508" y="99" text-anchor="middle" font-size="10" fill="#166534">Ouro: 19,3 g/cm³</text>' +
    '</svg>',
  svgLegenda: 'A razão $P / (P - P_{\\text{ap}})$ revela imediatamente se o objeto é de ouro puro ou de uma liga menos densa.',
  teoria: [
    {
      titulo: 'Densidade via Pesagem Hidrostática',
      eq: '$$E = P - P_{\\text{ap}} = \\rho_f g V \\implies \\frac{P}{E} = \\frac{\\rho_c}{\\rho_f} \\implies \\rho_c = \\rho_f\\,\\frac{P}{P - P_{\\text{ap}}}$$',
      html: 'Como o volume $V$ da coroa irregular é difícil de medir diretamente, usar $E = P - P_{\\text{ap}}$ cancela $V$ e $g$ de uma só vez!'
    }
  ],
  parametros: [
    { nome: 'Massa $m$ / Composição', faixa: '$0{,}5$ a $5{,}0\\,\\text{kg}$', efeito: 'Altera $P$, $P_{\\text{ap}}$, $E$ e a densidade aparente para comparação com ouro ($19{,}3\\,\\text{g/cm}^3$).' }
  ],
  minucias: [
    { titulo: 'Mistura ouro + prata', desc: 'Quanto maior a fração de prata ($10{,}5\\,\\text{g/cm}^3$), maior fica o volume para a mesma massa, aumentando $E$ e derrubando $P_{\\text{ap}}$!' }
  ],
  experimentos: [
    { titulo: 'Teste de autenticidade', desc: 'Compare o mesmo peso de ouro puro com uma liga adulterada: note como a perda aparente $E$ cresce imediatamente!' }
  ],
  errosComuns: [
    'Dividir $P$ por $P_{\\text{ap}}$ em vez de dividir $P$ por $E = P - P_{\\text{ap}}$.'
  ],
  conexao: 'Método ainda utilizado hoje em laboratórios de materiais para determinar densidade de sólidos irregulares e pureza de ligas.'
};
