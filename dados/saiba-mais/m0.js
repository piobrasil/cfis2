/* =========================================================================
   CFIS II — Saiba Mais • Módulo M0: Revisão de Física I & Formulário-Ponte
   Guia expandido com Ponte Matemática, deduções passo a passo e SVGs autorais
   Baseado em SAGGIORO, B. Z. Física Geral II (Cap. 1)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.CFIS_SAIBA_MAIS = window.CFIS_SAIBA_MAIS || {};

  window.CFIS_SAIBA_MAIS.m0 = {
    codigo: 'M0',
    unidade: 'Unidade 1',
    titulo: 'Revisão de Física I & Formulário-Ponte',
    subtitulo: 'Reative os pilares de Cinemática, Leis de Newton, vetores, atrito no plano inclinado e conversões críticas do SI que sustentam Trabalho, Energia, Gravitação, Fluidos e Física Térmica na CFIS II.',
    arquivoModulo: 'modulos/m0-revisao.html',

    topicos: [
      {
        id: 't1',
        kicker: 'Tópico 1 de 4 • Cinemática Escalar',
        tituloCurto: 'Cinemática & Gráficos v×t',
        titulo: 'MRU, MUV, Torricelli & Leitura de Áreas em v × t',
        resumoExpandido:
          'No <strong>MRU</strong> ($a = 0$), a posição evolui linearmente: $s(t) = s_0 + vt$. No <strong>MUV</strong> ($a = \\text{cte}$), valem $v = v_0 + at$, $s = s_0 + v_0t + \\tfrac{1}{2}at^2$ e a equação de <strong>Torricelli</strong>: $v^2 = v_0^2 + 2a\\Delta s$. Em qualquer gráfico $v \\times t$, a <strong>inclinação</strong> fornece a aceleração $a$ e a <strong>área algébrica</strong> fornece o deslocamento $\\Delta s$.',
        introducao:
          '<p>Por que abrir uma disciplina de Trabalho, Fluidos e Termologia revisando gráficos de velocidade? Porque a exata mesma leitura geométrica de <strong>área sob uma curva</strong> volta imediatamente em <strong>M1</strong> no gráfico $F \\times d$ para calcular o trabalho de uma força variável — como a força de uma mola ou de uma frenagem não uniforme.</p>' +
          '<p>Além disso, a equação de Torricelli elimina o tempo $t$ e abre a porta algébrica mais curta para o <strong>Teorema da Energia Cinética (TEC)</strong>.</p>',
        ponteMatematica: [
          '<strong>Área do trapézio:</strong> $A = \\dfrac{(B + b) \\cdot h}{2}$ resolve quase todo gráfico linear por trechos.',
          '<strong>Conversão de velocidade:</strong> $\\text{km/h} \\xrightarrow{\\div 3{,}6} \\text{m/s}$ e $\\text{m/s} \\xrightarrow{\\times 3{,}6} \\text{km/h}$.',
          '<strong>Diferença entre $\\Delta s$ e $d$:</strong> acima do eixo $t$ soma ($+$); abaixo subtrai ($-$) para $\\Delta s$, mas soma em módulo para a distância $d$.'
        ],
        svg:
          '<svg viewBox="0 0 660 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gráfico v por t com área positiva e negativa">' +
            '<rect x="6" y="6" width="648" height="208" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<g stroke="#E2E8F0" stroke-width="1"><line x1="68" y1="54" x2="620" y2="54"/><line x1="68" y1="96" x2="620" y2="96"/><line x1="210" y1="24" x2="210" y2="188"/><line x1="390" y1="24" x2="390" y2="188"/><line x1="510" y1="24" x2="510" y2="188"/></g>' +
            '<polygon points="68,142 68,108 210,54 390,54 510,142" fill="rgba(21,128,61,0.18)"/>' +
            '<polygon points="510,142 590,180 612,142" fill="rgba(185,28,28,0.18)"/>' +
            '<line x1="68" y1="142" x2="624" y2="142" stroke="#334155" stroke-width="2.1"/>' +
            '<line x1="68" y1="24" x2="68" y2="194" stroke="#334155" stroke-width="2.1"/>' +
            '<polyline points="68,108 210,54 390,54 510,142 590,180 612,142" fill="none" stroke="#243E6E" stroke-width="3.2" stroke-linecap="round"/>' +
            '<text x="142" y="68" text-anchor="middle" font-size="11.5" font-weight="800" fill="#243E6E">a &gt; 0 (acelera)</text>' +
            '<text x="300" y="42" text-anchor="middle" font-size="11.5" font-weight="800" fill="#D97706">a = 0 (MRU)</text>' +
            '<text x="458" y="88" text-anchor="middle" font-size="11" font-weight="800" fill="#B91C1C">a &lt; 0</text>' +
            '<text x="290" y="114" text-anchor="middle" font-size="13.5" font-weight="900" fill="#15803D">Área (+) = +Δs</text>' +
            '<text x="572" y="160" text-anchor="middle" font-size="10.5" font-weight="800" fill="#B91C1C">Área (−)</text>' +
            '<text x="618" y="135" text-anchor="end" font-size="11" font-weight="800" fill="#334155">t (s)</text>' +
            '<text x="58" y="34" text-anchor="end" font-size="11" font-weight="800" fill="#334155">v (m/s)</text>' +
          '</svg>',
        legendaSvg: 'A mesma leitura de inclinação e área algébrica reaparece em M1 (gráficos F × d) para calcular trabalho mecânico.',
        deducao: {
          titulo: 'Dedução passo a passo: de Torricelli ao Teorema da Energia Cinética',
          condicao: 'Movimento retilíneo com aceleração constante ($a = \\text{cte}$).',
          passos: [
            { titulo: 'Partir das equações horárias do MUV', eq: 'v = v_0 + at \\implies t = \\frac{v - v_0}{a}', explicacao: 'Isolamos o tempo $t$ na equação da velocidade.' },
            { titulo: 'Substituir em Δs = v₀t + ½at²', eq: '\\Delta s = v_0\\frac{v - v_0}{a} + \\frac{a}{2}\\left(\\frac{v - v_0}{a}\\right)^2 = \\frac{v^2 - v_0^2}{2a}', explicacao: 'Ao simplificar, surge a clássica equação de Torricelli: $v^2 = v_0^2 + 2a\\Delta s$.' },
            { titulo: 'Multiplicar os dois lados por m/2', eq: '\\frac{mv^2}{2} - \\frac{mv_0^2}{2} = (ma)\\Delta s = F_R\\,\\Delta s', explicacao: 'Pronto! O lado esquerdo é $\\Delta E_c$ e o direito é o trabalho $W_R$ (tema central de M1 e M2).' }
          ]
        },
        simbolos: [
          { simbolo: '$v_0,\\, v$', nome: 'Velocidade inicial e final', detalhe: 'Unidade SI: $\\text{m/s}$' },
          { simbolo: '$a$', nome: 'Aceleração escalar', detalhe: 'Unidade SI: $\\text{m/s}^2$' },
          { simbolo: '$\\Delta s$', nome: 'Deslocamento escalar', detalhe: 'Área com sinal • unidade: $\\text{m}$' }
        ],
        aplicacoes: [
          { titulo: 'Frenagem & Segurança Viária', texto: 'A distância de parada cresce com $v_0^2$: dobrar a velocidade quadruplica a distância necessária para frear.' },
          { titulo: 'Ensaios com Phyphox / Sensores', texto: 'Perfis de velocidade coletados em bancada são integrados numericamente exatamente somando trapézios sob $v\\times t$.' }
        ],
        errosComuns: [
          'Esquecer de converter $\\text{km/h}$ para $\\text{m/s}$ antes de usar $a$ em $\\text{m/s}^2$.',
          'Fazer média aritmética das velocidades em trechos de mesma <em>distância</em> em vez de calcular $\\Delta s_{\\text{total}} / \\Delta t_{\\text{total}}$.'
        ]
      },
      {
        id: 't2',
        kicker: 'Tópico 2 de 4 • Dinâmica Newtoniana',
        tituloCurto: 'Leis de Newton & DCL',
        titulo: 'As Três Leis de Newton & Diagrama de Corpo Livre',
        resumoExpandido:
          '<strong>1ª Lei (Inércia):</strong> $\\vec{F}_R = 0 \\iff \\vec{v} = \\text{cte}$. <strong>2ª Lei:</strong> $\\vec{F}_R = m\\vec{a}$. <strong>3ª Lei (Ação e Reação):</strong> forças de mesmo módulo, mesma direção, sentidos opostos e sempre em <em>corpos distintos</em>.',
        introducao:
          '<p>Quase todo erro em problemas de Trabalho e Energia nasce antes mesmo da fórmula do trabalho: esquecer uma força no <strong>Diagrama de Corpo Livre (DCL)</strong> ou supor que a velocidade constante significa ausência de forças.</p>' +
          '<p>Desenhar o corpo isolado com todas as forças externas aplicadas sobre <em>ele</em> transforma um enunciado longo em duas equações simples ($\\sum F_x$ e $\\sum F_y$).</p>',
        svg:
          '<svg viewBox="0 0 660 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagrama de corpo livre completo e par ação-reação">' +
            '<rect x="6" y="6" width="648" height="208" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<rect x="24" y="24" width="300" height="172" rx="10" fill="#F8FAFC" stroke="#CBD5E1"/>' +
            '<text x="174" y="46" text-anchor="middle" font-size="12" font-weight="800" fill="#243E6E">DCL do Bloco (mesmo corpo)</text>' +
            '<line x1="48" y1="142" x2="300" y2="142" stroke="#334155" stroke-width="2.2"/>' +
            '<rect x="132" y="96" width="84" height="46" rx="6" fill="#EEF2F9" stroke="#243E6E" stroke-width="2.4"/>' +
            '<text x="174" y="123" text-anchor="middle" font-size="13" font-weight="800" fill="#243E6E">m</text>' +
            '<line x1="174" y1="96" x2="174" y2="58" stroke="#243E6E" stroke-width="2.8"/><polygon points="174,52 168,62 180,62" fill="#243E6E"/><text x="190" y="64" font-size="12" font-weight="800" fill="#243E6E">N</text>' +
            '<line x1="174" y1="142" x2="174" y2="180" stroke="#B91C1C" stroke-width="2.8"/><polygon points="174,186 168,176 180,176" fill="#B91C1C"/><text x="190" y="182" font-size="12" font-weight="800" fill="#B91C1C">P</text>' +
            '<line x1="216" y1="119" x2="280" y2="119" stroke="#15803D" stroke-width="3"/><polygon points="286,119 276,113 276,125" fill="#15803D"/><text x="296" y="123" font-size="12" font-weight="800" fill="#15803D">F</text>' +
            '<line x1="132" y1="130" x2="82" y2="130" stroke="#D97706" stroke-width="2.8"/><polygon points="76,130 86,124 86,136" fill="#D97706"/><text x="60" y="133" font-size="11.5" font-weight="800" fill="#B45309">fat</text>' +
            '<rect x="342" y="24" width="294" height="172" rx="10" fill="#FFFBEB" stroke="#FDE68A"/>' +
            '<text x="489" y="46" text-anchor="middle" font-size="12" font-weight="800" fill="#B45309">3ª Lei: Corpos Distintos!</text>' +
            '<rect x="386" y="76" width="66" height="44" rx="6" fill="#EEF2F9" stroke="#243E6E" stroke-width="2"/><text x="419" y="102" text-anchor="middle" font-size="12" font-weight="800" fill="#243E6E">A</text>' +
            '<rect x="526" y="76" width="66" height="44" rx="6" fill="#F0FDF4" stroke="#15803D" stroke-width="2"/><text x="559" y="102" text-anchor="middle" font-size="12" font-weight="800" fill="#15803D">B</text>' +
            '<line x1="452" y1="90" x2="518" y2="90" stroke="#B91C1C" stroke-width="2.8"/><polygon points="524,90 514,84 514,96" fill="#B91C1C"/><text x="488" y="81" text-anchor="middle" font-size="10.5" font-weight="800" fill="#B91C1C">F<tspan dy="2.4" font-size="74%">AB</tspan></text>' +
            '<line x1="526" y1="108" x2="460" y2="108" stroke="#243E6E" stroke-width="2.8"/><polygon points="454,108 464,102 464,114" fill="#243E6E"/><text x="488" y="124" text-anchor="middle" font-size="10.5" font-weight="800" fill="#243E6E">F<tspan dy="2.4" font-size="74%">BA</tspan></text>' +
            '<text x="489" y="158" text-anchor="middle" font-size="10.8" fill="#475569">P e N atuam no mesmo corpo →</text>' +
            '<text x="489" y="176" text-anchor="middle" font-size="10.8" font-weight="800" fill="#B45309">NÃO são par ação–reação!</text>' +
          '</svg>',
        legendaSvg: 'Esquerda: DCL reunindo todas as forças externas no bloco. Direita: par ação–reação sempre em corpos diferentes.',
        deducao: {
          titulo: 'Etapas para montar e resolver qualquer sistema de blocos',
          condicao: 'Corpos rígidos ou partículas em referencial inercial.',
          passos: [
            { titulo: 'Isolar cada corpo', eq: '\\text{DCL}(A),\\; \\text{DCL}(B)', explicacao: 'Desenhe um diagrama separado para cada corpo, evitando somar forças internas por engano.' },
            { titulo: 'Escolher eixos positivos', eq: '\\sum F_x = ma_x,\\qquad \\sum F_y = ma_y', explicacao: 'Alinhe o eixo $x$ à direção prevista do movimento.' },
            { titulo: 'Somar equações em sistemas acoplados', eq: 'F - f_{at} = (m_A + m_B)a', explicacao: 'Trações internas $+T$ e $-T$ cancelam-se automaticamente, permitindo achar $a$ rápido.' }
          ]
        },
        simbolos: [
          { simbolo: '$\\vec{F}_R$', nome: 'Força resultante', detalhe: 'Soma vetorial • unidade: $\\text{N} = \\text{kg}\\cdot\\text{m/s}^2$' },
          { simbolo: '$m$', nome: 'Massa inercial', detalhe: 'Escalar • constante em qualquer planeta • $\\text{kg}$' },
          { simbolo: '$P = mg$', nome: 'Força peso', detalhe: 'Vertical para baixo • $g \\approx 9{,}81\\,\\text{m/s}^2$ (ou $10$)' }
        ],
        historia:
          'Publicadas por <strong>Isaac Newton</strong> em 1687 no livro <em>Principia Mathematica</em>, as três leis do movimento unificaram a mecânica terrestre (queda de objetos, rampas, pêndulos) com a mecânica celeste (órbitas planetárias — retomadas na Unidade 2!).',
        errosComuns: [
          'Achar que velocidade constante implica ausência de forças — implica <em>resultante nula</em> ($\\vec{F}_R = 0$).',
          'Dizer que Normal e Peso formam par ação–reação (eles atuam no mesmo corpo).'
        ]
      },
      {
        id: 't3',
        kicker: 'Tópico 3 de 4 • Vetores & Rampas',
        tituloCurto: 'Decomposição & Plano Inclinado',
        titulo: 'Decomposição Vetorial, Atrito & Ângulo Limite',
        resumoExpandido:
          'Uma força oblíqua $\\vec{F}$ projeta-se em $F_x = F\\cos\\theta$ e $F_y = F\\sin\\theta$. No plano inclinado de ângulo $\\theta$: $P_x = mg\\sin\\theta$, $N = P_y = mg\\cos\\theta$, atrito estático máximo $f_{at,e,\\max} = \\mu_e N$ e ângulo limite $\\mu_e = \\tan\\theta_{\\lim}$.',
        ponteMatematica: [
          '<strong>Ângulos notáveis:</strong> $\\sin 30^\\circ = \\cos 60^\\circ = 0{,}50$; $\\sin 45^\\circ = \\cos 45^\\circ \\approx 0{,}71$; $\\sin 60^\\circ = \\cos 30^\\circ \\approx 0{,}87$.',
          '<strong>Regra do colado/oposto:</strong> o cateto <em>colado</em> ao ângulo $\\theta$ leva $\\cos\\theta$; o cateto <em>oposto</em> leva $\\sin\\theta$.'
        ],
        svg:
          '<svg viewBox="0 0 660 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Decomposição geometricamente exata no plano inclinado">' +
            '<rect x="6" y="6" width="648" height="208" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<polygon points="100,188 420,188 420,44" fill="#EEF2F9" stroke="#243E6E" stroke-width="2.2"/>' +
            '<line x1="60" y1="188" x2="460" y2="188" stroke="#334155" stroke-width="2"/>' +
            '<path d="M150,188 A50,50 0 0,0 145.6,167.5" fill="none" stroke="#D97706" stroke-width="2.2"/>' +
            '<text x="164" y="182" font-size="12" font-weight="800" fill="#D97706">θ</text>' +
            '<g transform="translate(292,101.6) rotate(-24.23)"><rect x="-26" y="-32" width="52" height="32" rx="5" fill="#FFFFFF" stroke="#243E6E" stroke-width="2.4"/><text x="-14" y="-12" font-size="11" font-weight="800" fill="#243E6E">m</text></g>' +
            '<line x1="285.4" y1="87.0" x2="285.4" y2="167.0" stroke="#B91C1C" stroke-width="3"/><polygon points="285.4,175.0 280.4,166.0 290.4,166.0" fill="#B91C1C"/><text x="270" y="172" font-size="12.5" font-weight="800" fill="#B91C1C">P</text>' +
            '<line x1="285.4" y1="87.0" x2="253.0" y2="101.6" stroke="#D97706" stroke-width="3"/><polygon points="247.4,104.1 254.0,96.0 258.0,104.8" fill="#D97706"/><text x="228" y="106" font-size="12" font-weight="800" fill="#B45309">Px</text>' +
            '<line x1="285.4" y1="87.0" x2="317.8" y2="159.0" stroke="#475569" stroke-width="2.6"/><polygon points="321.5,167.2 313.6,161.0 322.1,157.1" fill="#475569"/><text x="334" y="166" font-size="12" font-weight="800" fill="#475569">Py</text>' +
            '<line x1="247.4" y1="104.1" x2="285.4" y2="175.0" stroke="#64748B" stroke-width="1.4" stroke-dasharray="4,3"/>' +
            '<line x1="321.5" y1="167.2" x2="285.4" y2="175.0" stroke="#64748B" stroke-width="1.4" stroke-dasharray="4,3"/>' +
            '<path d="M285.4,117 A30,30 0 0,0 297.7,114.3" fill="none" stroke="#D97706" stroke-width="2.2"/><text x="296" y="131" font-size="11.5" font-weight="800" fill="#D97706">θ</text>' +
            '<line x1="285.4" y1="87.0" x2="253.0" y2="15.0" stroke="#243E6E" stroke-width="2.8"/><polygon points="249.3,6.8 257.2,13.0 248.7,16.9" fill="#243E6E"/><text x="234" y="20" font-size="12" font-weight="800" fill="#243E6E">N</text>' +
            '<circle cx="285.4" cy="87.0" r="3.4" fill="#1E293B" stroke="#FFFFFF" stroke-width="1.2"/>' +
            '<rect x="478" y="42" width="156" height="128" rx="10" fill="#F0FDF4" stroke="#BBF7D0"/>' +
            '<text x="556" y="68" text-anchor="middle" font-size="11.5" font-weight="800" fill="#15803D">Resumo na Rampa</text>' +
            '<text x="556" y="92" text-anchor="middle" font-size="11" fill="#334155">Px = mg · sen θ</text>' +
            '<text x="556" y="114" text-anchor="middle" font-size="11" fill="#334155">N = Py = mg · cos θ</text>' +
            '<text x="556" y="138" text-anchor="middle" font-size="11.5" font-weight="800" fill="#15803D">μe = tan θ<tspan dy="2.4" font-size="74%">lim</tspan></text>' +
          '</svg>',
        legendaSvg: 'O ângulo θ entre P e Py é rigorosamente igual à inclinação da rampa (lados mutuamente perpendiculares).',
        deducao: {
          titulo: 'Dedução do ângulo limite de escorregamento (μₑ = tan θ_lim)',
          condicao: 'Bloco apoiado apenas sob peso, normal e atrito estático, na iminência de deslizar.',
          passos: [
            { titulo: 'Equilíbrio perpendicular ao plano', eq: 'N = P_y = mg\\cos\\theta', explicacao: 'Não há aceleração saindo ou entrando na superfície.' },
            { titulo: 'Igualar Px ao atrito estático máximo', eq: 'mg\\sin\\theta_{\\lim} = \\mu_e N = \\mu_e mg\\cos\\theta_{\\lim}', explicacao: 'No exato instante de começar a deslizar, o atrito estático atinge seu teto.' },
            { titulo: 'Cancelar mg e isolar μₑ', eq: '\\mu_e = \\frac{\\sin\\theta_{\\lim}}{\\cos\\theta_{\\lim}} = \\tan\\theta_{\\lim}', explicacao: 'Resultado notável: não depende da massa nem da gravidade local!' }
          ]
        },
        aplicacoes: [
          { titulo: 'Logística & Rampas de Carga', texto: 'Dimensionar a inclinação máxima de esteiras e rampas para que paletes não deslizem sem contenção.' },
          { titulo: 'Estradas & Taludes Geotécnicos', texto: 'O ângulo de repouso de pilhas de grãos e brita obedece exatamente ao mesmo princípio de atrito interno.' }
        ],
        errosComuns: [
          'Usar $N = mg$ em rampas inclinadas (sem outras forças verticais vale $N = mg\\cos\\theta$).',
          'Confundir $\\mu_e$ (estático, antes do movimento) com $\\mu_c$ (cinético, já em deslizamento).'
        ]
      },
      {
        id: 't4',
        kicker: 'Tópico 4 de 4 • Sistema Internacional',
        tituloCurto: 'SI & Pontes para FFT',
        titulo: 'Conversões Críticas de Área, Volume, Densidade & Energia',
        resumoExpandido:
          'Em Mecânica dos Fluidos e Física Térmica, os erros mais comuns vêm de fatores de potência: $1\\,\\text{m}^2 = 10^4\\,\\text{cm}^2$, $1\\,\\text{m}^3 = 10^3\\,\\text{L} = 10^6\\,\\text{cm}^3$, $1\\,\\text{g/cm}^3 = 1.000\\,\\text{kg/m}^3$ e $1\\,\\text{J} = 1\\,\\text{N}\\cdot\\text{m} = 1\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}^2$.',
        svg:
          '<svg viewBox="0 0 660 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparação visual entre m², cm², m³ e litros">' +
            '<rect x="6" y="6" width="648" height="193" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<rect x="28" y="34" width="182" height="136" rx="10" fill="#EEF2F9" stroke="#243E6E" stroke-width="2"/>' +
            '<text x="119" y="64" text-anchor="middle" font-size="13" font-weight="800" fill="#243E6E">Área (× 10⁴)</text>' +
            '<text x="119" y="96" text-anchor="middle" font-size="12" fill="#334155">1 m = 100 cm</text>' +
            '<text x="119" y="122" text-anchor="middle" font-size="12.5" font-weight="800" fill="#243E6E">1 m² = 10.000 cm²</text>' +
            '<text x="119" y="148" text-anchor="middle" font-size="10.5" fill="#64748B">(essencial em Pascal!)</text>' +
            '<rect x="239" y="34" width="182" height="136" rx="10" fill="#F0FDF4" stroke="#15803D" stroke-width="2"/>' +
            '<text x="330" y="64" text-anchor="middle" font-size="13" font-weight="800" fill="#15803D">Volume (× 10³ / 10⁶)</text>' +
            '<text x="330" y="96" text-anchor="middle" font-size="12" fill="#334155">1 m³ = 1.000 L</text>' +
            '<text x="330" y="122" text-anchor="middle" font-size="12.5" font-weight="800" fill="#15803D">1 m³ = 10⁶ cm³</text>' +
            '<text x="330" y="148" text-anchor="middle" font-size="10.5" fill="#64748B">(essencial em Empuxo!)</text>' +
            '<rect x="450" y="34" width="182" height="136" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="2"/>' +
            '<text x="541" y="64" text-anchor="middle" font-size="13" font-weight="800" fill="#B45309">Densidade (× 10³)</text>' +
            '<text x="541" y="96" text-anchor="middle" font-size="12" fill="#334155">1 g/cm³ (água)</text>' +
            '<text x="541" y="122" text-anchor="middle" font-size="12.5" font-weight="800" fill="#B45309">= 1.000 kg/m³</text>' +
            '<text x="541" y="148" text-anchor="middle" font-size="10.5" fill="#64748B">(essencial em Stevin!)</text>' +
          '</svg>',
        legendaSvg: 'Três conversões que respondem pela maior parte dos erros numéricos em Mecânica dos Fluidos.',
        deducao: {
          titulo: 'Por que 1 g/cm³ vira 1.000 kg/m³ (e não 0,001)?',
          condicao: 'Substituir separadamente numerador e denominador pelas potências no SI.',
          passos: [
            { titulo: 'Trocar g por kg no numerador', eq: '1\\,\\text{g} = 10^{-3}\\,\\text{kg}', explicacao: 'Um grama é um milésimo de quilograma.' },
            { titulo: 'Trocar cm³ por m³ no denominador', eq: '1\\,\\text{cm}^3 = (10^{-2}\\,\\text{m})^3 = 10^{-6}\\,\\text{m}^3', explicacao: 'Ao elevar ao cubo, multiplicamos o expoente por 3.' },
            { titulo: 'Dividir as potências de 10', eq: '\\frac{10^{-3}\\,\\text{kg}}{10^{-6}\\,\\text{m}^3} = 10^{-3-(-6)}\\,\\text{kg/m}^3 = 10^3\\,\\text{kg/m}^3 = 1.000\\,\\text{kg/m}^3', explicacao: 'Resultado imediato e à prova de esquecimento!' }
          ]
        },
        aplicacoes: [
          { titulo: 'Escoamento em Tubulações', texto: 'Converter vazão de $\\text{L/min}$ para $\\text{m}^3/\\text{s}$ e área de $\\text{cm}^2$ para $\\text{m}^2$ garante velocidades corretas em $v = Q/A$.' },
          { titulo: 'Balanço Energético', texto: 'Transitar com segurança entre $\\text{J}$, $\\text{kJ}$, $\\text{kWh}$ e $\\text{cal}$ é cobrado em toda a CFIS II.' }
        ],
        errosComuns: [
          'Dividir $\\text{cm}^2$ por $100$ em vez de $10.000$ ao converter para $\\text{m}^2$.',
          'Multiplicar $\\text{g/cm}^3$ por $10^{-3}$ em vez de $10^{+3}$.'
        ]
      }
    ],
    paraIrAlem: {
      "titulo": "Para ir Além — Escolhendo a Melhor Formulação da Mecânica",
      "subtitulo": "Forças, Energia ou Momento: o mapa estratégico para resolver problemas difíceis com metade das contas.",
      "ondeQuebra": {
        "resumo": "Tentar resolver todo problema de Física II desenhando dezenas de vetores em $\\vec{F} = m\\vec{a}$ rapidamente vira um labirinto algébrico quando a trajetória é curva ou as forças variam com a posição:",
        "eq": "$$\\text{Forças: } \\vec{F} = m\\vec{a} \\quad|\\quad \\text{Energia: } W = \\Delta K \\quad|\\quad \\text{Impulso: } \\vec{J} = \\Delta\\vec{p}$$",
        "pontos": [
          "<strong>Sem tempo explícito?</strong> Métodos de Energia (TEC e Conservação) costumam matar o problema em 2 linhas onde Newton exigiria integral.",
          "<strong>Colisão rápida ou explosão?</strong> As forças internas são gigantescas e desconhecidas — Conservação de Momento resolve sem precisar saber $F(t)$.",
          "<strong>Forças de vínculo desconhecidas ($N$, $T$):</strong> quando não atuam na direção do deslocamento, somem automaticamente da equação de energia!"
        ]
      },
      "conexoes": [
        {
          "disciplina": "Mecânica Analítica (Lagrange)",
          "texto": "Unifica tudo em um escalar ($L = K - U$), base da robótica avançada e simulações multicorpos."
        },
        {
          "disciplina": "Fenômenos de Transportes",
          "texto": "Balanços globais de massa, quantidade de movimento e energia usam a mesma lógica em volumes de controle."
        },
        {
          "disciplina": "Resistência dos Materiais",
          "texto": "Energia de deformação (Teorema de Castigliano) calcula flechas em vigas complexas sem integrar equações diferenciais."
        }
      ],
      "desafio": {
        "titulo": "Diagnóstico rápido: qual ferramenta você saca primeiro?",
        "enunciado": "Uma conta desliza num arame em forma de hélice sem atrito e desce $h = 2\\,\\mathrm{m}$ até colidir com outra conta parada. Você precisa achar a velocidade final após a colisão. <strong>Por que misturar Energia (antes da colisão) + Momento (na colisão)</strong> é muito superior a tentar aplicar $\\vec{F} = m\\vec{a}$ o tempo todo?",
        "criterios": [
          "Explicar por que a normal do arame não realiza trabalho ($\\vec{N} \\perp d\\vec{r}$), liberando Conservação da Energia na descida.",
          "Explicar por que na colisão inelástica <em>não</em> se conserva energia cinética — só momento linear (se impulsos externos forem desprezíveis durante $\\Delta t$).",
          "Destacar a mudança de mentalidade: escolher a lei de conservação antes de escrever equações."
        ],
        "promptGuru": "Estou no desafio aberto 'Para ir Além' da revisão de Física I (M0 - CFIS II): quero treinar quando escolher Newton, Energia ou Momento em um problema misto de descida em arame curvo seguida de colisão. Faça perguntas socráticas sem resolver para mim!"
      },
      "leiturasEProjetos": [
        {
          "tipo": "Leitura",
          "titulo": "Halliday Vol. 1 — Cap. 8 e 9",
          "texto": "Excelente comparação lado a lado entre métodos vetoriais e leis de conservação."
        },
        {
          "tipo": "Leitura",
          "titulo": "Morin — Introduction to Classical Mechanics",
          "texto": "Cap. 5: ensina a arte de escolher a lei certa antes de começar a álgebra."
        },
        {
          "tipo": "Projeto",
          "titulo": "Mapa mental pessoal de Física I → II",
          "texto": "Pegue uma lista antiga e classifique 5 problemas não pela resposta, mas pela <em>formulação mais curta</em> possível.",
          "href": "formulas.html",
          "linkLabel": "Abrir Folha A4 →"
        }
      ]
    },


    referencias: [
      { autor: 'SAGGIORO, B. Z.', obra: 'Física Geral II. 1. ed. Araras: FHO/CEMAD, 2019.', onde: 'Capítulo 1 — Revisão e Formulário de Física Geral 1 (p. 7–11).' },
      { autor: 'MACETI, H.', obra: 'Física Aplicada à Engenharia II (BAE165). 1. ed. Araras: FHO/CEMAD, 2024/2025.', onde: 'Base conceitual e transição de Física I para Energia e Fluidos.' },
      { autor: 'HALLIDAY, D.; RESNICK, R.; WALKER, J.', obra: 'Fundamentos de Física: Mecânica. Vol. 1. Rio de Janeiro: LTC.', onde: 'Capítulos 2–6 (Cinemática e Leis de Newton).' },
      { autor: 'TIPLER, P. A.; MOSCA, G.', obra: 'Física para Cientistas e Engenheiros. Vol. 1. Rio de Janeiro: LTC.', onde: 'Revisão de vetores, dinâmica e atrito.' }
    ]
  };
})();
