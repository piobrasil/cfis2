/* =========================================================================
   CFIS II — Saiba Mais Detalhado dos Laboratórios • Módulo M1 (Trabalho & Potência)
   Bancadas: const, var, pot
   ========================================================================= */
window.CFIS_LAB_SAIBAMAIS = window.CFIS_LAB_SAIBAMAIS || {};

window.CFIS_LAB_SAIBAMAIS['M1:const'] = {
  resumo: 'No <strong>Trabalho de Força Constante</strong> ($W = F\\,d\\cos\\theta$), apenas a componente paralela ao deslocamento transfere energia. A bancada mostra em tempo real o vetor $\\vec{F}$, sua projeção $F_x$, o <strong>alívio da Normal</strong> e a barra de trabalho acumulado em Joules!',
  svg: '<svg viewBox="0 0 640 148" xmlns="http://www.w3.org/2000/svg" aria-label="Os três regimes do trabalho conforme o ângulo theta">' +
    '<rect x="6" y="6" width="628" height="136" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<g transform="translate(24,22)"><rect width="184" height="106" rx="8" fill="#F0FDF4" stroke="#15803D" stroke-width="1.8"/><text x="92" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#15803D">Motor (W &gt; 0)</text><text x="92" y="48" text-anchor="middle" font-size="10.5" font-family="monospace" fill="#166534">0° ≤ θ &lt; 90°</text><line x1="52" y1="84" x2="128" y2="84" stroke="#334155" stroke-width="2"/><polygon points="135,84 126,79 126,89" fill="#334155"/><line x1="52" y1="84" x2="108" y2="56" stroke="#15803D" stroke-width="2.8"/><polygon points="115,52 104,52 109,61" fill="#15803D"/></g>' +
    '<g transform="translate(228,22)"><rect width="184" height="106" rx="8" fill="#F8FAFC" stroke="#64748B" stroke-width="1.8"/><text x="92" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#334155">Nulo (W = 0)</text><text x="92" y="48" text-anchor="middle" font-size="10.5" font-family="monospace" fill="#475569">θ = 90° (cos 90° = 0)</text><line x1="52" y1="84" x2="128" y2="84" stroke="#334155" stroke-width="2"/><polygon points="135,84 126,79 126,89" fill="#334155"/><line x1="90" y1="84" x2="90" y2="56" stroke="#64748B" stroke-width="2.8"/><polygon points="90,49 85,58 95,58" fill="#64748B"/></g>' +
    '<g transform="translate(432,22)"><rect width="184" height="106" rx="8" fill="#FEF2F2" stroke="#B91C1C" stroke-width="1.8"/><text x="92" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#B91C1C">Resistente (W &lt; 0)</text><text x="92" y="48" text-anchor="middle" font-size="10.5" font-family="monospace" fill="#991B1B">90° &lt; θ ≤ 180°</text><line x1="52" y1="84" x2="128" y2="84" stroke="#334155" stroke-width="2"/><polygon points="135,84 126,79 126,89" fill="#334155"/><line x1="118" y1="84" x2="66" y2="56" stroke="#B91C1C" stroke-width="2.8"/><polygon points="59,52 65,61 70,52" fill="#B91C1C"/></g>' +
    '</svg>',
  svgLegenda: 'A força Normal e o Peso em deslocamento horizontal têm θ = 90° e realizam trabalho nulo.',
  teoria: [
    {
      titulo: 'Produto Escalar e Unidade (Joule)',
      eq: '$$W = \\vec{F} \\cdot \\vec{d} = F\\,d\\cos\\theta \\qquad [W] = \\text{N}\\cdot\\text{m} = \\text{J}$$',
      html: 'Trabalho é uma grandeza <strong>escalar com sinal</strong>: positivo injeta energia no corpo (motor), negativo retira energia (resistente, ex.: atrito ou freio), zero não altera a energia cinética.'
    }
  ],
  parametros: [
    { nome: 'Força $F$, deslocamento $d$ e $\\theta$', faixa: 'Controles do painel', efeito: 'Atualiza o vetor inclinado, sua projeção $F_x$, a Normal aliviada e o trabalho acumulado $W$.' }
  ],
  minucias: [
    { titulo: 'Alívio da Normal', desc: 'Se $F\\sin\\theta > mg$, a força levantaria o bloco do chão (saindo do regime de contato horizontal).' }
  ],
  experimentos: [
    { titulo: 'Força perpendicular', desc: 'Ajuste $\\theta = 90^\\circ$, anime o bloco e confirme que $W = 0\\,\\text{J}$ mesmo com $F$ enorme!' }
  ],
  errosComuns: [
    'Usar $W = F \\cdot d$ esquecendo o fator $\\cos\\theta$ quando a força está inclinada.',
    'Achar que “carregar uma mala andando na horizontal” realiza trabalho da força normal/peso.'
  ],
  conexao: 'Conecta-se diretamente ao <strong>Teorema Trabalho–Energia Cinética (M2)</strong>.'
};

