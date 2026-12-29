/* =========================================================================
   CFIS II — Saiba Mais • Módulo M8: Hidrodinâmica & Usinas de Energia
   Guia expandido com Ponte Matemática, deduções passo a passo e SVGs autorais
   Baseado em SAGGIORO (Física Geral II, Cap. 7) e MACETI (BAE165, Aula 5)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.CFIS_SAIBA_MAIS = window.CFIS_SAIBA_MAIS || {};

  window.CFIS_SAIBA_MAIS.m8 = {
    codigo: 'M8',
    unidade: 'Unidade 3',
    titulo: 'Hidrodinâmica & Usinas de Energia',
    subtitulo: 'Do escoamento ideal em tubulações à geração de energia elétrica em larga escala: vazão, Equação da Continuidade, Bernoulli, efeito Venturi, Torricelli e balanço de potência em hidrelétricas e termelétricas.',
    arquivoModulo: 'modulos/m8-hidrodinamica-usinas.html',

    topicos: [
      {
        id: 't1',
        kicker: 'Tópico 1 de 4 • Conservação de Massa',
        tituloCurto: 'Vazão & Continuidade',
        titulo: 'Vazão Volumétrica (Q) & Equação da Continuidade',
        resumoExpandido:
          'A <strong>vazão volumétrica</strong> $Q = \\dfrac{\\Delta V}{\\Delta t} = A\\cdot v$ mede o volume de fluido que atravessa uma seção transversal por unidade de tempo ($\\text{m}^3/\\text{s}$ no SI). Em um fluido incompressível e em regime permanente sem vazamentos, a massa se conserva: $Q_1 = Q_2 \\iff A_1 v_1 = A_2 v_2$.',
        introducao:
          '<p>Pense em uma mangueira de jardim: quando você aperta a ponta com o dedo, a área $A$ de passagem diminui e o jato sai visivelmente mais rápido. Isso não é “aumento de pressão mágica” na ponta — é a <strong>conservação da massa</strong> exigindo que o mesmo volume por segundo passe por uma abertura menor.</p>' +
          '<p>Na engenharia hidráulica, o modelo de <strong>fluido ideal</strong> adota quatro hipóteses: (1) escoamento <em>estacionário/permanente</em> (velocidade fixa em cada ponto); (2) fluido <em>incompressível</em> ($\\rho = \\text{cte}$); (3) <em>não viscoso</em> (sem atrito interno); e (4) <em>irrotacional</em> (sem vórtices).</p>',
        ponteMatematica: [
          '<strong>Escala quadrática do diâmetro:</strong> para tubos circulares, $A = \\pi r^2 = \\dfrac{\\pi d^2}{4}$. Reduzir o diâmetro pela metade divide a área por $4$ e <strong>quadruplica</strong> a velocidade!',
          '<strong>Conversões rápidas:</strong> $1\\,\\text{m}^3/\\text{s} = 1.000\\,\\text{L/s} = 60.000\\,\\text{L/min}$ • $1\\,\\text{L/min} = \\frac{1}{60.000}\\,\\text{m}^3/\\text{s}$.'
        ],
        svg:
          '<svg viewBox="0 0 660 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tubo com estreitamento ilustrando a Equação da Continuidade">' +
            '<rect x="6" y="6" width="648" height="203" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<path d="M40,44 L230,44 C290,44 300,78 360,78 L620,78 L620,136 L360,136 C300,136 290,170 230,170 L40,170 Z" fill="#E0F2FE" stroke="#243E6E" stroke-width="2.6"/>' +
            '<ellipse cx="130" cy="107" rx="16" ry="63" fill="rgba(36,62,110,0.12)" stroke="#243E6E" stroke-width="2" stroke-dasharray="4,3"/>' +
            '<ellipse cx="480" cy="107" rx="10" ry="29" fill="rgba(21,128,61,0.18)" stroke="#15803D" stroke-width="2" stroke-dasharray="4,3"/>' +
            '<line x1="130" y1="107" x2="210" y2="107" stroke="#243E6E" stroke-width="3.6"/><polygon points="218,107 205,100 205,114" fill="#243E6E"/>' +
            '<text x="174" y="94" text-anchor="middle" font-size="13" font-weight="800" fill="#243E6E">v₁</text>' +
            '<text x="130" y="34" text-anchor="middle" font-size="12.5" font-weight="800" fill="#243E6E">Área A₁ (grande)</text>' +
            '<line x1="480" y1="107" x2="600" y2="107" stroke="#15803D" stroke-width="3.6"/><polygon points="608,107 595,100 595,114" fill="#15803D"/>' +
            '<text x="544" y="96" text-anchor="middle" font-size="13" font-weight="800" fill="#15803D">v₂ ≫ v₁</text>' +
            '<text x="480" y="64" text-anchor="middle" font-size="12.5" font-weight="800" fill="#15803D">Área A₂ (pequena)</text>' +
            '<path d="M55,70 Q240,70 350,92 L580,92" fill="none" stroke="#0284C7" stroke-width="1.5" stroke-dasharray="6,4"/>' +
            '<path d="M55,144 Q240,144 350,122 L580,122" fill="none" stroke="#0284C7" stroke-width="1.5" stroke-dasharray="6,4"/>' +
            '<rect x="196" y="180" width="268" height="22" rx="6" fill="#EEF2F9" stroke="#C2CFE6"/>' +
            '<text x="330" y="195" text-anchor="middle" font-size="11.5" font-weight="800" fill="#243E6E">Vazão constante:  Q = A₁ · v₁ = A₂ · v₂</text>' +
          '</svg>',
        legendaSvg: 'As linhas de corrente se aproximam no estreitamento, indicando velocidade maior onde a área transversal é menor.',
        deducao: {
          titulo: 'Dedução de A₁v₁ = A₂v₂ pela Conservação da Massa',
          condicao: 'Fluido incompressível ($\\rho_1 = \\rho_2 = \\rho$), regime permanente, tubo sem ramificações ou vazamentos.',
          passos: [
            { titulo: 'Volume deslocado em um intervalo Δt', eq: '\\Delta V_1 = A_1 \\cdot \\Delta x_1 = A_1 v_1 \\Delta t,\\qquad \\Delta V_2 = A_2 v_2 \\Delta t', explicacao: 'Cada fatia cilíndrica de fluido avança uma distância $v\\Delta t$ durante o tempo $\\Delta t$.' },
            { titulo: 'Igualar a massa que entra e a que sai', eq: '\\rho \\Delta V_1 = \\rho \\Delta V_2 \\implies A_1 v_1 \\Delta t = A_2 v_2 \\Delta t', explicacao: 'Como o fluido é incompressível, $\\rho$ se cancela dos dois lados (assim como $\\Delta t$).' },
            { titulo: 'Obter a Equação da Continuidade', eq: 'Q = A_1 v_1 = A_2 v_2 = \\text{cte}', explicacao: 'Se o tubo se dividir em $n$ ramos idênticos, a soma se conserva: $A_1 v_1 = n \\cdot A_2 v_2$.' }
          ]
        },
        simbolos: [
          { simbolo: '$Q$ (ou $\\Phi_V$)', nome: 'Vazão volumétrica', detalhe: 'Unidade SI: $\\text{m}^3/\\text{s}$ ($1\\,\\text{m}^3/\\text{s} = 1.000\\,\\text{L/s}$)' },
          { simbolo: '$A_1, A_2$', nome: 'Áreas das seções transversais', detalhe: 'Unidade SI: $\\text{m}^2$ (para círculo: $\\pi r^2$)' },
          { simbolo: '$v_1, v_2$', nome: 'Velocidades médias do fluido', detalhe: 'Unidade SI: $\\text{m/s}$' },
          { simbolo: '$\\rho Q$', nome: 'Vazão mássica ($\\dot{m}$)', detalhe: 'Unidade SI: $\\text{kg/s}$' }
        ],
        aplicacoes: [
          { titulo: 'Fisiologia Cardiovascular', texto: 'A aorta se ramifica em bilhões de capilares cuja área total é muito maior que a da aorta — reduzindo a velocidade do sangue para permitir trocas gasosas.' },
          { titulo: 'Redes Prediais & Industriais', texto: 'Dimensionar o diâmetro dos tubos evita velocidades excessivas (ruído e golpe de aríete) ou lentas demais (sedimentação).' }
        ],
        errosComuns: [
          'Esquecer que $A \\propto d^2$: dividir o diâmetro por $2$ não dobra a velocidade — <strong>quadruplica</strong>!',
          'Misturar $\\text{cm}^2$ com $\\text{m/s}$ na hora de calcular $Q$ em $\\text{m}^3/\\text{s}$ (use $1\\,\\text{cm}^2 = 10^{-4}\\,\\text{m}^2$).'
        ]
      },
      {
        id: 't2',
        kicker: 'Tópico 2 de 4 • Conservação de Energia',
        tituloCurto: 'Equação de Bernoulli & Venturi',
        titulo: 'Equação de Bernoulli & Efeito Venturi',
        resumoExpandido:
          'A <strong>Equação de Bernoulli</strong> expressa a conservação da energia mecânica por unidade de volume ao longo de uma linha de corrente: $p + \\frac{1}{2}\\rho v^2 + \\rho g h = \\text{cte}$. Em um tubo horizontal ($h = \\text{cte}$), onde a velocidade aumenta, a pressão estática <strong>diminui</strong> (Efeito Venturi).',
        introducao:
          '<p>Quando você compara dois pontos ao longo de um escoamento ideal, a energia do fluido existe em três formas por unidade de volume ($\\text{J/m}^3 = \\text{Pa}$): energia de pressão ($p$), energia cinética ($\\frac{1}{2}\\rho v^2$) e energia potencial gravitacional ($\\rho g h$).</p>' +
          '<p>No <strong>tubo de Venturi</strong>, o fluido acelera ao entrar na garganta estreita. De onde vem a energia cinética extra? Da própria energia de pressão! Por isso, uma força líquida aponta da região larga ($p_1$ maior) para a estreita ($p_2$ menor), acelerando o fluido — e as colunas manométricas caem na garganta.</p>',
        ponteMatematica: [
          '<strong>Análise dimensional:</strong> $[p] = \\text{Pa} = \\text{N/m}^2 = \\text{J/m}^3$. Tanto $\\frac{1}{2}\\rho v^2$ quanto $\\rho g h$ têm exatamente a mesma unidade $\\text{Pa}$!',
          '<strong>Caso estático ($v = 0$):</strong> se o fluido estiver em repouso, Bernoulli se reduz diretamente ao <strong>Teorema de Stevin</strong>: $p_1 + \\rho g h_1 = p_2 + \\rho g h_2$.'
        ],
        svg:
          '<svg viewBox="0 0 660 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tubo de Venturi com colunas manométricas mostrando queda de pressão na garganta">' +
            '<rect x="6" y="6" width="648" height="208" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<rect x="132" y="28" width="22" height="72" fill="#FFFFFF" stroke="#334155" stroke-width="2"/>' +
            '<rect x="134" y="42" width="18" height="58" fill="#38BDF8"/>' +
            '<text x="162" y="48" font-size="11.5" font-weight="800" fill="#243E6E">p₁ alta</text>' +
            '<rect x="319" y="28" width="22" height="92" fill="#FFFFFF" stroke="#334155" stroke-width="2"/>' +
            '<rect x="321" y="78" width="18" height="42" fill="#38BDF8"/>' +
            '<text x="349" y="84" font-size="11.5" font-weight="800" fill="#B91C1C">p₂ baixa!</text>' +
            '<rect x="506" y="28" width="22" height="72" fill="#FFFFFF" stroke="#334155" stroke-width="2"/>' +
            '<rect x="508" y="46" width="18" height="54" fill="#38BDF8"/>' +
            '<text x="536" y="52" font-size="11.5" font-weight="800" fill="#243E6E">p₃ recupera</text>' +
            '<line x1="154" y1="42" x2="319" y2="78" stroke="#D97706" stroke-width="1.8" stroke-dasharray="4,3"/>' +
            '<text x="242" y="54" text-anchor="middle" font-size="11" font-weight="800" fill="#B45309">Δp = ½ρ(v₂² − v₁²)</text>' +
            '<path d="M40,98 L132,98 L132,98 L154,98 L210,98 C255,98 270,120 319,120 L341,120 C390,120 405,98 450,98 L506,98 L528,98 L620,98 L620,174 L450,174 C405,174 390,152 341,152 L319,152 C270,152 255,174 210,174 L40,174 Z" fill="#E0F2FE" stroke="#243E6E" stroke-width="2.5"/>' +
            '<rect x="134" y="96" width="18" height="6" fill="#38BDF8"/>' +
            '<rect x="321" y="118" width="18" height="6" fill="#38BDF8"/>' +
            '<rect x="508" y="96" width="18" height="6" fill="#38BDF8"/>' +
            '<line x1="66" y1="136" x2="118" y2="136" stroke="#243E6E" stroke-width="3"/><polygon points="124,136 113,130 113,142" fill="#243E6E"/>' +
            '<line x1="292" y1="136" x2="368" y2="136" stroke="#15803D" stroke-width="3.2"/><polygon points="374,136 363,130 363,142" fill="#15803D"/>' +
            '<text x="330" y="198" text-anchor="middle" font-size="11.8" font-weight="800" fill="#243E6E">p₁ + ½ρv₁² + ρgh₁ = p₂ + ½ρv₂² + ρgh₂ = constante</text>' +
          '</svg>',
        legendaSvg: 'Na garganta do Venturi, o aumento de velocidade converte pressão estática em energia cinética, rebaixando a coluna manométrica.',
        deducao: {
          titulo: 'Dedução via Teorema Trabalho–Energia Cinética (TEC)',
          condicao: 'Fluido ideal (incompressível, sem viscosidade), em regime permanente ao longo de um tubo de fluxo.',
          passos: [
            { titulo: 'Trabalho líquido da pressão e do peso', eq: 'W = (p_1 - p_2)\\Delta V - \\Delta m\\, g (h_2 - h_1)', explicacao: 'A pressão $p_1$ empurra a favor e $p_2$ se opõe; ao subir de $h_1$ para $h_2$, o peso faz trabalho resistente.' },
            { titulo: 'Igualar à variação da energia cinética', eq: '(p_1 - p_2)\\Delta V - \\rho \\Delta V g (h_2 - h_1) = \\frac{1}{2}\\rho \\Delta V (v_2^2 - v_1^2)', explicacao: 'Substituímos $\\Delta m = \\rho \\Delta V$ e aplicamos $W = \\Delta E_c$.' },
            { titulo: 'Dividir por ΔV e reorganizar', eq: 'p_1 + \\frac{1}{2}\\rho v_1^2 + \\rho g h_1 = p_2 + \\frac{1}{2}\\rho v_2^2 + \\rho g h_2', explicacao: 'A soma das três parcelas permanece constante ao longo da linha de corrente.' }
          ]
        },
        historia:
          'O físico suíço <strong>Daniel Bernoulli</strong> publicou <em>Hydrodynamica</em> em <strong>1738</strong>, estabelecendo a relação entre velocidade e pressão muito antes da formulação moderna de conservação de energia. Meio século depois, <strong>Giovanni Battista Venturi</strong> (1797) mediu experimentalmente o efeito em tubos estrangulados.',
        aplicacoes: [
          { titulo: 'Medidores de Vazão & Tubo de Pitot', texto: 'Aviões medem sua velocidade no ar comparando a pressão total (estagnação) com a pressão estática através de um tubo de Pitot.' },
          { titulo: 'Carburadores, Aeradores & Atomizadores', texto: 'A baixa pressão gerada por um jato de ar rápido suga o líquido para cima e o dispersa em gotículas.' }
        ],
        errosComuns: [
          'Achar que “onde o tubo é mais apertado a pressão é maior” — para fluido ideal em escoamento livre, ocorre exatamente o <strong>oposto</strong>!',
          'Usar $\\rho$ em $\\text{g/cm}^3$ com pressão em $\\text{Pa}$ (use sempre $\\rho_{\\text{água}} = 1.000\\,\\text{kg/m}^3$).'
        ]
      },
      {
        id: 't3',
        kicker: 'Tópico 3 de 4 • Aplicação de Bernoulli',
        tituloCurto: 'Equação de Torricelli & Alcance',
        titulo: 'Equação de Torricelli para Orifícios & Alcance do Jato',
        resumoExpandido:
          'Quando um reservatório largo aberto à atmosfera possui um pequeno furo a uma profundidade $h$ abaixo da superfície livre, Bernoulli fornece a <strong>Equação de Torricelli</strong>: $v = \\sqrt{2gh}$ — a mesma velocidade de queda livre de uma gota que caísse da altura $h$!',
        introducao:
          '<p>Note a beleza da Física: a velocidade de saída depende <strong>apenas</strong> da profundidade $h$ da coluna de líquido acima do furo e da gravidade $g$ — não depende da densidade do fluido (água ou óleo saem com a mesma rapidez ideal se não houver viscosidade!).</p>' +
          '<p>Combinando Torricelli com o lançamento horizontal até a base (altura de queda $H - h$), obtemos o alcance do jato: $x = 2\\sqrt{h(H - h)}$. Esse produto é máximo exatamente na metade da altura ($h = H/2$), onde $x_{\\max} = H$.</p>',
        ponteMatematica: [
          '<strong>Por que $x_{\\max}$ ocorre em $h = H/2$?</strong> O produto $f(h) = h(H - h) = Hh - h^2$ é uma parábola com concavidade para baixo cujo vértice está em $h_v = \\dfrac{-H}{2(-1)} = \\dfrac{H}{2}$.',
          '<strong>Simetria dos alcances:</strong> furos simétricos em relação ao meio (por exemplo $h = 0{,}2H$ e $h = 0{,}8H$) geram <strong>exatamente o mesmo alcance horizontal</strong>!'
        ],
        svg:
          '<svg viewBox="0 0 660 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Reservatório com jato parabólico de Torricelli e alcance máximo em H/2">' +
            '<rect x="6" y="6" width="648" height="208" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<rect x="60" y="34" width="130" height="152" fill="#FFFFFF" stroke="#334155" stroke-width="2.6"/>' +
            '<rect x="62" y="48" width="126" height="136" fill="#BAE6FD"/>' +
            '<line x1="62" y1="48" x2="188" y2="48" stroke="#0284C7" stroke-width="2.2"/>' +
            '<text x="125" y="30" text-anchor="middle" font-size="11" font-weight="800" fill="#243E6E">p₁ = p<tspan dy="2.4" font-size="74%">atm</tspan><tspan dy="-2.4"> • v₁ ≈ 0</tspan></text>' +
            '<line x1="40" y1="48" x2="40" y2="186" stroke="#243E6E" stroke-width="2"/><text x="26" y="120" text-anchor="middle" font-size="12" font-weight="800" fill="#243E6E">H</text>' +
            '<line x1="208" y1="48" x2="208" y2="116" stroke="#D97706" stroke-width="2.2"/><text x="220" y="84" font-size="11.5" font-weight="800" fill="#B45309">h = H/2</text>' +
            '<circle cx="190" cy="116" r="4.5" fill="#FFFFFF" stroke="#B91C1C" stroke-width="2"/>' +
            '<path d="M190,116 Q320,116 408,186" fill="none" stroke="#15803D" stroke-width="3.6"/>' +
            '<path d="M190,82 Q290,82 342,186" fill="none" stroke="#94A3B8" stroke-width="2" stroke-dasharray="5,4"/>' +
            '<path d="M190,150 Q268,150 342,186" fill="none" stroke="#94A3B8" stroke-width="2" stroke-dasharray="5,4"/>' +
            '<line x1="46" y1="186" x2="620" y2="186" stroke="#334155" stroke-width="2.5"/>' +
            '<line x1="190" y1="198" x2="404" y2="198" stroke="#15803D" stroke-width="2.4"/><polygon points="409,198 399,193 399,203" fill="#15803D"/>' +
            '<text x="300" y="210" text-anchor="middle" font-size="11.5" font-weight="800" fill="#15803D">x<tspan dy="2.4" font-size="74%">max</tspan><tspan dy="-2.4"> = H (quando h = H/2)</tspan></text>' +
            '<text x="488" y="80" font-size="12.5" font-weight="800" fill="#243E6E">v = √(2gh)</text>' +
            '<text x="488" y="102" font-size="11.5" fill="#475569">Furos simétricos</text>' +
            '<text x="488" y="118" font-size="11.5" fill="#475569">atingem o mesmo x!</text>' +
          '</svg>',
        legendaSvg: 'O jato mais longo sai do orifício intermediário (h = H/2); furos simétricos acima e abaixo atingem o mesmo alcance horizontal.',
        deducao: {
          titulo: 'Dedução de v = √(2gh) e do alcance x = 2√(h(H−h))',
          condicao: 'Topo do tanque aberto ($p_1 = p_{\\text{atm}}$), área do tanque muito maior que a do furo ($A_1 \\gg A_2 \\implies v_1 \\approx 0$).',
          passos: [
            { titulo: 'Aplicar Bernoulli entre a superfície (1) e o furo (2)', eq: 'p_{\\text{atm}} + 0 + \\rho g H = p_{\\text{atm}} + \\frac{1}{2}\\rho v^2 + \\rho g (H - h)', explicacao: 'Tanto a superfície quanto o jato recém-saído estão expostos à mesma pressão atmosférica.' },
            { titulo: 'Cancelar termos comuns e isolar v', eq: '\\rho g h = \\frac{1}{2}\\rho v^2 \\implies v = \\sqrt{2gh}', explicacao: 'Equivale exatamente à velocidade de queda livre de uma altura $h$.' },
            { titulo: 'Combinar com lançamento horizontal', eq: 't = \\sqrt{\\frac{2(H-h)}{g}} \\implies x = v\\cdot t = 2\\sqrt{h(H-h)}', explicacao: 'Derivando $h(H-h)$ e igualando a zero, encontra-se o máximo em $h = H/2$.' }
          ]
        },
        historia:
          '<strong>Evangelista Torricelli</strong> (1608–1647), discípulo de Galileu famoso pelo barômetro de mercúrio, publicou em <strong>1644</strong> a observação de que a velocidade da água que jorra por um pequeno orifício é proporcional à raiz quadrada da profundidade.',
        errosComuns: [
          'Usar a altura do furo acima do chão ($H - h$) na fórmula $v = \\sqrt{2gh}$ em vez da profundidade abaixo da superfície livre ($h$)!'
        ]
      },
      {
        id: 't4',
        kicker: 'Tópico 4 de 4 • Conversão de Energia',
        tituloCurto: 'Usinas Hidrelétricas & Termelétricas',
        titulo: 'A Energia é Fluida: Usinas Hidrelétricas & Termelétricas',
        resumoExpandido:
          'Nas <strong>usinas hidrelétricas</strong>, a energia potencial gravitacional de uma vazão $Q$ sob queda $H$ transforma-se em potência elétrica com alto rendimento ($\\eta \\approx 80\\%$–$92\\%$): $P = \\eta \\rho g Q H$. Já nas <strong>termelétricas</strong>, ciclos a vapor/gás sofrem limitações termodinâmicas (2ª Lei), operando tipicamente com $\\eta \\approx 30\\%$–$45\\%$ (ou até ~60% em ciclo combinado).',
        introducao:
          '<p>Quando olhamos para Itaipu Binacional ou uma pequena central hidrelétrica (PCH), vemos a física da CFIS II em escala gigantesca: a equação $P = W/\\Delta t$ (M1) encontra a hidrostática $\\rho g H$ (M6) e a hidrodinâmica $Q = Av$ (M8).</p>' +
          '<p>Como $m = \\rho V$, a potência potencial disponível no desnível é $P_{\\text{bruta}} = \\dfrac{m g H}{\\Delta t} = \\rho g \\left(\\dfrac{V}{\\Delta t}\\right) H = \\rho g Q H$. Multiplicando pelo rendimento global $\\eta$ (que inclui perdas de atrito no duto forçado, na turbina Francis/Pelton/Kaplan e no gerador), chegamos à potência elétrica real entregue à rede.</p>',
        ponteMatematica: [
          '<strong>Checagem de unidades:</strong> $[\\rho g Q H] = \\frac{\\text{kg}}{\\text{m}^3} \\cdot \\frac{\\text{m}}{\\text{s}^2} \\cdot \\frac{\\text{m}^3}{\\text{s}} \\cdot \\text{m} = \\frac{\\text{kg}\\cdot\\text{m}^2}{\\text{s}^3} = \\text{W}$.',
          '<strong>Referência prática:</strong> $1\\,\\text{MW} = 10^6\\,\\text{W} = 1.000\\,\\text{kW}$, suficiente para atender cerca de $2.000$ residências típicas (considerando média instantânea de $0{,}5\\,\\text{kW}$ por casa).'
        ],
        svg:
          '<svg viewBox="0 0 660 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Corte esquemático de usina hidrelétrica com barragem, duto forçado, turbina e gerador">' +
            '<rect x="6" y="6" width="648" height="208" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<rect x="24" y="42" width="180" height="84" fill="#38BDF8" opacity="0.65"/>' +
            '<text x="114" y="72" text-anchor="middle" font-size="12" font-weight="800" fill="#0F172A">Reservatório</text>' +
            '<text x="114" y="90" text-anchor="middle" font-size="10.5" fill="#1E293B">Ep = m·g·H</text>' +
            '<polygon points="204,34 252,34 282,178 196,178" fill="#64748B" stroke="#334155" stroke-width="2"/>' +
            '<line x1="212" y1="86" x2="365" y2="158" stroke="#0284C7" stroke-width="18" stroke-linecap="round"/>' +
            '<line x1="212" y1="86" x2="365" y2="158" stroke="#BAE6FD" stroke-width="6" stroke-dasharray="10,8"/>' +
            '<text x="300" y="108" font-size="11" font-weight="800" fill="#243E6E">Duto forçado (Q)</text>' +
            '<rect x="348" y="114" width="106" height="66" rx="8" fill="#EEF2F9" stroke="#243E6E" stroke-width="2.2"/>' +
            '<circle cx="386" cy="156" r="18" fill="#D97706" stroke="#92400E" stroke-width="2"/>' +
            '<circle cx="386" cy="156" r="5" fill="#FFFFFF"/>' +
            '<rect x="408" y="124" width="38" height="32" rx="5" fill="#243E6E"/>' +
            '<text x="427" y="144" text-anchor="middle" font-size="9.5" font-weight="800" fill="#FFFFFF">GEN</text>' +
            '<rect x="454" y="162" width="182" height="24" fill="#38BDF8" opacity="0.55"/>' +
            '<text x="545" y="178" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0F172A">Rio (saída)</text>' +
            '<line x1="427" y1="124" x2="427" y2="74" stroke="#15803D" stroke-width="3"/>' +
            '<line x1="427" y1="74" x2="540" y2="74" stroke="#15803D" stroke-width="3"/><polygon points="548,74 536,68 536,80" fill="#15803D"/>' +
            '<text x="556" y="70" font-size="11.5" font-weight="800" fill="#15803D">Rede Elétrica</text>' +
            '<text x="556" y="86" font-size="11" font-weight="700" fill="#15803D">P = η·ρ·g·Q·H</text>' +
            '<line x1="176" y1="42" x2="176" y2="162" stroke="#B91C1C" stroke-width="2" stroke-dasharray="4,3"/>' +
            '<text x="166" y="106" text-anchor="end" font-size="12" font-weight="800" fill="#B91C1C">H</text>' +
            '<text x="330" y="203" text-anchor="middle" font-size="11.5" font-weight="800" fill="#243E6E">Hidrelétrica: η ≈ 85–92%   •   Termelétrica a vapor: η ≈ 30–45%</text>' +
          '</svg>',
        legendaSvg: 'Na usina hidrelétrica, a energia potencial da água (ρgQH) aciona a turbina acoplada ao gerador elétrico com alto rendimento.',
        deducao: {
          titulo: 'Dedução de P = η · ρ · g · Q · H',
          condicao: 'Queda útil líquida $H$, vazão mássica constante $\\dot{m} = \\rho Q$ e rendimento global $\\eta = P_{\\text{el}} / P_{\\text{hid}}$.',
          passos: [
            { titulo: 'Potência potencial disponível da água', eq: 'P_{\\text{bruta}} = \\frac{\\Delta E_p}{\\Delta t} = \\frac{m g H}{\\Delta t} = \\left(\\frac{\\rho V}{\\Delta t}\\right) g H', explicacao: 'Substituímos a massa pelo produto densidade × volume.' },
            { titulo: 'Reconhecer a vazão Q = V / Δt', eq: 'P_{\\text{bruta}} = \\rho g Q H', explicacao: 'Dobra-se a potência dobrando a queda $H$ ou dobrando a vazão turbinada $Q$.' },
            { titulo: 'Incluir o rendimento global η', eq: 'P_{\\text{útil}} = \\eta \\cdot \\rho g Q H', explicacao: 'No Brasil, Itaipu opera com rendimento global típico acima de 90% em plena carga.' }
          ]
        },
        aplicacoes: [
          { titulo: 'Turbinas Pelton, Francis e Kaplan', texto: 'Quedas muito altas e baixa vazão usam turbinas Pelton (jato livre); quedas médias usam Francis; quedas baixas e altíssima vazão usam Kaplan.' },
          { titulo: 'Cogeração em Termelétricas', texto: 'Aproveitar o calor residual do condensador em processos industriais eleva a eficiência energética global acima de 70%.' }
        ],
        errosComuns: [
          'Esquecer de multiplicar por $\\eta$ em decimal ($85\\% = 0{,}85$) ou dividir em vez de multiplicar ao calcular $P_{\\text{útil}}$.',
          'Reportar $\\rho g Q H$ como $\\text{MW}$ sem dividir por $10^6$!'
        ]
      }
    ],

    paraIrAlem: {
      titulo: 'Para ir Além — Da Equação de Bernoulli ao Escoamento Real',
      subtitulo: 'Perdas de carga em tubulações, número de Reynolds, cavitação e dimensionamento preliminar de uma micro-PCH.',
      ondeQuebra: {
        resumo: 'A equação de Bernoulli ideal conserva energia mecânica ao longo da linha de corrente. Em tubulações e usinas reais, o atrito viscoso e a turbulência transformam parte da queda bruta $H_b$ em <strong>perda de carga</strong> ($h_f$), reduzindo a queda líquida útil:',
        eq: '$$h_f = f\\,\\frac{L}{D}\\,\\frac{v^2}{2g} \\qquad H_{\\text{útil}} = H_b - h_f - h_{\\text{localizadas}}$$',
        pontos: [
          '<strong>Dependência forte do diâmetro ($D^{-5}$!):</strong> como $v = 4Q/(\\pi D^2)$, dobrar o diâmetro da tubulação reduz a perda de carga distribuída em cerca de <strong>32×</strong> para a mesma vazão $Q$.',
          '<strong>Regime laminar vs. turbulento:</strong> o fator de atrito $f$ muda conforme o número de Reynolds ($\\mathrm{Re} = \\rho v D / \\mu$) e a rugosidade relativa do tubo (Diagrama de Moody).',
          '<strong>Cavitação:</strong> se a pressão local cair abaixo da pressão de vapor da água ($p_v$), formam-se bolhas que implodem nas pás da turbina/bomba, erodindo o rotor metálico.'
        ]
      },
      conexoes: [
        { disciplina: 'Fenômenos de Transportes', texto: 'Equação de Bernoulli estendida (com termos de bomba, turbina e perdas $h_f$), Diagrama de Moody e camadas-limite viscosas.' },
        { disciplina: 'Máquinas de Fluxo & Energia', texto: 'Seleção entre turbinas Pelton, Francis e Kaplan, NPSH disponível/requerido para evitar cavitação e curvas características de bombas.' },
        { disciplina: 'Sustentabilidade & Engenharia Civil', texto: 'Dimensionamento ótimo de adutoras equilibrando custo do tubo (CAPEX) versus perda energética ao longo de 30 anos (OPEX).' }
      ],
      desafio: {
        titulo: 'Pré-dimensionamento de uma micro-PCH rural',
        enunciado: 'Uma propriedade tem um córrego com desnível bruto $H_b = 20\\,\\mathrm{m}$, vazão $Q = 0{,}15\\,\\mathrm{m}^3/\\mathrm{s}$ e precisa de uma tubulação de $L = 180\\,\\mathrm{m}$. Um colega sugeriu um tubo fino (mais barato!) que gera velocidade $v = 4{,}5\\,\\mathrm{m/s}$. <strong>Por que isso pode destruir a viabilidade do projeto</strong> — e como você faria o balanço técnico entre diâmetro do tubo e potência elétrica gerada?',
        criterios: [
          'Estimar a ordem de grandeza da energia cinética ($v^2/2g \\approx 1\\,\\mathrm{m}$) e mostrar como $h_f$ cresce rapidamente com $v^2$ e com $L/D$.',
          'Relacionar o aumento do diâmetro com a queda na velocidade, menor perda de carga e maior potência útil ($P = \\eta\\rho g Q H_{\\text{útil}}$).',
          'Mencionar custos adicionais práticos (suportes, curvas/registros = perdas localizadas, manutenção e risco de golpe de aríete ao fechar a válvula).'
        ],
        promptGuru: 'Quero debater o desafio aberto "Para ir Além" de Hidrodinâmica (M8): pré-dimensionar uma micro-PCH com H_b = 20 m, Q = 0,15 m³/s e L = 180 m, analisando o trade-off de usar um tubo fino (v = 4,5 m/s) versus um tubo mais largo. Faça perguntas socráticas sem entregar a conta pronta!'
      },
      leiturasEProjetos: [
        { tipo: 'Leitura', titulo: 'Çengel & Cimbala — Mecânica dos Fluidos', texto: 'Cap. 8 (Escoamento Interno): melhor visualização didática de perdas de carga, Reynolds e seleção prática de diâmetros.' },
        { tipo: 'Leitura', titulo: 'Fox, McDonald & Pritchard — Introdução à Mecânica dos Fluidos', texto: 'Cap. 8: tratamento rigoroso de Darcy-Weisbach, perdas localizadas e problemas de engenharia de tubulações.' },
        { tipo: 'Projeto', titulo: 'Comparar modelo ideal vs. real no Lab de Dados', texto: 'Monte uma planilha ou colete tempo de esvaziamento de uma garrafa (Torricelli) e ajuste $h(t)$ para medir o fator de perda do orifício.', href: 'lab-dados.html', linkLabel: 'Abrir Lab de Dados →' }
      ]
    },

    referencias: [
      { autor: 'SAGGIORO, B. Z.', obra: 'Física Geral II. 1. ed. Araras: FHO/CEMAD, 2019.', onde: 'Capítulo 7 — Hidrodinâmica (vazão, continuidade, Bernoulli e Torricelli).' },
      { autor: 'MACETI, H.', obra: 'Física Aplicada à Engenharia II (BAE165). 1. ed. Araras: FHO/CEMAD, 2024/2025.', onde: 'Aula 5 — A energia é fluida: usinas hidrelétricas e termelétricas.' },
      { autor: 'HALLIDAY, D.; RESNICK, R.; WALKER, J.', obra: 'Fundamentos de Física: Gravitação, Ondas e Termodinâmica. Vol. 2. LTC.', onde: 'Capítulo 14 — Fluidos (seções de fluido ideal, continuidade e Bernoulli).' },
      { autor: 'NUSSENZVEIG, H. M.', obra: 'Curso de Física Básica: Fluidos, Oscilações e Ondas, Calor. Vol. 2. Blucher.', onde: 'Capítulo 2 — Dinâmica dos Fluidos.' }
    ]
  };
})();
