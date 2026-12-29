/* =========================================================================
   CFIS II — Saiba Mais • Módulo M9: Termometria, Escalas & Propagação de Calor
   Guia expandido com Ponte Matemática, deduções passo a passo e SVGs autorais
   Baseado em SAGGIORO (Física Geral II, Cap. 8) e MACETI (BAE165, Aula 6.1–6.3, 6.6)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.CFIS_SAIBA_MAIS = window.CFIS_SAIBA_MAIS || {};

  window.CFIS_SAIBA_MAIS.m9 = {
    codigo: 'M9',
    unidade: 'Unidade 4',
    titulo: 'Termometria, Escalas & Propagação de Calor',
    subtitulo: 'Da agitação microscópica e Lei Zero da Termodinâmica aos termômetros, conversões entre Celsius/Fahrenheit/Kelvin (e variações ΔT) e mecanismos de transferência de calor: condução (Fourier), convecção e irradiação.',
    arquivoModulo: 'modulos/m9-termometria-calor.html',

    topicos: [
      {
        id: 't1',
        kicker: 'Tópico 1 de 4 • Fundamentos & Lei Zero',
        tituloCurto: 'Temperatura, Calor & Lei Zero',
        titulo: 'Temperatura, Calor & Lei Zero da Termodinâmica',
        resumoExpandido:
          '<strong>Temperatura</strong> mede o grau de agitação térmica média das partículas; <strong>calor</strong> é energia térmica em trânsito espontâneo do corpo mais quente para o mais frio. A <strong>Lei Zero da Termodinâmica</strong> estabelece a transitividade do equilíbrio térmico: se $A$ está em equilíbrio com $B$ e $B$ com $C$, então $A$ e $C$ estão em equilíbrio térmico entre si.',
        introducao:
          '<p>É um dos erros mais comuns dizer que “um corpo possui muito calor”. Na Física moderna, o corpo possui <strong>energia interna</strong> (agitação e interações moleculares); o termo <em>calor</em> ($Q$) refere-se exclusivamente à energia que <em>atravessa a fronteira</em> entre dois sistemas devido a uma diferença de temperatura ($\\Delta T \\neq 0$).</p>' +
          '<p>A <strong>Lei Zero</strong> recebeu esse nome curioso porque só foi formulada explicitamente no século XX — depois que a 1ª e a 2ª Leis já estavam consagradas — mas ela é logicamente anterior a todas, pois é exatamente ela que legitima o uso de um <strong>termômetro</strong> como intermediário para comparar a temperatura de corpos que nunca se tocaram.</p>',
        ponteMatematica: [
          '<strong>Relação de equivalência:</strong> na linguagem lógica, o equilíbrio térmico ($\\sim$) é reflexivo ($A \\sim A$), simétrico ($A \\sim B \\implies B \\sim A$) e <strong>transitivo</strong> ($A \\sim B$ e $B \\sim C \\implies A \\sim C$).',
          '<strong>Sentido espontâneo:</strong> sempre que $T_A > T_B$, o fluxo de calor vai de $A$ para $B$ até atingir $T_A = T_B$ (fluxo líquido nulo).'
        ],
        svg:
          '<svg viewBox="0 0 660 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagrama da Lei Zero da Termodinâmica com três corpos A, B e C">' +
            '<rect x="6" y="6" width="648" height="198" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<rect x="68" y="68" width="120" height="84" rx="14" fill="#FEE2E2" stroke="#B91C1C" stroke-width="2.4"/>' +
            '<text x="128" y="106" text-anchor="middle" font-size="18" font-weight="900" fill="#B91C1C">A</text>' +
            '<text x="128" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#7F1D1D">Corpo 1</text>' +
            '<rect x="270" y="34" width="120" height="72" rx="14" fill="#FEF3C7" stroke="#D97706" stroke-width="2.4"/>' +
            '<text x="330" y="66" text-anchor="middle" font-size="15" font-weight="900" fill="#B45309">B (Termômetro)</text>' +
            '<text x="330" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400E">T<tspan dy="2.4" font-size="74%">B</tspan><tspan dy="-2.4"> = T</tspan><tspan dy="2.4" font-size="74%">A</tspan><tspan dy="-2.4"> = T</tspan><tspan dy="2.4" font-size="74%">C</tspan></text>' +
            '<rect x="472" y="68" width="120" height="84" rx="14" fill="#DCFCE7" stroke="#15803D" stroke-width="2.4"/>' +
            '<text x="532" y="106" text-anchor="middle" font-size="18" font-weight="900" fill="#15803D">C</text>' +
            '<text x="532" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#14532D">Corpo 2</text>' +
            '<line x1="188" y1="90" x2="268" y2="70" stroke="#243E6E" stroke-width="2.6" stroke-dasharray="5,4"/>' +
            '<text x="218" y="68" text-anchor="middle" font-size="10.5" font-weight="800" fill="#243E6E">Equilíbrio</text>' +
            '<line x1="392" y1="70" x2="472" y2="90" stroke="#243E6E" stroke-width="2.6" stroke-dasharray="5,4"/>' +
            '<text x="442" y="68" text-anchor="middle" font-size="10.5" font-weight="800" fill="#243E6E">Equilíbrio</text>' +
            '<line x1="188" y1="138" x2="472" y2="138" stroke="#15803D" stroke-width="3"/>' +
            '<rect x="242" y="126" width="176" height="24" rx="6" fill="#F0FDF4" stroke="#15803D"/>' +
            '<text x="330" y="142" text-anchor="middle" font-size="11" font-weight="800" fill="#15803D">⇒ A e C em equilíbrio!</text>' +
            '<text x="330" y="186" text-anchor="middle" font-size="11.5" font-weight="800" fill="#243E6E">Sem contato direto entre A e C, o termômetro B garante T<tspan dy="2.4" font-size="74%">A</tspan><tspan dy="-2.4"> = T</tspan><tspan dy="2.4" font-size="74%">C</tspan></text>' +
          '</svg>',
        legendaSvg: 'A Lei Zero garante que medir A e C separadamente com o mesmo termômetro B permite comparar suas temperaturas.',
        deducao: {
          titulo: 'Da sensação tátil ao equilíbrio térmico mensurável',
          condicao: 'Sistemas isolados do ambiente externo após tempo suficiente de contato térmico.',
          passos: [
            { titulo: 'Contato A–B até cessar mudanças macroscópicas', eq: 'Q_{A \\leftrightarrow B} = 0 \\iff T_A = T_B', explicacao: 'Volume, pressão ou resistência elétrica de $B$ estabilizam.' },
            { titulo: 'Contato B–C com a mesma leitura', eq: 'Q_{B \\leftrightarrow C} = 0 \\iff T_B = T_C', explicacao: 'O termômetro reproduz exatamente o estado térmico anterior.' },
            { titulo: 'Conclusão pela Lei Zero', eq: 'T_A = T_C \\implies Q_{A \\leftrightarrow C} = 0', explicacao: 'Se $A$ e $C$ fossem colocados juntos, não haveria troca líquida de calor.' }
          ]
        },
        historia:
          'O termo “Lei Zero” foi popularizado por <strong>Ralph Fowler</strong> (1935) e Edward Guggenheim, justamente para enfatizar que a noção empírica de temperatura precede as leis da conservação de energia e da entropia.',
        errosComuns: [
          'Dizer que “o frio entrou pela janela” — na Física, o que flui sempre é <strong>calor</strong> (do quente para o frio).',
          'Confundir sensação térmica (que depende da condutividade $k$ do material e do vento) com temperatura real.'
        ]
      },
      {
        id: 't2',
        kicker: 'Tópico 2 de 4 • Medição de Temperatura',
        tituloCurto: 'Termômetros & Propriedade Termométrica',
        titulo: 'Termômetros, Propriedade Termométrica & Calibração Linear',
        resumoExpandido:
          'Um termômetro funciona medindo uma <strong>propriedade termométrica</strong> $X$ que varia de forma regular e reprodutível com a temperatura (altura da coluna de mercúrio/álcool, resistência elétrica, pressão de um gás ou radiação infravermelha). Escolhendo dois pontos fixos ($X_0, X_{100}$), calibramos qualquer escala linear!',
        introducao:
          '<p>Não medimos “diretamente” a energia cinética média de trilhões de átomos — medimos um efeito macroscópico fácil de observar. Nos termômetros de líquido em vidro, o líquido se dilata mais que o bulbo de vidro e sobe pelo capilar.</p>' +
          '<p>Na indústria e em laboratórios modernos, sensores como <strong>termopares</strong> (tensão elétrica), <strong>PT100/termistores</strong> (resistência elétrica) e <strong>pirômetros infravermelhos</strong> (espectro de radiação emitida) permitem medir de $-200\\,\\text{°C}$ a mais de $3.000\\,\\text{°C}$ sem contato!</p>',
        ponteMatematica: [
          '<strong>Equação de calibração linear:</strong> $\\dfrac{T - T_1}{T_2 - T_1} = \\dfrac{X - X_1}{X_2 - X_1}$ (regra de três / teorema de Tales entre duas retas paralelas).',
          '<strong>Atenção ao gás ideal:</strong> o termômetro de gás a volume constante define uma escala que independe da substância usada, levando diretamente ao conceito de <strong>zero absoluto</strong>.'
        ],
        svg:
          '<svg viewBox="0 0 660 212" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Calibração linear de um termômetro relacionando propriedade X e temperatura T">' +
            '<rect x="6" y="6" width="648" height="200" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<rect x="96" y="28" width="24" height="132" rx="12" fill="#F8FAFC" stroke="#334155" stroke-width="2.2"/>' +
            '<rect x="102" y="68" width="12" height="92" rx="6" fill="#B91C1C"/>' +
            '<circle cx="108" cy="166" r="18" fill="#B91C1C" stroke="#7F1D1D" stroke-width="2"/>' +
            '<line x1="126" y1="44" x2="156" y2="44" stroke="#243E6E" stroke-width="2"/><text x="164" y="48" font-size="11.5" font-weight="800" fill="#243E6E">X₂ (100 °C — vapor)</text>' +
            '<line x1="126" y1="74" x2="156" y2="74" stroke="#B91C1C" stroke-width="2.4"/><text x="164" y="78" font-size="11.5" font-weight="800" fill="#B91C1C">X (T desconhecida)</text>' +
            '<line x1="126" y1="142" x2="156" y2="142" stroke="#243E6E" stroke-width="2"/><text x="164" y="146" font-size="11.5" font-weight="800" fill="#243E6E">X₁ (0 °C — gelo)</text>' +
            '<line x1="372" y1="168" x2="608" y2="168" stroke="#334155" stroke-width="2"/>' +
            '<line x1="372" y1="30" x2="372" y2="168" stroke="#334155" stroke-width="2"/>' +
            '<line x1="398" y1="144" x2="578" y2="46" stroke="#243E6E" stroke-width="3"/>' +
            '<circle cx="398" cy="144" r="5" fill="#243E6E"/><circle cx="516" cy="80" r="5.5" fill="#B91C1C"/><circle cx="578" cy="46" r="5" fill="#243E6E"/>' +
            '<line x1="516" y1="80" x2="516" y2="168" stroke="#B91C1C" stroke-dasharray="4,3"/>' +
            '<line x1="372" y1="80" x2="516" y2="80" stroke="#B91C1C" stroke-dasharray="4,3"/>' +
            '<text x="516" y="185" text-anchor="middle" font-size="11" font-weight="800" fill="#B91C1C">T</text>' +
            '<text x="364" y="84" text-anchor="end" font-size="11" font-weight="800" fill="#B91C1C">X</text>' +
            '<text x="492" y="28" text-anchor="middle" font-size="11.5" font-weight="800" fill="#243E6E">Função Termométrica Linear</text>' +
          '</svg>',
        legendaSvg: 'A linearidade da propriedade termométrica X permite interpolar qualquer temperatura T a partir de dois pontos fixos calibrados.',
        deducao: {
          titulo: 'Obtenção da equação de interpolação de um termômetro',
          condicao: 'Relação linear $X(T) = aT + b$ e pressão de referência fixa ($1\\,\\text{atm}$ para água).',
          passos: [
            { titulo: 'Avaliar a inclinação entre (T₁, X₁) e (T₂, X₂)', eq: 'a = \\frac{X_2 - X_1}{T_2 - T_1}', explicacao: 'É a taxa constante de variação da propriedade termométrica por grau.' },
            { titulo: 'Igualar à inclinação entre (T₁, X₁) e (T, X)', eq: '\\frac{X - X_1}{T - T_1} = \\frac{X_2 - X_1}{T_2 - T_1}', explicacao: 'Basta isolar $T$ para converter qualquer leitura $X$ do instrumento em temperatura!' }
          ]
        },
        aplicacoes: [
          { titulo: 'Sensores PT100 & Termopares', texto: 'Na automação industrial, variações de milivolts ou ohms substituem com segurança os antigos termômetros de mercúrio.' },
          { titulo: 'Pirômetros Infravermelhos', texto: 'Medem a temperatura de fornos siderúrgicos e componentes elétricos energizados sem contato físico.' }
        ],
        errosComuns: [
          'Esquecer de aguardar o <strong>equilíbrio térmico</strong> antes de ler o termômetro clínico.'
        ]
      },
      {
        id: 't3',
        kicker: 'Tópico 3 de 4 • Escalas Termométricas',
        tituloCurto: 'Escalas °C, °F, K & Variações ΔT',
        titulo: 'Escalas Celsius, Fahrenheit, Kelvin & Variações ΔT',
        resumoExpandido:
          'As três escalas fundamentais relacionam-se por $\\dfrac{T_C}{5} = \\dfrac{T_F - 32}{9} = \\dfrac{T_K - 273{,}15}{5}$. Para <strong>variações de temperatura</strong> ($\\Delta T$), os termos constantes desaparecem: $\\Delta T_K = \\Delta T_C$ e $\\dfrac{\\Delta T_C}{5} = \\dfrac{\\Delta T_F}{9}$.',
        introducao:
          '<p>A escala <strong>Celsius</strong> ($^\\circ\\text{C}$) divide o intervalo entre gelo fundente ($0\\,\\text{°C}$) e água fervente ($100\\,\\text{°C}$) em $100$ partes. A escala <strong>Fahrenheit</strong> ($^\\circ\\text{F}$) vai de $32\\,\\text{°F}$ a $212\\,\\text{°F}$ ($180$ divisões).</p>' +
          '<p>Já a escala <strong>Kelvin</strong> ($\\text{K}$), oficial no SI, é uma escala <em>absoluta</em>: seu zero ($0\\,\\text{K} = -273{,}15\\,\\text{°C}$) corresponde ao menor limite teórico de energia térmica clássica. Como tem $100$ divisões entre fusão ($273{,}15\\,\\text{K}$) e ebulição ($373{,}15\\,\\text{K}$), um intervalo de $1\\,\\text{K}$ é idêntico a $1\\,\\text{°C}$!</p>',
        ponteMatematica: [
          '<strong>Conversão direta:</strong> $T_F = 1{,}8\\,T_C + 32$ • $T_C = \\dfrac{T_F - 32}{1{,}8}$ • $T_K = T_C + 273{,}15$ (em provas rápidas costuma-se adotar $273$).',
          '<strong>Regra de ouro para ΔT:</strong> <em>nunca some $32$ ou $273$ em variações!</em> Subindo $10\\,\\text{°C}$, sobe exatamente $10\\,\\text{K}$ e $18\\,\\text{°F}$.'
        ],
        svg:
          '<svg viewBox="0 0 660 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparação lado a lado dos pontos fixos nas escalas Celsius, Fahrenheit e Kelvin">' +
            '<rect x="6" y="6" width="648" height="208" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<line x1="90" y1="54" x2="570" y2="54" stroke="#B91C1C" stroke-width="1.5" stroke-dasharray="5,4"/>' +
            '<text x="580" y="58" font-size="10.5" font-weight="800" fill="#B91C1C">Ebulição</text>' +
            '<line x1="90" y1="126" x2="570" y2="126" stroke="#243E6E" stroke-width="1.5" stroke-dasharray="5,4"/>' +
            '<text x="580" y="130" font-size="10.5" font-weight="800" fill="#243E6E">Fusão</text>' +
            '<line x1="90" y1="186" x2="570" y2="186" stroke="#334155" stroke-width="1.5" stroke-dasharray="5,4"/>' +
            '<text x="580" y="190" font-size="10.5" font-weight="800" fill="#334155">Zero abs.</text>' +
            '<rect x="148" y="34" width="22" height="156" rx="11" fill="#F1F5F9" stroke="#243E6E" stroke-width="2.2"/>' +
            '<text x="159" y="25" text-anchor="middle" font-size="12.5" font-weight="800" fill="#243E6E">°C</text>' +
            '<text x="136" y="58" text-anchor="end" font-size="11.5" font-weight="800" fill="#B91C1C">100</text>' +
            '<text x="136" y="130" text-anchor="end" font-size="11.5" font-weight="800" fill="#243E6E">0</text>' +
            '<text x="136" y="190" text-anchor="end" font-size="11" font-weight="700" fill="#64748B">−273</text>' +
            '<rect x="318" y="34" width="22" height="156" rx="11" fill="#F1F5F9" stroke="#D97706" stroke-width="2.2"/>' +
            '<text x="329" y="25" text-anchor="middle" font-size="12.5" font-weight="800" fill="#B45309">°F</text>' +
            '<text x="306" y="58" text-anchor="end" font-size="11.5" font-weight="800" fill="#B91C1C">212</text>' +
            '<text x="306" y="130" text-anchor="end" font-size="11.5" font-weight="800" fill="#243E6E">32</text>' +
            '<text x="306" y="190" text-anchor="end" font-size="11" font-weight="700" fill="#64748B">−460</text>' +
            '<rect x="488" y="34" width="22" height="156" rx="11" fill="#F1F5F9" stroke="#15803D" stroke-width="2.2"/>' +
            '<text x="499" y="25" text-anchor="middle" font-size="12.5" font-weight="800" fill="#15803D">K (SI)</text>' +
            '<text x="476" y="58" text-anchor="end" font-size="11.5" font-weight="800" fill="#B91C1C">373</text>' +
            '<text x="476" y="130" text-anchor="end" font-size="11.5" font-weight="800" fill="#243E6E">273</text>' +
            '<text x="476" y="190" text-anchor="end" font-size="11" font-weight="800" fill="#15803D">0</text>' +
            '<text x="330" y="208" text-anchor="middle" font-size="11.5" font-weight="800" fill="#243E6E">ΔT<tspan dy="2.4" font-size="74%">C</tspan><tspan dy="-2.4"> / 5 = ΔT</tspan><tspan dy="2.4" font-size="74%">F</tspan><tspan dy="-2.4"> / 9   •   ΔT</tspan><tspan dy="2.4" font-size="74%">K</tspan><tspan dy="-2.4"> = ΔT</tspan><tspan dy="2.4" font-size="74%">C</tspan><tspan dy="-2.4">   •   100 divisões = 180 divisões</tspan></text>' +
          '</svg>',
        legendaSvg: 'Os mesmos pontos físicos recebem rótulos distintos nas três escalas; apenas Kelvin parte do zero absoluto real (0 K).',
        deducao: {
          titulo: 'Dedução de T_C/5 = (T_F − 32)/9 e ΔT_C/5 = ΔT_F/9',
          condicao: 'Pontos fixos da água pura sob pressão de $1\\,\\text{atm}$.',
          passos: [
            { titulo: 'Igualar as frações de escala', eq: '\\frac{T_C - 0}{100 - 0} = \\frac{T_F - 32}{212 - 32} = \\frac{T_K - 273{,}15}{373{,}15 - 273{,}15}', explicacao: 'Denominadores: $100$, $180$ e $100$.' },
            { titulo: 'Simplificar dividindo todos os denominadores por 20', eq: '\\frac{T_C}{5} = \\frac{T_F - 32}{9} = \\frac{T_K - 273{,}15}{5}', explicacao: 'Fórmula universal de conversão direta entre as três escalas.' },
            { titulo: 'Subtrair dois instantes para obter variações', eq: '\\frac{\\Delta T_C}{5} = \\frac{\\Delta T_F}{9} = \\frac{\\Delta T_K}{5} \\implies \\Delta T_K = \\Delta T_C', explicacao: 'As constantes $-32$ e $-273{,}15$ se cancelam completamente na subtração!' }
          ]
        },
        historia:
          '<strong>Anders Celsius</strong> propôs em 1742 sua escala centígrada (inicialmente invertida, depois ajustada por Lineu). <strong>Lord Kelvin</strong> (William Thomson) propôs em 1848 uma escala termodinâmica absoluta baseada no ciclo de Carnot, independente de qualquer fluido termométrico.',
        errosComuns: [
          'Escrever “$^\\circ\\text{K}$” (o kelvin <strong>não</strong> leva símbolo de grau!).',
          'Somar $32$ ou $273$ ao converter uma <strong>variação</strong> $\\Delta T$.'
        ]
      },
      {
        id: 't4',
        kicker: 'Tópico 4 de 4 • Transferência de Calor',
        tituloCurto: 'Condução, Convecção & Irradiação',
        titulo: 'Propagação de Calor: Lei de Fourier, Convecção & Irradiação',
        resumoExpandido:
          'O calor flui por três mecanismos: <strong>condução</strong> (contato direto/rede cristalina, regida pela Lei de Fourier $\\Phi = \\dfrac{k A \\Delta T}{L}$), <strong>convecção</strong> (movimento de fluidos por diferença de densidade) e <strong>irradiação</strong> (ondas eletromagnéticas, única que atravessa o vácuo).',
        introducao:
          '<p>Em engenharia térmica, isolar bem uma câmara fria, resfriar um processador ou projetar uma garrafa térmica exige saber <em>por qual caminho</em> o calor está escapando.</p>' +
          '<p>Na <strong>condução em regime estacionário</strong> através de uma parede plana de espessura $L$ e área $A$, a taxa de calor $\\Phi = Q/\\Delta t$ (em watts!) cresce com a condutividade térmica $k$ do material, com a área $A$ e com a diferença de temperatura $\\Delta T$, mas diminui com a espessura $L$.</p>',
        ponteMatematica: [
          '<strong>Analogia elétrica (Resistência Térmica):</strong> definindo $R_{\\text{t}} = \\dfrac{L}{k A}$, a Lei de Fourier vira $\\Phi = \\dfrac{\\Delta T}{R_{\\text{t}}}$ — idêntica à Lei de Ohm $i = U/R$!',
          '<strong>Unidade de $k$:</strong> $[k] = \\dfrac{\\text{W}}{\\text{m}\\cdot\\text{K}}$. Materiais condutores (Cobre $\\approx 400$, Alumínio $\\approx 205$) têm $k$ milhares de vezes maior que isolantes (Isopor $\\approx 0{,}035$, Ar parado $\\approx 0{,}026$).'
        ],
        svg:
          '<svg viewBox="0 0 660 218" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Três mecanismos de propagação de calor: condução, convecção e irradiação">' +
            '<rect x="6" y="6" width="648" height="206" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<defs><linearGradient id="sm9grad" x1="0" x2="1"><stop offset="0%" stop-color="#EF4444"/><stop offset="100%" stop-color="#3B82F6"/></linearGradient></defs>' +
            '<rect x="24" y="34" width="194" height="156" rx="10" fill="#FEF2F2" stroke="#FECACA" stroke-width="1.6"/>' +
            '<text x="121" y="56" text-anchor="middle" font-size="12" font-weight="800" fill="#B91C1C">1. Condução (Fourier)</text>' +
            '<rect x="50" y="76" width="142" height="58" rx="6" fill="url(#sm9grad)" stroke="#334155" stroke-width="1.8"/>' +
            '<line x1="68" y1="105" x2="168" y2="105" stroke="#FFFFFF" stroke-width="3.5"/><polygon points="178,105 164,97 164,113" fill="#FFFFFF"/>' +
            '<text x="121" y="158" text-anchor="middle" font-size="10.8" font-weight="800" fill="#7F1D1D">Φ = k · A · ΔT / L</text>' +
            '<text x="121" y="176" text-anchor="middle" font-size="9.5" fill="#475569">ex.: barras e paredes sólidas</text>' +
            '<rect x="233" y="34" width="194" height="156" rx="10" fill="#FFFBEB" stroke="#FDE68A" stroke-width="1.6"/>' +
            '<text x="330" y="56" text-anchor="middle" font-size="12" font-weight="800" fill="#B45309">2. Convecção</text>' +
            '<path d="M292,134 C292,78 368,78 368,134 C368,148 292,148 292,134" fill="none" stroke="#D97706" stroke-width="3.2" stroke-dasharray="8,5"/>' +
            '<polygon points="368,112 361,100 375,100" fill="#243E6E"/>' +
            '<polygon points="292,98 285,110 299,110" fill="#B91C1C"/>' +
            '<text x="330" y="160" text-anchor="middle" font-size="10.2" font-weight="800" fill="#92400E">quente sobe • frio desce</text>' +
            '<text x="330" y="176" text-anchor="middle" font-size="9.5" fill="#475569">ex.: brisa e ar-condicionado</text>' +
            '<rect x="442" y="34" width="194" height="156" rx="10" fill="#EEF2F9" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<text x="539" y="56" text-anchor="middle" font-size="12" font-weight="800" fill="#243E6E">3. Irradiação</text>' +
            '<circle cx="482" cy="108" r="18" fill="#F59E0B" stroke="#B45309" stroke-width="2"/>' +
            '<path d="M506,96 Q522,88 538,96 T570,96 T602,96" fill="none" stroke="#B91C1C" stroke-width="2.6"/>' +
            '<path d="M506,120 Q522,112 538,120 T570,120 T602,120" fill="none" stroke="#B91C1C" stroke-width="2.6"/>' +
            '<text x="539" y="160" text-anchor="middle" font-size="10.2" font-weight="800" fill="#243E6E">ondas eletromagnéticas</text>' +
            '<text x="539" y="176" text-anchor="middle" font-size="9.5" fill="#475569">única que atua no vácuo!</text>' +
          '</svg>',
        legendaSvg: 'Os três modos de transferência de calor atuam muitas vezes simultaneamente — como na garrafa térmica e na atmosfera terrestre.',
        deducao: {
          titulo: 'Lei de Fourier e Associação em Série de Paredes',
          condicao: 'Regime estacionário (temperatura não muda com o tempo em cada ponto) e fluxo unidimensional.',
          passos: [
            { titulo: 'Fluxo através de uma única camada', eq: '\\Phi = \\frac{Q}{\\Delta t} = \\frac{k A (T_1 - T_2)}{L} = \\frac{\\Delta T}{R_{\\text{t}}}', explicacao: 'A resistência térmica da camada é $R_{\\text{t}} = L / (kA)$.' },
            { titulo: 'Duas paredes em série (mesmo fluxo Φ)', eq: '\\Phi = \\frac{T_1 - T_j}{R_1} = \\frac{T_j - T_2}{R_2} = \\frac{T_1 - T_2}{R_1 + R_2}', explicacao: 'Em regime estacionário, o calor que atravessa a parede 1 é obrigado a atravessar a parede 2!' }
          ]
        },
        aplicacoes: [
          { titulo: 'Garrafa Térmica (Dewar)', texto: 'Combina vácuo (elimina convecção), paredes espelhadas (reduz irradiação) e tampa isolante (reduz condução).' },
          { titulo: 'Isolamento Predial & Refrigeração', texto: 'Camadas finas de espuma de poliuretano ou lã de rocha economizam megawatts em climatização industrial.' }
        ],
        errosComuns: [
          'Esquecer de converter espessura $L$ de $\\text{cm}$ ou $\\text{mm}$ para $\\text{m}$ antes de aplicar a Lei de Fourier.',
          'Achar que “isolante produz calor” — um cobertor ou jaqueta apenas <strong>reduz o fluxo $\\Phi$</strong> de saída do calor do corpo!'
        ]
      }
    ],
    paraIrAlem: {
      "titulo": "Para ir Além — Circuitos Térmicos, Convecção & Radiação de Corpo Negro",
      "subtitulo": "Por que paredes multicamada funcionam como resistores em série — e por que a radiação dispara com T⁴.",
      "ondeQuebra": {
        "resumo": "A lei de Fourier $q = kA\\Delta T/L$ descreve condução em regime permanente numa placa homogênea. No mundo real, o calor atravessa camadas em série/paralelo com <strong>convecção</strong> e <strong>radiação não linear</strong>:",
        "eq": "$$R_{\\text{cond}} = \\frac{L}{kA} \\qquad q_{\\text{rad}} = \\varepsilon\\,\\sigma\\,A\\,(T^4 - T_{\\text{amb}}^4)$$",
        "pontos": [
          "<strong>Analogia elétrica:</strong> isolantes em série somam resistências térmicas ($\\sum R_i$); já pontes térmicas (parafusos metálicos atravessando a parede!) funcionam como curto-circuitos em paralelo!",
          "<strong>Camada-limite convectiva:</strong> o coeficiente $h$ depende fortemente se há vento (convecção forçada) ou apenas ar parado (convecção natural).",
          "<strong>Transiente (não permanente):</strong> ao ligar um forno, $T(x,t)$ obedece à equação do calor (EDP de difusão) antes de atingir regime permanente."
        ]
      },
      "conexoes": [
        {
          "disciplina": "Transferência de Calor",
          "texto": "Condução transiente, aletas de resfriamento (dissipadores de CPU), trocadores de calor e emissividade espectral."
        },
        {
          "disciplina": "Engenharia Civil & Arquitetura",
          "texto": "Conforto térmico predial, janelas duplas com argônio, pontes térmicas e norma NBR 15220."
        },
        {
          "disciplina": "Eletrônica & Potência",
          "texto": "Orçamento térmico de LEDs, CPUs e baterias — cada $10^\\circ\\mathrm{C}$ extra acima do limite reduz drasticamente a vida útil."
        }
      ],
      "desafio": {
        "titulo": "O mito do “ar é mau condutor, então parede oca isola sempre”",
        "enunciado": "Um projetista trocou o enchimento de lã de vidro ($k = 0{,}04\\,\\mathrm{W/m\\cdot K}$) de uma parede dupla por um <em>vão de ar vazio</em> ($k_{\\text{ar}} = 0{,}026\\,\\mathrm{W/m\\cdot K}$!), achando que isolaria melhor. <strong>Por que na prática o isolamento PIOROU</strong> — e qual o papel exato das fibras da lã de vidro?",
        "criterios": [
          "Reconhecer que embora $k_{\\text{ar}}$ parado seja menor, um vão largo permite <strong>convecção natural</strong> e <strong>radiação</strong> entre as faces!",
          "Explicar que a lã de vidro/isopor aprisiona o ar em microcélulas minúsculas, impedindo a circulação convectiva e bloqueando a radiação.",
          "Citar a solução em garrafas térmicas (vácuo mata condução+convecção; espelho prateado mata radiação!)."
        ],
        "promptGuru": "Estou no desafio aberto 'Para ir Além' de Propagação de Calor (M9 - CFIS II): por que uma parede com vão de ar vazio isola pior do que preenchida com lã de vidro se o k do ar parado é menor? Me guie com perguntas socráticas!"
      },
      "leiturasEProjetos": [
        {
          "tipo": "Leitura",
          "titulo": "Incropera & DeWitt — Fundamentos de Transferência de Calor",
          "texto": "A bíblia de Engenharia para resistências térmicas, aletas, convecção e radiação."
        },
        {
          "tipo": "Leitura",
          "titulo": "Nussenzveig Vol. 2 — Cap. 7–8",
          "texto": "Ponte clara entre termometria, calor e difusão térmica."
        },
        {
          "tipo": "Projeto",
          "titulo": "Curva de resfriamento de Newton no Lab de Dados",
          "texto": "Meça a temperatura de uma xícara de água quente ao longo do tempo, linearize $\\ln(T - T_{\\text{amb}})$ vs. $t$ e obtenha a constante de resfriamento!",
          "href": "lab-dados.html",
          "linkLabel": "Abrir Lab de Dados →"
        }
      ]
    },


    referencias: [
      { autor: 'SAGGIORO, B. Z.', obra: 'Física Geral II. 1. ed. Araras: FHO/CEMAD, 2019.', onde: 'Capítulo 8 — Física Térmica (termometria, escalas e propagação de calor).' },
      { autor: 'MACETI, H.', obra: 'Física Aplicada à Engenharia II (BAE165). 1. ed. Araras: FHO/CEMAD, 2024/2025.', onde: 'Aula 6 — Seções 6.1–6.3 (temperatura, calor e propagação) e 6.6 (Lei Zero da Termodinâmica).' },
      { autor: 'HALLIDAY, D.; RESNICK, R.; WALKER, J.', obra: 'Fundamentos de Física: Gravitação, Ondas e Termodinâmica. Vol. 2. LTC.', onde: 'Capítulo 18 — Temperatura, Calor e a Primeira Lei da Termodinâmica.' },
      { autor: 'INCROPERA, F. P. et al.', obra: 'Fundamentos de Transferência de Calor e de Massa. LTC.', onde: 'Capítulo 1 — Introdução à Condução (Lei de Fourier), Convecção e Radiação.' }
    ]
  };
})();