window.CFIS_LAB_SAIBAMAIS['M1:var'] = {
  resumo: 'Quando a força varia com a posição (como numa mola ou numa frenagem progressiva), a fórmula $Fd$ deixa de valer — o trabalho passa a ser exatamente a <strong>área algébrica sob o gráfico $F(x) \\times x$</strong>!',
  svg: '<svg viewBox="0 0 640 148" xmlns="http://www.w3.org/2000/svg" aria-label="Trabalho de força variável pela área sob F por x">' +
    '<rect x="6" y="6" width="628" height="136" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<line x1="64" y1="116" x2="574" y2="116" stroke="#334155" stroke-width="2"/><polygon points="582,116 572,111 572,121" fill="#334155"/>' +
    '<line x1="64" y1="116" x2="64" y2="24" stroke="#334155" stroke-width="2"/><polygon points="64,18 59,27 69,27" fill="#334155"/>' +
    '<polygon points="64,116 64,62 240,34 420,116" fill="rgba(36,62,110,0.16)"/>' +
    '<polygon points="420,116 530,90 530,116" fill="rgba(185,28,28,0.16)"/>' +
    '<polyline points="64,62 240,34 420,116 530,90" fill="none" stroke="#243E6E" stroke-width="3"/>' +
    '<text x="235" y="88" text-anchor="middle" font-size="11.5" font-weight="800" fill="#243E6E">W = ∫ F(x) dx = área acumulada</text>' +
    '</svg>',
  svgLegenda: 'A área de retângulos, triângulos e trapézios sob F(x) é a forma geométrica da integral definida.',
  teoria: [
    {
      titulo: 'Definição Integral do Trabalho',
      eq: '$$W_{AB} = \\int_{x_A}^{x_B} F_x(x)\\,dx = \\text{Área}(F \\times x)$$',
      html: 'Para perfis lineares por partes, divida o gráfico em figuras elementares (retângulos, triângulos e trapézios). Regiões abaixo do eixo $x$ ($F < 0$) contribuem com trabalho negativo!'
    }
  ],
  parametros: [
    { nome: 'Perfis de força / posição $x$', faixa: 'Controles do painel', efeito: 'Varia o formato de $F(x)$ e preenche a área acumulada em tempo real.' }
  ],
  minucias: [
    { titulo: 'Caso da mola ideal', desc: 'Para $F(x) = kx$, o triângulo sob a reta tem área $\\frac{1}{2}x(kx) = \\frac{1}{2}kx^2$ — exatamente a energia potencial elástica!' }
  ],
  experimentos: [
    { titulo: 'Soma de trechos', desc: 'Compare um perfil triangular com um retangular de mesma força máxima: o triangular realiza exatamente <strong>metade</strong> do trabalho.' }
  ],
  errosComuns: [
    'Esquecer de dividir por $2$ na área do triângulo (erro clássico em molas!).'
  ],
  conexao: 'Aplicado diretamente em <strong>M2 (Trabalho da Força Elástica)</strong> e em motores a combustão/gases (área $p \\times V$).'
};

