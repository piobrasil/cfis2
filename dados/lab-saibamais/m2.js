/* =========================================================================
   CFIS II — Saiba Mais Detalhado dos Laboratórios • Módulo M2 (Energia & TEC)
   Bancadas: tec, peso, mola
   ========================================================================= */
window.CFIS_LAB_SAIBAMAIS = window.CFIS_LAB_SAIBAMAIS || {};

window.CFIS_LAB_SAIBAMAIS['M2:tec'] = {
  resumo: 'O <strong>Teorema da Energia Cinética (TEC)</strong> estabelece a ponte exata entre forças e velocidade: a variação da energia cinética $\\Delta E_c$ é igual ao <strong>trabalho da força resultante</strong> ($W_R = \\sum W_i$), sem precisar encontrar o tempo!',
  svg: '<svg viewBox="0 0 640 144" xmlns="http://www.w3.org/2000/svg" aria-label="Teorema da Energia Cinética com barras">' +
    '<rect x="6" y="6" width="628" height="132" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<text x="320" y="30" text-anchor="middle" font-size="12.5" font-weight="800" fill="#243E6E">Balanço do TEC: E<tspan dy="2.4" font-size="74%">c</tspan><tspan dy="-2.4">(inicial) + W</tspan><tspan dy="2.4" font-size="74%">resultante</tspan><tspan dy="-2.4"> = E</tspan><tspan dy="2.4" font-size="74%">c</tspan><tspan dy="-2.4">(final)</tspan></text>' +
    '<rect x="70" y="56" width="120" height="54" rx="6" fill="#E0F2FE" stroke="#243E6E" stroke-width="2"/><text x="130" y="88" text-anchor="middle" font-size="12" font-weight="800" fill="#243E6E">½mv₀²</text>' +
    '<text x="218" y="90" text-anchor="middle" font-size="22" font-weight="900" fill="#334155">+</text>' +
    '<rect x="246" y="48" width="144" height="62" rx="6" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/><text x="318" y="84" text-anchor="middle" font-size="12" font-weight="800" fill="#B45309">W<tspan dy="2.4" font-size="74%">R</tspan><tspan dy="-2.4"> = F</tspan><tspan dy="2.4" font-size="74%">R</tspan><tspan dy="-2.4">·d</tspan></text>' +
    '<text x="418" y="90" text-anchor="middle" font-size="22" font-weight="900" fill="#334155">=</text>' +
    '<rect x="446" y="42" width="134" height="68" rx="6" fill="#DCFCE7" stroke="#15803D" stroke-width="2"/><text x="513" y="81" text-anchor="middle" font-size="12" font-weight="800" fill="#15803D">½mv²</text>' +
    '</svg>',
  svgLegenda: 'Se $W_R > 0$ o carrinho ganha rapidez; se $W_R < 0$ (frenagem) ele perde energia cinética.',
  teoria: [
    {
      titulo: 'Enunciado do TEC',
      eq: '$$W_R = \\Delta E_c = \\frac{1}{2}m\\,v^2 - \\frac{1}{2}m\\,v_0^2$$',
      html: 'O TEC é válido para <strong>qualquer</strong> tipo de força (constante ou variável, conservativa ou dissipativa) e para trajetórias retas ou curvas!'
    }
  ],
  parametros: [
    { nome: 'Massa $m$, $v_0$, $F_R$ e distância $d$', faixa: 'Controles do painel', efeito: 'Atualiza as barras de $E_{c0}$, $W_R$, $E_c$ e a velocidade final $v$ na pista.' }
  ],
  minucias: [
    { titulo: 'Frenagem completa', desc: 'Quando $W_R = -E_{c0}$, o carrinho zera sua velocidade exatamente após percorrer a distância de frenagem $d = mv_0^2/(2|F_R|)$!' }
  ],
  experimentos: [
    { titulo: 'Dobro da velocidade = 4× mais energia', desc: 'Dobre $v_0$ e observe a barra de $E_c$ crescer $4\\times$, exigindo $4\\times$ mais trabalho (ou distância) para frear.' }
  ],
  errosComuns: [
    'Usar apenas uma força quando há atrito (é preciso somar TODOS os trabalhos!).',
    'Esquecer que $E_c$ depende do quadrado da velocidade ($v^2$).'
  ],
  conexao: 'É a versão energética da Equação de Torricelli e o alicerce da <strong>Conservação da Energia (M3)</strong>.'
};

