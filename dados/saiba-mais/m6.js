/* =========================================================================
   CFIS II — Saiba Mais • Módulo M6: Fluidos, Stevin, Torricelli & Pascal
   Guia expandido com Ponte Matemática, deduções passo a passo e 5 SVGs
   Baseado em SAGGIORO (Física Geral II, Cap. 6) e MACETI (BAE165, Aula 4)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.CFIS_SAIBA_MAIS = window.CFIS_SAIBA_MAIS || {};

  window.CFIS_SAIBA_MAIS.m6 = {
    codigo: 'M6',
    unidade: 'Unidade 3',
    titulo: 'Propriedades dos Fluidos, Stevin, Torricelli & Pascal',
    subtitulo: 'Da fluidez e massa específica até a pressão hidrostática linear de Stevin, a medição da atmosfera por Torricelli e a multiplicação de forças na prensa hidráulica de Pascal.',
    arquivoModulo: 'modulos/m6-hidrostatica.html',

    topicos: [
      {
        id: 't1',
        kicker: 'Tópico 1 de 5 • Natureza dos Fluidos',
        tituloCurto: 'Fluidos & Massa Específica',
        titulo: 'Fluidos, Fluidez, Massa Específica (ρ) & Densidade Relativa (d)',
        resumoExpandido:
          'Um <strong>fluido</strong> (líquido ou gás) deforma-se continuamente quando submetido a qualquer tensão tangencial (de cisalhamento), por menor que seja. A <strong>massa específica</strong> $\\rho = m/V$ caracteriza o material homogêneo, enquanto a <strong>densidade média</strong> $d = m/V_{\\text{total}}$ caracteriza o corpo inteiro.',
        introducao:
          '<p>Diferente dos sólidos rígidos, que sustentam forças paralelas às suas faces por meio de deformação elástica finita, líquidos e gases não suportam cisalhamento em repouso: se você tentar “empurrar de lado” a superfície da água, ela escoa até que toda tensão tangencial desapareça.</p>' +
          '<p>Em hidrostática, líquidos costumam ser tratados como <strong>incompressíveis</strong> ($\\rho$ praticamente constante mesmo sob dezenas de atmosferas), enquanto gases são fortemente compressíveis e dependem de pressão e temperatura pela equação de estado.</p>',
        ponteMatematica: [
          '<strong>Conversão de unidades de $\\rho$:</strong> $1\\,\\text{g/cm}^3 = \\dfrac{10^{-3}\\,\\text{kg}}{10^{-6}\\,\\text{m}^3} = 10^3\\,\\text{kg/m}^3$. Também vale $1\\,\\text{kg/L} = 1\\,\\text{g/mL} = 1\\,000\\,\\text{kg/m}^3$.',
          '<strong>Densidade relativa (adimensional):</strong> $d_{\\text{rel}} = \\rho_{\\text{subst}}/\\rho_{\\text{água}}$. Um material com $d_{\\text{rel}} = 0{,}85$ (óleo) tem $85\\%$ da massa específica da água.'
        ],
        svg:
          '<svg viewBox="0 0 660 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Estratificação de fluidos imiscíveis e diferença entre corpo maciço e oco">' +
            '<rect x="6" y="6" width="648" height="203" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<rect x="42" y="26" width="160" height="162" rx="10" fill="#F8FAFC" stroke="#243E6E" stroke-width="2.5"/>' +
            '<rect x="46" y="42" width="152" height="44" fill="#FDE68A"/><text x="122" y="69" text-anchor="middle" font-size="12" font-weight="800" fill="#92400E">Óleo • 850 kg/m³</text>' +
            '<rect x="46" y="86" width="152" height="48" fill="#BFDBFE"/><text x="122" y="114" text-anchor="middle" font-size="12" font-weight="800" fill="#1E3A8A">Água • 1000 kg/m³</text>' +
            '<rect x="46" y="134" width="152" height="50" rx="5" fill="#CBD5E1"/><text x="122" y="163" text-anchor="middle" font-size="12" font-weight="800" fill="#1E293B">Mercúrio • 13 600</text>' +
            '<rect x="246" y="26" width="374" height="86" rx="10" fill="#EEF2F9" stroke="#243E6E" stroke-width="1.8"/>' +
            '<text x="433" y="48" text-anchor="middle" font-size="12" font-weight="800" fill="#243E6E">Mesmo material (aço: ρ = 7 850 kg/m³)</text>' +
            '<circle cx="348" cy="82" r="24" fill="#64748B" stroke="#1E293B" stroke-width="2"/><text x="348" y="86" text-anchor="middle" font-size="9.5" font-weight="800" fill="#FFFFFF">maciço</text>' +
            '<circle cx="518" cy="82" r="24" fill="#64748B" stroke="#1E293B" stroke-width="2"/><circle cx="518" cy="82" r="15" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.4" stroke-dasharray="3,2"/><text x="518" y="86" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">oco</text>' +
            '<text x="433" y="86" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">d<tspan dy="2.4" font-size="74%">maciço</tspan><tspan dy="-2.4"> &gt; d</tspan><tspan dy="2.4" font-size="74%">oco</tspan></text>' +
            '<rect x="246" y="126" width="374" height="62" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="1.8"/>' +
            '<text x="433" y="152" text-anchor="middle" font-size="12.5" font-weight="800" fill="#B45309">1 g/cm³  =  1 kg/L  =  1 000 kg/m³</text>' +
            '<text x="433" y="172" text-anchor="middle" font-size="11" fill="#475569">ρ = m / V  (massa específica)   •   d<tspan dy="2.4" font-size="74%">rel</tspan><tspan dy="-2.4"> = ρ / ρ</tspan><tspan dy="2.4" font-size="74%">água</tspan><tspan dy="-2.4">  (adimensional)</tspan></text>' +
          '</svg>',
        legendaSvg: 'Fluidos imiscíveis em repouso ordenam-se naturalmente por massa específica; corpos ocos têm densidade média menor que a do material que os forma.',
        deducao: {
          titulo: 'Por que 1 g/cm³ equivale exatamente a 1 000 kg/m³?',
          condicao: 'Conversão dimensional direta entre o sistema CGS e o SI.',
          passos: [
            { titulo: 'Substituir grama por quilograma', eq: '1\\,\\text{g} = 10^{-3}\\,\\text{kg}', explicacao: 'Um quilograma contém mil gramas.' },
            { titulo: 'Substituir centímetro cúbico por metro cúbico', eq: '1\\,\\text{cm}^3 = (10^{-2}\\,\\text{m})^3 = 10^{-6}\\,\\text{m}^3', explicacao: 'Um cubo de $1\\,\\text{m}$ de lado comporta $100 \\times 100 \\times 100 = 10^6$ cubinhos de $1\\,\\text{cm}$.' },
            { titulo: 'Calcular a razão', eq: '1\\,\\frac{\\text{g}}{\\text{cm}^3} = \\frac{10^{-3}\\,\\text{kg}}{10^{-6}\\,\\text{m}^3} = 10^{3}\\,\\frac{\\text{kg}}{\\text{m}^3}', explicacao: 'Portanto, basta multiplicar qualquer valor em $\\text{g/cm}^3$ por $1\\,000$.' }
          ]
        },
        simbolos: [
          { simbolo: '$\\rho$ (ou $\\mu$)', nome: 'Massa específica', detalhe: 'Propriedade do material • $\\text{kg/m}^3$' },
          { simbolo: '$d$', nome: 'Densidade média', detalhe: 'Corpo inteiro (maciço ou oco) • $\\text{kg/m}^3$' },
          { simbolo: '$d_{\\text{rel}}$', nome: 'Densidade relativa', detalhe: 'Adimensional ($\\rho/\\rho_{\\text{água}}$)' }
        ],
        errosComuns: [
          'Esquecer de elevar $10^{-2}$ ao cubo ao converter $\\text{cm}^3 \\to \\text{m}^3$.',
          'Supor que um navio de aço não pode flutuar porque $\\rho_{\\text{aço}} > \\rho_{\\text{água}}$ (ignora o volume interno de ar!).'
        ]
      },
      {
        id: 't2',
        kicker: 'Tópico 2 de 5 • Distribuição de Força',
        tituloCurto: 'Pressão & Unidades',
        titulo: 'Pressão (p = F⊥ / A), Natureza Escalar & Unidades de Engenharia',
        resumoExpandido:
          'A <strong>pressão</strong> é a razão entre a componente normal da força e a área de aplicação: $p = F_\\perp/A$. É uma grandeza <strong>escalar</strong>, medida no SI em <strong>pascal</strong> ($1\\,\\text{Pa} = 1\\,\\text{N/m}^2$). Na prática industrial, usam-se também $\\text{atm}$, $\\text{bar}$, $\\text{mmHg}$, $\\text{psi}$ e $\\text{mca}$.',
        introducao:
          '<p>Embora a força seja um vetor, a pressão dentro de um fluido em repouso não possui direção privilegiada: ela atua perpendicularmente a qualquer superfície imersa, com o mesmo módulo em todas as orientações.</p>' +
          '<p>Por isso, uma faca afiada (área microscópica) corta facilmente com poucos newtons, enquanto raquetes de neve ou sapatas de fundação espalham o peso sobre grande área para reduzir a pressão no solo.</p>',
        ponteMatematica: [
          '<strong>Conversão de áreas:</strong> $1\\,\\text{cm}^2 = 10^{-4}\\,\\text{m}^2$ e $1\\,\\text{mm}^2 = 10^{-6}\\,\\text{m}^2$.',
          '<strong>Tabela de equivalências ($1\\,\\text{atm}$):</strong> $101\\,325\\,\\text{Pa} \\approx 101{,}3\\,\\text{kPa} = 1{,}013\\,\\text{bar} = 760\\,\\text{mmHg} \\approx 14{,}7\\,\\text{psi} \\approx 10{,}33\\,\\text{mca}$.'
        ],
        svg:
          '<svg viewBox="0 0 660 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparação visual de pressão para mesma força em áreas diferentes e régua de unidades">' +
            '<rect x="6" y="6" width="648" height="193" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<rect x="30" y="24" width="286" height="114" rx="10" fill="#F0FDF4" stroke="#15803D" stroke-width="2"/>' +
            '<text x="173" y="48" text-anchor="middle" font-size="12.5" font-weight="800" fill="#15803D">Base Larga (A₁ grande)</text>' +
            '<line x1="173" y1="56" x2="173" y2="84" stroke="#243E6E" stroke-width="3.6"/><polygon points="173,92 166,80 180,80" fill="#243E6E"/><text x="190" y="74" font-size="12" font-weight="800" fill="#243E6E">F</text>' +
            '<rect x="96" y="92" width="154" height="22" rx="4" fill="#EEF2F9" stroke="#243E6E" stroke-width="2"/>' +
            '<text x="173" y="130" text-anchor="middle" font-size="11" font-weight="800" fill="#15803D">p₁ baixa (ex.: sapata / esqui)</text>' +
            '<rect x="344" y="24" width="286" height="114" rx="10" fill="#FEF2F2" stroke="#B91C1C" stroke-width="2"/>' +
            '<text x="487" y="48" text-anchor="middle" font-size="12.5" font-weight="800" fill="#B91C1C">Ponta Fina (A₂ pequena)</text>' +
            '<line x1="487" y1="56" x2="487" y2="84" stroke="#243E6E" stroke-width="3.6"/><polygon points="487,92 480,80 494,80" fill="#243E6E"/><text x="504" y="74" font-size="12" font-weight="800" fill="#243E6E">F</text>' +
            '<polygon points="468,92 506,92 490,115 484,115" fill="#FEE2E2" stroke="#B91C1C" stroke-width="2"/>' +
            '<text x="487" y="130" text-anchor="middle" font-size="11" font-weight="800" fill="#B91C1C">p₂ enorme (ex.: prego / agulha)</text>' +
            '<rect x="30" y="150" width="600" height="36" rx="8" fill="#EEF2F9" stroke="#243E6E" stroke-width="1.6"/>' +
            '<text x="330" y="172" text-anchor="middle" font-size="12" font-weight="800" fill="#243E6E">1 atm = 101,3 kPa = 1,013 bar = 760 mmHg = 14,7 psi ≈ 10,3 mca</text>' +
          '</svg>',
        legendaSvg: 'Para a mesma força perpendicular F, reduzir a área de contato eleva inversamente a pressão (p ∝ 1/A).',
        deducao: {
          titulo: 'Inversão proporcional e cálculo rápido de mca',
          condicao: 'Mesma força normal $F$ aplicada sobre duas áreas distintas $A_1$ e $A_2$.',
          passos: [
            { titulo: 'Igualar a força F', eq: 'F = p_1 A_1 = p_2 A_2', explicacao: 'A área diminui na mesma proporção em que a pressão aumenta.' },
            { titulo: 'Expressar a razão de pressões', eq: '\\frac{p_2}{p_1} = \\frac{A_1}{A_2}', explicacao: 'Ex.: reduzir a área em $100\\times$ (de $100\\,\\text{cm}^2$ para $1\\,\\text{cm}^2$) multiplica a pressão por $100$.' }
          ]
        },
        aplicacoes: [
          { titulo: 'Hidráulica Predial (mca)', texto: 'Cada metro de desnível vertical de uma caixa d’água produz aproximadamente $9{,}81\\,\\text{kPa}$ ($\\approx 0{,}098\\,\\text{bar}$).' },
          { titulo: 'Fundação de Edifícios', texto: 'Sapatas e radiers ampliam a área de apoio para manter a pressão abaixo da capacidade portante do solo.' }
        ],
        errosComuns: [
          'Esquecer que $1\\,\\text{bar} = 10^5\\,\\text{Pa} = 100\\,\\text{kPa}$ (e não $1\\,\\text{atm}$ exato!).',
          'Dividir a força em $\\text{N}$ pela área em $\\text{cm}^2$ achando que o resultado sai em $\\text{Pa}$.'
        ]
      },
      {
        id: 't3',
        kicker: 'Tópico 3 de 5 • Lei Fundamental da Hidrostática',
        tituloCurto: 'Stevin & Vasos Comunicantes',
        titulo: 'Teorema de Stevin, Paradoxo Hidrostático & Tubo em U',
        resumoExpandido:
          'Em um fluido homogêneo, incompressível e em equilíbrio estático, a pressão cresce linearmente com a profundidade: $p = p_0 + \\rho g h$. Pontos na mesma horizontal dentro do <em>mesmo fluido contínuo</em> têm exatamente a mesma pressão — base dos vasos comunicantes e do tubo em U ($\\rho_1 h_1 = \\rho_2 h_2$).',
        introducao:
          '<p>Em 1586, o matemático e engenheiro flamengo <strong>Simon Stevin</strong> demonstrou que a pressão exercida por um líquido em repouso sobre o fundo de um recipiente depende apenas da altura vertical $h$ da coluna — nunca da forma, inclinação ou largura das paredes laterais.</p>' +
          '<p>Esse resultado surpreendente ficou conhecido como <strong>paradoxo hidrostático</strong>: um tubo fino de $10\\,\\text{m}$ cheio de poucos copos de água gera a mesma pressão na base que um lago inteiro de $10\\,\\text{m}$ de profundidade!</p>',
        svg:
          '<svg viewBox="0 0 660 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vasos comunicantes de formatos diferentes e tubo em U com dois fluidos">' +
            '<rect x="6" y="6" width="648" height="203" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<path d="M36,158 L350,158 L350,174 L36,174 Z" fill="#93C5FD" stroke="#243E6E" stroke-width="2.2"/>' +
            '<rect x="46" y="74" width="62" height="85" fill="#93C5FD"/><polyline points="46,38 46,158 108,158 108,38" fill="none" stroke="#243E6E" stroke-width="2.4"/>' +
            '<polygon points="164,74 206,74 198,159 172,159" fill="#93C5FD"/><polyline points="154,38 172,158 198,158 216,38" fill="none" stroke="#243E6E" stroke-width="2.4"/>' +
            '<polygon points="274,74 300,74 324,159 298,159" fill="#93C5FD"/><polyline points="264,38 298,158 324,158 290,38" fill="none" stroke="#243E6E" stroke-width="2.4"/>' +
            '<line x1="28" y1="74" x2="356" y2="74" stroke="#15803D" stroke-width="2" stroke-dasharray="6,4"/>' +
            '<line x1="28" y1="142" x2="356" y2="142" stroke="#D97706" stroke-width="1.8" stroke-dasharray="4,3"/>' +
            '<circle cx="77" cy="142" r="5" fill="#B91C1C"/><circle cx="185" cy="142" r="5" fill="#B91C1C"/><circle cx="308" cy="142" r="5" fill="#B91C1C"/>' +
            '<text x="193" y="196" text-anchor="middle" font-size="11.5" font-weight="800" fill="#243E6E">pA = pB = pC = p₀ + ρ·g·h</text>' +
            '<line x1="390" y1="24" x2="390" y2="192" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="4,4"/>' +
            '<path d="M456,42 L456,162 L584,162 L584,42" fill="none" stroke="#243E6E" stroke-width="24" stroke-linejoin="round"/>' +
            '<path d="M456,42 L456,162 L584,162 L584,42" fill="none" stroke="#F8FAFC" stroke-width="18" stroke-linejoin="round"/>' +
            '<path d="M456,128 L456,162 L584,162 L584,84" fill="none" stroke="#60A5FA" stroke-width="17" stroke-linejoin="round"/>' +
            '<line x1="456" y1="54" x2="456" y2="128" stroke="#F59E0B" stroke-width="17"/>' +
            '<line x1="422" y1="128" x2="616" y2="128" stroke="#15803D" stroke-width="1.8" stroke-dasharray="4,3"/>' +
            '<text x="434" y="92" text-anchor="end" font-size="11" font-weight="800" fill="#B45309">h₁</text>' +
            '<text x="606" y="108" text-anchor="start" font-size="11" font-weight="800" fill="#1E3A8A">h₂</text>' +
            '<text x="520" y="196" text-anchor="middle" font-size="11.5" font-weight="800" fill="#243E6E">Tubo em U: ρ₁ · h₁ = ρ₂ · h₂</text>' +
          '</svg>',
        legendaSvg: 'Esquerda: vasos comunicantes de formas diversas mantêm a mesma altura. Direita: no tubo em U, o fluido menos denso forma uma coluna mais alta.',
        deducao: {
          titulo: 'Dedução de p = p₀ + ρ·g·h a partir do equilíbrio estático',
          condicao: 'Fluido homogêneo, incompressível ($\\rho = \\text{cte}$), campo gravitacional $g$ uniforme.',
          passos: [
            { titulo: 'Isolar uma coluna vertical de área A e altura h', eq: 'm = \\rho V = \\rho (A\\,h)', explicacao: 'O peso da coluna de líquido é $P = m g = \\rho A g h$.' },
            { titulo: 'Equilibrar as forças verticais', eq: 'p\\,A = p_0\\,A + \\rho\\,A\\,g\\,h', explicacao: 'A pressão no fundo sustenta tanto a força atmosférica $p_0 A$ quanto o peso da coluna.' },
            { titulo: 'Dividir pela área A', eq: 'p = p_0 + \\rho g h', explicacao: 'A área cancela — prova direta do paradoxo hidrostático!' }
          ]
        },
        historia:
          '<strong>Simon Stevin</strong> (1548–1620) era tão encantado com seu argumento do equilíbrio hidrostático e do plano inclinado que colocou em seu livro o famoso lema <em>“Wonder en is gheen wonder”</em> (“O maravilhoso não é milagre” — é razão!).',
        aplicacoes: [
          { titulo: 'Nível de Mangueira na Construção', texto: 'Pedreiros transferem cotas horizontais exatas entre cômodos usando apenas uma mangueira transparente com água.' },
          { titulo: 'Barragens', texto: 'A espessura da parede cresce linearmente da crista para a base para suportar o aumento $\\rho g h$.' }
        ],
        errosComuns: [
          'Esquecer de somar $p_0$ quando o enunciado pede a pressão <strong>absoluta</strong>.',
          'Aplicar $p_A = p_B$ em uma horizontal que corta dois fluidos diferentes acima da interface.'
        ]
      },
      {
        id: 't4',
        kicker: 'Tópico 4 de 5 • Medindo a Atmosfera',
        tituloCurto: 'Torricelli & Pressão Atmosférica',
        titulo: 'Experiência de Torricelli (1643) & o Barômetro de Mercúrio',
        resumoExpandido:
          'Ao inverter um tubo cheio de mercúrio em uma cuba aberta, <strong>Evangelista Torricelli</strong> verificou que a coluna descia até estabilizar em $h = 760\\,\\text{mm}$ ($76\\,\\text{cm}$), formando vácuo acima. A pressão atmosférica externa equilibra o peso da coluna: $p_{\\text{atm}} = \\rho_{\\text{Hg}} g h \\approx 101{,}3\\,\\text{kPa} \\approx 10{,}3\\,\\text{mca}$.',
        introducao:
          '<p>Antes de Torricelli, acreditava-se que a água subia nas bombas de mina porque “a natureza tem horror ao vácuo”. Mas os engenheiros de Florença notaram que nenhuma bomba conseguia elevar água acima de cerca de $10\\,\\text{m}$.</p>' +
          '<p>Torricelli percebeu que o limite vinha do <strong>peso da própria atmosfera terrestre</strong>. Trocando água por mercúrio ($13{,}6\\times$ mais denso), reduziu a coluna de $10{,}3\\,\\text{m}$ para apenas $76\\,\\text{cm}$, criando o primeiro barômetro da história.</p>',
        svg:
          '<svg viewBox="0 0 660 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Barômetro de Torricelli ao nível do mar versus grande altitude">' +
            '<rect x="6" y="6" width="648" height="203" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<rect x="64" y="148" width="166" height="44" rx="5" fill="#CBD5E1" stroke="#243E6E" stroke-width="2.2"/>' +
            '<rect x="132" y="26" width="30" height="150" rx="4" fill="#F8FAFC" stroke="#243E6E" stroke-width="2.2"/>' +
            '<rect x="134" y="56" width="26" height="118" fill="#64748B"/>' +
            '<text x="147" y="44" text-anchor="middle" font-size="8" font-weight="800" fill="#475569">vácuo</text>' +
            '<line x1="94" y1="108" x2="94" y2="140" stroke="#D97706" stroke-width="3.2"/><polygon points="94,147 88,136 100,136" fill="#D97706"/>' +
            '<line x1="200" y1="108" x2="200" y2="140" stroke="#D97706" stroke-width="3.2"/><polygon points="200,147 194,136 206,136" fill="#D97706"/>' +
            '<line x1="176" y1="56" x2="176" y2="148" stroke="#B91C1C" stroke-width="2.2"/>' +
            '<text x="147" y="202" text-anchor="middle" font-size="11.5" font-weight="800" fill="#243E6E">Nível do mar: h = 760 mmHg</text>' +
            '<rect x="330" y="34" width="298" height="148" rx="12" fill="#EEF2F9" stroke="#243E6E" stroke-width="1.8"/>' +
            '<text x="479" y="58" text-anchor="middle" font-size="12.5" font-weight="800" fill="#243E6E">Comparação de Líquidos (1 atm)</text>' +
            '<text x="479" y="88" text-anchor="middle" font-size="11.5" fill="#1E293B">Mercúrio (13 600 kg/m³) → 0,76 m</text>' +
            '<text x="479" y="114" text-anchor="middle" font-size="11.5" fill="#1E293B">Glicerina (1 260 kg/m³) → 8,20 m</text>' +
            '<text x="479" y="140" text-anchor="middle" font-size="11.5" fill="#1E293B">Água doce (1 000 kg/m³) → 10,33 m</text>' +
            '<text x="479" y="166" text-anchor="middle" font-size="10.8" font-weight="800" fill="#B91C1C">Inclinar ou alargar o tubo NÃO muda h!</text>' +
          '</svg>',
        legendaSvg: 'A altura h medida verticalmente depende apenas da pressão atmosférica local e da massa específica do líquido barométrico.',
        deducao: {
          titulo: 'Por que a altura máxima de sucção de água é 10,33 m?',
          condicao: 'Vácuo ideal no topo do tubo de sucção ($p_{\\text{topo}} = 0$) ao nível do mar.',
          passos: [
            { titulo: 'Aplicar Stevin entre a superfície livre e o topo', eq: 'p_{\\text{atm}} = p_{\\text{topo}} + \\rho_{\\text{água}}\\,g\\,h_{\\max}', explicacao: 'Com $p_{\\text{topo}} = 0$, toda a coluna é sustentada apenas por $p_{\\text{atm}}$.' },
            { titulo: 'Isolar h_max', eq: 'h_{\\max} = \\frac{101\\,325}{1\\,000 \\times 9{,}807} \\approx 10{,}33\\,\\text{m}', explicacao: 'Para poços mais profundos, a bomba precisa ser <em>submersa</em> (empurrando de baixo para cima).' }
          ]
        },
        historia:
          'Pouco depois de Torricelli, <strong>Blaise Pascal</strong> pediu a seu cunhado que carregasse um barômetro de mercúrio até o topo do monte Puy-de-Dôme (1648). A queda de $8\\,\\text{cm}$ na coluna comprovou definitivamente que vivemos “no fundo de um oceano de ar”.',
        errosComuns: [
          'Achar que um tubo inclinado ou mais largo muda a altura vertical $h$ da coluna de mercúrio.',
          'Esquecer que em locais de alta altitude $p_{\\text{atm}}$ cai — portanto $h_{\\text{Hg}}$ e o ponto de ebulição da água diminuem.'
        ]
      },
      {
        id: 't5',
        kicker: 'Tópico 5 de 5 • Multiplicação de Força',
        tituloCurto: 'Pascal & Prensa Hidráulica',
        titulo: 'Princípio de Pascal, Prensa Hidráulica & Conservação de Trabalho',
        resumoExpandido:
          'Um acréscimo de pressão aplicado a um fluido incompressível em equilíbrio transmite-se integralmente a todos os pontos do fluido: $\\Delta p_1 = \\Delta p_2 \\implies F_1/A_1 = F_2/A_2$. Como o volume se conserva ($A_1 d_1 = A_2 d_2$), o trabalho mecânico é conservado: $W_1 = W_2$.',
        introducao:
          '<p>O <strong>Princípio de Pascal</strong> é a base de macacos hidráulicos, elevadores de oficina, freios a disco, direções hidráulicas e escavadeiras pesadas.</p>' +
          '<p>É fundamental evitar o mito de que a prensa “cria energia”. Se a área $A_2$ é $25\\times$ maior que $A_1$, você multiplica a força por $25$, mas precisa deslocar o êmbolo menor $25\\times$ mais longe — mantendo rigorosamente $F_1 d_1 = F_2 d_2$.</p>',
        svg:
          '<svg viewBox="0 0 660 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Prensa hidráulica completa com êmbolos proporcionais e conservação de volume e trabalho">' +
            '<rect x="6" y="6" width="648" height="203" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<path d="M84,102 L152,102 L152,162 L292,162 L292,76 L456,76 L456,190 L84,190 Z" fill="#BFDBFE" stroke="#243E6E" stroke-width="2.6"/>' +
            '<rect x="86" y="92" width="64" height="14" rx="3" fill="#243E6E"/>' +
            '<rect x="294" y="66" width="160" height="14" rx="3" fill="#243E6E"/>' +
            '<rect x="112" y="56" width="12" height="36" fill="#64748B"/>' +
            '<line x1="118" y1="22" x2="118" y2="50" stroke="#D97706" stroke-width="3.6"/><polygon points="118,56 111,45 125,45" fill="#D97706"/>' +
            '<text x="118" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="#B45309">F₁ (pequena)</text>' +
            '<rect x="336" y="34" width="76" height="32" rx="6" fill="#FEF2F2" stroke="#B91C1C" stroke-width="2.2"/><text x="374" y="54" text-anchor="middle" font-size="11.5" font-weight="800" fill="#B91C1C">F₂ = 9·F₁</text>' +
            '<line x1="374" y1="114" x2="374" y2="86" stroke="#15803D" stroke-width="3.8"/><polygon points="374,80 367,91 381,91" fill="#15803D"/>' +
            '<text x="118" y="148" text-anchor="middle" font-size="11" font-weight="800" fill="#1E3A8A">A₁ (D₁)</text>' +
            '<text x="374" y="148" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1E3A8A">A₂ = 9·A₁ (D₂ = 3·D₁)</text>' +
            '<rect x="484" y="42" width="150" height="124" rx="10" fill="#F0FDF4" stroke="#86EFAC" stroke-width="1.8"/>' +
            '<text x="559" y="68" text-anchor="middle" font-size="11.5" font-weight="800" fill="#15803D">Relações Exatas</text>' +
            '<text x="559" y="94" text-anchor="middle" font-size="11" fill="#1E293B">F₂ / F₁ = A₂ / A₁</text>' +
            '<text x="559" y="116" text-anchor="middle" font-size="11" fill="#1E293B">A₂ / A₁ = (D₂ / D₁)²</text>' +
            '<text x="559" y="138" text-anchor="middle" font-size="11" fill="#1E293B">d₁ / d₂ = A₂ / A₁</text>' +
            '<text x="559" y="158" text-anchor="middle" font-size="11" font-weight="800" fill="#15803D">W₁ = W₂</text>' +
          '</svg>',
        legendaSvg: 'Triplicar o diâmetro do pistão maior (D₂ = 3·D₁) multiplica a área e a força por 9, exigindo curso d₁ 9× maior.',
        deducao: {
          titulo: 'Prova de que a prensa hidráulica conserva o trabalho mecânico',
          condicao: 'Fluido incompressível, atrito desprezível nos selos, êmbolos no mesmo nível.',
          passos: [
            { titulo: 'Igualar os acréscimos de pressão', eq: '\\frac{F_1}{A_1} = \\frac{F_2}{A_2} \\implies F_2 = F_1\\,\\frac{A_2}{A_1}', explicacao: 'A transmissão isobárica estabelece o ganho mecânico $A_2/A_1$.' },
            { titulo: 'Conservação do volume deslocado', eq: 'V = A_1 d_1 = A_2 d_2 \\implies d_2 = d_1\\,\\frac{A_1}{A_2}', explicacao: 'O líquido que desce em um ramo deve subir integralmente no outro.' },
            { titulo: 'Multiplicar força pelo deslocamento', eq: 'W_2 = F_2 d_2 = \\left(F_1\\frac{A_2}{A_1}\\right)\\left(d_1\\frac{A_1}{A_2}\\right) = F_1 d_1 = W_1', explicacao: 'Os fatores de área se cancelam: nenhuma energia foi criada!' }
          ]
        },
        aplicacoes: [
          { titulo: 'Sistemas de Freio Automotivo', texto: 'A força do pé no pedal é amplificada pelo cilindro mestre e transmitida igualmente às pinças das rodas.' },
          { titulo: 'Escavadeiras & Máquinas Pesadas', texto: 'Óleo sob altíssima pressão ($200\\text{–}350\\,\\text{bar}$) movimenta lanças capazes de erguer toneladas.' }
        ],
        errosComuns: [
          'Usar a razão linear $D_2/D_1$ em vez da razão <strong>quadrática</strong> $(D_2/D_1)^2$ para cilindros circulares.',
          'Ignorar que bolhas de ar tornam o fluido compressível e arruínam o ganho de transmissão.'
        ]
      }
    ],
    paraIrAlem: {
      "titulo": "Para ir Além — Atmosfera Exponencial, Tensão Superficial & Hidráulica Real",
      "subtitulo": "Quando ρ deixa de ser constante (gases), a água sobe sozinha em capilares e o óleo comprime sob alta pressão.",
      "ondeQuebra": {
        "resumo": "Stevin ($p = p_0 + \\rho g h$) exige fluido <strong>incompressível</strong> ($\\rho$ constante). Na atmosfera terrestre ou no fundo extremo dos oceanos, $\\rho$ varia com a pressão — e na microescala surge a tensão superficial $\\gamma$:",
        "eq": "$$p(z) = p_0\\,e^{-Mgz/(RT)} \\qquad \\Delta p_{\\text{gota}} = \\frac{2\\gamma}{R}$$",
        "pontos": [
          "<strong>Atmosfera real:</strong> a pressão cai exponencialmente — no pico do Everest ($8,8\\,\\mathrm{km}$), resta cerca de $1/3$ da pressão ao nível do mar.",
          "<strong>Prensas hidráulicas reais:</strong> embora líquidos sejam quase incompressíveis, em $300\\,\\mathrm{bar}$ existe compressibilidade finita (módulo volumétrico $B$) e vazamento interno em retentores.",
          "<strong>Capilaridade:</strong> em tubos muito finos, forças de adesão/coesão superam o peso da coluna e alteram a leitura do manômetro."
        ]
      },
      "conexoes": [
        {
          "disciplina": "Fenômenos de Transportes",
          "texto": "Equação hidrostática diferencial $dp/dz = -\\rho(z)g$, forças em comportas submersas (centro de pressão $\\ne$ centroide)."
        },
        {
          "disciplina": "Engenharia Hidráulica & Automação",
          "texto": "Atuadores oleohidráulicos, válvulas aliviadoras, acumuladores de nitrogênio e segurança de vasos de pressão."
        },
        {
          "disciplina": "Engenharia de Materiais / Bioengenharia",
          "texto": "Molhabilidade (ângulo de contato), microfluídica e circulação de seiva em árvores altas."
        }
      ],
      "desafio": {
        "titulo": "Onde colocar os tirantes de reforço de uma barragem?",
        "enunciado": "Uma comporta vertical retangular de $4\\,\\mathrm{m}$ de altura segura água até a borda. Um colega disse para colocar o suporte principal exatamente no <em>meio</em> da altura ($2\\,\\mathrm{m}$), onde fica o centroide geométrico. <strong>Por que isso é um erro perigoso</strong> — e a qual profundidade está o ponto de aplicação real da força resultante?",
        "criterios": [
          "Perceber que o diagrama de pressão cresce linearmente com $h$ (é um <em>triângulo</em>, não um retângulo!).",
          "Concluir que o centro de pressão fica no centroide do triângulo de pressão: $2/3$ da profundidade ($\\approx 2{,}67\\,\\mathrm{m}$ abaixo da superfície).",
          "Relacionar com o formato real das represas de concreto: base muito mais larga que a crista."
        ],
        "promptGuru": "Estou no desafio aberto 'Para ir Além' de Hidrostática (M6 - CFIS II): decidir onde posicionar o suporte principal de uma comporta vertical de 4 m de altura cheia de água. Me faça perguntas socráticas sem entregar a resposta pronta!"
      },
      "leiturasEProjetos": [
        {
          "tipo": "Leitura",
          "titulo": "Çengel & Cimbala — Cap. 3 (Estática dos Fluidos)",
          "texto": "Tratamento completo de comportas planas e curvas, manômetros diferenciais e centro de pressão."
        },
        {
          "tipo": "Leitura",
          "titulo": "Nussenzveig Vol. 2 — Cap. 1",
          "texto": "Elegante dedução da fórmula barométrica e da tensão superficial."
        },
        {
          "tipo": "Projeto",
          "titulo": "Ajuste linear de Stevin com incertezas",
          "texto": "Analise o preset Stevin no Lab de Dados e verifique se o erro em $b$ (intercepto) recupera corretamente a pressão atmosférica local.",
          "href": "lab-dados.html?preset=stevin",
          "linkLabel": "Abrir preset Stevin →"
        }
      ]
    },


    referencias: [
      { autor: 'SAGGIORO, B. Z.', obra: 'Física Geral II. 1. ed. Araras: FHO/CEMAD, 2019.', onde: 'Capítulo 6 — Hidrostática: densidade, pressão, Stevin, Torricelli e Pascal.' },
      { autor: 'MACETI, H.', obra: 'Física Aplicada à Engenharia II (BAE165). 1. ed. Araras: FHO/CEMAD, 2024/2025.', onde: 'Aula 4 — Estática dos fluidos e aplicações em engenharia.' },
      { autor: 'HALLIDAY, D.; RESNICK, R.; WALKER, J.', obra: 'Fundamentos de Física: Gravitação, Ondas e Termodinâmica. Vol. 2. LTC.', onde: 'Capítulo 14 — Fluidos.' },
      { autor: 'NUSSENZVEIG, H. M.', obra: 'Curso de Física Básica: Fluidos, Oscilações e Ondas, Calor. Vol. 2. Blucher.', onde: 'Capítulo 1 — Estática dos Fluidos.' }
    ]
  };
})();