window.CFIS_LAB_SAIBAMAIS['M1:pot'] = {
  resumo: '<strong>Potência</strong> mede a <em>rapidez</em> com que a energia é transferida ou transformada ($P = W/\\Delta t = F\\,v$). Esta bancada compara máquinas com diferentes rendimentos $\\eta$, mostrando a energia útil vs. a dissipada!',
  svg: '<svg viewBox="0 0 640 144" xmlns="http://www.w3.org/2000/svg" aria-label="Diagrama de fluxo de potência e rendimento">' +
    '<rect x="6" y="6" width="628" height="132" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<rect x="34" y="46" width="130" height="52" rx="8" fill="#E0F2FE" stroke="#243E6E" stroke-width="2"/><text x="99" y="70" text-anchor="middle" font-size="11.5" font-weight="800" fill="#243E6E">P<tspan dy="2.4" font-size="74%">total</tspan></text><text x="99" y="86" text-anchor="middle" font-size="9.5" fill="#475569">entrada (100%)</text>' +
    '<line x1="164" y1="72" x2="220" y2="72" stroke="#243E6E" stroke-width="3"/><polygon points="228,72 218,67 218,77" fill="#243E6E"/>' +
    '<rect x="234" y="40" width="144" height="64" rx="10" fill="#F8FAFC" stroke="#334155" stroke-width="2"/><text x="306" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="#1E293B">Máquina / Motor</text><text x="306" y="88" text-anchor="middle" font-size="11" font-family="monospace" fill="#15803D">η = P<tspan dy="2.4" font-size="74%">útil</tspan><tspan dy="-2.4"> / P</tspan><tspan dy="2.4" font-size="74%">tot</tspan></text>' +
    '<line x1="378" y1="58" x2="438" y2="48" stroke="#15803D" stroke-width="3"/><polygon points="446,46 435,43 437,53" fill="#15803D"/>' +
    '<rect x="452" y="28" width="152" height="38" rx="6" fill="#DCFCE7" stroke="#15803D" stroke-width="1.8"/><text x="528" y="51" text-anchor="middle" font-size="11" font-weight="800" fill="#15803D">P<tspan dy="2.4" font-size="74%">útil</tspan><tspan dy="-2.4"> = η · P</tspan><tspan dy="2.4" font-size="74%">total</tspan></text>' +
    '<line x1="378" y1="86" x2="438" y2="96" stroke="#B91C1C" stroke-width="2.6"/><polygon points="446,98 437,91 435,101" fill="#B91C1C"/>' +
    '<rect x="452" y="80" width="152" height="38" rx="6" fill="#FEE2E2" stroke="#B91C1C" stroke-width="1.8"/><text x="528" y="103" text-anchor="middle" font-size="11" font-weight="800" fill="#B91C1C">P<tspan dy="2.4" font-size="74%">dissip</tspan><tspan dy="-2.4">. (calor/atrito)</tspan></text>' +
    '</svg>',
  svgLegenda: 'Nenhuma máquina real tem rendimento 100%: sempre há parcela dissipada em calor, atrito ou ruído.',
  teoria: [
    {
      titulo: 'Potência Média, Instantânea e Rendimento',
      eq: '$$P_m = \\frac{W}{\\Delta t} \\qquad P = \\vec{F}\\cdot\\vec{v} = F\\,v\\cos\\theta \\qquad \\eta = \\frac{P_{\\text{útil}}}{P_{\\text{total}}}$$',
      html: 'Unidade no SI: $\\text{Watt (W)} = \\text{J/s}$. Conversão útil: $1\\,\\text{cv} \\approx 735{,}5\\,\\text{W}$, $1\\,\\text{hp} \\approx 745{,}7\\,\\text{W}$ e $1\\,\\text{kWh} = 3{,}6\\times 10^6\\,\\text{J}$.'
    }
  ],
  parametros: [
    { nome: 'Potência / Força / Velocidade / $\\eta$', faixa: 'Controles do painel', efeito: 'Recalcula imediatamente $P_{\\text{útil}}$, $P_{\\text{dissip}}$, tempo de tarefa e energia em $\\text{kWh}$.' }
  ],
  minucias: [
    { titulo: 'kW vs. kWh', desc: '$\\text{kW}$ é <strong>potência</strong> (taxa instantânea); $\\text{kWh}$ é <strong>energia</strong> ($P \\times t$, o que aparece na conta de luz!).' }
  ],
  experimentos: [
    { titulo: 'Mesma tarefa, tempos diferentes', desc: 'Dobre a potência útil e veja o tempo para realizar o mesmo trabalho cair pela metade!' }
  ],
  errosComuns: [
    'Confundir $\\text{kWh}$ com potência.',
    'Multiplicar por $\\eta$ quando se pede a potência <em>total</em> consumida (o certo é dividir por $\\eta$!).'
  ],
  conexao: 'Diretamente ligado ao cálculo de potência de <strong>Usinas Hidrelétricas (M8)</strong> e eficiência energética.'
};
