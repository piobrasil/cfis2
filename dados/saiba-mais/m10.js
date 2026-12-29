/* =========================================================================
   CFIS II — Saiba Mais • Módulo M10: Calorimetria & Trocas de Calor
   Guia expandido com Ponte Matemática, deduções passo a passo e 4 SVGs autorais
   Baseado em SAGGIORO (Cap. 9) e MACETI (BAE165, Aula 6.4–6.5)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.CFIS_SAIBA_MAIS = window.CFIS_SAIBA_MAIS || {};

  window.CFIS_SAIBA_MAIS.m10 = {
    codigo: 'M10',
    unidade: 'Unidade 4',
    titulo: 'Calorimetria & Trocas de Calor',
    subtitulo: 'Da energia térmica necessária para aquecer uma substância (Q = mcΔT) até mudanças de fase (Q = mL), curva de aquecimento da água em 5 trechos e balanço térmico rigoroso em calorímetros ideais e reais (Σ Qᵢ = 0).',
    arquivoModulo: 'modulos/m10-calorimetria.html',

    topicos: [
      {
        id: 't1',
        kicker: 'Tópico 1 de 4 • Calor Sensível',
        tituloCurto: 'Calor Sensível & Capacidade Térmica',
        titulo: 'Equação Fundamental da Calorimetria (Q = m·c·ΔT) e Capacidade Térmica (C)',
        resumoExpandido:
          'Quando um corpo troca energia térmica sem mudar de fase, sua temperatura varia proporcionalmente ao calor trocado: $Q = m\\cdot c\\cdot \\Delta T$. O produto $C = m\\cdot c$ define a <strong>capacidade térmica</strong> do corpo ($C = Q/\\Delta T$), propriedade fundamental para caracterizar calorímetros reais e reservatórios.',
        introducao:
          '<p>Calor é <strong>energia em trânsito</strong> motivada exclusivamente por diferença de temperatura. Quando esse fluxo eleva ou reduz a agitação média das moléculas (energia cinética translacional, rotacional ou vibracional), observamos variação de temperatura e o denominamos <strong>calor sensível</strong>.</p>' +
          '<p>Duas grandezas nunca devem ser confundidas: o <strong>calor específico</strong> ($c$) depende apenas da <em>substância</em> (por exemplo, $c_{\\text{água}} = 1{,}00\\,\\text{cal/(g}\\cdot^\\circ\\text{C)}$ para uma gota ou uma piscina), enquanto a <strong>capacidade térmica</strong> ($C = mc$) depende do <em>corpo inteiro</em> — uma piscina tem $C$ milhões de vezes maior que uma gota.</p>',
        ponteMatematica: [
          '<strong>Função afim em $T \\times Q$:</strong> $T(Q) = T_i + \\dfrac{1}{mc}Q$. A inclinação da reta é inversamente proporcional à capacidade térmica $C = mc$.',
          '<strong>Conversão de unidades:</strong> $1\\,\\text{cal/(g}\\cdot^\\circ\\text{C)} = 1\\,\\text{kcal/(kg}\\cdot^\\circ\\text{C)} = 4{,}184\\,\\text{kJ/(kg}\\cdot\\text{K)} = 4.184\\,\\text{J/(kg}\\cdot\\text{K)}$.'
        ],
        svg:
          '<svg viewBox="0 0 660 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparação visual de calor específico entre água, alumínio e ferro com o mesmo calor fornecido">' +
            '<rect x="6" y="6" width="648" height="203" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<text x="330" y="30" text-anchor="middle" font-size="13" font-weight="800" fill="#243E6E">Mesma massa (m = 100 g) recebendo Q = 1.000 cal a partir de 20 °C</text>' +
            '<rect x="52" y="138" width="136" height="44" rx="6" fill="#38BDF8" stroke="#0369A1" stroke-width="2"/>' +
            '<text x="120" y="164" text-anchor="middle" font-size="12" font-weight="800" fill="#FFFFFF">Água • c = 1,00</text>' +
            '<text x="120" y="128" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0369A1">ΔT = +10 °C (→ 30 °C)</text>' +
            '<rect x="262" y="96" width="136" height="86" rx="6" fill="#94A3B8" stroke="#334155" stroke-width="2"/>' +
            '<text x="330" y="144" text-anchor="middle" font-size="12" font-weight="800" fill="#FFFFFF">Alumínio • c = 0,22</text>' +
            '<text x="330" y="86" text-anchor="middle" font-size="12.5" font-weight="800" fill="#334155">ΔT = +45 °C (→ 65 °C)</text>' +
            '<rect x="472" y="60" width="136" height="122" rx="6" fill="#B91C1C" stroke="#7F1D1D" stroke-width="2"/>' +
            '<text x="540" y="126" text-anchor="middle" font-size="12" font-weight="800" fill="#FFFFFF">Ferro • c = 0,11</text>' +
            '<text x="540" y="50" text-anchor="middle" font-size="12.5" font-weight="800" fill="#B91C1C">ΔT = +91 °C (→ 111 °C)</text>' +
            '<line x1="30" y1="182" x2="630" y2="182" stroke="#334155" stroke-width="2.2"/>' +
          '</svg>',
        legendaSvg: 'A água absorve a mesma quantidade de energia sofrendo uma variação de temperatura quase 10× menor que o ferro.',
        deducao: {
          titulo: 'Da proporcionalidade experimental à relação Q = m·c·ΔT',
          condicao: 'Substância sem mudança de fase; calor específico aproximadamente constante na faixa de temperatura.',
          passos: [
            { titulo: 'Proporcionalidade direta', eq: 'Q \\propto m \\qquad \\text{e} \\qquad Q \\propto \\Delta T', explicacao: 'Dobrar a massa ou a elevação de temperatura desejada dobra o calor necessário.' },
            { titulo: 'Constante específica do material (c)', eq: 'Q = m\\,c\\,\\Delta T \\implies c = \\frac{Q}{m\\,\\Delta T}', explicacao: 'Unidade usual: $\\text{cal/(g}\\cdot^\\circ\\text{C)}$; SI: $\\text{J/(kg}\\cdot\\text{K)}$.' },
            { titulo: 'Capacidade térmica do corpo inteiro', eq: 'C = \\frac{Q}{\\Delta T} = m\\,c', explicacao: 'Muito útil para representar calorímetros, blocos ou recipientes como um único termo $C\\Delta T$.' }
          ]
        },
        simbolos: [
          { simbolo: '$Q$', nome: 'Calor sensível', detalhe: 'Positivo (recebido) ou negativo (cedido) • $\\text{cal}$ ou $\\text{J}$' },
          { simbolo: '$m$', nome: 'Massa do corpo', detalhe: '$\\text{g}$ (usual) ou $\\text{kg}$ (SI)' },
          { simbolo: '$c$', nome: 'Calor específico', detalhe: 'Propriedade intensiva do material' },
          { simbolo: '$C$', nome: 'Capacidade térmica', detalhe: '$C = mc$ • propriedade extensiva do corpo' }
        ],
        historia:
          'O físico e químico escocês <strong>Joseph Black</strong> (1728–1799) foi o primeiro a distinguir claramente temperatura (medida com termômetro) de quantidade de calor, introduzindo o conceito de capacidade térmica e demolindo a ideia ingênua de que massas iguais sempre sofrem o mesmo aquecimento.',
        errosComuns: [
          'Misturar unidades (por exemplo, $m$ em $\\text{kg}$ com $c$ em $\\text{cal/(g}\\cdot^\\circ\\text{C)}$).',
          'Usar $\\Delta T = T_i - T_f$ em vez de $T_f - T_i$, invertendo o sinal do calor.'
        ]
      },
      {
        id: 't2',
        kicker: 'Tópico 2 de 4 • Calor Latente',
        tituloCurto: 'Calor Latente & Mudanças de Fase',
        titulo: 'Calor Latente (Q = m·L) e Termodinâmica das Mudanças de Estado',
        resumoExpandido:
          'Durante uma mudança de estado físico de uma substância pura (a pressão constante), toda a energia térmica absorvida ou liberada rearranja as ligações intermoleculares sem alterar a temperatura: $Q = m\\cdot L$.',
        introducao:
          '<p>O adjetivo <em>latente</em> significa “escondido”: ao colocar um termômetro em uma mistura de água e gelo bem agitada ao nível do mar, a chama continua fornecendo energia, mas o termômetro não sai de $0\\,\\text{°C}$ até o último cristal de gelo desaparecer.</p>' +
          '<p>Na água sob $1\\,\\text{atm}$, os valores clássicos são $L_f = 80\\,\\text{cal/g}$ (fusão) e $L_v = 540\\,\\text{cal/g}$ (vaporização). Nos processos inversos (solidificação e condensação), os valores têm módulo idêntico, mas sinal negativo.</p>',
        svg:
          '<svg viewBox="0 0 660 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagrama das mudanças de estado físico entre sólido, líquido e gasoso">' +
            '<rect x="6" y="6" width="648" height="198" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<rect x="34" y="62" width="150" height="86" rx="12" fill="#EEF2F9" stroke="#243E6E" stroke-width="2.4"/>' +
            '<text x="109" y="99" text-anchor="middle" font-size="14" font-weight="800" fill="#243E6E">SÓLIDO</text>' +
            '<text x="109" y="121" text-anchor="middle" font-size="11" fill="#475569">Gelo (≤ 0 °C)</text>' +
            '<rect x="255" y="62" width="150" height="86" rx="12" fill="#E0F2FE" stroke="#0284C7" stroke-width="2.4"/>' +
            '<text x="330" y="99" text-anchor="middle" font-size="14" font-weight="800" fill="#0369A1">LÍQUIDO</text>' +
            '<text x="330" y="121" text-anchor="middle" font-size="11" fill="#0369A1">Água (0 a 100 °C)</text>' +
            '<rect x="476" y="62" width="150" height="86" rx="12" fill="#FEF2F2" stroke="#B91C1C" stroke-width="2.4"/>' +
            '<text x="551" y="99" text-anchor="middle" font-size="14" font-weight="800" fill="#B91C1C">GASOSO</text>' +
            '<text x="551" y="121" text-anchor="middle" font-size="11" fill="#B91C1C">Vapor (≥ 100 °C)</text>' +
            '<line x1="186" y1="88" x2="250" y2="88" stroke="#D97706" stroke-width="3"/><polygon points="254,88 244,82 244,94" fill="#D97706"/>' +
            '<text x="219" y="78" text-anchor="middle" font-size="10.5" font-weight="800" fill="#B45309">Fusão (+80)</text>' +
            '<line x1="252" y1="122" x2="190" y2="122" stroke="#243E6E" stroke-width="2.6"/><polygon points="186,122 196,116 196,128" fill="#243E6E"/>' +
            '<text x="219" y="140" text-anchor="middle" font-size="10.2" font-weight="700" fill="#243E6E">Solidif. (−80)</text>' +
            '<line x1="407" y1="88" x2="471" y2="88" stroke="#B91C1C" stroke-width="3"/><polygon points="475,88 465,82 465,94" fill="#B91C1C"/>' +
            '<text x="441" y="78" text-anchor="middle" font-size="10.5" font-weight="800" fill="#B91C1C">Ebul. (+540)</text>' +
            '<line x1="473" y1="122" x2="411" y2="122" stroke="#0369A1" stroke-width="2.6"/><polygon points="407,122 417,116 417,128" fill="#0369A1"/>' +
            '<text x="441" y="140" text-anchor="middle" font-size="10.2" font-weight="700" fill="#0369A1">Cond. (−540)</text>' +
            '<path d="M109,60 Q330,14 551,60" fill="none" stroke="#6D28D9" stroke-width="2" stroke-dasharray="6,4"/>' +
            '<text x="330" y="34" text-anchor="middle" font-size="11" font-weight="800" fill="#6D28D9">Sublimação (+Q) / Ressublimação (−Q)</text>' +
            '<text x="330" y="182" text-anchor="middle" font-size="11.5" font-weight="800" fill="#334155">Valores em cal/g para a água pura a 1 atm • Temperatura constante durante a transição</text>' +
          '</svg>',
        legendaSvg: 'A vaporização exige 6,75× mais energia por grama do que a fusão porque separa completamente as moléculas de água.',
        deducao: {
          titulo: 'Balanço de energia na transição de fase e potência térmica',
          condicao: 'Substância pura sob pressão constante, fonte de potência útil $P$ constante.',
          passos: [
            { titulo: 'Energia necessária para mudar a fase de uma massa m', eq: 'Q = m\\,L', explicacao: 'Não aparece $\\Delta T$ porque a temperatura permanece constante.' },
            { titulo: 'Tempo necessário com uma fonte de potência P', eq: 'P = \\frac{Q}{\\Delta t} = \\frac{m\\,L}{\\Delta t} \\implies \\Delta t = \\frac{m\\,L}{P}', explicacao: 'Permite calcular em quanto tempo uma chaleira ferve ou um freezer congela água.' }
          ]
        },
        aplicacoes: [
          { titulo: 'Resfriamento Evaporativo & Suor', texto: 'Quando o suor evapora da pele, retira cerca de $540\\,\\text{cal}$ por grama do corpo humano — mecanismo vital de termorregulação.' },
          { titulo: 'Gelo Seco & Refrigeração', texto: 'Materiais em mudança de fase (PCMs) estabilizam a temperatura de vacinas e ambientes industriais por longos períodos.' }
        ],
        errosComuns: [
          'Esquecer que $L$ muda de sinal: positivo na fusão/vaporização e negativo na solidificação/condensação.',
          'Aplicar $Q = mc\\Delta T$ em um trecho onde está ocorrendo mudança de estado.'
        ]
      },
      {
        id: 't3',
        kicker: 'Tópico 3 de 4 • Análise Gráfica',
        tituloCurto: 'Curva de Aquecimento (5 Trechos)',
        titulo: 'Curva de Aquecimento da Água: 3 Rampas e 2 Patamares',
        resumoExpandido:
          'Aquecer água desde o estado sólido ($T < 0\\,\\text{°C}$) até vapor superaquecido ($T > 100\\,\\text{°C}$) envolve exatamente <strong>5 trechos distintos</strong>: três rampas de calor sensível e dois patamares horizontais de calor latente.',
        svg:
          '<svg viewBox="0 0 660 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Curva de aquecimento da água em escala proporcional para 1 g">' +
            '<rect x="6" y="6" width="648" height="208" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<line x1="62" y1="184" x2="626" y2="184" stroke="#334155" stroke-width="2.2"/><line x1="62" y1="22" x2="62" y2="184" stroke="#334155" stroke-width="2.2"/>' +
            '<line x1="62" y1="148" x2="620" y2="148" stroke="#E2E8F0" stroke-width="1.2" stroke-dasharray="4,3"/><text x="54" y="152" text-anchor="end" font-size="11" font-weight="700" fill="#64748B">0 °C</text>' +
            '<line x1="62" y1="62" x2="620" y2="62" stroke="#E2E8F0" stroke-width="1.2" stroke-dasharray="4,3"/><text x="54" y="66" text-anchor="end" font-size="11" font-weight="700" fill="#64748B">100 °C</text>' +
            '<line x1="70" y1="170" x2="88" y2="148" stroke="#243E6E" stroke-width="4" stroke-linecap="round"/>' +
            '<line x1="88" y1="148" x2="152" y2="148" stroke="#D97706" stroke-width="4.4" stroke-linecap="round"/>' +
            '<line x1="152" y1="148" x2="232" y2="62" stroke="#15803D" stroke-width="4" stroke-linecap="round"/>' +
            '<line x1="232" y1="62" x2="578" y2="62" stroke="#B91C1C" stroke-width="4.4" stroke-linecap="round"/>' +
            '<line x1="578" y1="62" x2="606" y2="30" stroke="#6D28D9" stroke-width="4" stroke-linecap="round"/>' +
            '<text x="79" y="177" text-anchor="middle" font-size="10.5" font-weight="800" fill="#243E6E">Q1</text>' +
            '<text x="120" y="138" text-anchor="middle" font-size="11" font-weight="800" fill="#B45309">Q2 = 80m</text>' +
            '<text x="180" y="96" text-anchor="end" font-size="11" font-weight="800" fill="#15803D">Q3 = 100m</text>' +
            '<text x="405" y="51" text-anchor="middle" font-size="12" font-weight="800" fill="#B91C1C">Q4 = 540m (6,75× maior que a fusão!)</text>' +
            '<text x="606" y="48" text-anchor="middle" font-size="10.5" font-weight="800" fill="#6D28D9">Q5</text>' +
            '<text x="344" y="203" text-anchor="middle" font-size="11.5" font-weight="800" fill="#334155">Calor acumulado Q (em cal, para m em g)</text>' +
          '</svg>',
        legendaSvg: 'A inclinação das rampas revela 1/(mc): quanto menor o calor específico c, mais íngreme é a subida de temperatura.',
        deducao: {
          titulo: 'Soma de trechos em um orçamento térmico completo',
          condicao: 'Aquecimento isobárico ($1\\,\\text{atm}$) de $T_i < 0\\,\\text{°C}$ até $T_f > 100\\,\\text{°C}$.',
          passos: [
            { titulo: 'Trechos de calor sensível', eq: 'Q_1 = m c_g (0 - T_i),\\quad Q_3 = m c_a (100 - 0),\\quad Q_5 = m c_v (T_f - 100)', explicacao: 'Cada estado possui seu próprio calor específico.' },
            { titulo: 'Trechos de calor latente', eq: 'Q_2 = m L_f,\\qquad Q_4 = m L_v', explicacao: 'Ocorrências exatas a $0\\,\\text{°C}$ e $100\\,\\text{°C}$ para a água a $1\\,\\text{atm}$.' },
            { titulo: 'Energia total consumida', eq: 'Q_{\\text{total}} = Q_1 + Q_2 + Q_3 + Q_4 + Q_5', explicacao: 'Para qualquer subintervalo, inclua apenas os trechos realmente percorridos.' }
          ]
        },
        aplicacoes: [
          { titulo: 'Caldeiras & Turbinas a Vapor', texto: 'Mais de 70% da energia queimada em uma termelétrica é gasta no patamar $Q_4 = mL_v$ para gerar vapor saturado.' }
        ],
        errosComuns: [
          'Esquecer de dividir o problema em etapas e aplicar $c_{\\text{água}} = 1{,}00$ diretamente de $-20\\,\\text{°C}$ a $120\\,\\text{°C}$.'
        ]
      },
      {
        id: 't4',
        kicker: 'Tópico 4 de 4 • Equilíbrio Térmico',
        tituloCurto: 'Trocas de Calor & Fusão Parcial',
        titulo: 'Calorímetros e Equilíbrio Térmico: A Lei da Conservação (Σ Qᵢ = 0)',
        resumoExpandido:
          'Em um sistema termicamente isolado, não há energia criada nem perdida: a soma algébrica de todos os calores trocados é nula ($\\sum Q_i = 0$). Quando há gelo envolvido, <strong>sempre teste primeiro</strong> se existe energia suficiente para derretê-lo por completo.',
        svg:
          '<svg viewBox="0 0 660 212" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Árvore de decisão para equilíbrio térmico com gelo a 0 °C">' +
            '<rect x="6" y="6" width="648" height="200" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<rect x="190" y="22" width="280" height="44" rx="10" fill="#EEF2F9" stroke="#243E6E" stroke-width="2.2"/>' +
            '<text x="330" y="42" text-anchor="middle" font-size="11.5" font-weight="800" fill="#243E6E">Compare Q<tspan dy="2.4" font-size="74%">disp</tspan><tspan dy="-2.4"> vs Q</tspan><tspan dy="2.4" font-size="74%">fus</tspan></text>' +
            '<text x="330" y="57" text-anchor="middle" font-size="10" fill="#475569">Q<tspan dy="2.4" font-size="74%">disp</tspan><tspan dy="-2.4"> = mA·cA·TA  |  Q</tspan><tspan dy="2.4" font-size="74%">fus</tspan><tspan dy="-2.4"> = mB·Lf</tspan></text>' +
            '<line x1="250" y1="66" x2="128" y2="108" stroke="#D97706" stroke-width="2.2"/>' +
            '<line x1="330" y1="66" x2="330" y2="108" stroke="#243E6E" stroke-width="2.2"/>' +
            '<line x1="410" y1="66" x2="532" y2="108" stroke="#15803D" stroke-width="2.2"/>' +
            '<rect x="26" y="108" width="204" height="78" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="2"/>' +
            '<text x="128" y="130" text-anchor="middle" font-size="11.5" font-weight="800" fill="#B45309">Q<tspan dy="2.4" font-size="74%">disp</tspan><tspan dy="-2.4"> &lt; Q</tspan><tspan dy="2.4" font-size="74%">fus</tspan></text>' +
            '<text x="128" y="148" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">Fusão PARCIAL</text>' +
            '<text x="128" y="167" text-anchor="middle" font-size="10.5" font-weight="800" fill="#B45309">Teq = 0 °C • m<tspan dy="2.4" font-size="74%">f</tspan><tspan dy="-2.4"> = Q</tspan><tspan dy="2.4" font-size="74%">disp</tspan><tspan dy="-2.4">/Lf</tspan></text>' +
            '<rect x="242" y="108" width="176" height="78" rx="10" fill="#EEF2F9" stroke="#243E6E" stroke-width="2"/>' +
            '<text x="330" y="130" text-anchor="middle" font-size="11.5" font-weight="800" fill="#243E6E">Q<tspan dy="2.4" font-size="74%">disp</tspan><tspan dy="-2.4"> = Q</tspan><tspan dy="2.4" font-size="74%">fus</tspan></text>' +
            '<text x="330" y="148" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">Fusão EXATA</text>' +
            '<text x="330" y="167" text-anchor="middle" font-size="10.5" font-weight="800" fill="#243E6E">Teq = 0 °C • 100% líquido</text>' +
            '<rect x="430" y="108" width="204" height="78" rx="10" fill="#F0FDF4" stroke="#15803D" stroke-width="2"/>' +
            '<text x="532" y="130" text-anchor="middle" font-size="11.5" font-weight="800" fill="#15803D">Q<tspan dy="2.4" font-size="74%">disp</tspan><tspan dy="-2.4"> &gt; Q</tspan><tspan dy="2.4" font-size="74%">fus</tspan></text>' +
            '<text x="532" y="148" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">Fusão TOTAL</text>' +
            '<text x="532" y="167" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803D">Teq &gt; 0 °C via Σ Qᵢ = 0</text>' +
          '</svg>',
        legendaSvg: 'O teste prévio evita o erro mais comum de calorimetria: obter temperaturas negativas falsas quando o gelo não derrete todo.',
        deducao: {
          titulo: 'Fórmula geral de equilíbrio com calorímetro real (e gelo)',
          condicao: 'Sistema termicamente isolado ($Q_{\\text{ambiente}} = 0$).',
          passos: [
            { titulo: 'Sem mudança de fase (com calorímetro real C)', eq: 'm_1 c_1 (T_{\\text{eq}} - T_1) + C(T_{\\text{eq}} - T_1) + m_2 c_2 (T_{\\text{eq}} - T_2) = 0', explicacao: 'Cada corpo entra com $\\Delta T = T_{\\text{eq}} - T_i$.' },
            { titulo: 'Com gelo fundindo totalmente (corpo A em TA > 0)', eq: 'm_A c_A (T_{\\text{eq}} - T_A) + m_B L_f + m_B c_{\\text{água}}(T_{\\text{eq}} - 0) = 0', explicacao: 'Isolando $T_{\\text{eq}}$: $T_{\\text{eq}} = \\dfrac{m_A c_A T_A - m_B L_f}{m_A c_A + m_B c_{\\text{água}}}$.' }
          ]
        },
        aplicacoes: [
          { titulo: 'Calorimetria em Laboratório', texto: 'O método das misturas permite determinar rapidamente o calor específico de ligas metálicas desconhecidas usando água e um calorímetro calibrado.' },
          { titulo: 'Processos de Mistura & Pasteurização', texto: 'Misturadores industriais controlam a temperatura final de alimentos, banhos químicos e concreto usando exatamente $\\sum Q_i = 0$.' }
        ],
        errosComuns: [
          'Esquecer o termo $C_{\\text{cal}}(T_{\\text{eq}} - T_i)$ quando o enunciado fornece a capacidade térmica do calorímetro.',
          'Supor fusão total do gelo sem comparar $Q_{\\text{disp}}$ com $m_{\\text{gelo}} L_f$.'
        ]
      }
    ],
    paraIrAlem: {
      "titulo": "Para ir Além — c(T), Super-resfriamento & Armazenamento Latente (PCM)",
      "subtitulo": "Como engenheiros armazenam enormes quantidades de calor em temperatura constante usando mudança de fase.",
      "ondeQuebra": {
        "resumo": "A conta $Q = mc\\Delta T$ supõe $c$ constante e equilíbrio térmico instantâneo em toda a massa. Na prática, o calor específico varia com a temperatura, o corpo não é isotérmico e mudanças de fase podem ocorrer fora da temperatura nominal:",
        "eq": "$$Q = m\\int_{T_1}^{T_2} c(T)\\,dT \\qquad \\mathrm{Bi} = \\frac{h\\,L_c}{k}$$",
        "pontos": [
          "<strong>Número de Biot ($\\mathrm{Bi}$):</strong> só podemos falar em \"uma única temperatura $T(t)$ do bloco\" quando $\\mathrm{Bi} < 0{,}1$ — senão a superfície esfria muito antes do núcleo!",
          "<strong>Super-resfriamento (nucleação):</strong> água puríssima pode permanecer líquida abaixo de $0^\\circ\\mathrm{C}$ até encontrar um núcleo de cristalização.",
          "<strong>Materiais de mudança de fase (PCM):</strong> parafinas e sais hidratados aproveitam o alto calor latente ($L$) para estabilizar baterias, galpões e vacinas."
        ]
      },
      "conexoes": [
        {
          "disciplina": "Termodinâmica & Processos Químicos",
          "texto": "Entalpia, calorimetria diferencial de varredura (DSC), trocadores de calor com mudança de fase (caldeiras/condensadores)."
        },
        {
          "disciplina": "Metalurgia & Tratamentos Térmicos",
          "texto": "Têmpera do aço depende exatamente da velocidade de resfriamento interna vs. externa (curvas TTT)."
        },
        {
          "disciplina": "Energia Solar Térmica & Edificações",
          "texto": "Armazenamento térmico latente em telhados/paredes com PCM reduz picos de ar-condicionado."
        }
      ],
      "desafio": {
        "titulo": "Por que uma pedra de gelo a 0 °C resfria muito melhor que água a 0 °C?",
        "enunciado": "Um sistema de transporte médico precisa manter amostras abaixo de $8^\\circ\\mathrm{C}$ por $12\\,\\mathrm{h}$ usando o mínimo de massa possível dentro da caixa térmica. <strong>Compare quantitativamente</strong> usar $1\\,\\mathrm{kg}$ de gelo derretendo ($L_f = 334\\,\\mathrm{kJ/kg}$) versus $1\\,\\mathrm{kg}$ de água líquida subindo de $0^\\circ\\mathrm{C}$ a $8^\\circ\\mathrm{C}$ — e qual cuidado existe ao escolher um PCM comercial.",
        "criterios": [
          "Calcular $Q_{\\text{água}} = mc\\Delta T \\approx 33{,}5\\,\\mathrm{kJ}$ versus $Q_{\\text{gelo}} = mL_f = 334\\,\\mathrm{kJ}$ (~<strong>10× mais capacidade</strong> só na fusão!).",
          "Lembrar que a fusão mantém a temperatura travada no patamar ($0^\\circ\\mathrm{C}$), evitando flutuações bruscas.",
          "Citar critérios práticos de PCM: temperatura de transição correta, ausência de super-resfriamento, vedação e ciclos repetíveis sem degradação."
        ],
        "promptGuru": "Estou no desafio aberto 'Para ir Além' de Calorimetria (M10 - CFIS II): comparar 1 kg de gelo fundindo vs 1 kg de água aquecendo de 0 a 8 °C em uma caixa térmica médica e discutir escolha de PCMs. Faça perguntas socráticas!"
      },
      "leiturasEProjetos": [
        {
          "tipo": "Leitura",
          "titulo": "Çengel & Boles — Termodinâmica",
          "texto": "Cap. 3–4: entalpia, calor específico variável $c_p(T)$ e diagramas de fase completos."
        },
        {
          "tipo": "Leitura",
          "titulo": "Incropera & DeWitt — Cap. 5",
          "texto": "Método da capacitância global (número de Biot) para saber quando um corpo tem temperatura uniforme."
        },
        {
          "tipo": "Projeto",
          "titulo": "Calorímetro caseiro e balanço de perdas",
          "texto": "Misture água quente e fria em garrafa térmica vs. copo aberto e quantifique a parcela perdida para o ambiente."
        }
      ]
    },


    referencias: [
      { autor: 'SAGGIORO, B. Z.', obra: 'Física Geral II. 1. ed. Araras: FHO/CEMAD, 2019.', onde: 'Capítulo 9 — Calorimetria e mudanças de estado.' },
      { autor: 'MACETI, H.', obra: 'Física Aplicada à Engenharia II (BAE165). 1. ed. Araras: FHO/CEMAD, 2024/2025.', onde: 'Aula 6 (Seções 6.4–6.5) — Calor sensível, latente e trocas de calor.' },
      { autor: 'HALLIDAY, D.; RESNICK, R.; WALKER, J.', obra: 'Fundamentos de Física: Gravitação, Ondas e Termodinâmica. Vol. 2. LTC.', onde: 'Capítulo 18 — Temperatura, Calor e Primeira Lei da Termodinâmica.' }
    ]
  };
})();