window.CFIS_LAB_SAIBAMAIS['M2:peso'] = {
  resumo: 'A força peso é <strong>conservativa</strong>: o trabalho realizado entre dois pontos depende <strong>apenas do desnível vertical $\\Delta h$</strong>, nunca do formato do caminho (rampa reta, curva ou escada)!',
  svg: '<svg viewBox="0 0 640 144" xmlns="http://www.w3.org/2000/svg" aria-label="Independência do caminho no trabalho do peso">' +
    '<rect x="6" y="6" width="628" height="132" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<line x1="70" y1="36" x2="260" y2="36" stroke="#94A3B8" stroke-dasharray="4,3"/>' +
    '<line x1="70" y1="112" x2="540" y2="112" stroke="#334155" stroke-width="2"/>' +
    '<line x1="120" y1="36" x2="120" y2="112" stroke="#243E6E" stroke-width="2.8"/>' +
    '<line x1="120" y1="36" x2="320" y2="112" stroke="#D97706" stroke-width="2.8"/>' +
    '<path d="M120 36 Q280 28 380 76 T510 112" fill="none" stroke="#15803D" stroke-width="2.8"/>' +
    '<text x="340" y="34" font-size="11.5" font-weight="800" fill="#243E6E">Mesmo desnível Δh ⇒ MESMO trabalho W<tspan dy="2.4" font-size="74%">P</tspan><tspan dy="-2.4"> = ±mgΔh!</tspan></text>' +
    '</svg>',
  svgLegenda: 'Na descida $W_P > 0$ (energia potencial vira cinética); na subida $W_P < 0$ (energia é armazenada como $U_g$).',
  teoria: [
    {
      titulo: 'Trabalho do Peso e Energia Potencial Gravitacional',
      eq: '$$W_P = -\\Delta U_g = mg(h_0 - h_f) \\qquad U_g = m\\,g\\,h$$',
      html: 'O nível de referência $h = 0$ é arbitrário: apenas as <strong>diferenças</strong> $\\Delta U_g$ têm significado físico.'
    }
  ],
  parametros: [
    { nome: 'Massa $m$, altura $h$ e caminho', faixa: 'Controles do painel', efeito: 'Compara o mesmo desnível percorrido por trajetórias distintas.' }
  ],
  minucias: [
    { titulo: 'Circuito fechado', desc: 'Para qualquer força conservativa, o trabalho em um percurso fechado (subir e voltar à mesma altura) é sempre zero.' }
  ],
  experimentos: [
    { titulo: 'Caminho longo vs. vertical', desc: 'Troque o ângulo/trajetória mantendo $h$ fixo e confirme que $W_P$ permanece rigorosamente igual.' }
  ],
  errosComuns: [
    'Usar o comprimento inclinado da rampa em vez da altura vertical $h$.'
  ],
  conexao: 'Aplicado em hidrelétricas ($E = mgh$, <strong>M8</strong>) e na conservação da energia mecânica (<strong>M3</strong>).'
};

window.CFIS_LAB_SAIBAMAIS['M2:mola'] = {
  resumo: 'A força elástica também é <strong>conservativa</strong>. Esta bancada mostra como a energia potencial $E_{el} = \\tfrac{1}{2}kx^2$ cresce quadraticamente com a deformação $x$, sendo igual à área triangular sob a reta $F = kx$.',
  svg: '<svg viewBox="0 0 640 144" xmlns="http://www.w3.org/2000/svg" aria-label="Energia potencial elástica como área">' +
    '<rect x="6" y="6" width="628" height="132" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<line x1="70" y1="114" x2="360" y2="114" stroke="#334155" stroke-width="2"/><polygon points="368,114 358,109 358,119" fill="#334155"/>' +
    '<line x1="70" y1="114" x2="70" y2="24" stroke="#334155" stroke-width="2"/><polygon points="70,18 65,27 75,27" fill="#334155"/>' +
    '<polygon points="70,114 290,114 290,38" fill="rgba(21,128,61,0.18)"/>' +
    '<line x1="70" y1="114" x2="320" y2="28" stroke="#243E6E" stroke-width="3"/>' +
    '<text x="225" y="92" text-anchor="middle" font-size="11" font-weight="800" fill="#15803D">E<tspan dy="2.4" font-size="74%">el</tspan><tspan dy="-2.4"> = ½k x²</tspan></text>' +
    '<text x="500" y="66" text-anchor="middle" font-size="11.5" font-weight="800" fill="#243E6E">W<tspan dy="2.4" font-size="74%">el</tspan><tspan dy="-2.4"> = ½k(x₀² − x</tspan><tspan dy="2.4" font-size="74%">f</tspan><tspan dy="-2.4">²)</tspan></text>' +
    '<text x="500" y="92" text-anchor="middle" font-size="10.5" fill="#475569">Dobrar x ⇒ 4× mais energia!</text>' +
    '</svg>',
  svgLegenda: 'A área sob F(x) = kx é sempre um triângulo de altura kx e base x.',
  teoria: [
    {
      titulo: 'Trabalho da Força Elástica',
      eq: '$$W_{el} = -\\Delta U_{el} = \\frac{1}{2}k\\,x_0^2 - \\frac{1}{2}k\\,x_f^2 \\qquad U_{el} = \\frac{1}{2}k\\,x^2$$',
      html: 'Esticar <em>ou</em> comprimir a mola em módulo $x$ armazena exatamente a mesma energia positiva $U_{el} > 0$!'
    }
  ],
  parametros: [
    { nome: 'Constante $k$ e deformação $x$', faixa: 'Controles do painel', efeito: 'Altera a rigidez da mola, a inclinação da reta e a energia acumulada.' }
  ],
  minucias: [
    { titulo: 'Armadilha da diferença de quadrados', desc: 'De $x_0$ até $x_f$, calcule $\\frac{1}{2}k(x_f^2 - x_0^2)$ — nunca $\\frac{1}{2}k(x_f - x_0)^2$!' }
  ],
  experimentos: [
    { titulo: 'Compressão dobrada', desc: 'Dobre a deformação $x$ mantendo $k$ constante e confira que $U_{el}$ quadruplica.' }
  ],
  errosComuns: [
    'Usar $(x_f - x_0)^2$ em vez de $x_f^2 - x_0^2$.'
  ],
  conexao: 'Aplicado no lançamento bloco-mola de <strong>M3 (Conservação da Energia)</strong>.'
};
