/* =========================================================================
   CFIS II — Saiba Mais • Módulo M3: Sistemas Conservativos, Dissipativos & Crise Energética
   Guia expandido com Ponte Matemática, deduções passo a passo e SVGs autorais
   Baseado em SAGGIORO (Cap. 4) e MACETI / BAE165 (Aula 3)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.CFIS_SAIBA_MAIS = window.CFIS_SAIBA_MAIS || {};

  window.CFIS_SAIBA_MAIS.m3 = {
    codigo: 'M3',
    unidade: 'Unidade 1',
    titulo: 'Sistemas Conservativos, Dissipativos & Crise Energética',
    subtitulo: 'Energia mecânica total, conservação em sistemas ideais, perdas térmicas por atrito e arrasto, e como a Física fundamenta a transição energética sustentável (ODS 7 e ODS 13).',
    arquivoModulo: 'modulos/m3-conservacao-energia.html',

    topicos: [
      {
        id: 't1',
        kicker: 'Tópico 1 de 4 • Saggioro Cap. 4',
        tituloCurto: 'Energia Mecânica Total',
        titulo: 'Energia Mecânica (E_m = E_c + E_pg + E_pel) e Escolha do Referencial',
        resumoExpandido:
          'A <strong>energia mecânica</strong> total é a soma da energia de movimento ($E_c = \\frac{1}{2}mv^2$) com as energias potenciais associadas às forças conservativas: gravitacional ($E_{pg} = mgh$) e elástica ($E_{pel} = \\frac{1}{2}kx^2$).',
        introducao:
          '<p>Enquanto a energia cinética depende apenas do módulo da velocidade, as energias potenciais dependem exclusivamente da <strong>configuração geométrica</strong> do sistema (altura $h$ ou deformação $x$ da mola).</p>' +
          '<p>Uma liberdade valiosa na resolução de problemas é escolher o nível $h = 0$ onde for mais conveniente — normalmente no ponto mais baixo do trajeto. Uma vez fixado, ele deve permanecer idêntico para todos os estados comparados!</p>',
        ponteMatematica: [
          '<strong>Zero arbitrário:</strong> deslocar o referencial de $h$ por uma constante $h_0$ soma a mesma constante $mgh_0$ a ambos os lados de $E_{m,i} = E_{m,f}$, não afetando nenhum resultado físico.',
          '<strong>Domínio das parcelas:</strong> $E_c \\ge 0$ e $E_{pel} \\ge 0$ sempre; apenas $E_{pg}$ pode assumir valores negativos abaixo de $h = 0$.'
        ],
        svg:
          '<svg viewBox="0 0 660 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Decomposição visual de E_m em E_pg, E_c e E_pel em três pontos">' +
            '<rect x="6" y="6" width="648" height="203" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<text x="330" y="32" text-anchor="middle" font-size="13" font-weight="800" fill="#243E6E">Balanço de Energia Mecânica: E<tspan dy="2.4" font-size="74%">m</tspan><tspan dy="-2.4"> = 100 J (sem perdas)</tspan></text>' +
            '<rect x="76" y="54" width="110" height="106" rx="8" fill="#243E6E"/><text x="131" y="106" text-anchor="middle" font-size="12.5" font-weight="800" fill="#FFFFFF">E<tspan dy="2.4" font-size="74%">pg</tspan></text><text x="131" y="124" text-anchor="middle" font-size="11" fill="#DBEAFE">100 J</text>' +
            '<text x="131" y="178" text-anchor="middle" font-size="11.5" font-weight="800" fill="#243E6E">A: topo (v = 0)</text>' +
            '<rect x="275" y="54" width="110" height="53" rx="6" fill="#243E6E"/><text x="330" y="85" text-anchor="middle" font-size="11.5" font-weight="800" fill="#FFFFFF">E<tspan dy="2.4" font-size="74%">pg</tspan><tspan dy="-2.4"> = 50 J</tspan></text>' +
            '<rect x="275" y="107" width="110" height="53" rx="6" fill="#15803D"/><text x="330" y="138" text-anchor="middle" font-size="11.5" font-weight="800" fill="#FFFFFF">E<tspan dy="2.4" font-size="74%">c</tspan><tspan dy="-2.4"> = 50 J</tspan></text>' +
            '<text x="330" y="178" text-anchor="middle" font-size="11.5" font-weight="800" fill="#15803D">B: meia altura</text>' +
            '<rect x="474" y="54" width="110" height="106" rx="8" fill="#D97706"/><text x="529" y="106" text-anchor="middle" font-size="12.5" font-weight="800" fill="#FFFFFF">E<tspan dy="2.4" font-size="74%">pel</tspan></text><text x="529" y="124" text-anchor="middle" font-size="11" fill="#FEF3C7">100 J</text>' +
            '<text x="529" y="178" text-anchor="middle" font-size="11.5" font-weight="800" fill="#B45309">C: parada na mola</text>' +
            '<text x="330" y="199" text-anchor="middle" font-size="11" font-weight="700" fill="#64748B">E<tspan dy="2.4" font-size="74%">c</tspan><tspan dy="-2.4"> + E</tspan><tspan dy="2.4" font-size="74%">pg</tspan><tspan dy="-2.4"> + E</tspan><tspan dy="2.4" font-size="74%">pel</tspan><tspan dy="-2.4"> = 100 J em todos os instantes</tspan></text>' +
          '</svg>',
        legendaSvg: 'Enquanto não há forças dissipativas, as três parcelas apenas redistribuem um total constante.',
        deducao: {
          titulo: 'Por que E_m emerge naturalmente do TEC?',
          condicao: 'Apenas peso e força elástica realizam trabalho ($W_N = 0$, $W_{\\text{at}} = 0$).',
          passos: [
            { titulo: 'Substituir os trabalhos conservativos no TEC', eq: 'W_P + W_{el} = \\Delta E_c \\implies -\\Delta E_{pg} - \\Delta E_{pel} = \\Delta E_c', explicacao: 'Forças conservativas possuem função potencial tal que $W = -\\Delta E_p$.' },
            { titulo: 'Reunir todas as variações no mesmo lado', eq: '\\Delta\\left(E_c + E_{pg} + E_{pel}\\right) = 0 \\iff E_m = \\text{constante}', explicacao: 'Eis a Lei da Conservação da Energia Mecânica!' }
          ]
        },
        simbolos: [
          { simbolo: '$E_m$', nome: 'Energia mecânica', detalhe: 'Soma escalar em $\\text{J}$' },
          { simbolo: '$E_c$', nome: 'Energia cinética', detalhe: '$\\frac{1}{2}mv^2 \\ge 0$' },
          { simbolo: '$E_{pg}$', nome: 'Potencial gravitacional', detalhe: '$mgh$ (depende de $h = 0$)' },
          { simbolo: '$E_{pel}$', nome: 'Potencial elástica', detalhe: '$\\frac{1}{2}kx^2 \\ge 0$' }
        ],
        historia:
          'A noção de energia potencial foi formalizada no século XIX por <strong>William Rankine</strong> (1853), que introduziu a expressão <em>potential energy</em> para diferenciar a energia de posição da energia de movimento.',
        aplicacoes: [
          { titulo: 'Bate-Estacas & Martelos', texto: 'Energia potencial gravitacional elevada transforma-se em energia cinética de impacto para cravar fundações.' }
        ],
        errosComuns: [
          'Trocar o nível de referência $h=0$ no meio do problema.',
          'Esquecer de incluir $E_{pel}$ quando há mola comprimida ou esticada no estado inicial ou final.'
        ]
      },
      {
        id: 't2',
        kicker: 'Tópico 2 de 4 • Saggioro Cap. 4 & Maceti Aula 3',
        tituloCurto: 'Sistemas Conservativos',
        titulo: 'Conservação da Energia Mecânica (E_m,i = E_m,f) e Aplicações',
        resumoExpandido:
          'Em sistemas isolados onde apenas <strong>forças conservativas</strong> (peso, elástica, elétrica) realizam trabalho, temos $E_{m,A} = E_{m,B}$. É a ferramenta mais rápida para analisar montanhas-russas, pêndulos, quedas livres e lançadores de mola!',
        svg:
          '<svg viewBox="0 0 660 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pista curva em U sem atrito com esferas em A, B e C">' +
            '<rect x="6" y="6" width="648" height="203" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<line x1="60" y1="54" x2="600" y2="54" stroke="#94A3B8" stroke-width="1.6" stroke-dasharray="6,4"/>' +
            '<line x1="60" y1="162" x2="600" y2="162" stroke="#CBD5E1" stroke-width="1.8"/>' +
            '<path d="M90,54 C170,54 205,162 330,162 C455,162 490,54 570,54" fill="none" stroke="#243E6E" stroke-width="4.5" stroke-linecap="round"/>' +
            '<circle cx="90" cy="54" r="10" fill="#243E6E"/><text x="90" y="38" text-anchor="middle" font-size="11.5" font-weight="800" fill="#243E6E">A (v = 0)</text>' +
            '<circle cx="330" cy="152" r="10" fill="#15803D"/><text x="330" y="182" text-anchor="middle" font-size="11.5" font-weight="800" fill="#15803D">B (v<tspan dy="2.4" font-size="74%">máx</tspan><tspan dy="-2.4"> = √2gh₀)</tspan></text>' +
            '<circle cx="570" cy="54" r="10" fill="#D97706"/><text x="570" y="38" text-anchor="middle" font-size="11.5" font-weight="800" fill="#B45309">C (h = h₀)</text>' +
            '<line x1="590" y1="54" x2="590" y2="162" stroke="#15803D" stroke-width="2.2"/><text x="610" y="112" font-size="12" font-weight="800" fill="#15803D">h₀</text>' +
            '<text x="330" y="200" text-anchor="middle" font-size="11.5" font-weight="800" fill="#243E6E">Sem atrito: m·g·h₀ = ½·m·v<tspan dy="2.4" font-size="74%">B</tspan><tspan dy="-2.4">² = m·g·h</tspan><tspan dy="2.4" font-size="74%">C</tspan></text>' +
          '</svg>',
        legendaSvg: 'Na ausência de perdas, a altura máxima atingida do lado oposto iguala exatamente a altura de partida.',
        deducao: {
          titulo: 'Altura mínima de partida para completar um looping vertical',
          condicao: 'Looping circular de raio $R$, sem atrito, partindo do repouso ($v_0 = 0$).',
          passos: [
            { titulo: 'Condição de iminência de perda de contato no topo', eq: 'N = 0 \\implies mg = \\frac{mv_{\\min}^2}{R} \\implies v_{\\min}^2 = gR', explicacao: 'No topo ($h = 2R$), a força peso fornece toda a força centrípeta.' },
            { titulo: 'Aplicar conservação entre partida e topo', eq: 'mgh_{\\min} = mg(2R) + \\frac{1}{2}m(gR) \\implies h_{\\min} = \\frac{5}{2}R = 2{,}5R', explicacao: 'Independe da massa do carrinho e do valor de $g$!' }
          ]
        },
        historia:
          'O célebre físico <strong>Richard Feynman</strong> comparou a conservação da energia a um menino com 28 blocos indestrutíveis: alguns podem ficar escondidos sob o tapete ou dentro de uma caixa, mas ao somar tudo com cuidado o total é sempre 28 — exatamente o papel das parcelas cinética, potencial e térmica.',
        aplicacoes: [
          { titulo: 'Montanhas-Russas', texto: 'Após o topo inicial, todo o trajeto é movido pela troca contínua entre $E_{pg}$ e $E_c$.' },
          { titulo: 'Pêndulos & Relógios', texto: 'Em quase-vácuo, pêndulos mantêm período e energia praticamente constantes por longos intervalos.' },
          { titulo: 'Esportes de Aventura', texto: 'Saltos com vara, skate em <em>half-pipe</em> e tirolesas exploram diretamente a conversão $E_{pg} \\leftrightarrow E_c \\leftrightarrow E_{pel}$.' }
        ],
        errosComuns: [
          'Dizer que a energia cinética é nula no topo de um lançamento oblíquo ou de um looping — lá há componente tangencial $v \\ne 0$!',
          'Usar $v = \\sqrt{2gh}$ em problemas que têm velocidade inicial $v_0 \\ne 0$ ou atrito.'
        ]
      },
      {
        id: 't3',
        kicker: 'Tópico 3 de 4 • Saggioro Cap. 4 & Maceti Aula 3',
        tituloCurto: 'Sistemas Dissipativos',
        titulo: 'Forças Dissipativas (Atrito & Arrasto) e Degradação Térmica',
        resumoExpandido:
          'Quando forças não conservativas como <strong>atrito</strong> e <strong>arrasto do ar</strong> atuam, a energia mecânica <em>diminui</em>: $\\Delta E_m = W_{\\text{at}} < 0$. A energia total do universo não se perde — ela se converte em <strong>energia térmica</strong> ($E_{m,i} = E_{m,f} + E_{\\text{térm}}$).',
        svg:
          '<svg viewBox="0 0 660 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparação entre altura inicial h0 e altura final reduzida hf por causa do atrito">' +
            '<rect x="6" y="6" width="648" height="203" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<line x1="60" y1="48" x2="600" y2="48" stroke="#94A3B8" stroke-width="1.4" stroke-dasharray="5,4"/>' +
            '<line x1="420" y1="92" x2="600" y2="92" stroke="#D97706" stroke-width="1.8" stroke-dasharray="5,4"/>' +
            '<path d="M84,48 C156,48 188,148 270,148 L390,148 C460,148 486,92 548,74" fill="none" stroke="#334155" stroke-width="4.5" stroke-linecap="round"/>' +
            '<line x1="258" y1="148" x2="402" y2="148" stroke="#B91C1C" stroke-width="7" stroke-dasharray="6,5"/>' +
            '<text x="330" y="166" text-anchor="middle" font-size="11" font-weight="800" fill="#B91C1C">Zona de Atrito (μ<tspan dy="2.4" font-size="74%">c</tspan><tspan dy="-2.4"> &gt; 0 → +E</tspan><tspan dy="2.4" font-size="74%">térm</tspan><tspan dy="-2.4">)</tspan></text>' +
            '<circle cx="84" cy="48" r="9.5" fill="#243E6E"/><text x="84" y="34" text-anchor="middle" font-size="11" font-weight="800" fill="#243E6E">h₀</text>' +
            '<circle cx="496" cy="92" r="9.5" fill="#D97706"/><text x="536" y="88" font-size="11" font-weight="800" fill="#B45309">h<tspan dy="2.4" font-size="74%">f</tspan><tspan dy="-2.4"> &lt; h₀</tspan></text>' +
            '<rect x="78" y="178" width="336" height="16" rx="4" fill="#243E6E"/><text x="246" y="190" text-anchor="middle" font-size="10" font-weight="800" fill="#FFFFFF">E<tspan dy="2.4" font-size="74%">m</tspan><tspan dy="-2.4">,f</tspan></text>' +
            '<rect x="414" y="178" width="168" height="16" rx="4" fill="#B91C1C"/><text x="498" y="190" text-anchor="middle" font-size="10" font-weight="800" fill="#FFFFFF">E<tspan dy="2.4" font-size="74%">térm</tspan><tspan dy="-2.4"> = |W</tspan><tspan dy="2.4" font-size="74%">at</tspan><tspan dy="-2.4">|</tspan></text>' +
          '</svg>',
        legendaSvg: 'A perda de altura Δh = h₀ − h_f mede diretamente a energia mecânica convertida em calor.',
        deducao: {
          titulo: 'Distância de parada em frenagem horizontal com atrito',
          condicao: 'Bloco com rapidez inicial $v_0$ sobre superfície horizontal plana com $\\mu_c$ constante.',
          passos: [
            { titulo: 'Igualar a variação de E_m ao trabalho do atrito', eq: '0 - \\frac{1}{2}mv_0^2 = -f_{\\text{at}}\\cdot d = -\\mu_c m g d', explicacao: 'No plano horizontal, $N = mg \\implies f_{\\text{at}} = \\mu_c mg$.' },
            { titulo: 'Isolar a distância d', eq: 'd = \\frac{v_0^2}{2\\mu_c g}', explicacao: 'Note que a distância independe da massa e cresce com o <em>quadrado</em> da velocidade!' }
          ]
        },
        ponteMatematica: [
          '<strong>Equação geral com atrito:</strong> $E_{m,f} = E_{m,i} + W_{\\text{at}}$; como $W_{\\text{at}} = -f_{\\text{at}}d < 0$, podemos reescrever $E_{m,i} = E_{m,f} + E_{\\text{térm}}$ com $E_{\\text{térm}} > 0$.',
          '<strong>No plano inclinado:</strong> cuidado redobrado — $N = mg\\cos\\theta$, portanto $f_{\\text{at}} = \\mu_c mg\\cos\\theta$ e a energia dissipada em comprimento $s$ é $\\mu_c mg s \\cos\\theta$.'
        ],
        historia:
          'A descoberta de que o atrito produz calor em proporção exata ao trabalho mecânico perdido (Joule, 1845) enterrou definitivamente a antiga teoria do <em>calórico</em> (que supunha o calor um fluido indestrutível).',
        aplicacoes: [
          { titulo: 'Freios ABS & Aerodinâmica', texto: 'Pneus mantidos em rolamento controlado evitam travamento e o formato aerodinâmico minimiza o arrasto em rodovias.' }
        ],
        errosComuns: [
          'Dizer que “a energia não se conserva com atrito” — a <strong>energia mecânica</strong> não se conserva, mas a <strong>energia total</strong> sempre se conserva!',
          'Usar $f_{\\text{at}} = \\mu_c mg$ em rampa inclinada esquecendo o fator $\\cos\\theta$!'
        ]
      },
      {
        id: 't4',
        kicker: 'Tópico 4 de 4 • Maceti Aula 3 (ODS 7 & ODS 13)',
        tituloCurto: 'Crise Energética & Matriz',
        titulo: 'Crise Energética, Matriz Elétrica Brasileira & Projetos Sustentáveis',
        resumoExpandido:
          'Os princípios de conservação e dissipação explicam diretamente a crise energética global: quanto maior a perda térmica em máquinas, mais energia primária (e emissão de $\\text{CO}_2$) é necessária. Aumentar o rendimento ($\\eta$) e expandir fontes renováveis são os pilares dos <strong>ODS 7 e 13</strong>.',
        svg:
          '<svg viewBox="0 0 660 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparativo didático da matriz elétrica Brasil vs Mundo e rendimentos de tecnologias">' +
            '<rect x="6" y="6" width="648" height="203" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<text x="172" y="34" text-anchor="middle" font-size="12" font-weight="800" fill="#243E6E">Matriz Elétrica (valores aprox.)</text>' +
            '<text x="36" y="68" font-size="11" font-weight="800" fill="#15803D">Brasil (~88% renovável)</text>' +
            '<rect x="36" y="76" width="236" height="26" rx="5" fill="#15803D"/><rect x="272" y="76" width="32" height="26" rx="5" fill="#64748B"/>' +
            '<text x="154" y="93" text-anchor="middle" font-size="10.5" font-weight="800" fill="#FFFFFF">Hidro + Eólica + Solar + Biomassa</text>' +
            '<text x="36" y="132" font-size="11" font-weight="800" fill="#B91C1C">Mundo (~30% renovável)</text>' +
            '<rect x="36" y="140" width="80" height="26" rx="5" fill="#15803D"/><rect x="116" y="140" width="188" height="26" rx="5" fill="#64748B"/>' +
            '<text x="210" y="157" text-anchor="middle" font-size="10.5" font-weight="800" fill="#FFFFFF">Fósseis (~70%)</text>' +
            '<line x1="330" y1="24" x2="330" y2="190" stroke="#E2E8F0" stroke-width="2"/>' +
            '<text x="495" y="34" text-anchor="middle" font-size="12" font-weight="800" fill="#243E6E">Rendimento Típico (η)</text>' +
            '<text x="356" y="72" font-size="10.5" font-weight="800" fill="#334155">Motor Elétrico</text><rect x="466" y="60" width="140" height="16" rx="4" fill="#15803D"/><text x="614" y="72" font-size="10.5" font-weight="800" fill="#15803D">88%</text>' +
            '<text x="356" y="106" font-size="10.5" font-weight="800" fill="#334155">Hidrelétrica</text><rect x="466" y="94" width="128" height="16" rx="4" fill="#243E6E"/><text x="602" y="106" font-size="10.5" font-weight="800" fill="#243E6E">80%</text>' +
            '<text x="356" y="140" font-size="10.5" font-weight="800" fill="#334155">Combustão</text><rect x="466" y="128" width="48" height="16" rx="4" fill="#D97706"/><text x="522" y="140" font-size="10.5" font-weight="800" fill="#B45309">30%</text>' +
            '<text x="356" y="174" font-size="10.5" font-weight="800" fill="#334155">Incandescente</text><rect x="466" y="162" width="10" height="16" rx="4" fill="#B91C1C"/><text x="484" y="174" font-size="10.5" font-weight="800" fill="#B91C1C">5%</text>' +
          '</svg>',
        legendaSvg: 'Transição energética combina matriz renovável, eficiência elevada e armazenamento inteligente.',
        deducao: {
          titulo: 'Por que a eficiência multiplica o impacto de renováveis?',
          condicao: 'Demanda útil fixa $E_{\\text{útil}}$ atendida por uma tecnologia com rendimento $\\eta$.',
          passos: [
            { titulo: 'Expressar a energia primária exigida', eq: 'E_{\\text{prim}} = \\frac{E_{\\text{útil}}}{\\eta}', explicacao: 'A energia que precisa ser extraída da natureza é inversamente proporcional ao rendimento.' },
            { titulo: 'Comparar duas tecnologias (η₁ = 0,30 vs η₂ = 0,90)', eq: '\\frac{E_{\\text{prim},2}}{E_{\\text{prim},1}} = \\frac{0{,}30}{0{,}90} = \\frac{1}{3}', explicacao: 'Triplicar o rendimento reduz a energia primária (e o número de usinas necessárias) para apenas <strong>um terço</strong>!' }
          ]
        },
        ponteMatematica: [
          '<strong>Multiplicador de economia:</strong> em sistemas de iluminação, HVAC ou bombeamento, trocar um equipamento de rendimento $\\eta_1$ por outro de rendimento $\\eta_2$ reduz o consumo na razão $E_2/E_1 = \\eta_1/\\eta_2$.',
          '<strong>Potência média evitada:</strong> $\\Delta E = (P_{\\text{antigo}} - P_{\\text{novo}})\\cdot\\Delta t$, convertida diretamente em $\\text{kWh}$ e emissões evitadas de $\\text{CO}_2$.'
        ],
        historia:
          'Após as crises do petróleo de 1973 e 1979, a engenharia passou a tratar a <em>eficiência energética</em> como uma verdadeira fonte energética (“negawatts”) — muitas vezes mais barata que construir novas usinas.',
        aplicacoes: [
          { titulo: 'Usinas Hidrelétricas Reversíveis', texto: 'Atuam como baterias gravitacionais armazenando excesso solar/eólico em forma de $E_{pg} = mgh$.' },
          { titulo: 'Freio Regenerativo', texto: 'Recupera parte da energia cinética urbana que seria perdida como calor nos freios a disco.' }
        ],
        errosComuns: [
          'Confundir <strong>matriz elétrica</strong> (apenas eletricidade) com <strong>matriz energética</strong> (inclui transportes, indústria e combustíveis).'
        ]
      }
    ],
    paraIrAlem: {
      "titulo": "Para ir Além — Energia no Mundo Real, Armazenamento & Descarbonização",
      "subtitulo": "Por que não basta gerar energia limpa: é preciso armazenar, despachar e reduzir perdas dissipativas.",
      "ondeQuebra": {
        "resumo": "Em problemas escolares, toda perda mecânica simplesmente \"vira calor e some\". Na Engenharia Energética, a dissipação precisa ser contabilizada, resfriada e mitigada — e a energia total de um sistema real inclui energia interna e fluxos de fronteira:",
        "eq": "$$\\Delta E_{\\text{mec}} + \\Delta U_{\\text{int}} = Q - W_{\\text{eixo}} \\qquad \\text{LCOS / Round-trip } \\eta_{\\text{rt}} = \\frac{E_{\\text{out}}}{E_{\\text{in}}}$$",
        "pontos": [
          "<strong>Dissipação vira problema térmico:</strong> freios a disco atingem $>600^\\circ\\mathrm{C}$ e sofrem <em>fading</em>; data centers e baterias exigem gestão térmica ativa.",
          "<strong>Intermitência renovável:</strong> sol e vento não coincidem com o pico de consumo — entram usinas reversíveis (bombeamento hidráulico), baterias e hidrogênio.",
          "<strong>Eficiência de ida e volta (round-trip):</strong> bombear água para cima e depois turbinar recupera $\\sim 75\\text{–}80\\%$; eletrólise + célula a combustível fica em torno de $30\\text{–}40\\%$."
        ]
      },
      "conexoes": [
        {
          "disciplina": "Termodinâmica & Transferência de Calor",
          "texto": "1ª Lei (sistemas fechados e volumes de controle), irreversibilidades e 2ª Lei (entropia)."
        },
        {
          "disciplina": "Engenharia Elétrica & Energia",
          "texto": "Microrredes, fator de capacidade, armazenamento por bombeamento e bancos de baterias (BESS)."
        },
        {
          "disciplina": "Economia da Engenharia",
          "texto": "Custo nivelado de energia (LCOE) e análise de ciclo de vida ambiental."
        }
      ],
      "desafio": {
        "titulo": "Bateria gravitacional com blocos de concreto ou água?",
        "enunciado": "Uma cidade quer armazenar $10\\,\\mathrm{MWh}$ de energia solar excedente usando uma torre gravitacional de $h = 100\\,\\mathrm{m}$ de altura útil (rendimento de ida e volta de $80\\%$). <strong>Qual ordem de grandeza de massa de água/concreto é necessária</strong> — e isso é realista comparado a uma usina reversível ou baterias de lítio?",
        "criterios": [
          "Converter $10\\,\\mathrm{MWh} = 3{,}6 \\times 10^{10}\\,\\mathrm{J}$ e levar em conta o rendimento ($E_{\\text{armazenada}} \\ge E_{\\text{saída}}/\\eta$).",
          "Estimar a massa $m = E/(gh) \\approx 4{,}6 \\times 10^7\\,\\mathrm{kg}$ ($46.000$ toneladas — um cubo de água de $\\sim 36\\,\\mathrm{m}$ de lado!).",
          "Concluir por que reservatórios naturais de grande volume (PCH reversível) dominam o armazenamento gravitacional em escala de rede."
        ],
        "promptGuru": "Estou no desafio aberto 'Para ir Além' de Conservação e Crise Energética (M3 - CFIS II): estimar a massa necessária para armazenar 10 MWh em uma torre gravitacional de 100 m com 80% de eficiência. Conduza com perguntas socráticas sem entregar os cálculos!"
      },
      "leiturasEProjetos": [
        {
          "tipo": "Leitura",
          "titulo": "MacKay — Sustainable Energy without the Hot Air",
          "texto": "Comparações quantitativas impecáveis sobre eólica, solar, armazenamento bombeado e perdas."
        },
        {
          "tipo": "Leitura",
          "titulo": "Nussenzveig Vol. 1 — Cap. 7",
          "texto": "Análise profunda de forças conservativas, dissipativas e energia mecânica."
        },
        {
          "tipo": "Projeto",
          "titulo": "Medir a perda percentual por quique",
          "texto": "Solte uma bola de alturas $h_0$ e meça a altura de rebote $h_1$: estime $\\Delta E/E_0$ e verifique se é constante no Lab de Dados.",
          "href": "lab-dados.html",
          "linkLabel": "Abrir Lab de Dados →"
        }
      ]
    },


    referencias: [
      { autor: 'SAGGIORO, B. Z.', obra: 'Física Geral II. 1. ed. Araras: FHO/CEMAD, 2019.', onde: 'Capítulo 4 — Energia mecânica, sistemas conservativos e dissipativos.' },
      { autor: 'MACETI, H.', obra: 'Física Aplicada à Engenharia II (BAE165). 1. ed. Araras: FHO/CEMAD, 2024/2025.', onde: 'Aula 3 — Conservação de energia, crise energética e projetos sustentáveis.' },
      { autor: 'EPE — Empresa de Pesquisa Energética', obra: 'Balanço Energético Nacional (BEN).', onde: 'Participação de fontes renováveis na matriz elétrica e energética brasileira.' },
      { autor: 'HALLIDAY, D.; RESNICK, R.; WALKER, J.', obra: 'Fundamentos de Física: Mecânica. Vol. 1. LTC.', onde: 'Capítulo 8 — Energia Potencial e Conservação da Energia.' }
    ]
  };
})();
