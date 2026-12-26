/* =========================================================================
   CFIS II — Módulo M4 • Leis de Kepler, Gravitação Universal & Órbitas
   Questões baseadas em SAGGIORO (Física Geral II, Cap. 5)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.M4_QUESTOES = {
    professor: [
      {
        id: 'm4p1',
        origem: 'Professor • Saggioro Cap. 5 (3ª Lei de Kepler)',
        enunciado: 'Um planeta hipotético orbita o Sol com raio médio igual a $4\\,\\text{UA}$ (quatro vezes o raio médio da órbita da Terra). Considerando o período orbital da Terra $T_T = 1\\,\\text{ano}$, determine o período de translação desse planeta.',
        gab: '$8\\,\\text{anos}$',
        res: 'Pela 3ª Lei de Kepler, $\\dfrac{T^2}{r^3} = \\dfrac{T_T^2}{r_T^3}$. Como $r/r_T = 4$: $T^2 = 1^2 \\times 4^3 = 64 \\implies T = \\sqrt{64} = 8\\,\\text{anos}$.'
      },
      {
        id: 'm4p2',
        origem: 'Professor • Saggioro Cap. 5 (Gravitação Universal)',
        enunciado: 'Duas esferas metálicas idênticas de massa $m = 2{,}0\\,\\text{kg}$ cada estão separadas por uma distância de $0{,}50\\,\\text{m}$ entre seus centros. Determine o módulo da força gravitacional entre elas (adote $G = 6{,}67\\times 10^{-11}\\,\\text{N}\\cdot\\text{m}^2/\\text{kg}^2$).',
        gab: '$1{,}07\\times 10^{-9}\\,\\text{N}$',
        res: '$F = G\\dfrac{m_1 m_2}{r^2} = \\dfrac{6{,}67\\times 10^{-11} \\times 2{,}0 \\times 2{,}0}{(0{,}50)^2} = \\dfrac{2{,}668\\times 10^{-10}}{0{,}25} \\approx 1{,}07\\times 10^{-9}\\,\\text{N}$. Note como a gravitação entre objetos cotidianos é minúscula.'
      },
      {
        id: 'm4p3',
        origem: 'Professor • Saggioro Cap. 5 (Gravidade com a Altitude)',
        enunciado: 'Sabendo que a aceleração da gravidade na superfície da Terra vale $g_0 = 9{,}8\\,\\text{m/s}^2$, calcule o valor de $g$ a uma altitude igual ao raio da Terra ($h = R_T$).',
        gab: '$2{,}45\\,\\text{m/s}^2$ ($g_0/4$)',
        res: '$g(h) = \\dfrac{GM}{(R_T + h)^2}$. Para $h = R_T$, temos $r = 2R_T$, logo $g(R_T) = \\dfrac{GM}{(2R_T)^2} = \\dfrac{g_0}{4} = \\dfrac{9{,}8}{4} = 2{,}45\\,\\text{m/s}^2$.'
      },
      {
        id: 'm4p4',
        origem: 'Professor • Saggioro Cap. 5 (Velocidade Orbital — ISS)',
        enunciado: 'A Estação Espacial Internacional (ISS) descreve uma órbita aproximadamente circular a $400\\,\\text{km}$ de altitude. Dados $GM_T = 3{,}986\\times 10^{14}\\,\\text{m}^3/\\text{s}^2$ e $R_T = 6.371\\,\\text{km}$, determine sua velocidade orbital e seu período aproximado.',
        gab: '$v \\approx 7{,}67\\,\\text{km/s}$ • $T \\approx 92{,}6\\,\\text{min}$',
        res: '$r = 6.371 + 400 = 6.771\\,\\text{km} = 6{,}771\\times 10^6\\,\\text{m}$.<br>$v = \\sqrt{\\dfrac{GM_T}{r}} = \\sqrt{\\dfrac{3{,}986\\times 10^{14}}{6{,}771\\times 10^6}} \\approx 7.673\\,\\text{m/s} \\approx 7{,}67\\,\\text{km/s}$.<br>$T = \\dfrac{2\\pi r}{v} = \\dfrac{2\\pi \\times 6{,}771\\times 10^6}{7.673} \\approx 5.545\\,\\text{s} \\approx 92{,}4\\,\\text{min}$ (quase 16 voltas por dia!).'
      },
      {
        id: 'm4p5',
        origem: 'Professor • Saggioro Cap. 5 (Órbita Geoestacionária)',
        enunciado: 'Um satélite de telecomunicações deve permanecer fixo sobre o mesmo ponto do equador terrestre ($T = 86.164\\,\\text{s}$, dia sideral). Usando $GM_T = 3{,}986\\times 10^{14}\\,\\text{m}^3/\\text{s}^2$ e $R_T = 6.371\\,\\text{km}$, deduza o raio orbital $r$ e a altitude $h$ necessária.',
        gab: '$r \\approx 42.164\\,\\text{km}$ • $h \\approx 35.793\\,\\text{km}$',
        res: 'Igualando $F_g = F_{cp}$: $T^2 = \\dfrac{4\\pi^2 r^3}{GM_T} \\implies r = \\left(\\dfrac{GM_T T^2}{4\\pi^2}\\right)^{1/3} = \\left(\\dfrac{3{,}986\\times 10^{14} \\times 86.164^2}{39{,}478}\\right)^{1/3} \\approx 4{,}216\\times 10^7\\,\\text{m} = 42.164\\,\\text{km}$.<br>Altitude: $h = r - R_T = 42.164 - 6.371 \\approx 35.793\\,\\text{km}$.'
      }
    ],

    aluno: [
      {
        id: 'm4a1',
        origem: 'Aluno • Saggioro Cap. 5 (Lei das Áreas)',
        enunciado: 'Um cometa percorre uma órbita elíptica ao redor do Sol. Em seu periélio ($r_p = 0{,}5\\,\\text{UA}$) sua velocidade vale $v_p = 60\\,\\text{km/s}$. Qual é a sua velocidade no afélio ($r_a = 3{,}0\\,\\text{UA}$)?',
        gab: 'R.: $10\\,\\text{km/s}$',
        res: 'Pela 2ª Lei de Kepler (conservação do momento angular nos extremos), $r_p v_p = r_a v_a \\implies v_a = \\dfrac{0{,}5 \\times 60}{3{,}0} = 10\\,\\text{km/s}$.'
      },
      {
        id: 'm4a2',
        origem: 'Aluno • Saggioro Cap. 5 (Variação com a Distância)',
        enunciado: 'A força de atração gravitacional entre duas estrelas vale $F_0$ quando separadas por uma distância $d$. Se ambas as massas dobrarem e a distância triplicar, qual será a nova força em função de $F_0$?',
        gab: 'R.: $\\frac{4}{9}F_0$',
        res: '$F\' = G\\dfrac{(2M)(2m)}{(3d)^2} = \\dfrac{4}{9}G\\dfrac{Mm}{d^2} = \\dfrac{4}{9}F_0$.'
      },
      {
        id: 'm4a3',
        origem: 'Aluno • Saggioro Cap. 5 (3ª Lei de Kepler — Luas de Júpiter)',
        enunciado: 'As luas galileanas Io e Europa orbitam Júpiter. Io tem período $T_1 = 1{,}77\\,\\text{dias}$ e raio médio $r_1 = 422\\times 10^3\\,\\text{km}$. Se Europa tem raio médio $r_2 = 671\\times 10^3\\,\\text{km}$, estime seu período orbital.',
        gab: 'R.: $\\approx 3{,}55\\,\\text{dias}$',
        res: '$T_2 = T_1\\left(\\dfrac{r_2}{r_1}\\right)^{3/2} = 1{,}77 \\times \\left(\\dfrac{671}{422}\\right)^{3/2} = 1{,}77 \\times (1{,}59)^{1{,}5} \\approx 1{,}77 \\times 2{,}005 \\approx 3{,}55\\,\\text{dias}$ (ressonância 2:1!).'
      },
      {
        id: 'm4a4',
        origem: 'Aluno • Saggioro Cap. 5 (Gravidade em Marte)',
        enunciado: 'Marte tem massa $M_M \\approx 0{,}107\\,M_T$ e raio $R_M \\approx 0{,}532\\,R_T$. Sabendo que $g_T = 9{,}81\\,\\text{m/s}^2$, calcule a aceleração da gravidade na superfície marciana.',
        gab: 'R.: $\\approx 3{,}71\\,\\text{m/s}^2$',
        res: '$\\dfrac{g_M}{g_T} = \\dfrac{M_M/M_T}{(R_M/R_T)^2} = \\dfrac{0{,}107}{(0{,}532)^2} \\approx \\dfrac{0{,}107}{0{,}283} \\approx 0{,}378 \\implies g_M \\approx 0{,}378 \\times 9{,}81 \\approx 3{,}71\\,\\text{m/s}^2$.'
      },
      {
        id: 'm4a5',
        origem: 'Aluno • Saggioro Cap. 5 (Massa da Terra via Lua)',
        enunciado: 'A Lua orbita a Terra a uma distância média $r = 3{,}84\\times 10^8\\,\\text{m}$ com período $T = 27{,}3\\,\\text{dias}$ ($2{,}36\\times 10^6\\,\\text{s}$). Estime a massa da Terra $M_T$ ($G = 6{,}67\\times 10^{-11}$ SI).',
        gab: 'R.: $\\approx 6{,}0\\times 10^{24}\\,\\text{kg}$',
        res: '$M_T = \\dfrac{4\\pi^2 r^3}{GT^2} = \\dfrac{39{,}48 \\times (3{,}84\\times 10^8)^3}{6{,}67\\times 10^{-11} \\times (2{,}36\\times 10^6)^2} \\approx \\dfrac{2{,}235\\times 10^{27}}{3{,}715\\times 10^{2}} \\approx 6{,}0\\times 10^{24}\\,\\text{kg}$.'
      },
      {
        id: 'm4a6',
        origem: 'Aluno • Saggioro Cap. 5 (Satélite GPS)',
        enunciado: 'Os satélites do sistema GPS orbitam a $h = 20.200\\,\\text{km}$ de altitude ($r = 26.571\\,\\text{km}$). Calcule a razão $v_{\\text{GPS}}/v_{\\text{ISS}}$ sabendo que a ISS orbita a $r_{\\text{ISS}} = 6.771\\,\\text{km}$.',
        gab: 'R.: $\\approx 0{,}505$ (metade da velocidade da ISS)',
        res: 'Como $v \\propto 1/\\sqrt{r}$, $\\dfrac{v_{\\text{GPS}}}{v_{\\text{ISS}}} = \\sqrt{\\dfrac{6.771}{26.571}} = \\sqrt{0{,}2548} \\approx 0{,}505$. O GPS é ~4 vezes mais distante e ~2 vezes mais lento!'
      }
    ],

    situacoesProblema: [
      {
        id: 'm4sp1',
        tag: 'SP1 • Telecomunicações & Engenharia Espacial',
        titulo: 'Por que a Antena Parabólica Não Precisa Girar para Seguir a TV?',
        bloom: 'Modelagem & Decisão de Projeto',
        texto: 'Uma operadora precisa decidir entre lançar uma constelação de satélites em órbita baixa (LEO, $h = 550\\,\\text{km}$, como a Starlink) ou um único satélite geoestacionário (GEO, $h = 35.786\\,\\text{km}$) para fornecer internet em uma cidade rural. Calcule a velocidade orbital, o período e o tempo mínimo de ida e volta de um sinal de rádio ($c = 3{,}0\\times 10^8\\,\\text{m/s}$, latência RTT $= 2h/c$) para cada opção ($GM_T = 3{,}986\\times 10^{14}\\,\\text{m}^3/\\text{s}^2$, $R_T = 6.371\\,\\text{km}$).',
        parecer: '<strong>LEO ($h = 550\\,\\text{km}$, $r = 6.921\\,\\text{km}$):</strong> $v = \\sqrt{GM_T/r} \\approx 7{,}59\\,\\text{km/s}$, $T \\approx 95{,}6\\,\\text{min}$, latência RTT $= \\frac{2\\times 550\\times 10^3}{3\\times 10^8} \\approx \\mathbf{3{,}7\\,\\text{ms}}$. Como o satélite cruza o céu rapidamente, a antena precisa rastreá-lo e é necessária uma constelação com milhares de satélites.<br><strong>GEO ($h = 35.786\\,\\text{km}$, $r = 42.157\\,\\text{km}$):</strong> $v \\approx 3{,}07\\,\\text{km/s}$, $T \\approx 23\\,\\text{h}\\,56\\,\\text{min}$ (fixo no céu!), latência RTT $= \\frac{2\\times 35.786\\times 10^3}{3\\times 10^8} \\approx \\mathbf{238{,}6\\,\\text{ms}}$ (~0,24 s — perceptível em chamadas de voz!).<br><strong>Decisão:</strong> TV/rádio (baixo custo de antena fixa, sem exigir baixa latência) prefere <strong>GEO</strong>; internet de baixa latência (jogos, vídeo em tempo real) exige <strong>LEO</strong>.'
      },
      {
        id: 'm4sp2',
        tag: 'SP2 • Gravimetria & Engenharia Civil',
        titulo: 'Imponderabilidade na ISS: Mito da “Gravidade Zero”',
        bloom: 'Argumentação Científica',
        texto: 'Um vídeo viral afirma que astronautas flutuam na Estação Espacial Internacional ($h = 408\\,\\text{km}$) porque “lá fora não existe gravidade da Terra”. Calcule o valor real de $g(408\\,\\text{km})$ e compare-o percentualmente com $g_0 = 9{,}82\\,\\text{m/s}^2$ na superfície ($R_T = 6.371\\,\\text{km}$). Em seguida, explique fisicamente por que os astronautas flutuam mesmo assim.',
        parecer: '<strong>Cálculo de $g(408\\,\\text{km})$:</strong> $r = 6.371 + 408 = 6.779\\,\\text{km}$.<br>$\\dfrac{g(h)}{g_0} = \\left(\\dfrac{6.371}{6.779}\\right)^2 = (0{,}9398)^2 \\approx \\mathbf{0{,}883}$ ($88{,}3\\%$ de $g_0$!), ou seja, $g \\approx \\mathbf{8{,}67\\,\\text{m/s}^2}$.<br><strong>Por que flutuam?</strong> Não há “gravidade zero”! A ISS e os astronautas estão em <strong>queda livre contínua</strong> ao redor da Terra: a força gravitacional atua como força centrípeta ($F_g = mv^2/r$), curvando a trajetória no mesmo ritmo em que a superfície curva abaixo deles. Como o piso da estação cai com a mesma aceleração $g$ que o astronauta, a força normal é nula ($N = 0$), criando a sensação de imponderabilidade.'
      }
    ],

    banco: [
      // 11 BÁSICOS
      { id: 'm4b1', nivel: 'basico', q: 'De acordo com a 1ª Lei de Kepler, qual é a forma da órbita de cada planeta e onde se localiza o Sol?', gab: 'Elipse, em um dos focos', res: 'Os planetas descrevem trajetórias elípticas ao redor do Sol, que ocupa um dos dois focos da elipse.' },
      { id: 'm4b2', nivel: 'basico', q: 'Em que ponto da órbita elíptica um planeta atinge sua maior velocidade escalar?', gab: 'No periélio', res: 'Pela 2ª Lei de Kepler (áreas iguais em tempos iguais), quanto menor a distância ao Sol (periélio), maior a velocidade.' },
      { id: 'm4b3', nivel: 'basico', q: 'Na expressão da 3ª Lei de Kepler ($T^2 / r^3 = K$), o que significa a constante $K$ depender apenas do corpo central?', gab: 'Todos os planetas do mesmo sistema compartilham o mesmo $K$', res: 'Como $K = \\frac{4\\pi^2}{GM}$, $K$ independe da massa do planeta ou satélite orbitante.' },
      { id: 'm4b4', nivel: 'basico', q: 'Se a distância entre duas massas pontuais for duplicada, a força gravitacional entre elas fica multiplicada por:', gab: '$\\frac{1}{4}$', res: 'A força gravitacional varia com $1/r^2$: $(1/2)^2 = 1/4$.' },
      { id: 'm4b5', nivel: 'basico', q: 'Qual é a unidade da constante universal da gravitação $G$ no SI?', gab: '$\\text{N}\\cdot\\text{m}^2/\\text{kg}^2$', res: 'Isolando $G = \\frac{F r^2}{M m}$, obtemos $\\text{N}\\cdot\\text{m}^2/\\text{kg}^2$.' },
      { id: 'm4b6', nivel: 'basico', q: 'Se uma das duas massas que se atraem gravitacionalmente triplicar (distância fixa), a força fica:', gab: '3 vezes maior', res: 'A força é diretamente proporcional ao produto $M\\cdot m$.' },
      { id: 'm4b7', nivel: 'basico', q: 'A aceleração da gravidade $g$ na superfície de um planeta depende da massa do objeto que cai?', gab: 'Não', res: 'Em $g = GM/R^2$, a massa $m$ do corpo de prova cancela em $mg = GMm/R^2$.' },
      { id: 'm4b8', nivel: 'basico', q: 'Um satélite em órbita circular ao redor da Terra mantém qual grandeza vetorial constante em módulo?', gab: 'Velocidade orbital $v$ (e aceleração centrípeta $g$)', res: 'No MCU, o módulo de $\\vec{v}$ e de $\\vec{a}_{cp}$ permanecem constantes, embora suas direções girem continuamente.' },
      { id: 'm4b9', nivel: 'basico', q: 'Qual deve ser o período aproximado de um satélite geoestacionário?', gab: '$\\approx 24\\,\\text{h}$ (dia sideral: $23\\text{ h }56\\text{ min}$)', res: 'Ele deve girar com a mesma velocidade angular de rotação da Terra, sobre o plano do equador.' },
      { id: 'm4b10', nivel: 'basico', q: 'O que acontece com o raio orbital de um planeta se o período $T$ aumentar?', gab: 'O raio orbital $r$ também aumenta', res: 'Como $T^2 \\propto r^3$, planetas mais distantes do Sol levam mais tempo para completar uma volta.' },
      { id: 'm4b11', nivel: 'basico', q: 'Na expressão $v = \\sqrt{GM/r}$, dobrar a massa $m$ de um satélite altera sua velocidade orbital circular?', gab: 'Não', res: 'A massa $m$ do satélite cancela ao igualar $F_g = F_{cp}$; a velocidade depende apenas de $M$ (planeta) e $r$.' },

      // 6 INTERMEDIÁRIOS
      { id: 'm4b12', nivel: 'intermediario', q: 'Um asteroide tem semieixo maior $r = 9\\,\\text{UA}$. Qual é o seu período orbital em anos terrestres?', gab: '$27\\,\\text{anos}$', res: '$T = r^{3/2} = 9^{3/2} = (\\sqrt{9})^3 = 3^3 = 27\\,\\text{anos}$.' },
      { id: 'm4b13', nivel: 'intermediario', q: 'Um corpo pesa $900\\,\\text{N}$ na superfície da Terra ($R_T$). Qual será seu peso a uma altitude $h = 2R_T$?', gab: '$100\\,\\text{N}$', res: '$r = R_T + 2R_T = 3R_T \\implies P\' = \\dfrac{P_0}{3^2} = \\dfrac{900}{9} = 100\\,\\text{N}$.' },
      { id: 'm4b14', nivel: 'intermediario', q: 'Um planeta tem o dobro da massa da Terra e o dobro do raio da Terra. Qual é sua gravidade superficial em função de $g_T$?', gab: '$\\frac{1}{2}g_T$', res: '$g = \\dfrac{G(2M)}{(2R)^2} = \\dfrac{2}{4}g_T = 0{,}5\\,g_T$.' },
      { id: 'm4b15', nivel: 'intermediario', q: 'Dois satélites orbitam a Terra em órbitas circulares com $r_2 = 4r_1$. Determine a razão $v_2 / v_1$ entre suas velocidades orbitais.', gab: '$\\frac{1}{2}$', res: '$\\dfrac{v_2}{v_1} = \\sqrt{\\dfrac{r_1}{r_2}} = \\sqrt{\\dfrac{1}{4}} = \\dfrac{1}{2}$.' },
      { id: 'm4b16', nivel: 'intermediario', q: 'Em uma órbita elíptica, a área varrida pelo raio vetor entre $t = 0$ e $t = 20\\,\\text{dias}$ é $A_1$. Qual é a área varrida entre $t = 100$ e $t = 130\\,\\text{dias}$?', gab: '$1{,}5\\,A_1$', res: 'Pela 2ª Lei de Kepler, $A/\\Delta t = \\text{constante}$. Como $\\Delta t_2 = 30 = 1{,}5 \\times 20$, temos $A_2 = 1{,}5\\,A_1$.' },
      { id: 'm4b17', nivel: 'intermediario', q: 'Um planeta orbita uma estrela a $r_p = 1{,}0\\,\\text{UA}$ no periélio e $r_a = 4{,}0\\,\\text{UA}$ no afélio. Qual é a razão $v_p / v_a$?', gab: '$4$', res: 'Como $r_p v_p = r_a v_a$, temos $v_p/v_a = r_a/r_p = 4{,}0 / 1{,}0 = 4$.' },

      // 4 DESAFIADORES
      { id: 'm4b18', nivel: 'desafiador', q: 'Qual é a densidade média $\\rho$ de um planeta esférico em função de seu raio $R$, da gravidade superficial $g$ e de $G$?', gab: '$\\rho = \\dfrac{3g}{4\\pi G R}$', res: 'De $g = GM/R^2$ temos $M = gR^2/G$. Dividindo pelo volume da esfera $V = \\frac{4}{3}\\pi R^3$: $\\rho = \\dfrac{gR^2/G}{\\frac{4}{3}\\pi R^3} = \\dfrac{3g}{4\\pi G R}$.' },
      { id: 'm4b19', nivel: 'desafiador', q: 'Um satélite rasante orbita logo acima da superfície de um planeta esférico de densidade uniforme $\\rho$. Mostre que seu período $T$ independe do raio do planeta e calcule $T$ em termos de $\\rho$ e $G$.', gab: '$T = \\sqrt{\\dfrac{3\\pi}{G\\rho}}$', res: '$T^2 = \\dfrac{4\\pi^2 R^3}{GM}$. Substituindo $M = \\frac{4}{3}\\pi R^3 \\rho$: $T^2 = \\dfrac{4\\pi^2 R^3}{G\\cdot \\frac{4}{3}\\pi R^3\\rho} = \\dfrac{3\\pi}{G\\rho} \\implies T = \\sqrt{\\dfrac{3\\pi}{G\\rho}}$.' },
      { id: 'm4b20', nivel: 'desafiador', q: 'A que altitude $h$ acima da superfície da Terra (em função de $R_T$) a aceleração da gravidade cai para $1\\%$ do seu valor na superfície?', gab: '$h = 9R_T$', res: '$\\dfrac{g(h)}{g_0} = \\left(\\dfrac{R_T}{R_T + h}\\right)^2 = 0{,}01 \\implies \\dfrac{R_T}{R_T+h} = 0{,}1 \\implies R_T + h = 10R_T \\implies h = 9R_T$.' },
      { id: 'm4b21', nivel: 'desafiador', q: 'Em uma órbita elíptica de semieixo maior $a$ e excentricidade $e$, mostre que a razão entre a velocidade máxima (periélio) e a mínima (afélio) vale $\\dfrac{1+e}{1-e}$.', gab: '$\\dfrac{v_p}{v_a} = \\dfrac{1+e}{1-e}$', res: 'Na elipse, $r_p = a(1-e)$ e $r_a = a(1+e)$. Pela 2ª Lei de Kepler ($r_p v_p = r_a v_a$), $\\dfrac{v_p}{v_a} = \\dfrac{r_a}{r_p} = \\dfrac{a(1+e)}{a(1-e)} = \\dfrac{1+e}{1-e}$.' }
    ]
  };
})();
