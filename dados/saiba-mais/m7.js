/* =========================================================================
   CFIS II — Saiba Mais • Módulo M7: Empuxo & Flutuação (Arquimedes)
   Guia expandido com Ponte Matemática, deduções passo a passo e 4 SVGs
   Baseado em SAGGIORO (Física Geral II, Cap. 6) e MACETI (BAE165, Aula 4)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.CFIS_SAIBA_MAIS = window.CFIS_SAIBA_MAIS || {};

  window.CFIS_SAIBA_MAIS.m7 = {
    codigo: 'M7',
    unidade: 'Unidade 3',
    titulo: 'Empuxo & Flutuação (Princípio de Arquimedes)',
    subtitulo: 'Entenda por que o empuxo nasce da diferença de pressão hidrostática, como medir densidades sem régua com a balança de Arquimedes e como funcionam icebergs, navios de aço e submarinos.',
    arquivoModulo: 'modulos/m7-empuxo.html',

    topicos: [
      {
        id: 't1',
        kicker: 'Tópico 1 de 4 • Origem Física',
        tituloCurto: 'Origem do Empuxo',
        titulo: 'Origem Hidrostática do Empuxo (E = ρ_f · V_sub · g)',
        resumoExpandido:
          'Todo corpo total ou parcialmente imerso em um fluido sofre uma força vertical para cima chamada <strong>empuxo</strong>, de módulo igual ao peso do volume de fluido deslocado: $E = \\rho_f\\,V_{\\text{sub}}\\,g$.',
        introducao:
          '<p>O empuxo não é uma força misteriosa nova — ele é uma consequência direta do <strong>Teorema de Stevin</strong> ($p = p_0 + \\rho g h$). Como a face inferior do corpo está em maior profundidade do que a face superior, a pressão de baixo para cima supera a pressão de cima para baixo.</p>' +
          '<p>O mais notável é que o empuxo independe do material do corpo submerso e da profundidade (enquanto totalmente submerso em líquido incompressível). Ele depende exclusivamente de $\\rho_f$, $V_{\\text{sub}}$ e $g$.</p>',
        ponteMatematica: [
          '<strong>Peso do fluido deslocado:</strong> $m_{f,\\text{desl}} = \\rho_f V_{\\text{sub}} \\implies P_{f,\\text{desl}} = \\rho_f V_{\\text{sub}} g = E$.',
          '<strong>Unidade no SI:</strong> $(\\text{kg/m}^3)\\cdot(\\text{m}^3)\\cdot(\\text{m/s}^2) = \\text{kg}\\cdot\\text{m/s}^2 = \\text{N}$.'
        ],
        svg:
          '<svg viewBox="0 0 660 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Origem hidrostática do empuxo a partir da diferença de pressão entre base e topo">' +
            '<rect x="6" y="6" width="648" height="203" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<rect x="110" y="34" width="290" height="156" rx="8" fill="#DBEAFE" stroke="#243E6E" stroke-width="2.6"/>' +
            '<line x1="110" y1="34" x2="400" y2="34" stroke="#2563EB" stroke-width="2.8"/>' +
            '<rect x="196" y="78" width="118" height="72" rx="7" fill="#EEF2F9" stroke="#243E6E" stroke-width="2.5"/>' +
            '<text x="255" y="118" text-anchor="middle" font-size="13" font-weight="800" fill="#243E6E">V<tspan dy="2.4" font-size="74%">sub</tspan><tspan dy="-2.4"> = A · Δh</tspan></text>' +
            '<line x1="150" y1="114" x2="188" y2="114" stroke="#64748B" stroke-width="2.6"/><polygon points="195,114 185,108 185,120" fill="#64748B"/>' +
            '<line x1="360" y1="114" x2="322" y2="114" stroke="#64748B" stroke-width="2.6"/><polygon points="315,114 325,108 325,120" fill="#64748B"/>' +
            '<line x1="255" y1="44" x2="255" y2="70" stroke="#D97706" stroke-width="3"/><polygon points="255,77 248,66 262,66" fill="#D97706"/><text x="320" y="56" font-size="11" font-weight="800" fill="#B45309">F<tspan dy="2.4" font-size="74%">topo</tspan><tspan dy="-2.4"> = p₁ · A</tspan></text>' +
            '<line x1="255" y1="186" x2="255" y2="158" stroke="#15803D" stroke-width="4.4"/><polygon points="255,151 246,163 264,163" fill="#15803D"/><text x="330" y="176" font-size="11" font-weight="800" fill="#15803D">F<tspan dy="2.4" font-size="74%">base</tspan><tspan dy="-2.4"> = p₂ · A</tspan></text>' +
            '<rect x="424" y="42" width="212" height="140" rx="10" fill="#F0FDF4" stroke="#86EFAC" stroke-width="1.8"/>' +
            '<text x="530" y="70" text-anchor="middle" font-size="12.5" font-weight="800" fill="#15803D">Princípio de Arquimedes</text>' +
            '<text x="530" y="102" text-anchor="middle" font-size="12" fill="#1E293B">E = F<tspan dy="2.4" font-size="74%">base</tspan><tspan dy="-2.4"> − F</tspan><tspan dy="2.4" font-size="74%">topo</tspan></text>' +
            '<text x="530" y="128" text-anchor="middle" font-size="12" fill="#1E293B">= (ρ<tspan dy="2.4" font-size="74%">f</tspan><tspan dy="-2.4"> · g · Δh) · A</tspan></text>' +
            '<text x="530" y="158" text-anchor="middle" font-size="13.5" font-weight="800" fill="#15803D">E = ρ<tspan dy="2.4" font-size="74%">f</tspan><tspan dy="-2.4"> · V</tspan><tspan dy="2.4" font-size="74%">sub</tspan><tspan dy="-2.4"> · g</tspan></text>' +
          '</svg>',
        legendaSvg: 'Forças laterais em mesma profundidade se cancelam; o excesso de pressão na base gera o empuxo resultante para cima.',
        deducao: {
          titulo: 'Dedução do Princípio de Arquimedes a partir de Stevin',
          condicao: 'Bloco prismático reto de área de base $A$ e altura submersa $\\Delta h$ em fluido homogêneo.',
          passos: [
            { titulo: 'Diferença de pressão vertical', eq: 'p_2 - p_1 = (p_0 + \\rho_f g h_2) - (p_0 + \\rho_f g h_1) = \\rho_f g \\Delta h', explicacao: 'A pressão atmosférica $p_0$ cancela na diferença.' },
            { titulo: 'Multiplicar pela área da base', eq: 'E = F_2 - F_1 = (p_2 - p_1)A = \\rho_f g (A\\,\\Delta h)', explicacao: 'O produto $A\\cdot\\Delta h$ é exatamente o volume submerso $V_{\\text{sub}}$.' },
            { titulo: 'Expressão geral de Arquimedes', eq: 'E = \\rho_f\\,V_{\\text{sub}}\\,g = m_{f,\\text{desl}}\\,g', explicacao: 'Por substituição mental de qualquer volume irregular por fluido em equilíbrio, a fórmula vale para <em>qualquer</em> formato!' }
          ]
        },
        historia:
          'Conta-se que <strong>Arquimedes de Siracusa</strong> (~287–212 a.C.) descobriu o princípio ao observar a água transbordar ao entrar na banheira enquanto investigava se a coroa de ouro do rei Hierão II fora adulterada com prata — correndo pelas ruas gritando <em>“Eureka!”</em> (“Encontrei!”).',
        errosComuns: [
          'Usar a densidade do <strong>corpo</strong> ($\\rho_c$) em vez da densidade do <strong>fluido</strong> ($\\rho_f$) no cálculo de $E$.',
          'Achar que o empuxo aumenta conforme um bloco afunda mais fundo no oceano.'
        ]
      },
      {
        id: 't2',
        kicker: 'Tópico 2 de 4 • Medida Experimental',
        tituloCurto: 'Peso Aparente',
        titulo: 'Peso Aparente (P_ap = P − E) & Balança Hidrostática',
        resumoExpandido:
          'Quando um corpo está suspenso por um dinamômetro e mergulhado em um fluido, o aparelho registra o <strong>peso aparente</strong> $P_{\\text{ap}} = P - E$. Em imersão total, a razão das pesagens permite calcular diretamente a densidade do corpo: $\\rho_c = \\rho_f\\,\\dfrac{P}{P - P_{\\text{ap}}}$.',
        introducao:
          '<p>É comum sentir que “pesamos menos” dentro de uma piscina. Na realidade, a atração gravitacional $P = mg$ permanece idêntica — o que cai é a força normal (ou tração do fio) exigida para sustentar o corpo, pois o empuxo agora ajuda a segurá-lo.</p>' +
          '<p>Esse fenômeno virou uma das técnicas de laboratório mais poderosas da Física e da Engenharia de Materiais: a <strong>balança hidrostática</strong>, que determina o volume e a densidade de peças irregulares sem usar régua ou paquímetro.</p>',
        svg:
          '<svg viewBox="0 0 660 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Balança hidrostática comparando peso real no ar e peso aparente dentro da água">' +
            '<rect x="6" y="6" width="648" height="203" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<rect x="34" y="26" width="212" height="162" rx="10" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>' +
            '<text x="140" y="48" text-anchor="middle" font-size="12.5" font-weight="800" fill="#243E6E">1. No Ar (P real)</text>' +
            '<rect x="112" y="58" width="56" height="32" rx="6" fill="#FFFFFF" stroke="#243E6E" stroke-width="2"/><text x="140" y="79" text-anchor="middle" font-size="11.5" font-weight="800" fill="#243E6E">54 N</text>' +
            '<line x1="140" y1="90" x2="140" y2="118" stroke="#475569" stroke-width="2.2"/><rect x="108" y="118" width="64" height="44" rx="6" fill="#94A3B8" stroke="#1E293B" stroke-width="2"/>' +
            '<text x="140" y="144" text-anchor="middle" font-size="10.5" font-weight="800" fill="#FFFFFF">Al</text>' +
            '<rect x="274" y="26" width="212" height="162" rx="10" fill="#EFF6FF" stroke="#93C5FD" stroke-width="2"/>' +
            '<text x="380" y="48" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1D4ED8">2. Na Água (P<tspan dy="2.4" font-size="74%">ap</tspan><tspan dy="-2.4">)</tspan></text>' +
            '<rect x="352" y="58" width="56" height="32" rx="6" fill="#FFFFFF" stroke="#243E6E" stroke-width="2"/><text x="380" y="79" text-anchor="middle" font-size="11.5" font-weight="800" fill="#15803D">34 N</text>' +
            '<rect x="304" y="102" width="152" height="76" rx="5" fill="#BFDBFE" stroke="#2563EB" stroke-width="1.6"/>' +
            '<line x1="380" y1="90" x2="380" y2="120" stroke="#475569" stroke-width="2.2"/><rect x="348" y="120" width="64" height="44" rx="6" fill="#94A3B8" stroke="#1E293B" stroke-width="2"/>' +
            '<text x="380" y="146" text-anchor="middle" font-size="10.5" font-weight="800" fill="#FFFFFF">Al</text>' +
            '<rect x="506" y="46" width="130" height="122" rx="10" fill="#F0FDF4" stroke="#86EFAC" stroke-width="1.8"/>' +
            '<text x="571" y="74" text-anchor="middle" font-size="11.5" font-weight="800" fill="#15803D">Diagnóstico</text>' +
            '<text x="571" y="100" text-anchor="middle" font-size="11" fill="#1E293B">E = 54 − 34 = 20 N</text>' +
            '<text x="571" y="124" text-anchor="middle" font-size="11" fill="#1E293B">ρ = 1000 · 54 / 20</text>' +
            '<text x="571" y="148" text-anchor="middle" font-size="12" font-weight="800" fill="#15803D">2 700 kg/m³</text>' +
          '</svg>',
        legendaSvg: 'A diferença entre as leituras do dinamômetro fornece diretamente o empuxo E e identifica o material sem medir volume.',
        deducao: {
          titulo: 'Dedução da fórmula de densidade por dupla pesagem',
          condicao: 'Sólido mais denso que o líquido ($\\rho_c > \\rho_f$), totalmente submerso sem tocar o fundo.',
          passos: [
            { titulo: 'Equilíbrio no ar e na água', eq: 'P = \\rho_c V g,\\qquad E = P - P_{\\text{ap}} = \\rho_f V g', explicacao: 'Ambos compartilham exatamente o mesmo volume $V$ e a mesma gravidade $g$.' },
            { titulo: 'Dividir as duas equações', eq: '\\frac{P}{P - P_{\\text{ap}}} = \\frac{\\rho_c}{\\rho_f} \\implies \\rho_c = \\rho_f\\,\\frac{P}{P - P_{\\text{ap}}}', explicacao: 'Observe que tanto $V$ quanto $g$ desaparecem do cálculo final!' }
          ]
        },
        aplicacoes: [
          { titulo: 'Controle de Qualidade Metalúrgico', texto: 'Detecta porosidades ou cavidades ocultas em peças fundidas comparando $\\rho_{\\text{medida}}$ com a densidade nominal da liga.' },
          { titulo: 'Pesagem Hidrostática Corporal', texto: 'Técnica padrão em medicina esportiva para estimar o percentual de gordura corporal.' }
        ],
        errosComuns: [
          'Deixar a amostra encostar no fundo do béquer durante a leitura de $P_{\\text{ap}}$.',
          'Ignorar bolhas de ar presas na superfície da amostra (aumentam $E$ artificialmente).'
        ]
      },
      {
        id: 't3',
        kicker: 'Tópico 3 de 4 • Regimes de Movimento',
        tituloCurto: 'Flutuação & Afundamento',
        titulo: 'Flutuação, Equilíbrio Indiferente & Afundamento (ρ_c vs ρ_f)',
        resumoExpandido:
          'Quando um corpo é totalmente submerso e liberado em repouso: se $\\rho_c < \\rho_f$, ele <strong>sobe e flutua</strong> ($E_{\\max} > P$ inicialmente, depois $E = P$); se $\\rho_c = \\rho_f$, fica em <strong>equilíbrio indiferente</strong>; se $\\rho_c > \\rho_f$, ele <strong>afunda</strong> até apoiar-se no fundo ($N = P - E_{\\max}$).',
        introducao:
          '<p>Um erro conceitual muito frequente é afirmar que um barco flutua “porque o empuxo é maior que o peso”. Isso só vale <em>enquanto</em> ele é forçado para baixo e está subindo! Em repouso na superfície, o empuxo equilibra exatamente o peso: $E = P$.</p>' +
          '<p>O mesmo princípio explica por que o ferro — muito mais denso que a água ($7\\,850\\,\\text{kg/m}^3$) — afunda em um lago, mas <strong>flutua no mercúrio</strong> ($13\\,600\\,\\text{kg/m}^3$).</p>',
        svg:
          '<svg viewBox="0 0 660 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagrama dos três regimes: flutuação, equilíbrio indiferente e afundamento">' +
            '<rect x="6" y="6" width="648" height="203" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<rect x="26" y="24" width="190" height="166" rx="10" fill="#F0FDF4" stroke="#15803D" stroke-width="2"/>' +
            '<rect x="30" y="76" width="182" height="110" rx="6" fill="#BFDBFE"/>' +
            '<rect x="84" y="54" width="74" height="44" rx="5" fill="#FDE68A" stroke="#B45309" stroke-width="2"/>' +
            '<line x1="121" y1="54" x2="121" y2="34" stroke="#15803D" stroke-width="3"/><polygon points="121,28 115,38 127,38" fill="#15803D"/>' +
            '<line x1="121" y1="98" x2="121" y2="118" stroke="#B91C1C" stroke-width="3"/><polygon points="121,124 115,114 127,114" fill="#B91C1C"/>' +
            '<text x="121" y="146" text-anchor="middle" font-size="12" font-weight="800" fill="#15803D">FLUTUA (ρc &lt; ρf)</text>' +
            '<text x="121" y="166" text-anchor="middle" font-size="10.5" fill="#1E293B">No equilíbrio: E = P</text>' +
            '<rect x="235" y="24" width="190" height="166" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="2"/>' +
            '<rect x="239" y="76" width="182" height="110" rx="6" fill="#BFDBFE"/>' +
            '<rect x="293" y="102" width="74" height="44" rx="5" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>' +
            '<text x="330" y="166" text-anchor="middle" font-size="11.5" font-weight="800" fill="#B45309">INDIFERENTE (ρc = ρf)</text>' +
            '<text x="330" y="182" text-anchor="middle" font-size="10" fill="#1E293B">Para em qualquer altura</text>' +
            '<rect x="444" y="24" width="190" height="166" rx="10" fill="#FEF2F2" stroke="#B91C1C" stroke-width="2"/>' +
            '<rect x="448" y="76" width="182" height="110" rx="6" fill="#BFDBFE"/>' +
            '<rect x="502" y="142" width="74" height="44" rx="5" fill="#64748B" stroke="#1E293B" stroke-width="2"/>' +
            '<text x="539" y="108" text-anchor="middle" font-size="12" font-weight="800" fill="#B91C1C">AFUNDA (ρc &gt; ρf)</text>' +
            '<text x="539" y="128" text-anchor="middle" font-size="10.5" fill="#1E293B">No fundo: N = P − Emax</text>' +
          '</svg>',
        legendaSvg: 'Apenas a comparação entre a densidade média do corpo e a do fluido define qual regime ocorre.',
        deducao: {
          titulo: 'Aceleração inicial de um corpo liberado totalmente submerso',
          condicao: 'Desprezando o arrasto viscoso no instante inicial ($v = 0$).',
          passos: [
            { titulo: 'Segunda Lei de Newton', eq: 'F_R = E_{\\max} - P = (\\rho_f - \\rho_c) V g = (\\rho_c V)\\,a', explicacao: 'Orientando o eixo vertical para cima (positivo).' },
            { titulo: 'Cancelar o volume V', eq: 'a = \\left(\\frac{\\rho_f}{\\rho_c} - 1\\right) g', explicacao: 'Se $\\rho_f > \\rho_c$, $a > 0$ (sobe); se $\\rho_f < \\rho_c$, $a < 0$ (afunda).' }
          ]
        },
        errosComuns: [
          'Dizer que em um corpo flutuando em repouso $E > P$ (em repouso a resultante é sempre nula: $E = P$!).'
        ]
      },
      {
        id: 't4',
        kicker: 'Tópico 4 de 4 • Engenharia Naval & Natureza',
        tituloCurto: 'Fração Submersa & Aplicações',
        titulo: 'Fração Submersa (V_sub / V = ρ_c / ρ_f): Icebergs, Navios & Submarinos',
        resumoExpandido:
          'Para qualquer corpo em equilíbrio flutuando livremente na superfície ($E = P$), a fração do volume total abaixo da linha d’água é $V_{\\text{sub}}/V = \\rho_c/\\rho_f$, independente da aceleração da gravidade $g$.',
        introducao:
          '<p>Icebergs de água doce ($\\rho \\approx 917\\,\\text{kg/m}^3$) flutuando em água do mar ($\\rho \\approx 1\\,025\\,\\text{kg/m}^3$) mantêm quase <strong>90%</strong> de seu volume abaixo da superfície. Já navios de aço flutuam porque seu casco oco aprisiona enormes volumes de ar, tornando a densidade média global muito menor que $1\\,000\\,\\text{kg/m}^3$.</p>' +
          '<p>Submarinos (e peixes com bexiga natatória) controlam dinamicamente sua densidade média admitindo ou expulsando água de tanques de lastro — podendo afundar, pairar em equilíbrio indiferente ou retornar à superfície.</p>',
        svg:
          '<svg viewBox="0 0 660 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparação visual de fração submersa em iceberg, navio de aço e submarino">' +
            '<rect x="6" y="6" width="648" height="203" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<rect x="24" y="24" width="612" height="166" rx="10" fill="#EFF6FF"/>' +
            '<rect x="24" y="92" width="612" height="98" rx="4" fill="#93C5FD"/>' +
            '<line x1="24" y1="92" x2="636" y2="92" stroke="#1D4ED8" stroke-width="2.6"/>' +
            '<polygon points="84,92 114,50 154,66 174,92" fill="#F8FAFC" stroke="#243E6E" stroke-width="2"/>' +
            '<polygon points="84,92 174,92 188,144 152,178 96,170 68,128" fill="#E0F2FE" stroke="#243E6E" stroke-width="2"/>' +
            '<text x="128" y="136" text-anchor="middle" font-size="11" font-weight="800" fill="#1E3A8A">Iceberg: 89,5%</text>' +
            '<polygon points="246,72 406,72 384,124 268,124" fill="#64748B" stroke="#1E293B" stroke-width="2.2"/>' +
            '<rect x="284" y="48" width="84" height="24" rx="4" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>' +
            '<text x="326" y="156" text-anchor="middle" font-size="11" font-weight="800" fill="#1E3A8A">Navio: ar + aço</text>' +
            '<rect x="452" y="118" width="154" height="44" rx="22" fill="#334155" stroke="#0F172A" stroke-width="2.2"/>' +
            '<rect x="512" y="98" width="34" height="22" rx="4" fill="#334155" stroke="#0F172A" stroke-width="2"/>' +
            '<rect x="472" y="130" width="44" height="20" rx="4" fill="#60A5FA"/><rect x="542" y="130" width="44" height="20" rx="4" fill="#60A5FA"/>' +
            '<text x="529" y="178" text-anchor="middle" font-size="11" font-weight="800" fill="#1E3A8A">Submarino: lastro</text>' +
          '</svg>',
        legendaSvg: 'Da natureza à engenharia naval: todos obedecem à razão exata V_sub/V = ρ_c/ρ_f.',
        deducao: {
          titulo: 'Por que a fração submersa independe da gravidade g?',
          condicao: 'Equilíbrio estático flutuando livremente na superfície ($E = P$).',
          passos: [
            { titulo: 'Igualar empuxo e peso', eq: '\\rho_f\\,V_{\\text{sub}}\\,g = \\rho_c\\,V\\,g', explicacao: 'A força peso depende de toda a massa $\\rho_c V$, enquanto o empuxo depende de $V_{\\text{sub}}$.' },
            { titulo: 'Cancelar g e isolar a fração', eq: '\\frac{V_{\\text{sub}}}{V} = \\frac{\\rho_c}{\\rho_f}', explicacao: 'Mesmo na Lua ($g \\approx 1{,}6\\,\\text{m/s}^2$) ou em Júpiter ($g \\approx 25\\,\\text{m/s}^2$), um iceberg flutuaria com exatamente $89{,}5\\%$ submerso!' }
          ]
        },
        aplicacoes: [
          { titulo: 'Linhas de Plimsoll', texto: 'Pintadas nos cascos dos navios, indicam o calado máximo seguro em água doce, tropical ou oceânica fria.' },
          { titulo: 'Hidrómetros / Densímetros', texto: 'Tubos calibrados que flutuam mais ou menos fundo conforme a densidade do álcool, leite ou ácido da bateria.' }
        ],
        errosComuns: [
          'Achar que ao derreter um cubo de gelo flutuando em um copo cheio de água pura o nível sobe e transborda (não muda!).'
        ]
      }
    ],
    paraIrAlem: {
      "titulo": "Para ir Além — Estabilidade Naval, Metacentro & Fluidos Estratificados",
      "subtitulo": "Flutuar não basta: um navio precisa não emborcar! Conheça o centro de empuxo, o metacentro e a física dos submarinos.",
      "ondeQuebra": {
        "resumo": "Arquimedes garante que o empuxo equilibra o peso ($E = P$). Mas um casco alto pode atender $E = P$ e ainda assim <strong>virar de cabeça para baixo</strong> com a primeira onda se o centro de gravidade $G$ ficar mal posicionado em relação ao <em>metacentro</em> $M$:",
        "eq": "$$GM = BM - BG \\qquad GM > 0 \\implies \\text{estabilidade transversal}$$",
        "pontos": [
          "<strong>Torque restaurador:</strong> quando o navio inclina, o centro de empuxo $B$ se desloca para o lado afundado — se $M$ ficar acima de $G$, nasce um conjugado que endireita o casco!",
          "<strong>Efeito superfície livre:</strong> tanques parcialmente cheios deslocam o líquido para o lado inclinado, derrubando drasticamente $GM$ (causa clássica de naufrágios).",
          "<strong>Fluidos estratificados e salinidade:</strong> navios afundam mais em água doce (rio) do que em água salgada (mar) — por isso existe a <em>marca de Plimsoll</em> no casco."
        ]
      },
      "conexoes": [
        {
          "disciplina": "Engenharia Naval & Offshore",
          "texto": "Projeto de cascos, plataformas semissubmersíveis, lastro e equilíbrio de turbinas eólicas flutuantes."
        },
        {
          "disciplina": "Oceanografia & Meteorologia",
          "texto": "Ondas internas em camadas de densidade diferente, convecção térmica e balões estratosféricos."
        },
        {
          "disciplina": "Dinâmica de Corpos Rígidos (CDIN)",
          "texto": "Torque restaurador e período natural de balanço (<em>roll</em>) dependem de $GM$ e do momento de inércia."
        }
      ],
      "desafio": {
        "titulo": "Por que carregar carga pesada no convés superior pode virar um navio?",
        "enunciado": "Uma embarcação recebeu contêineres pesados no topo da pilha, mas continuou com o peso total abaixo do limite máximo. Mesmo flutuando com folga de borda livre, o comandante cancelou a viagem. <strong>Que grandeza física crítica piorou</strong> — e como você redistribuiria a carga ou o lastro?",
        "criterios": [
          "Explicar que subir a carga eleva o centro de gravidade $G$, encurtando (ou tornando negativa) a altura metacêntrica $GM$.",
          "Distinguir claramente <em>flutuabilidade</em> ($E = P$) de <em>estabilidade angular</em> (torque restaurador).",
          "Propor mitigação prática: contêineres mais pesados embaixo, lastro no fundo duplo e cuidado com água solta nos porões."
        ],
        "promptGuru": "Quero debater o desafio aberto 'Para ir Além' de Empuxo (M7 - CFIS II): por que um navio abaixo do peso máximo ainda pode emborcar ao empilhar contêineres pesados no topo? Me guie com perguntas socráticas!"
      },
      "leiturasEProjetos": [
        {
          "tipo": "Leitura",
          "titulo": "Çengel & Cimbala — Cap. 3 (Estabilidade)",
          "texto": "Diagramas muito claros de centro de empuxo, metacentro e estabilidade de corpos flutuantes."
        },
        {
          "tipo": "Leitura",
          "titulo": "Nussenzveig Vol. 2 — Cap. 1",
          "texto": "Discussão refinada do Princípio de Arquimedes em meios não homogêneos."
        },
        {
          "tipo": "Projeto",
          "titulo": "Teste de estabilidade com garrafa PET",
          "texto": "Coloque água vs. areia no fundo de uma garrafa flutuante, incline e compare o retorno — relacione com a altura de $G$ vs. $B$."
        }
      ]
    },


    referencias: [
      { autor: 'SAGGIORO, B. Z.', obra: 'Física Geral II. 1. ed. Araras: FHO/CEMAD, 2019.', onde: 'Capítulo 6 — Princípio de Arquimedes, empuxo e flutuação.' },
      { autor: 'MACETI, H.', obra: 'Física Aplicada à Engenharia II (BAE165). 1. ed. Araras: FHO/CEMAD, 2024/2025.', onde: 'Aula 4 — Empuxo, peso aparente e aplicações navais.' },
      { autor: 'HALLIDAY, D.; RESNICK, R.; WALKER, J.', obra: 'Fundamentos de Física: Gravitação, Ondas e Termodinâmica. Vol. 2. LTC.', onde: 'Capítulo 14 — Fluidos (seção 14.7, Princípio de Arquimedes).' },
      { autor: 'NUSSENZVEIG, H. M.', obra: 'Curso de Física Básica: Fluidos, Oscilações e Ondas, Calor. Vol. 2. Blucher.', onde: 'Capítulo 1 — Estática dos Fluidos (Arquimedes e estabilidade).' }
    ]
  };
})();
