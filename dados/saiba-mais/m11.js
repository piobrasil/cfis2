/* =========================================================================
   CFIS II — Saiba Mais • Módulo M11: Dilatação Térmica de Sólidos e Líquidos
   Guia expandido com Ponte Matemática, deduções passo a passo e 4 SVGs autorais
   Baseado em SAGGIORO (Cap. 10) e MACETI (BAE165, Aula 6.6–6.7)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.CFIS_SAIBA_MAIS = window.CFIS_SAIBA_MAIS || {};

  window.CFIS_SAIBA_MAIS.m11 = {
    codigo: 'M11',
    unidade: 'Unidade 4',
    titulo: 'Dilatação Térmica de Sólidos e Líquidos',
    subtitulo: 'Da vibração microscópica assimétrica às juntas de dilatação em pontes, lâminas bimetálicas, expansão de furos (β = 2α), sólidos 3D (γ = 3α), dilatação aparente de líquidos e a anomalia vital da água (0–4 °C).',
    arquivoModulo: 'modulos/m11-dilatacao.html',

    topicos: [
      {
        id: 't1',
        kicker: 'Tópico 1 de 4 • Dilatação Linear',
        tituloCurto: 'Dilatação Linear & Bimetálicas',
        titulo: 'Dilatação Linear (ΔL = L₀·α·ΔT) e Lâminas Bimetálicas',
        resumoExpandido:
          'Quando aquecidos, os átomos de um sólido vibram com maior amplitude em torno de um potencial assimétrico, aumentando a distância média interatômica. Em uma dimensão: $\\Delta L = L_0\\,\\alpha\\,\\Delta T$. Unindo dois metais de $\\alpha$ distintos, obtemos uma <strong>lâmina bimetálica</strong> capaz de atuar como termostato mecânico.',
        introducao:
          '<p>Embora pareçam pequenas à primeira vista ($\\alpha_{\\text{aço}} = 12\\times 10^{-6}\\,\\text{°C}^{-1}$), as dilatações térmicas em estruturas de grande porte (trilhos, pontes, oleodutos, cabos de alta tensão) chegam facilmente a vários centímetros e geram tensões gigantescas se forem bloqueadas.</p>' +
          '<p>A <strong>lâmina bimetálica</strong> transforma uma diferença microscópica de dilatação em deslocamento macroscópico curvo — princípio clássico de ferros de passar, disjuntores térmicos, termostatos antigos e termômetros de dial.</p>',
        ponteMatematica: [
          '<strong>Equação da reta:</strong> $L(T) = L_0 + (L_0\\alpha)(T - T_0)$. Em ensaios experimentais (Bancada), o coeficiente angular de $\\Delta L \\times \\Delta T$ vale $L_0\\alpha$.',
          '<strong>Unidades:</strong> $[\\alpha] = ^\\circ\\text{C}^{-1} = \\text{K}^{-1}$ (a unidade de comprimento se cancela em $\\Delta L / L_0$).'
        ],
        svg:
          '<svg viewBox="0 0 660 212" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Barra simples dilatando e lâmina bimetálica curvando no aquecimento">' +
            '<rect x="6" y="6" width="648" height="200" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<text x="175" y="30" text-anchor="middle" font-size="12.5" font-weight="800" fill="#243E6E">Dilatação Linear (ΔL = L₀·α·ΔT)</text>' +
            '<rect x="44" y="64" width="16" height="58" rx="3" fill="#334155"/>' +
            '<rect x="60" y="76" width="176" height="32" rx="4" fill="#94A3B8" stroke="#334155" stroke-width="2"/>' +
            '<rect x="236" y="76" width="44" height="32" rx="3" fill="#FCA5A5" stroke="#B91C1C" stroke-width="2"/>' +
            '<text x="148" y="96" text-anchor="middle" font-size="12" font-weight="800" fill="#FFFFFF">L₀</text>' +
            '<text x="258" y="96" text-anchor="middle" font-size="11" font-weight="800" fill="#7F1D1D">ΔL</text>' +
            '<line x1="60" y1="126" x2="280" y2="126" stroke="#243E6E" stroke-width="2"/>' +
            '<text x="170" y="144" text-anchor="middle" font-size="11" font-weight="700" fill="#243E6E">L = L₀(1 + α·ΔT)</text>' +
            '<line x1="330" y1="24" x2="330" y2="188" stroke="#E2E8F0" stroke-width="2"/>' +
            '<text x="495" y="30" text-anchor="middle" font-size="12.5" font-weight="800" fill="#243E6E">Lâmina Bimetálica (ΔT &gt; 0)</text>' +
            '<rect x="366" y="92" width="16" height="52" rx="3" fill="#334155"/>' +
            '<path d="M382,102 Q498,94 606,54 L610,67 Q502,109 382,116 Z" fill="#64748B" stroke="#1E293B" stroke-width="1.6"/>' +
            '<path d="M382,116 Q502,109 610,67 L615,80 Q506,124 382,130 Z" fill="#F59E0B" stroke="#92400E" stroke-width="1.6"/>' +
            '<text x="495" y="156" text-anchor="middle" font-size="11" font-weight="800" fill="#B45309">Cobre (α maior) = lado externo</text>' +
            '<text x="495" y="174" text-anchor="middle" font-size="10.5" fill="#475569">Aço (α menor) = lado interno (côncavo)</text>' +
          '</svg>',
        legendaSvg: 'Na lâmina bimetálica aquecida, o metal com maior coeficiente α cresce mais e sempre ocupa a parte externa (maior raio de curvatura).',
        deducao: {
          titulo: 'Por que existem juntas de dilatação em pontes e trilhos?',
          condicao: 'Barra impedida de expandir elasticamente (módulo de Young $E$).',
          passos: [
            { titulo: 'Deformação térmica livre', eq: '\\varepsilon = \\frac{\\Delta L}{L_0} = \\alpha\\,\\Delta T', explicacao: 'Se estivesse livre, a estrutura se alongaria por $\\alpha\\Delta T$.' },
            { titulo: 'Tensão gerada se a barra for travada', eq: '\\sigma = E\\,\\varepsilon = E\\,\\alpha\\,\\Delta T', explicacao: 'Para o aço ($E \\approx 200\\,\\text{GPa}$), apenas $\\Delta T = 50\\,\\text{°C}$ gera $\\sim 120\\,\\text{MPa}$ — o bastante para entortar trilhos!' }
          ]
        },
        simbolos: [
          { simbolo: '$L_0, L$', nome: 'Comprimentos inicial e final', detalhe: 'Mesma unidade ($\\text{m}$, $\\text{cm}$ ou $\\text{mm}$)' },
          { simbolo: '$\\alpha$', nome: 'Coeficiente linear', detalhe: 'Unidade: $^\\circ\\text{C}^{-1}$ (ex.: aço $12\\times 10^{-6}$)' },
          { simbolo: '$\\Delta T$', nome: 'Variação de temperatura', detalhe: '$T_f - T_i$ (mesmo valor em $^\\circ\\text{C}$ ou $\\text{K}$)' }
        ],
        historia:
          'O físico suíço <strong>Charles Édouard Guillaume</strong> recebeu o Prêmio Nobel de Física de 1920 por descobrir a liga <strong>Invar</strong> (64% ferro, 36% níquel), cujo coeficiente de dilatação é quase nulo — revolucionando cronômetros marítimos e padrões de metrologia.',
        errosComuns: [
          'Achar que a lâmina bimetálica curva para o lado do metal que mais dilata — ela curva para o lado do metal de <strong>menor $\\alpha$</strong> ao aquecer!'
        ]
      },
      {
        id: 't2',
        kicker: 'Tópico 2 de 4 • Dilatação Superficial',
        tituloCurto: 'Superficial & Furos (β = 2α)',
        titulo: 'Dilatação Superficial (ΔA = A₀·β·ΔT) e a Regra dos Furos',
        resumoExpandido:
          'Em placas e chapas isotrópicas, tanto a largura quanto o comprimento expandem com o mesmo coeficiente $\\alpha$, levando a $\\Delta A = A_0\\,\\beta\\,\\Delta T$ com $\\beta \\approx 2\\alpha$. E o ponto mais famoso de prova: <strong>um furo ou cavidade sempre dilata junto com a chapa</strong>.',
        svg:
          '<svg viewBox="0 0 660 206" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Analogia do recorte mostrando por que furos dilatam ao aquecer">' +
            '<rect x="6" y="6" width="648" height="194" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<rect x="44" y="48" width="154" height="114" rx="8" fill="#CBD5E1" stroke="#334155" stroke-width="2.2"/>' +
            '<circle cx="121" cy="105" r="30" fill="#94A3B8" stroke="#B91C1C" stroke-width="2.2" stroke-dasharray="5,3"/>' +
            '<text x="121" y="180" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">1. Disco imaginário (T₀)</text>' +
            '<line x1="212" y1="105" x2="246" y2="105" stroke="#D97706" stroke-width="3"/><polygon points="252,105 242,99 242,111" fill="#D97706"/>' +
            '<text x="232" y="92" text-anchor="middle" font-size="10.5" font-weight="800" fill="#B45309">+ΔT</text>' +
            '<rect x="262" y="34" width="180" height="138" rx="10" fill="#CBD5E1" stroke="#243E6E" stroke-width="2.4"/>' +
            '<circle cx="352" cy="103" r="38" fill="#FCA5A5" stroke="#B91C1C" stroke-width="2.4" stroke-dasharray="5,3"/>' +
            '<text x="352" y="186" text-anchor="middle" font-size="11" font-weight="800" fill="#243E6E">2. Tudo expande junto</text>' +
            '<line x1="454" y1="105" x2="480" y2="105" stroke="#15803D" stroke-width="3"/><polygon points="486,105 476,99 476,111" fill="#15803D"/>' +
            '<rect x="492" y="42" width="144" height="122" rx="9" fill="#CBD5E1" stroke="#243E6E" stroke-width="2.4"/>' +
            '<circle cx="564" cy="103" r="34" fill="#FFFFFF" stroke="#15803D" stroke-width="2.6"/>' +
            '<text x="564" y="180" text-anchor="middle" font-size="11" font-weight="800" fill="#15803D">3. O furo FICOU MAIOR!</text>' +
          '</svg>',
        legendaSvg: 'Se você desenhar um círculo numa chapa maciça e aquecê-la, o círculo aumenta. Retirar o disco de dentro não muda o movimento dos átomos da borda!',
        deducao: {
          titulo: 'Dedução de β ≈ 2α a partir da área do retângulo',
          condicao: 'Sólido homogêneo e isotrópico com $\\alpha\\Delta T \\ll 1$.',
          passos: [
            { titulo: 'Multiplicar os dois lados dilatados', eq: 'A = [a_0(1+\\alpha\\Delta T)]\\cdot[b_0(1+\\alpha\\Delta T)] = A_0(1 + 2\\alpha\\Delta T + \\alpha^2\\Delta T^2)', explicacao: 'Com $A_0 = a_0 b_0$.' },
            { titulo: 'Desprezar o termo quadrático', eq: '\\alpha^2\\Delta T^2 \\approx 0 \\implies A \\approx A_0(1 + 2\\alpha\\Delta T) = A_0(1 + \\beta\\Delta T)', explicacao: 'Assim, $\\beta \\approx 2\\alpha$ para qualquer sólido isotrópico.' }
          ]
        },
        aplicacoes: [
          { titulo: 'Montagem Mecânica por Interferência', texto: 'Rolamentos e anéis são aquecidos para dilatar seu furo interno, encaixando com folga no eixo; ao resfriar, travam com aperto uniforme!' },
          { titulo: 'Abertura de Tampas Metálicas', texto: 'Água quente dilata a tampa metálica muito mais que o gargalo de vidro, facilitando a abertura.' }
        ],
        errosComuns: [
          'Pensar que a expansão do metal “empurra para dentro” e fecha o furo — na realidade, todos os raios crescem igualmente.'
        ]
      },
      {
        id: 't3',
        kicker: 'Tópico 3 de 4 • Dilatação Volumétrica',
        tituloCurto: 'Volumétrica de Sólidos (γ = 3α)',
        titulo: 'Dilatação Volumétrica (ΔV = V₀·γ·ΔT) e Efeito na Densidade',
        resumoExpandido:
          'No espaço tridimensional, comprimento, largura e altura dilatam juntos: $\\Delta V = V_0\\,\\gamma\\,\\Delta T$ com $\\gamma \\approx 3\\alpha$. A mesma lei governa o volume <em>interno</em> de cavidades e recipientes ocos.',
        svg:
          '<svg viewBox="0 0 660 206" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cubo dilatando em três dimensões e relação alfa, beta e gama">' +
            '<rect x="6" y="6" width="648" height="194" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<g transform="translate(80,46)">' +
              '<polygon points="0,36 66,4 132,32 66,64" fill="#DCFCE7" stroke="#15803D" stroke-width="2" stroke-dasharray="4,3"/>' +
              '<polygon points="0,36 66,64 66,130 0,102" fill="#BBF7D0" stroke="#15803D" stroke-width="2" stroke-dasharray="4,3"/>' +
              '<polygon points="66,64 132,32 132,98 66,130" fill="#86EFAC" stroke="#15803D" stroke-width="2" stroke-dasharray="4,3"/>' +
              '<polygon points="18,44 66,20 114,40 66,64" fill="#243E6E" opacity="0.22"/>' +
              '<rect x="18" y="44" width="48" height="60" fill="none" stroke="#243E6E" stroke-width="2.2"/>' +
              '<text x="66" y="148" text-anchor="middle" font-size="11.5" font-weight="800" fill="#15803D">Cubo: V = V₀(1 + 3α·ΔT)</text>' +
            '</g>' +
            '<rect x="300" y="34" width="320" height="136" rx="12" fill="#EEF2F9" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<text x="460" y="62" text-anchor="middle" font-size="13" font-weight="800" fill="#243E6E">Proporção de Ouro (Isotrópicos)</text>' +
            '<text x="460" y="96" text-anchor="middle" font-size="16" font-weight="900" fill="#243E6E">α / 1  =  β / 2  =  γ / 3</text>' +
            '<text x="460" y="128" text-anchor="middle" font-size="11.5" fill="#334155">Ex.: Vidro comum → α = 9×10⁻⁶ • β = 18×10⁻⁶ • γ = 27×10⁻⁶</text>' +
            '<text x="460" y="150" text-anchor="middle" font-size="11" font-weight="700" fill="#B45309">ρ(T) = m / V(T) diminui quando T aumenta!</text>' +
          '</svg>',
        legendaSvg: 'Três dimensões independentes multiplicam o coeficiente linear α por 3; a massa constante reduz a densidade ρ = m/V.',
        deducao: {
          titulo: 'Dedução de γ ≈ 3α e variação da massa específica',
          condicao: 'Sólido isotrópico homogêneo com $\\alpha\\Delta T \\ll 1$.',
          passos: [
            { titulo: 'Volume do paralelepípedo dilatado', eq: 'V = V_0(1+\\alpha\\Delta T)^3 = V_0(1 + 3\\alpha\\Delta T + 3\\alpha^2\\Delta T^2 + \\alpha^3\\Delta T^3)', explicacao: 'Desprezando $\\alpha^2$ e $\\alpha^3$, obtemos $\\gamma \\approx 3\\alpha$.' },
            { titulo: 'Densidade em função da temperatura', eq: '\\rho = \\frac{m}{V} = \\frac{m}{V_0(1+\\gamma\\Delta T)} = \\frac{\\rho_0}{1+\\gamma\\Delta T}', explicacao: 'Fundamento direto da <strong>convecção</strong>: fluido mais quente fica menos denso e sobe!' }
          ]
        },
        aplicacoes: [
          { titulo: 'Cavidades & Tanques', texto: 'Um frasco de vidro de $1\\,\\text{L}$ tem seu volume interno dilatado exatamente como um bloco sólido de $1\\,\\text{L}$ do mesmo vidro.' },
          { titulo: 'Convecção Térmica Natural', texto: 'A queda de densidade $\\rho(T) = \\rho_0/(1 + \\gamma\\Delta T)$ explica a subida do ar quente em chaminés, brisas costeiras e o aquecimento homogêneo da água em panelas.' }
        ],
        simbolos: [
          { simbolo: '$V_0, V$', nome: 'Volumes inicial e final', detalhe: 'Unidade: $\\text{m}^3$, $\\text{L}$, $\\text{cm}^3$ ou $\\text{mL}$' },
          { simbolo: '$\\gamma$', nome: 'Coeficiente volumétrico', detalhe: '$\\gamma \\approx 3\\alpha$ para sólidos isotrópicos' },
          { simbolo: '$\\rho$', nome: 'Massa específica (densidade)', detalhe: 'Diminui ao aquecer (para materiais normais)' }
        ],
        errosComuns: [
          'Esquecer de multiplicar $\\alpha$ por $3$ ao calcular dilatação de volume (usando $\\alpha$ direto em $\\Delta V$).',
          'Supor que uma cavidade oca reduz seu volume interno ao ser aquecida — ela expande exatamente como se estivesse cheia!'
        ]
      },
      {
        id: 't4',
        kicker: 'Tópico 4 de 4 • Líquidos & Anomalia da Água',
        tituloCurto: 'Líquidos & Anomalia da Água',
        titulo: 'Dilatação Real vs. Aparente de Líquidos & a Anomalia da Água',
        resumoExpandido:
          'Por não terem forma própria, líquidos sempre dilatam dentro de um recipiente. Assim, o volume observado subindo ou transbordando é a <strong>dilatação aparente</strong>: $\\Delta V_{\\text{real}} = \\Delta V_{\\text{ap}} + \\Delta V_{\\text{recip}}$. E a água apresenta uma anomalia vital entre $0\\,\\text{°C}$ e $4\\,\\text{°C}$!',
        svg:
          '<svg viewBox="0 0 660 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Curva de densidade e volume da água destacando 4 °C e lago congelado">' +
            '<rect x="6" y="6" width="648" height="203" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<line x1="56" y1="172" x2="328" y2="172" stroke="#334155" stroke-width="2"/><line x1="56" y1="36" x2="56" y2="172" stroke="#334155" stroke-width="2"/>' +
            '<rect x="76" y="38" width="66" height="134" fill="rgba(217,119,6,0.12)"/>' +
            '<path d="M76,94 Q124,158 142,148 Q208,118 318,48" fill="none" stroke="#0284C7" stroke-width="3.6"/>' +
            '<circle cx="142" cy="148" r="6" fill="#D97706"/>' +
            '<text x="142" y="188" text-anchor="middle" font-size="10.5" font-weight="800" fill="#B45309">4 °C</text>' +
            '<text x="76" y="188" text-anchor="middle" font-size="10" fill="#64748B">0 °C</text>' +
            '<text x="194" y="30" text-anchor="middle" font-size="12" font-weight="800" fill="#243E6E">Volume de 1 kg de água pura</text>' +
            '<text x="195" y="140" font-size="10.2" font-weight="800" fill="#B45309">V mín / ρ máx</text>' +
            '<rect x="372" y="36" width="256" height="148" rx="10" fill="#E0F2FE" stroke="#0284C7" stroke-width="2"/>' +
            '<rect x="374" y="38" width="252" height="32" rx="6" fill="#FFFFFF" stroke="#38BDF8" stroke-width="1.8"/>' +
            '<text x="500" y="59" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0369A1">Camada de gelo (0 °C • ρ = 0,92)</text>' +
            '<text x="500" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#0369A1">Água fria: 1 °C → 2 °C → 3 °C</text>' +
            '<rect x="374" y="128" width="252" height="54" rx="6" fill="#0284C7"/>' +
            '<text x="500" y="159" text-anchor="middle" font-size="12" font-weight="800" fill="#FFFFFF">Fundo líquido a 4 °C (mais densa!)</text>' +
          '</svg>',
        legendaSvg: 'A crosta de gelo superficial flutua e isola termicamente o fundo líquido a 4 °C, permitindo a sobrevivência de peixes em invernos rigorosos.',
        deducao: {
          titulo: 'Relação entre coeficientes real, aparente e do recipiente',
          condicao: 'Recipiente completamente cheio inicialmente com volume $V_0$.',
          passos: [
            { titulo: 'Balanço de volume após aquecimento', eq: '\\Delta V_{\\text{ap}} = \\Delta V_{\\text{real}} - \\Delta V_{\\text{recip}}', explicacao: 'Se $\\Delta V_{\\text{ap}} &gt; 0$, esse é exatamente o volume transbordado.' },
            { titulo: 'Substituir ΔV = V₀·γ·ΔT', eq: 'V_0\\gamma_{\\text{ap}}\\Delta T = V_0\\gamma_{\\text{real}}\\Delta T - V_0\\gamma_{\\text{recip}}\\Delta T \\implies \\gamma_{\\text{real}} = \\gamma_{\\text{ap}} + \\gamma_{\\text{recip}}', explicacao: 'Em geral, líquidos têm $\\gamma$ de $10\\times$ a $50\\times$ maior que sólidos metálicos ou vidro.' }
          ]
        },
        aplicacoes: [
          { titulo: 'Termômetros & Combustíveis', texto: 'Termômetros de álcool/mercúrio dependem diretamente de $\\gamma_{\\text{ap}} &gt; 0$. Já tanques de combustível e transformadores exigem espaço de expansão para evitar vazamentos.' },
          { titulo: 'Preservação da Vida Aquática', texto: 'Sem a anomalia da água entre $0\\,\\text{°C}$ e $4\\,\\text{°C}$, o gelo afundaria e oceanos inteiros poderiam congelar do fundo até a superfície.' }
        ],
        historia:
          'A descoberta precisa do máximo de densidade da água em torno de $4\\,\\text{°C}$ remonta aos experimentos do físico britânico <strong>James Joule</strong> e do matemático suíço <strong>Leonhard Euler</strong> no século XVIII/XIX. Hoje sabe-se que a rede aberta de ligações de hidrogênio do gelo explica tanto sua flutuação ($\\rho \\approx 0{,}92\\,\\text{g/cm}^3$) quanto a contração anômala acima de $0\\,\\text{°C}$.',
        simbolos: [
          { simbolo: '$\\Delta V_{\\text{real}}$', nome: 'Dilatação real do líquido', detalhe: 'Independente do frasco utilizado' },
          { simbolo: '$\\Delta V_{\\text{recip}}$', nome: 'Dilatação do recipiente', detalhe: 'Calculada com $\\gamma_r = 3\\alpha_r$ e o volume interno $V_0$' },
          { simbolo: '$\\Delta V_{\\text{ap}}$', nome: 'Dilatação aparente', detalhe: 'Volume que sobe na escala ou transborda' }
        ],
        errosComuns: [
          'Subtrair $\\alpha$ do recipiente em vez de $\\gamma = 3\\alpha$ ao comparar com $\\gamma$ do líquido!',
          'Usar a equação linear $\\Delta V = V_0\\gamma\\Delta T$ para água entre $0\\,\\text{°C}$ e $4\\,\\text{°C}$ — nesse intervalo $\\gamma$ efetivo é <strong>negativo</strong>!'
        ]
      }
    ],

    referencias: [
      { autor: 'SAGGIORO, B. Z.', obra: 'Física Geral II. 1. ed. Araras: FHO/CEMAD, 2019.', onde: 'Capítulo 10 — Dilatação térmica de sólidos e líquidos.' },
      { autor: 'MACETI, H.', obra: 'Física Aplicada à Engenharia II (BAE165). 1. ed. Araras: FHO/CEMAD, 2024/2025.', onde: 'Aula 6 (Seções 6.6–6.7) — Dilatação linear, superficial, volumétrica e líquidos.' },
      { autor: 'HALLIDAY, D.; RESNICK, R.; WALKER, J.', obra: 'Fundamentos de Física: Gravitação, Ondas e Termodinâmica. Vol. 2. LTC.', onde: 'Capítulo 18 — Temperatura e Dilatação Térmica.' }
    ]
  };
})();
