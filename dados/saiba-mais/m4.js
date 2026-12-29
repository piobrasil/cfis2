/* =========================================================================
   CFIS II — Saiba Mais • Módulo M4: Leis de Kepler, Gravitação Universal & Órbitas
   Guia expandido com Ponte Matemática, deduções passo a passo e SVGs autorais
   Baseado em SAGGIORO (Física Geral II, Cap. 5)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.CFIS_SAIBA_MAIS = window.CFIS_SAIBA_MAIS || {};

  window.CFIS_SAIBA_MAIS.m4 = {
    codigo: 'M4',
    unidade: 'Unidade 2',
    titulo: 'Leis de Kepler, Gravitação Universal & Órbitas',
    subtitulo: 'Da cinemática celeste de Kepler à lei universal de Newton: entenda por que os planetas aceleram perto do Sol, como a gravidade cai com o quadrado da distância e como funcionam as órbitas LEO, GPS e geoestacionárias.',
    arquivoModulo: 'modulos/m4-gravitacao-kepler.html',

    topicos: [
      {
        id: 't1',
        kicker: 'Tópico 1 de 4 • Cinemática Planetária',
        tituloCurto: 'As Três Leis de Kepler',
        titulo: 'As Três Leis de Kepler: Elipses, Áreas Iguais e Lei Harmônica',
        resumoExpandido:
          'No início do século XVII, <strong>Johannes Kepler</strong> analisou décadas de medições astronômicas de Tycho Brahe e resumiu o movimento planetário em três leis empíricas: (1) órbitas <strong>elípticas</strong> com o Sol em um foco; (2) o raio vetor varre <strong>áreas iguais em tempos iguais</strong>; (3) a razão $T^2/r^3 = K$ é a mesma para todos os planetas do Sistema Solar.',
        introducao:
          '<p>Durante mais de mil anos acreditou-se que os corpos celestes só podiam percorrer círculos perfeitos com velocidade constante. A grande coragem científica de Kepler foi abandonar esse dogma quando uma diferença de apenas $8$ minutos de arco nos dados de Marte não cabia em nenhum círculo.</p>' +
          '<p>As três leis descrevem <em>como</em> os planetas se movem (cinemática celeste). A explicação do <em>porquê</em> viria décadas depois com Isaac Newton.</p>',
        ponteMatematica: [
          '<strong>Excentricidade da elipse:</strong> $e = c/a \\in [0, 1)$, onde $a$ é o semieixo maior e $c$ é a distância do centro ao foco. Para $e = 0$ temos um círculo perfeito. A Terra tem $e \\approx 0{,}017$ (quase circular!).',
          '<strong>Periélio e afélio:</strong> $r_p = a(1-e)$ e $r_a = a(1+e)$. Pela 2ª Lei, $r_p v_p = r_a v_a$ (conservação do momento angular $L = mrv\\sin\\phi$).',
          '<strong>Unidades astronômicas (UA):</strong> medindo $T$ em anos e $a$ em UA (1 UA $\\approx 1{,}496\\times 10^{11}\\,\\text{m}$), a constante solar vale simplesmente $K = 1\\,\\text{ano}^2/\\text{UA}^3$!'
        ],
        svg:
          '<svg viewBox="0 0 660 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Elipse de Kepler com focos, semieixo maior, periélio, afélio e dois setores de áreas iguais">' +
            '<rect x="6" y="6" width="648" height="218" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<!-- Eixos da elipse -->' +
            '<line x1="64" y1="114" x2="596" y2="114" stroke="#CBD5E1" stroke-width="1.4" stroke-dasharray="5,4"/>' +
            '<line x1="330" y1="26" x2="330" y2="202" stroke="#CBD5E1" stroke-width="1.4" stroke-dasharray="5,4"/>' +
            '<!-- Elipse: cx=330, cy=114, rx=220, ry=84 => c=sqrt(220^2-84^2)=203.3 => foco dir em 533, esq em 127 (para visual didático usamos c=130 => F1=200, F2=460) -->' +
            '<ellipse cx="330" cy="114" rx="220" ry="84" fill="none" stroke="#243E6E" stroke-width="2.8"/>' +
            '<!-- Setor de área igual perto do periélio (direita, foco em 455,114) -->' +
            '<path d="M 455 114 L 538 72 A 220 84 0 0 1 538 156 Z" fill="rgba(21,128,61,0.22)" stroke="#15803D" stroke-width="1.6"/>' +
            '<text x="513" y="102" text-anchor="middle" font-size="11" font-weight="800" fill="#15803D">A₁</text>' +
            '<!-- Setor de área igual perto do afélio (esquerda) -->' +
            '<path d="M 455 114 L 114 96 A 220 84 0 0 0 114 132 Z" fill="rgba(217,119,6,0.22)" stroke="#D97706" stroke-width="1.6"/>' +
            '<text x="206" y="109" text-anchor="middle" font-size="11" font-weight="800" fill="#B45309">A₂ = A₁ (mesmo Δt)</text>' +
            '<!-- Sol no foco F1 (455,114) e foco vazio F2 (205,114) -->' +
            '<circle cx="455" cy="114" r="14" fill="#F59E0B" stroke="#B45309" stroke-width="2.2"/>' +
            '<text x="455" y="143" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400E">Sol (F₁)</text>' +
            '<circle cx="205" cy="114" r="4.5" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.8"/>' +
            '<text x="205" y="132" text-anchor="middle" font-size="9.5" font-weight="700" fill="#64748B">F₂ (vazio)</text>' +
            '<!-- Planeta no periélio e vetor velocidade -->' +
            '<circle cx="550" cy="114" r="6" fill="#243E6E"/>' +
            '<line x1="550" y1="114" x2="550" y2="62" stroke="#15803D" stroke-width="2.6"/><polygon points="550,55 544,65 556,65" fill="#15803D"/>' +
            '<text x="582" y="72" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803D">v<tspan dy="2.4" font-size="74%">máx</tspan></text>' +
            '<text x="586" y="118" font-size="10" font-weight="800" fill="#243E6E">Periélio</text>' +
            '<!-- Planeta no afélio e vetor velocidade menor -->' +
            '<circle cx="110" cy="114" r="6" fill="#243E6E"/>' +
            '<line x1="110" y1="114" x2="110" y2="146" stroke="#B91C1C" stroke-width="2.6"/><polygon points="110,152 104,142 116,142" fill="#B91C1C"/>' +
            '<text x="72" y="148" text-anchor="middle" font-size="10.5" font-weight="800" fill="#B91C1C">v<tspan dy="2.4" font-size="74%">mín</tspan></text>' +
            '<text x="78" y="106" text-anchor="middle" font-size="10" font-weight="800" fill="#243E6E">Afélio</text>' +
            '<!-- Rodapé resumo -->' +
            '<text x="330" y="214" text-anchor="middle" font-size="11.5" font-weight="800" fill="#243E6E">1ª Lei: Elipse  •  2ª Lei: A₁/Δt = A₂/Δt  •  3ª Lei: T² / a³ = K = 4π² / (GM)</text>' +
          '</svg>',
        legendaSvg: 'Na elipse, o planeta varre arcos largos e rápidos no periélio e arcos curtos e lentos no afélio, mantendo a taxa areal dA/dt constante.',
        deducao: {
          titulo: 'Da Lei das Áreas à conservação do momento angular',
          condicao: 'Força central (sempre apontada para o foco ocupado pelo Sol), logo torque nulo $\\vec{\\tau} = \\vec{r}\\times\\vec{F} = \\vec{0}$.',
          passos: [
            { titulo: 'Área infinitesimal varrida em dt', eq: 'dA = \\frac{1}{2}|\\vec{r}\\times d\\vec{r}| = \\frac{1}{2}|\\vec{r}\\times \\vec{v}|\\,dt', explicacao: 'O triângulo infinitesimal formado por $\\vec{r}$ e $d\\vec{r} = \\vec{v}\\,dt$ tem área igual à metade do produto vetorial.' },
            { titulo: 'Relacionar com o momento angular L = m (r × v)', eq: '\\frac{dA}{dt} = \\frac{L}{2m} = \\text{constante}', explicacao: 'Como a gravidade é uma força central, $L$ é constante durante toda a órbita!' },
            { titulo: 'Relação nos pontos extremos (r ⊥ v)', eq: 'r_p v_p = r_a v_a \\implies \\frac{v_p}{v_a} = \\frac{r_a}{r_p} = \\frac{1+e}{1-e}', explicacao: 'No periélio e no afélio, $\\sin 90^\\circ = 1$, simplificando o cálculo da razão de velocidades.' }
          ]
        },
        simbolos: [
          { simbolo: '$a$', nome: 'Semieixo maior (raio médio)', detalhe: 'Em $\\text{m}$ ou $\\text{UA}$' },
          { simbolo: '$e$', nome: 'Excentricidade', detalhe: 'Adimensional ($0 \\le e < 1$)' },
          { simbolo: '$T$', nome: 'Período orbital', detalhe: 'Em $\\text{s}$ ou anos' },
          { simbolo: '$K$', nome: 'Constante de Kepler', detalhe: '$K = 4\\pi^2/(GM)$' }
        ],
        historia:
          '<strong>Johannes Kepler</strong> (1571–1630) publicou as duas primeiras leis em <em>Astronomia Nova</em> (1609) e a terceira em <em>Harmonices Mundi</em> (1619). Ele levou quase dez anos trabalhando com as observações precisas a olho nu feitas pelo astrônomo dinamarquês <strong>Tycho Brahe</strong>.',
        errosComuns: [
          'Achar que o Sol fica no <em>centro</em> geométrico da elipse — ele fica em um dos <strong>focos</strong>.',
          'Confundir as estações do ano da Terra com a distância ao Sol: as estações decorrem da inclinação do eixo terrestre ($23{,}4^\\circ$), não da excentricidade.'
        ]
      },
      {
        id: 't2',
        kicker: 'Tópico 2 de 4 • Lei da Gravitação Universal',
        tituloCurto: 'Gravitação de Newton',
        titulo: 'Lei da Gravitação Universal & o Inverso do Quadrado da Distância',
        resumoExpandido:
          'Em 1687, <strong>Isaac Newton</strong> unificou o céu e a Terra no <em>Principia</em>: quaisquer dois corpos com massas $M$ e $m$ separados por uma distância $r$ entre seus centros atraem-se com força de módulo $F = G\\dfrac{Mm}{r^2}$, onde $G \\approx 6{,}674\\times 10^{-11}\\,\\text{N}\\cdot\\text{m}^2/\\text{kg}^2$.',
        introducao:
          '<p>A força gravitacional é sempre <strong>atrativa</strong>, atua ao longo da reta que une os centros de massa e obedece à <strong>3ª Lei de Newton</strong> (ação e reação): a Terra puxa a maçã com a mesma intensidade com que a maçã puxa a Terra!</p>' +
          '<p>Por que não vemos objetos sobre a mesa se juntando sozinhos? Porque o valor de $G$ é minúsculo ($10^{-11}$). A gravidade só domina o universo porque as massas planetárias e estelares são colossais ($10^{24}$ a $10^{30}\\,\\text{kg}$).</p>',
        ponteMatematica: [
          '<strong>Lei do inverso do quadrado:</strong> dobrar $r$ divide $F$ por $4$; triplicar $r$ divide $F$ por $9$; multiplicar $r$ por $10$ divide $F$ por $100$.',
          '<strong>Teorema das cascas esféricas (Newton):</strong> fora de uma esfera com distribuição de massa radialmente simétrica, a atração gravitacional é idêntica à de toda a massa concentrada no seu centro geométrico.',
          '<strong>Forma vetorial:</strong> $\\vec{F}_{12} = -G\\dfrac{m_1 m_2}{r^2}\\hat{r}_{12}$, onde o sinal negativo indica atração.'
        ],
        svg:
          '<svg viewBox="0 0 660 218" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Dois corpos atraindo-se por ação e reação e curva do inverso do quadrado 1/r²">' +
            '<rect x="6" y="6" width="648" height="206" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<!-- Painel esquerdo: Ação e Reação -->' +
            '<rect x="24" y="24" width="320" height="170" rx="10" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>' +
            '<text x="184" y="46" text-anchor="middle" font-size="11.5" font-weight="800" fill="#243E6E">Par Ação–Reação (3ª Lei de Newton)</text>' +
            '<circle cx="96" cy="112" r="34" fill="#EEF2F9" stroke="#243E6E" stroke-width="2.6"/>' +
            '<text x="96" y="117" text-anchor="middle" font-size="14" font-weight="800" fill="#243E6E">M</text>' +
            '<circle cx="282" cy="112" r="18" fill="#FEF3C7" stroke="#D97706" stroke-width="2.4"/>' +
            '<text x="282" y="117" text-anchor="middle" font-size="12" font-weight="800" fill="#92400E">m</text>' +
            '<line x1="130" y1="112" x2="178" y2="112" stroke="#15803D" stroke-width="3.2"/><polygon points="185,112 174,106 174,118" fill="#15803D"/>' +
            '<text x="158" y="96" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803D">F</text>' +
            '<line x1="264" y1="112" x2="216" y2="112" stroke="#15803D" stroke-width="3.2"/><polygon points="209,112 220,106 220,118" fill="#15803D"/>' +
            '<text x="236" y="96" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803D">−F</text>' +
            '<line x1="96" y1="164" x2="282" y2="164" stroke="#334155" stroke-width="1.8" stroke-dasharray="4,3"/>' +
            '<circle cx="96" cy="164" r="3" fill="#334155"/><circle cx="282" cy="164" r="3" fill="#334155"/>' +
            '<text x="189" y="180" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">distância r (centro a centro)</text>' +
            '<!-- Painel direito: Curva 1/r² -->' +
            '<rect x="366" y="24" width="270" height="170" rx="10" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>' +
            '<text x="501" y="46" text-anchor="middle" font-size="11.5" font-weight="800" fill="#243E6E">Queda pelo Inverso do Quadrado</text>' +
            '<line x1="406" y1="164" x2="614" y2="164" stroke="#334155" stroke-width="2"/>' +
            '<line x1="406" y1="62" x2="406" y2="164" stroke="#334155" stroke-width="2"/>' +
            '<text x="398" y="70" text-anchor="end" font-size="10" font-weight="800" fill="#334155">F</text>' +
            '<text x="614" y="180" text-anchor="end" font-size="10" font-weight="800" fill="#334155">r</text>' +
            '<path d="M 426 68 Q 446 132 476 144 T 602 160" fill="none" stroke="#B91C1C" stroke-width="3"/>' +
            '<circle cx="426" cy="68" r="4" fill="#B91C1C"/><text x="438" y="70" font-size="9.5" font-weight="800" fill="#B91C1C">F₀</text>' +
            '<circle cx="484" cy="146.72" r="4" fill="#D97706"/><text x="484" y="136" text-anchor="middle" font-size="9.5" font-weight="800" fill="#B45309">F₀/4</text>' +
            '<circle cx="542" cy="156.14" r="4" fill="#243E6E"/><text x="542" y="146" text-anchor="middle" font-size="9.5" font-weight="800" fill="#243E6E">F₀/9</text>' +
            '<text x="426" y="178" text-anchor="middle" font-size="9.5" font-weight="700" fill="#64748B">r₀</text>' +
            '<text x="484" y="178" text-anchor="middle" font-size="9.5" font-weight="700" fill="#64748B">2r₀</text>' +
            '<text x="542" y="178" text-anchor="middle" font-size="9.5" font-weight="700" fill="#64748B">3r₀</text>' +
          '</svg>',
        legendaSvg: 'Esquerda: as forças gravitacionais têm mesmo módulo e sentidos opostos (nunca se cancelam pois atuam em corpos distintos). Direita: queda rápida com 1/r².',
        deducao: {
          titulo: 'Como Newton deduziu F ∝ 1/r² a partir da 3ª Lei de Kepler',
          condicao: 'Aproximação de órbita circular de raio $r$ e período $T$.',
          passos: [
            { titulo: 'Igualar F à força centrípeta', eq: 'F = m\\,a_{cp} = m\\frac{v^2}{r} = m\\frac{4\\pi^2 r}{T^2}', explicacao: 'Usamos $v = 2\\pi r / T$ para uma volta completa.' },
            { titulo: 'Substituir a 3ª Lei de Kepler (T² = K·r³)', eq: 'F = m\\frac{4\\pi^2 r}{K r^3} = \\left(\\frac{4\\pi^2}{K}\\right)\\frac{m}{r^2}', explicacao: 'O termo entre parênteses é proporcional à massa $M$ do corpo central: $4\\pi^2/K = GM$.' },
            { titulo: 'Obter a Lei Universal', eq: 'F = G\\frac{Mm}{r^2}', explicacao: 'Uma força central que decai com $1/r^2$ implica exatamente a 3ª Lei de Kepler!' }
          ]
        },
        historia:
          '<strong>Henry Cavendish</strong> (1798), usando uma balança de torção ultrassensível inventada por John Michell, mediu pela primeira vez o valor numérico de $G$ — experimento celebrado como <em>“pesar a Terra”</em>, pois conhecidos $G$, $g$ e $R_T$ calcula-se imediatamente $M_T = gR_T^2/G$.',
        aplicacoes: [
          { titulo: 'Prospecção & Gravimetria', texto: 'Variações sutis em $F$ permitem detectar jazidas minerais, cavernas e reservas subterrâneas de água.' },
          { titulo: 'Previsão de Marés', texto: 'A diferença de atração lunar entre o lado voltado e o lado oposto da Terra gera as marés oceânicas.' }
        ],
        errosComuns: [
          'Esquecer de medir $r$ <strong>de centro a centro</strong> (somando o raio do planeta à altitude $h$).',
          'Achar que a Terra puxa a Lua com força maior que a Lua puxa a Terra — o módulo das forças é rigorosamente igual!'
        ]
      },
      {
        id: 't3',
        kicker: 'Tópico 3 de 4 • Campo Gravitacional',
        tituloCurto: 'Gravidade g(h) & Altitude',
        titulo: 'Aceleração da Gravidade g(h) e o Mito da “Gravidade Zero”',
        resumoExpandido:
          'Igualando o peso $P = mg(h)$ à atração gravitacional $GMm/(R+h)^2$, obtemos a intensidade do campo gravitacional a uma altitude $h$: $g(h) = \\dfrac{GM}{(R+h)^2} = g_0\\left(\\dfrac{R}{R+h}\\right)^2$. Mesmo na ISS ($408\\,\\text{km}$), a gravidade ainda vale cerca de $88\\%$ do valor no solo!',
        introducao:
          '<p>A gravidade não “desliga” ao sair da atmosfera terrestre. Como o raio da Terra é muito grande ($R_T = 6.371\\,\\text{km}$), subir $10\\,\\text{km}$ (altitude de um avião comercial) reduz $g$ em apenas $0{,}3\\%$.</p>' +
          '<p>Na Estação Espacial Internacional ($h \\approx 408\\,\\text{km}$), os astronautas flutuam não por falta de gravidade, mas porque estão em <strong>queda livre permanente</strong> em volta do planeta.</p>',
        ponteMatematica: [
          '<strong>Forma adimensional:</strong> $\\dfrac{g(h)}{g_0} = \\dfrac{1}{(1 + h/R)^2}$ facilita comparações mentais rápidas sem precisar de $G$ nem de $M$.',
          '<strong>Aproximação linear para baixas altitudes ($h \\ll R$):</strong> usando $(1 + x)^{-2} \\approx 1 - 2x$, temos $g(h) \\approx g_0\\left(1 - \\dfrac{2h}{R}\\right)$.',
          '<strong>Interior da Terra (modelo homogêneo):</strong> para $r < R$, apenas a massa interna atrai, fazendo $g(r) = g_0\\dfrac{r}{R}$ cair linearmente até zero no centro.'
        ],
        svg:
          '<svg viewBox="0 0 660 218" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Perfil completo de g(r) dentro e fora da Terra mostrando máximo na superfície">' +
            '<rect x="6" y="6" width="648" height="206" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<line x1="78" y1="172" x2="604" y2="172" stroke="#334155" stroke-width="2.2"/>' +
            '<line x1="78" y1="30" x2="78" y2="172" stroke="#334155" stroke-width="2.2"/>' +
            '<!-- Região interna r < R -->' +
            '<rect x="78" y="34" width="144" height="138" fill="rgba(36,62,110,0.06)"/>' +
            '<text x="150" y="50" text-anchor="middle" font-size="10.5" font-weight="800" fill="#243E6E">Interior (r &lt; R)</text>' +
            '<line x1="78" y1="172" x2="222" y2="54" stroke="#243E6E" stroke-width="3" stroke-dasharray="6,4"/>' +
            '<text x="152" y="138" text-anchor="middle" font-size="10.5" font-weight="800" fill="#243E6E">g ∝ r</text>' +
            '<!-- Superfície r = R -->' +
            '<line x1="222" y1="34" x2="222" y2="172" stroke="#D97706" stroke-width="2" stroke-dasharray="4,3"/>' +
            '<circle cx="222" cy="54" r="5.5" fill="#D97706"/>' +
            '<text x="222" y="25" text-anchor="middle" font-size="10.5" font-weight="800" fill="#B45309">Superfície (R)</text>' +
            '<!-- Região externa r >= R -->' +
            '<path d="M 222 54 Q 290 120 366 142 T 588 164" fill="none" stroke="#15803D" stroke-width="3.2"/>' +
            '<text x="415" y="110" font-size="11" font-weight="800" fill="#15803D">Exterior: g(r) = g₀ (R/r)²</text>' +
            '<!-- Pontos de referência -->' +
            '<circle cx="234" cy="65.25" r="4.5" fill="#B91C1C"/>' +
            '<text x="275" y="70" font-size="9.5" font-weight="800" fill="#B91C1C">ISS (88% g₀)</text>' +
            '<circle cx="366" cy="142" r="4.5" fill="#15803D"/>' +
            '<text x="366" y="160" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803D">2R → g₀/4</text>' +
            '<circle cx="510" cy="162.19" r="4.5" fill="#15803D"/>' +
            '<text x="510" y="148" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803D">3R → g₀/9</text>' +
            '<!-- Eixos -->' +
            '<text x="68" y="58" text-anchor="end" font-size="10.5" font-weight="800" fill="#334155">g₀</text>' +
            '<text x="68" y="175" text-anchor="end" font-size="10" font-weight="800" fill="#334155">0</text>' +
            '<text x="222" y="188" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">R</text>' +
            '<text x="366" y="188" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">2R</text>' +
            '<text x="510" y="188" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">3R</text>' +
            '<text x="602" y="188" text-anchor="end" font-size="10.5" font-weight="800" fill="#334155">r</text>' +
            '<text x="34" y="102" text-anchor="middle" font-size="11" font-weight="800" fill="#334155" transform="rotate(-90 34 102)">g(r)</text>' +
          '</svg>',
        legendaSvg: 'A gravidade atinge seu valor máximo na superfície (r = R) no modelo de esfera homogênea; na altitude da ISS (408 km), g ainda vale 8,67 m/s².',
        deducao: {
          titulo: 'Dedução de g(h) e da gravidade em função da densidade ρ',
          condicao: 'Planeta esférico homogêneo de massa $M$, raio $R$ e densidade média $\\rho = M / (\\frac{4}{3}\\pi R^3)$.',
          passos: [
            { titulo: 'Definição do campo gravitacional', eq: 'g(h) = \\frac{F_g}{m} = \\frac{GM}{(R+h)^2}', explicacao: 'Na superfície ($h = 0$), definimos $g_0 = GM/R^2$.' },
            { titulo: 'Razão em relação à superfície', eq: '\\frac{g(h)}{g_0} = \\left(\\frac{R}{R+h}\\right)^2', explicacao: 'Permite determinar a queda percentual rapidamente.' },
            { titulo: 'Em função da densidade média', eq: 'g_0 = \\frac{G\\left(\\frac{4}{3}\\pi R^3 \\rho\\right)}{R^2} = \\frac{4}{3}\\pi G \\rho R', explicacao: 'Para um ponto interno ($r < R$), substitui-se $R$ por $r$, obtendo $g(r) = \\frac{4}{3}\\pi G\\rho r$.' }
          ]
        },
        aplicacoes: [
          { titulo: 'Correção de Relógios Atômicos', texto: 'A variação de $g(h)$ altera o tempo próprio (dilatação gravitacional de Einstein) — essencial para a precisão do GPS!' },
          { titulo: 'Geodésia por Satélite', texto: 'Missões como GRACE medem anomalias de $g$ do espaço para mapear o derretimento polar e aquíferos.' }
        ],
        errosComuns: [
          'Usar $h^2$ no denominador em vez de $(R + h)^2$.',
          'Achar que “gravidade no espaço = 0”: a imponderabilidade ocorre por queda livre contínua ($N = 0$).'
        ]
      },
      {
        id: 't4',
        kicker: 'Tópico 4 de 4 • Velocidade & Período Orbital',
        tituloCurto: 'Órbitas & Geoestacionária',
        titulo: 'Velocidade Orbital, Período de Translação & Constelações de Satélites',
        resumoExpandido:
          'Em órbita circular de raio $r = R + h$, a gravidade fornece exatamente a força centrípeta: $\\dfrac{GMm}{r^2} = \\dfrac{mv^2}{r}$. Daí resultam a velocidade orbital $v = \\sqrt{\\dfrac{GM}{r}}$ e o período $T = 2\\pi\\sqrt{\\dfrac{r^3}{GM}}$. Satélites mais altos são <strong>mais lentos</strong> e têm períodos muito maiores.',
        introducao:
          '<p>Colocar um satélite em órbita não é apenas “subir alto”: é ganhar <strong>velocidade tangencial enorme</strong> ($\\approx 7{,}7\\,\\text{km/s}$ para a ISS, mais de 22 vezes a velocidade do som!) para que a queda livre acompanhe exatamente a curvatura esférica da Terra.</p>' +
          '<p>A escolha da altitude define a missão: órbitas <strong>LEO</strong> privilegiam imagens nítidas e baixa latência; <strong>MEO</strong> (GPS) cobrem todo o globo com cerca de 24–30 satélites; <strong>GEO</strong> parecem imóveis no céu equatorial.</p>',
        ponteMatematica: [
          '<strong>Velocidade em termos de $g_0$ e $R$:</strong> como $GM = g_0 R^2$, podemos escrever $v = R\\sqrt{\\dfrac{g_0}{R+h}}$. Para órbita rasante ($h \\approx 0$), $v_1 = \\sqrt{g_0 R} \\approx 7{,}91\\,\\text{km/s}$ (1ª velocidade cósmica).',
          '<strong>Órbita geoestacionária:</strong> exige $T = T_{\\text{sideral}} = 86.164\\,\\text{s}$ (23 h 56 min 04 s), plano equatorial e sentido de rotação oeste→leste, fixando $h \\approx 35.786\\,\\text{km}$.'
        ],
        svg:
          '<svg viewBox="0 0 660 228" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparação em escala conceitual das órbitas LEO/ISS, GPS e Geoestacionária ao redor da Terra">' +
            '<rect x="6" y="6" width="648" height="216" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<!-- Órbitas concêntricas centradas em (220,114) -->' +
            '<circle cx="220" cy="114" r="96" fill="none" stroke="#B91C1C" stroke-width="2" stroke-dasharray="6,4"/>' +
            '<circle cx="220" cy="114" r="66" fill="none" stroke="#D97706" stroke-width="2" stroke-dasharray="5,3"/>' +
            '<circle cx="220" cy="114" r="40" fill="none" stroke="#15803D" stroke-width="2.2"/>' +
            '<!-- Terra -->' +
            '<circle cx="220" cy="114" r="28" fill="#243E6E" stroke="#1E293B" stroke-width="1.8"/>' +
            '<text x="220" y="118" text-anchor="middle" font-size="10.5" font-weight="800" fill="#FFFFFF">Terra</text>' +
            '<!-- Satélites -->' +
            '<circle cx="260" cy="114" r="4.5" fill="#15803D"/>' +
            '<circle cx="220" cy="48" r="4.5" fill="#D97706"/>' +
            '<circle cx="316" cy="114" r="5" fill="#B91C1C"/>' +
            '<!-- Vetores v e Fg no satélite GEO -->' +
            '<line x1="316" y1="114" x2="316" y2="76" stroke="#243E6E" stroke-width="2.4"/><polygon points="316,70 311,80 321,80" fill="#243E6E"/>' +
            '<text x="329" y="82" font-size="10.5" font-weight="800" fill="#243E6E">v</text>' +
            '<line x1="316" y1="114" x2="284" y2="114" stroke="#B91C1C" stroke-width="2.4"/><polygon points="278,114 288,109 288,119" fill="#B91C1C"/>' +
            '<text x="296" y="129" text-anchor="middle" font-size="9.5" font-weight="800" fill="#B91C1C">Fg</text>' +
            '<!-- Tabela comparativa à direita -->' +
            '<rect x="358" y="28" width="276" height="172" rx="10" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>' +
            '<text x="496" y="50" text-anchor="middle" font-size="12" font-weight="800" fill="#243E6E">Regimes Orbitais da Terra</text>' +
            '<rect x="374" y="64" width="244" height="36" rx="7" fill="#F0FDF4" stroke="#BBF7D0"/>' +
            '<text x="386" y="80" font-size="10.5" font-weight="800" fill="#15803D">LEO / ISS (h ≈ 408 km)</text>' +
            '<text x="386" y="94" font-size="9.8" fill="#334155">v ≈ 7,67 km/s  •  T ≈ 92,6 min</text>' +
            '<rect x="374" y="108" width="244" height="36" rx="7" fill="#FFFBEB" stroke="#FDE68A"/>' +
            '<text x="386" y="124" font-size="10.5" font-weight="800" fill="#B45309">MEO / GPS (h ≈ 20.200 km)</text>' +
            '<text x="386" y="138" font-size="9.8" fill="#334155">v ≈ 3,87 km/s  •  T ≈ 11 h 58 min</text>' +
            '<rect x="374" y="152" width="244" height="36" rx="7" fill="#FEF2F2" stroke="#FECACA"/>' +
            '<text x="386" y="168" font-size="10.5" font-weight="800" fill="#B91C1C">GEO (h ≈ 35.786 km)</text>' +
            '<text x="386" y="182" font-size="9.8" fill="#334155">v ≈ 3,07 km/s  •  T ≈ 23 h 56 min</text>' +
          '</svg>',
        legendaSvg: 'Na órbita circular, Fg é sempre perpendicular a v (realizando trabalho nulo) e quanto maior a altitude h, menor v e maior T.',
        deducao: {
          titulo: 'Dedução da velocidade orbital v e do período T',
          condicao: 'Órbita circular uniforme de raio $r = R + h$ sob ação exclusiva da gravidade.',
          passos: [
            { titulo: 'Igualar atração gravitacional à resultante centrípeta', eq: 'G\\frac{Mm}{r^2} = m\\frac{v^2}{r}', explicacao: 'A massa $m$ do satélite e um fator $r$ cancelam imediatamente.' },
            { titulo: 'Isolar a velocidade orbital', eq: 'v = \\sqrt{\\frac{GM}{r}} = \\sqrt{\\frac{GM}{R+h}}', explicacao: 'Mostra que satélites em órbitas mais altas deslocam-se mais devagar.' },
            { titulo: 'Calcular o período de uma volta completa', eq: 'T = \\frac{2\\pi r}{v} = 2\\pi\\sqrt{\\frac{r^3}{GM}}', explicacao: 'Elevando ao quadrado, recuperamos exatamente a 3ª Lei de Kepler: $T^2/r^3 = 4\\pi^2/(GM)$.' }
          ]
        },
        historia:
          'O escritor e engenheiro <strong>Arthur C. Clarke</strong> propôs em 1945 o uso de três satélites geoestacionários espaçados de $120^\\circ$ para cobrir quase todo o planeta com rádio e TV. Por isso a órbita a $35.786\\,\\text{km}$ também é chamada de <em>Cinturão de Clarke</em>.',
        aplicacoes: [
          { titulo: 'Meteorologia & TV', texto: 'Satélites GOES e Brasilsat ficam em GEO observando continuamente o mesmo hemisfério.' },
          { titulo: 'Navegação GPS', texto: 'Órbitas MEO inclinadas garantem visibilidade simultânea de pelo menos 4 satélites em qualquer ponto da Terra.' }
        ],
        errosComuns: [
          'Usar $24\\,\\text{h}$ ($86.400\\,\\text{s}$) em vez do dia sideral ($86.164\\,\\text{s}$) em projetos de alta precisão de órbitas GEO.',
          'Achar que um satélite geoestacionário pode ficar parado sobre o Brasil em latitude $23^\\circ$ S — ele deve estar obrigatoriamente sobre o plano do <strong>equador</strong>!'
        ]
      }
    ],
    paraIrAlem: {
      "titulo": "Para ir Além — Órbitas Elípticas, Pontos de Lagrange & Precessão",
      "subtitulo": "Como telescópios espaciais estacionam \"no nada\" (L2) e por que a órbita de Mercúrio quebrou Newton.",
      "ondeQuebra": {
        "resumo": "O problema de dois corpos newtoniano gera elipses perfeitas e fechadas. No Sistema Solar real, perturbações de outros planetas, achatamento da Terra ($J_2$) e Relatividade Geral alteram a órbita:",
        "eq": "$$r(\\theta) = \\frac{p}{1 + e\\cos\\theta} \\qquad \\text{excentricidade } 0 \\le e < 1$$",
        "pontos": [
          "<strong>Pontos de Lagrange ($L_1$–$L_5$):</strong> no problema de 3 corpos (Sol–Terra–sonda), existem 5 pontos de equilíbrio no referencial girante — o telescópio James Webb opera próximo a $L_2$!",
          "<strong>Perturbação $J_2$ da Terra:</strong> a Terra é levemente achatada nos polos; satélites hélio-síncronos aproveitam isso de propósito para manter o mesmo ângulo solar o ano todo.",
          "<strong>Precessão de Mercúrio:</strong> Newton não conseguia explicar $43''$/século de desvio no periélio de Mercúrio — foi um dos primeiros triunfos da Relatividade Geral de Einstein."
        ]
      },
      "conexoes": [
        {
          "disciplina": "Mecânica Celeste & Aeroespacial",
          "texto": "Transferência de Hohmann, assistência gravitacional (<em>slingshot</em>) e constelações de satélites (GPS/Starlink)."
        },
        {
          "disciplina": "Cálculo & Seções Cônicas",
          "texto": "A energia total decide a forma da órbita: elipse ($E < 0$), parábola ($E = 0$) ou hipérbole ($E > 0$)."
        },
        {
          "disciplina": "Física Moderna",
          "texto": "Curvatura do espaço-tempo, lentes gravitacionais e dilatação temporal em satélites."
        }
      ],
      "desafio": {
        "titulo": "Por que satélites em órbita baixa (LEO) precisam religar motores?",
        "enunciado": "A Estação Espacial Internacional orbita a $\\sim 400\\,\\mathrm{km}$ de altitude e sofre um leve arrasto da atmosfera residual. Intuitivamente, o arrasto deveria deixá-la mais lenta — <strong>então por que ela acaba se movendo MAIS RÁPIDO</strong> conforme perde altitude?",
        "criterios": [
          "Lembrar que em órbita circular $v = \\sqrt{GM/r}$: diminuir $r$ aumenta a velocidade orbital!",
          "Mostrar o paradoxo energético: a energia total $E = -GMm/(2r)$ fica <em>mais negativa</em> porque a energia potencial cai o dobro ($-\\Delta U$) do que a cinética sobe ($+\\Delta K$).",
          "Relacionar ao risco de lixo espacial e ao planejamento de combustível de manutenção orbital."
        ],
        "promptGuru": "Quero debater o desafio aberto 'Para ir Além' de Gravitação (M4 - CFIS II): o paradoxo do satélite em LEO que acelera ao sofrer arrasto atmosférico! Faça perguntas socráticas sem entregar a resposta pronta!"
      },
      "leiturasEProjetos": [
        {
          "tipo": "Leitura",
          "titulo": "Halliday Vol. 2 — Cap. 13 (Gravitação)",
          "texto": "Seções finais sobre órbitas elípticas, energia orbital e princípio de equivalência."
        },
        {
          "tipo": "Leitura",
          "titulo": "Feynman Lectures Vol. 1 — Cap. 7 e 9",
          "texto": "Análise brilhante da Lei da Gravitação Universal e simulação geométrica das órbitas."
        },
        {
          "tipo": "Projeto",
          "titulo": "Testar a 3ª Lei de Kepler no Lab de Dados",
          "texto": "Pegue $(a, T)$ dos 8 planetas, linearize $\\ln T$ vs. $\\ln a$ e confira se o coeficiente angular bate com $1{,}5$!",
          "href": "lab-dados.html",
          "linkLabel": "Abrir Lab de Dados →"
        }
      ]
    },


    referencias: [
      { autor: 'SAGGIORO, B. Z.', obra: 'Física Geral II. 1. ed. Araras: FHO/CEMAD, 2019.', onde: 'Capítulo 5 — Gravitação Universal (Leis de Kepler, Lei de Newton, aceleração da gravidade e órbitas).' },
      { autor: 'HALLIDAY, D.; RESNICK, R.; WALKER, J.', obra: 'Fundamentos de Física: Gravitação, Ondas e Termodinâmica. Vol. 2. LTC.', onde: 'Capítulo 13 — Gravitação.' },
      { autor: 'NUSSENZVEIG, H. M.', obra: 'Curso de Física Básica: Mecânica. Vol. 1. Blucher.', onde: 'Capítulo 12 — Gravitação Universal.' },
      { autor: 'FEYNMAN, R. P.', obra: 'Lições de Física. Vol. 1.', onde: 'Capítulo 7 — A Teoria da Gravitação.' }
    ]
  };
})();
