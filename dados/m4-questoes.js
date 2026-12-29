/* =========================================================================
   CFIS II — Módulo M4 • Leis de Kepler, Gravitação Universal & Órbitas
   Questões baseadas em SAGGIORO (Física Geral II, Cap. 5)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.M4_QUESTOES = {
  "professor": [
    {
      "id": "m4p1",
      "origem": "Professor • Saggioro Cap. 5 (3ª Lei de Kepler)",
      "enunciado": "Um planeta hipotético orbita o Sol com raio médio igual a $4\\,\\text{UA}$ (quatro vezes o raio médio da órbita da Terra). Considerando o período orbital da Terra $T_T = 1\\,\\text{ano}$, determine o período de translação desse planeta.",
      "gab": "$8\\,\\text{anos}$",
      "res": "Pela 3ª Lei de Kepler, $\\dfrac{T^2}{r^3} = \\dfrac{T_T^2}{r_T^3}$. Como $r/r_T = 4$: $T^2 = 1^2 \\times 4^3 = 64 \\implies T = \\sqrt{64} = 8\\,\\text{anos}$.",
      "diagrama": "<svg viewBox=\"0 0 360 110\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Órbita circular de satélite\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0F766E);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#CCFBF1);stroke:var(--primary,#0F766E);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0F766E);font:800 11.5px ui-monospace,monospace;}</style><circle cx=\"135\" cy=\"56\" r=\"40\" class=\"d-card\"/><circle cx=\"135\" cy=\"56\" r=\"18\" class=\"d-box\"/><text x=\"135\" y=\"60\" text-anchor=\"middle\" class=\"d-txt\">M</text><circle cx=\"175\" cy=\"56\" r=\"5\" fill=\"var(--amber,#D97706)\"/><text x=\"275\" y=\"50\" text-anchor=\"middle\" class=\"d-ptxt\">v_orb = √(GM/r)</text><text x=\"275\" y=\"70\" text-anchor=\"middle\" class=\"d-sub\">T_geo ≈ 24 h</text></svg>"
    },
    {
      "id": "m4p2",
      "origem": "Professor • Saggioro Cap. 5 (Gravitação Universal)",
      "enunciado": "Duas esferas metálicas idênticas de massa $m = 2{,}0\\,\\text{kg}$ cada estão separadas por uma distância de $0{,}50\\,\\text{m}$ entre seus centros. Determine o módulo da força gravitacional entre elas (adote $G = 6{,}67\\times 10^{-11}\\,\\text{N}\\cdot\\text{m}^2/\\text{kg}^2$).",
      "gab": "$1{,}07\\times 10^{-9}\\,\\text{N}$",
      "res": "$F = G\\dfrac{m_1 m_2}{r^2} = \\dfrac{6{,}67\\times 10^{-11} \\times 2{,}0 \\times 2{,}0}{(0{,}50)^2} = \\dfrac{2{,}668\\times 10^{-10}}{0{,}25} \\approx 1{,}07\\times 10^{-9}\\,\\text{N}$. Note como a gravitação entre objetos cotidianos é minúscula."
    },
    {
      "id": "m4p3",
      "origem": "Professor • Saggioro Cap. 5 (Gravidade com a Altitude)",
      "enunciado": "Sabendo que a aceleração da gravidade na superfície da Terra vale $g_0 = 9{,}8\\,\\text{m/s}^2$, calcule o valor de $g$ a uma altitude igual ao raio da Terra ($h = R_T$).",
      "gab": "$2{,}45\\,\\text{m/s}^2$ ($g_0/4$)",
      "res": "$g(h) = \\dfrac{GM}{(R_T + h)^2}$. Para $h = R_T$, temos $r = 2R_T$, logo $g(R_T) = \\dfrac{GM}{(2R_T)^2} = \\dfrac{g_0}{4} = \\dfrac{9{,}8}{4} = 2{,}45\\,\\text{m/s}^2$."
    },
    {
      "id": "m4p4",
      "origem": "Professor • Saggioro Cap. 5 (Velocidade Orbital — ISS)",
      "enunciado": "A Estação Espacial Internacional (ISS) descreve uma órbita aproximadamente circular a $400\\,\\text{km}$ de altitude. Dados $GM_T = 3{,}986\\times 10^{14}\\,\\text{m}^3/\\text{s}^2$ e $R_T = 6.371\\,\\text{km}$, determine sua velocidade orbital e seu período aproximado.",
      "gab": "$v \\approx 7{,}67\\,\\text{km/s}$ • $T \\approx 92{,}6\\,\\text{min}$",
      "res": "$r = 6.371 + 400 = 6.771\\,\\text{km} = 6{,}771\\times 10^6\\,\\text{m}$.<br>$v = \\sqrt{\\dfrac{GM_T}{r}} = \\sqrt{\\dfrac{3{,}986\\times 10^{14}}{6{,}771\\times 10^6}} \\approx 7.673\\,\\text{m/s} \\approx 7{,}67\\,\\text{km/s}$.<br>$T = \\dfrac{2\\pi r}{v} = \\dfrac{2\\pi \\times 6{,}771\\times 10^6}{7.673} \\approx 5.545\\,\\text{s} \\approx 92{,}4\\,\\text{min}$ (quase 16 voltas por dia!)."
    },
    {
      "id": "m4p5",
      "origem": "Professor • Saggioro Cap. 5 (Órbita Geoestacionária)",
      "enunciado": "Um satélite de telecomunicações deve permanecer fixo sobre o mesmo ponto do equador terrestre ($T = 86.164\\,\\text{s}$, dia sideral). Usando $GM_T = 3{,}986\\times 10^{14}\\,\\text{m}^3/\\text{s}^2$ e $R_T = 6.371\\,\\text{km}$, deduza o raio orbital $r$ e a altitude $h$ necessária.",
      "gab": "$r \\approx 42.164\\,\\text{km}$ • $h \\approx 35.793\\,\\text{km}$",
      "res": "Igualando $F_g = F_{cp}$: $T^2 = \\dfrac{4\\pi^2 r^3}{GM_T} \\implies r = \\left(\\dfrac{GM_T T^2}{4\\pi^2}\\right)^{1/3} = \\left(\\dfrac{3{,}986\\times 10^{14} \\times 86.164^2}{39{,}478}\\right)^{1/3} \\approx 4{,}216\\times 10^7\\,\\text{m} = 42.164\\,\\text{km}$.<br>Altitude: $h = r - R_T = 42.164 - 6.371 \\approx 35.793\\,\\text{km}$."
    }
  ],
  "aluno": [
    {
      "id": "m4a1",
      "origem": "Aluno • Saggioro Cap. 5 (Lei das Áreas)",
      "enunciado": "Um cometa percorre uma órbita elíptica ao redor do Sol. Em seu periélio ($r_p = 0{,}5\\,\\text{UA}$) sua velocidade vale $v_p = 60\\,\\text{km/s}$. Qual é a sua velocidade no afélio ($r_a = 3{,}0\\,\\text{UA}$)?",
      "gab": "R.: $10\\,\\text{km/s}$",
      "res": "Pela 2ª Lei de Kepler (conservação do momento angular nos extremos), $r_p v_p = r_a v_a \\implies v_a = \\dfrac{0{,}5 \\times 60}{3{,}0} = 10\\,\\text{km/s}$."
    },
    {
      "id": "m4a2",
      "origem": "Aluno • Saggioro Cap. 5 (Variação com a Distância)",
      "enunciado": "A força de atração gravitacional entre duas estrelas vale $F_0$ quando separadas por uma distância $d$. Se ambas as massas dobrarem e a distância triplicar, qual será a nova força em função de $F_0$?",
      "gab": "R.: $\\frac{4}{9}F_0$",
      "res": "$F' = G\\dfrac{(2M)(2m)}{(3d)^2} = \\dfrac{4}{9}G\\dfrac{Mm}{d^2} = \\dfrac{4}{9}F_0$."
    },
    {
      "id": "m4a3",
      "origem": "Aluno • Saggioro Cap. 5 (3ª Lei de Kepler — Luas de Júpiter)",
      "enunciado": "As luas galileanas Io e Europa orbitam Júpiter. Io tem período $T_1 = 1{,}77\\,\\text{dias}$ e raio médio $r_1 = 422\\times 10^3\\,\\text{km}$. Se Europa tem raio médio $r_2 = 671\\times 10^3\\,\\text{km}$, estime seu período orbital.",
      "gab": "R.: $\\approx 3{,}55\\,\\text{dias}$",
      "res": "$T_2 = T_1\\left(\\dfrac{r_2}{r_1}\\right)^{3/2} = 1{,}77 \\times \\left(\\dfrac{671}{422}\\right)^{3/2} = 1{,}77 \\times (1{,}59)^{1{,}5} \\approx 1{,}77 \\times 2{,}005 \\approx 3{,}55\\,\\text{dias}$ (ressonância 2:1!)."
    },
    {
      "id": "m4a4",
      "origem": "Aluno • Saggioro Cap. 5 (Gravidade em Marte)",
      "enunciado": "Marte tem massa $M_M \\approx 0{,}107\\,M_T$ e raio $R_M \\approx 0{,}532\\,R_T$. Sabendo que $g_T = 9{,}81\\,\\text{m/s}^2$, calcule a aceleração da gravidade na superfície marciana.",
      "gab": "R.: $\\approx 3{,}71\\,\\text{m/s}^2$",
      "res": "$\\dfrac{g_M}{g_T} = \\dfrac{M_M/M_T}{(R_M/R_T)^2} = \\dfrac{0{,}107}{(0{,}532)^2} \\approx \\dfrac{0{,}107}{0{,}283} \\approx 0{,}378 \\implies g_M \\approx 0{,}378 \\times 9{,}81 \\approx 3{,}71\\,\\text{m/s}^2$."
    },
    {
      "id": "m4a5",
      "origem": "Aluno • Saggioro Cap. 5 (Massa da Terra via Lua)",
      "enunciado": "A Lua orbita a Terra a uma distância média $r = 3{,}84\\times 10^8\\,\\text{m}$ com período $T = 27{,}3\\,\\text{dias}$ ($2{,}36\\times 10^6\\,\\text{s}$). Estime a massa da Terra $M_T$ ($G = 6{,}67\\times 10^{-11}$ SI).",
      "gab": "R.: $\\approx 6{,}0\\times 10^{24}\\,\\text{kg}$",
      "res": "$M_T = \\dfrac{4\\pi^2 r^3}{GT^2} = \\dfrac{39{,}48 \\times (3{,}84\\times 10^8)^3}{6{,}67\\times 10^{-11} \\times (2{,}36\\times 10^6)^2} \\approx \\dfrac{2{,}235\\times 10^{27}}{3{,}715\\times 10^{2}} \\approx 6{,}0\\times 10^{24}\\,\\text{kg}$."
    },
    {
      "id": "m4a6",
      "origem": "Aluno • Saggioro Cap. 5 (Satélite GPS)",
      "enunciado": "Os satélites do sistema GPS orbitam a $h = 20.200\\,\\text{km}$ de altitude ($r = 26.571\\,\\text{km}$). Calcule a razão $v_{\\text{GPS}}/v_{\\text{ISS}}$ sabendo que a ISS orbita a $r_{\\text{ISS}} = 6.771\\,\\text{km}$.",
      "gab": "R.: $\\approx 0{,}505$ (metade da velocidade da ISS)",
      "res": "Como $v \\propto 1/\\sqrt{r}$, $\\dfrac{v_{\\text{GPS}}}{v_{\\text{ISS}}} = \\sqrt{\\dfrac{6.771}{26.571}} = \\sqrt{0{,}2548} \\approx 0{,}505$. O GPS é ~4 vezes mais distante e ~2 vezes mais lento!"
    }
  ],
  "situacoesProblema": [
    {
      "id": "m4sp1",
      "tag": "SP1 • Telecomunicações & Engenharia Espacial",
      "titulo": "Por que a Antena Parabólica Não Precisa Girar para Seguir a TV?",
      "bloom": "Modelagem & Decisão de Projeto",
      "texto": "Uma operadora precisa decidir entre lançar uma constelação de satélites em órbita baixa (LEO, $h = 550\\,\\text{km}$, como a Starlink) ou um único satélite geoestacionário (GEO, $h = 35.786\\,\\text{km}$) para fornecer internet em uma cidade rural. Calcule a velocidade orbital, o período e o tempo mínimo de ida e volta de um sinal de rádio ($c = 3{,}0\\times 10^8\\,\\text{m/s}$, latência RTT $= 2h/c$) para cada opção ($GM_T = 3{,}986\\times 10^{14}\\,\\text{m}^3/\\text{s}^2$, $R_T = 6.371\\,\\text{km}$).",
      "parecer": "<strong>LEO ($h = 550\\,\\text{km}$, $r = 6.921\\,\\text{km}$):</strong> $v = \\sqrt{GM_T/r} \\approx 7{,}59\\,\\text{km/s}$, $T \\approx 95{,}6\\,\\text{min}$, latência RTT $= \\frac{2\\times 550\\times 10^3}{3\\times 10^8} \\approx \\mathbf{3{,}7\\,\\text{ms}}$. Como o satélite cruza o céu rapidamente, a antena precisa rastreá-lo e é necessária uma constelação com milhares de satélites.<br><strong>GEO ($h = 35.786\\,\\text{km}$, $r = 42.157\\,\\text{km}$):</strong> $v \\approx 3{,}07\\,\\text{km/s}$, $T \\approx 23\\,\\text{h}\\,56\\,\\text{min}$ (fixo no céu!), latência RTT $= \\frac{2\\times 35.786\\times 10^3}{3\\times 10^8} \\approx \\mathbf{238{,}6\\,\\text{ms}}$ (~0,24 s — perceptível em chamadas de voz!).<br><strong>Decisão:</strong> TV/rádio (baixo custo de antena fixa, sem exigir baixa latência) prefere <strong>GEO</strong>; internet de baixa latência (jogos, vídeo em tempo real) exige <strong>LEO</strong>.",
      "diagrama": "<svg viewBox=\"0 0 400 130\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Órbita elíptica e Leis de Kepler\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0F766E);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#CCFBF1);stroke:var(--primary,#0F766E);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0F766E);font:800 11.5px ui-monospace,monospace;}</style><ellipse cx=\"200\" cy=\"64\" rx=\"145\" ry=\"46\" class=\"d-card\"/><circle cx=\"120\" cy=\"64\" r=\"12\" fill=\"var(--amber,#D97706)\"/><text x=\"120\" y=\"92\" text-anchor=\"middle\" class=\"d-sub\">Sol (foco)</text><circle cx=\"55\" cy=\"64\" r=\"5\" fill=\"var(--primary,#0F766E)\"/><text x=\"38\" y=\"50\" class=\"d-ptxt\">Periélio</text><circle cx=\"345\" cy=\"64\" r=\"5\" fill=\"var(--primary,#0F766E)\"/><text x=\"315\" y=\"50\" class=\"d-sub\">Afélio</text><text x=\"200\" y=\"122\" text-anchor=\"middle\" class=\"d-sub\">3ª Lei: T² / r³ = const.   •   v_periélio &gt; v_afélio</text></svg>"
    },
    {
      "id": "m4sp2",
      "tag": "SP2 • Gravimetria & Engenharia Civil",
      "titulo": "Imponderabilidade na ISS: Mito da “Gravidade Zero”",
      "bloom": "Argumentação Científica",
      "texto": "Um vídeo viral afirma que astronautas flutuam na Estação Espacial Internacional ($h = 408\\,\\text{km}$) porque “lá fora não existe gravidade da Terra”. Calcule o valor real de $g(408\\,\\text{km})$ e compare-o percentualmente com $g_0 = 9{,}82\\,\\text{m/s}^2$ na superfície ($R_T = 6.371\\,\\text{km}$). Em seguida, explique fisicamente por que os astronautas flutuam mesmo assim.",
      "parecer": "<strong>Cálculo de $g(408\\,\\text{km})$:</strong> $r = 6.371 + 408 = 6.779\\,\\text{km}$.<br>$\\dfrac{g(h)}{g_0} = \\left(\\dfrac{6.371}{6.779}\\right)^2 = (0{,}9398)^2 \\approx \\mathbf{0{,}883}$ ($88{,}3\\%$ de $g_0$!), ou seja, $g \\approx \\mathbf{8{,}67\\,\\text{m/s}^2}$.<br><strong>Por que flutuam?</strong> Não há “gravidade zero”! A ISS e os astronautas estão em <strong>queda livre contínua</strong> ao redor da Terra: a força gravitacional atua como força centrípeta ($F_g = mv^2/r$), curvando a trajetória no mesmo ritmo em que a superfície curva abaixo deles. Como o piso da estação cai com a mesma aceleração $g$ que o astronauta, a força normal é nula ($N = 0$), criando a sensação de imponderabilidade.",
      "diagrama": "<svg viewBox=\"0 0 380 110\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Lei da Gravitação Universal\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0F766E);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#CCFBF1);stroke:var(--primary,#0F766E);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0F766E);font:800 11.5px ui-monospace,monospace;}</style><circle cx=\"95\" cy=\"54\" r=\"20\" class=\"d-box\"/><text x=\"95\" y=\"58\" text-anchor=\"middle\" class=\"d-txt\">M</text><circle cx=\"285\" cy=\"54\" r=\"14\" class=\"d-card\"/><text x=\"285\" y=\"58\" text-anchor=\"middle\" class=\"d-txt\">m</text><line x1=\"115\" y1=\"54\" x2=\"175\" y2=\"54\" class=\"d-pri\"/><polygon points=\"175,54 166,49 166,59\" fill=\"var(--primary,#0F766E)\"/><line x1=\"270\" y1=\"54\" x2=\"210\" y2=\"54\" class=\"d-pri\"/><polygon points=\"210,54 219,49 219,59\" fill=\"var(--primary,#0F766E)\"/><text x=\"190\" y=\"96\" text-anchor=\"middle\" class=\"d-ptxt\">F = G·M·m / r²  (dobrar r ⇒ F/4)</text></svg>"
    }
  ],
  "banco": [
    {
      "id": "m4b1",
      "nivel": "basico",
      "q": "De acordo com a 1ª Lei de Kepler, qual é a forma da órbita de cada planeta e onde se localiza o Sol?",
      "alternativas": [
        "Parábola, no vértice",
        "Hipérbole",
        "Elipse, em um dos focos",
        "Círculo, no centro"
      ],
      "correta": 2,
      "gab": "Elipse, em um dos focos",
      "res": "Os planetas descrevem trajetórias elípticas ao redor do Sol, que ocupa um dos dois focos da elipse."
    },
    {
      "id": "m4b2",
      "nivel": "basico",
      "q": "Em que ponto da órbita elíptica um planeta atinge sua maior velocidade escalar?",
      "alternativas": [
        "Em todo ponto igual",
        "No periélio",
        "No centro da elipse",
        "No afélio"
      ],
      "correta": 1,
      "gab": "No periélio",
      "res": "Pela 2ª Lei de Kepler (áreas iguais em tempos iguais), quanto menor a distância ao Sol (periélio), maior a velocidade."
    },
    {
      "id": "m4b3",
      "nivel": "basico",
      "q": "Na expressão da 3ª Lei de Kepler ($T^2 / r^3 = K$), o que significa a constante $K$ depender apenas do corpo central?",
      "alternativas": [
        "Todos os planetas do mesmo sistema compartilham o mesmo $K$",
        "Cada planeta tem um $K$ único",
        "$K$ depende só da massa do planeta",
        "Não vale para a Terra"
      ],
      "correta": 0,
      "gab": "Todos os planetas do mesmo sistema compartilham o mesmo $K$",
      "res": "Como $K = \\frac{4\\pi^2}{GM}$, $K$ independe da massa do planeta ou satélite orbitante."
    },
    {
      "id": "m4b4",
      "nivel": "basico",
      "q": "Se a distância entre duas massas pontuais for duplicada, a força gravitacional entre elas fica multiplicada por:",
      "alternativas": [
        "$\\frac{1}{2}$",
        "$4\\times$",
        "Não muda",
        "$\\frac{1}{4}$"
      ],
      "correta": 3,
      "gab": "$\\frac{1}{4}$",
      "res": "A força gravitacional varia com $1/r^2$: $(1/2)^2 = 1/4$."
    },
    {
      "id": "m4b5",
      "nivel": "basico",
      "q": "Qual é a unidade da constante universal da gravitação $G$ no SI?",
      "alternativas": [
        "$\\text{N}\\cdot\\text{m}/\\text{kg}$",
        "$\\text{m}^3/\\text{s}^2$",
        "$\\text{N}\\cdot\\text{m}^2/\\text{kg}^2$",
        "$\\text{kg}\\cdot\\text{m/s}^2$"
      ],
      "correta": 2,
      "gab": "$\\text{N}\\cdot\\text{m}^2/\\text{kg}^2$",
      "res": "Isolando $G = \\frac{F r^2}{M m}$, obtemos $\\text{N}\\cdot\\text{m}^2/\\text{kg}^2$."
    },
    {
      "id": "m4b6",
      "nivel": "basico",
      "q": "Se uma das duas massas que se atraem gravitacionalmente triplicar (distância fixa), a força fica:",
      "alternativas": [
        "$\\frac{1}{3}$",
        "Não muda",
        "$9$ vezes maior",
        "3 vezes maior"
      ],
      "correta": 3,
      "gab": "3 vezes maior",
      "res": "A força é diretamente proporcional ao produto $M\\cdot m$."
    },
    {
      "id": "m4b7",
      "nivel": "basico",
      "q": "A aceleração da gravidade $g$ na superfície de um planeta depende da massa do objeto que cai?",
      "alternativas": [
        "Sim, sempre igual",
        "Não",
        "Depende apenas da cor",
        "Sim, só depende do raio"
      ],
      "correta": 1,
      "gab": "Não",
      "res": "Em $g = GM/R^2$, a massa $m$ do corpo de prova cancela em $mg = GMm/R^2$."
    },
    {
      "id": "m4b8",
      "nivel": "basico",
      "q": "Um satélite em órbita circular ao redor da Terra mantém qual grandeza vetorial constante em módulo?",
      "gab": "Velocidade orbital $v$ (e aceleração centrípeta $g$)",
      "res": "No MCU, o módulo de $\\vec{v}$ e de $\\vec{a}_{cp}$ permanecem constantes, embora suas direções girem continuamente."
    },
    {
      "id": "m4b9",
      "nivel": "basico",
      "q": "Qual deve ser o período aproximado de um satélite geoestacionário?",
      "alternativas": [
        "$\\approx 24\\,\\text{h}$ (dia sideral: $23\\text{ h }56\\text{ min}$)",
        "$12\\,\\text{h}$",
        "$365\\,\\text{dias}$",
        "$90\\,\\text{min}$"
      ],
      "correta": 0,
      "gab": "$\\approx 24\\,\\text{h}$ (dia sideral: $23\\text{ h }56\\text{ min}$)",
      "res": "Ele deve girar com a mesma velocidade angular de rotação da Terra, sobre o plano do equador."
    },
    {
      "id": "m4b10",
      "nivel": "basico",
      "q": "O que acontece com o raio orbital de um planeta se o período $T$ aumentar?",
      "alternativas": [
        "O raio orbital diminui",
        "O raio orbital $r$ também aumenta",
        "Vira infinito",
        "O raio não muda"
      ],
      "correta": 1,
      "gab": "O raio orbital $r$ também aumenta",
      "res": "Como $T^2 \\propto r^3$, planetas mais distantes do Sol levam mais tempo para completar uma volta."
    },
    {
      "id": "m4b11",
      "nivel": "basico",
      "q": "Na expressão $v = \\sqrt{GM/r}$, dobrar a massa $m$ de um satélite altera sua velocidade orbital circular?",
      "gab": "Não",
      "res": "A massa $m$ do satélite cancela ao igualar $F_g = F_{cp}$; a velocidade depende apenas de $M$ (planeta) e $r$."
    },
    {
      "id": "m4b12",
      "nivel": "intermediario",
      "q": "Um asteroide tem semieixo maior $r = 9\\,\\text{UA}$. Qual é o seu período orbital em anos terrestres?",
      "gab": "$27\\,\\text{anos}$",
      "res": "$T = r^{3/2} = 9^{3/2} = (\\sqrt{9})^3 = 3^3 = 27\\,\\text{anos}$."
    },
    {
      "id": "m4b13",
      "nivel": "intermediario",
      "q": "Um corpo pesa $900\\,\\text{N}$ na superfície da Terra ($R_T$). Qual será seu peso a uma altitude $h = 2R_T$?",
      "gab": "$100\\,\\text{N}$",
      "res": "$r = R_T + 2R_T = 3R_T \\implies P' = \\dfrac{P_0}{3^2} = \\dfrac{900}{9} = 100\\,\\text{N}$."
    },
    {
      "id": "m4b14",
      "nivel": "intermediario",
      "q": "Um planeta tem o dobro da massa da Terra e o dobro do raio da Terra. Qual é sua gravidade superficial em função de $g_T$?",
      "gab": "$\\frac{1}{2}g_T$",
      "res": "$g = \\dfrac{G(2M)}{(2R)^2} = \\dfrac{2}{4}g_T = 0{,}5\\,g_T$."
    },
    {
      "id": "m4b15",
      "nivel": "intermediario",
      "q": "Dois satélites orbitam a Terra em órbitas circulares com $r_2 = 4r_1$. Determine a razão $v_2 / v_1$ entre suas velocidades orbitais.",
      "gab": "$\\frac{1}{2}$",
      "res": "$\\dfrac{v_2}{v_1} = \\sqrt{\\dfrac{r_1}{r_2}} = \\sqrt{\\dfrac{1}{4}} = \\dfrac{1}{2}$."
    },
    {
      "id": "m4b16",
      "nivel": "intermediario",
      "q": "Em uma órbita elíptica, a área varrida pelo raio vetor entre $t = 0$ e $t = 20\\,\\text{dias}$ é $A_1$. Qual é a área varrida entre $t = 100$ e $t = 130\\,\\text{dias}$?",
      "gab": "$1{,}5\\,A_1$",
      "res": "Pela 2ª Lei de Kepler, $A/\\Delta t = \\text{constante}$. Como $\\Delta t_2 = 30 = 1{,}5 \\times 20$, temos $A_2 = 1{,}5\\,A_1$."
    },
    {
      "id": "m4b17",
      "nivel": "intermediario",
      "q": "Um planeta orbita uma estrela a $r_p = 1{,}0\\,\\text{UA}$ no periélio e $r_a = 4{,}0\\,\\text{UA}$ no afélio. Qual é a razão $v_p / v_a$?",
      "gab": "$4$",
      "res": "Como $r_p v_p = r_a v_a$, temos $v_p/v_a = r_a/r_p = 4{,}0 / 1{,}0 = 4$."
    },
    {
      "id": "m4b18",
      "nivel": "desafiador",
      "q": "Qual é a densidade média $\\rho$ de um planeta esférico em função de seu raio $R$, da gravidade superficial $g$ e de $G$?",
      "gab": "$\\rho = \\dfrac{3g}{4\\pi G R}$",
      "res": "De $g = GM/R^2$ temos $M = gR^2/G$. Dividindo pelo volume da esfera $V = \\frac{4}{3}\\pi R^3$: $\\rho = \\dfrac{gR^2/G}{\\frac{4}{3}\\pi R^3} = \\dfrac{3g}{4\\pi G R}$."
    },
    {
      "id": "m4b19",
      "nivel": "desafiador",
      "q": "Um satélite rasante orbita logo acima da superfície de um planeta esférico de densidade uniforme $\\rho$. Mostre que seu período $T$ independe do raio do planeta e calcule $T$ em termos de $\\rho$ e $G$.",
      "gab": "$T = \\sqrt{\\dfrac{3\\pi}{G\\rho}}$",
      "res": "$T^2 = \\dfrac{4\\pi^2 R^3}{GM}$. Substituindo $M = \\frac{4}{3}\\pi R^3 \\rho$: $T^2 = \\dfrac{4\\pi^2 R^3}{G\\cdot \\frac{4}{3}\\pi R^3\\rho} = \\dfrac{3\\pi}{G\\rho} \\implies T = \\sqrt{\\dfrac{3\\pi}{G\\rho}}$."
    },
    {
      "id": "m4b20",
      "nivel": "desafiador",
      "q": "A que altitude $h$ acima da superfície da Terra (em função de $R_T$) a aceleração da gravidade cai para $1\\%$ do seu valor na superfície?",
      "gab": "$h = 9R_T$",
      "res": "$\\dfrac{g(h)}{g_0} = \\left(\\dfrac{R_T}{R_T + h}\\right)^2 = 0{,}01 \\implies \\dfrac{R_T}{R_T+h} = 0{,}1 \\implies R_T + h = 10R_T \\implies h = 9R_T$."
    },
    {
      "id": "m4b21",
      "nivel": "desafiador",
      "q": "Em uma órbita elíptica de semieixo maior $a$ e excentricidade $e$, mostre que a razão entre a velocidade máxima (periélio) e a mínima (afélio) vale $\\dfrac{1+e}{1-e}$.",
      "gab": "$\\dfrac{v_p}{v_a} = \\dfrac{1+e}{1-e}$",
      "res": "Na elipse, $r_p = a(1-e)$ e $r_a = a(1+e)$. Pela 2ª Lei de Kepler ($r_p v_p = r_a v_a$), $\\dfrac{v_p}{v_a} = \\dfrac{r_a}{r_p} = \\dfrac{a(1+e)}{a(1-e)} = \\dfrac{1+e}{1-e}$."
    },
    {
      "id": "m4n1",
      "nivel": "basico",
      "q": "Na 1ª Lei de Kepler, o Sol ocupa:",
      "alternativas": [
        "A borda da órbita",
        "O vértice",
        "O centro do círculo",
        "Um dos focos da elipse"
      ],
      "correta": 3,
      "gab": "Um dos focos da elipse",
      "res": "Órbitas planetárias são elípticas."
    },
    {
      "id": "m4n2",
      "nivel": "basico",
      "q": "Na 2ª Lei de Kepler (Lei das Áreas), o raio vetor varre áreas iguais em:",
      "alternativas": [
        "Ângulos iguais",
        "Velocidades iguais",
        "Tempos iguais",
        "Distâncias iguais"
      ],
      "correta": 2,
      "gab": "Tempos iguais",
      "res": "Consequência da conservação do momento angular."
    },
    {
      "id": "m4n3",
      "nivel": "basico",
      "q": "No afélio (ponto mais distante do Sol), a velocidade do planeta é:",
      "alternativas": [
        "Zero",
        "Igual ao periélio",
        "Máxima",
        "Mínima"
      ],
      "correta": 3,
      "gab": "Mínima",
      "res": "Distância máxima $\\implies$ velocidade mínima."
    },
    {
      "id": "m4n4",
      "nivel": "basico",
      "q": "Se a distância entre duas massas triplica, a força gravitacional cai por:",
      "alternativas": [
        "$9\\times$ ($F/9$)",
        "$3\\times$",
        "$2\\times$",
        "$6\\times$"
      ],
      "correta": 0,
      "gab": "$9\\times$ ($F/9$)",
      "res": "$F \\propto 1/r^2$."
    },
    {
      "id": "m4n5",
      "nivel": "basico",
      "q": "Se ambas as massas dobram mantendo a distância $r$, a força:",
      "alternativas": [
        "Quadruplica ($4\\times$)",
        "Dobra ($2\\times$)",
        "Cai pela metade",
        "Não muda"
      ],
      "correta": 0,
      "gab": "Quadruplica ($4\\times$)",
      "res": "$F \\propto M\\cdot m$."
    },
    {
      "id": "m4n6",
      "nivel": "basico",
      "q": "A aceleração da gravidade na superfície de um planeta é dada por:",
      "alternativas": [
        "$g = GM/R$",
        "$g = GR/M$",
        "$g = GMm/R^2$",
        "$g = GM/R^2$"
      ],
      "correta": 3,
      "gab": "$g = GM/R^2$",
      "res": "Igualando $mg = GMm/R^2$."
    },
    {
      "id": "m4n7",
      "nivel": "basico",
      "q": "Um planeta com órbita mais afastada do Sol tem período orbital:",
      "alternativas": [
        "Menor",
        "Zero",
        "Maior",
        "Igual"
      ],
      "correta": 2,
      "gab": "Maior",
      "res": "Pela 3ª Lei: $T^2 \\propto r^3$."
    },
    {
      "id": "m4n8",
      "nivel": "basico",
      "q": "A velocidade orbital circular de um satélite depende da massa $m$ do satélite?",
      "alternativas": [
        "Sim, inversamente",
        "Não",
        "Sim, proporcional a $m$",
        "Depende de $m^2$"
      ],
      "correta": 1,
      "gab": "Não",
      "res": "$v=\\sqrt{GM/r}$ só depende da massa central $M$."
    },
    {
      "id": "m4n9",
      "nivel": "basico",
      "q": "Qual é a força centrípeta que mantém a Lua em órbita?",
      "alternativas": [
        "Normal",
        "Força gravitacional",
        "Atrito",
        "Força elétrica"
      ],
      "correta": 1,
      "gab": "Força gravitacional",
      "res": "Atração Terra–Lua."
    },
    {
      "id": "m4n10",
      "nivel": "basico",
      "q": "Um satélite geoestacionário permanece sempre sobre o mesmo ponto:",
      "alternativas": [
        "Do Polo Norte",
        "De qualquer latitude",
        "Do Equador terrestre",
        "Do Trópico"
      ],
      "correta": 2,
      "gab": "Do Equador terrestre",
      "res": "Plano equatorial e $T=24\\,\\text{h}$."
    },
    {
      "id": "m4n11",
      "nivel": "basico",
      "q": "Se o raio de uma órbita circular quadruplica ($4r$), a velocidade orbital:",
      "alternativas": [
        "Dobra",
        "Cai por $4$",
        "Cai pela metade ($v/2$)",
        "Não muda"
      ],
      "correta": 2,
      "gab": "Cai pela metade ($v/2$)",
      "res": "$v \\propto 1/\\sqrt{r}$."
    },
    {
      "id": "m4n12",
      "nivel": "basico",
      "q": "Na fórmula $F = GMm/r^2$, a gravidade é sempre uma força:",
      "alternativas": [
        "Atrativa",
        "Nula",
        "Repulsiva",
        "Elétrica"
      ],
      "correta": 0,
      "gab": "Atrativa",
      "res": "Entre quaisquer duas massas."
    },
    {
      "id": "m4n13",
      "nivel": "basico",
      "q": "Se $T$ é em anos e $r$ em UA, para planetas do Sistema Solar vale:",
      "alternativas": [
        "$T^2 = 2r$",
        "$T = r$",
        "$T^3 = r^2$",
        "$T^2 = r^3$"
      ],
      "correta": 3,
      "gab": "$T^2 = r^3$",
      "res": "Constante $K=1$ nessas unidades."
    },
    {
      "id": "m4n14",
      "nivel": "intermediario",
      "q": "Um planeta fictício orbita o Sol a $4\\,\\text{UA}$. Qual seu período em anos?",
      "alternativas": [
        "$16$ anos",
        "$2$ anos",
        "$8$ anos",
        "$4$ anos"
      ],
      "correta": 2,
      "gab": "$8$ anos",
      "res": "$T=\\sqrt{4^3}=\\sqrt{64}=8$ anos."
    },
    {
      "id": "m4n15",
      "nivel": "intermediario",
      "q": "A que altitude acima da superfície ($R_T$) a gravidade cai para $g/4$?",
      "alternativas": [
        "$2\\,R_T$",
        "$0{,}5\\,R_T$",
        "$4\\,R_T$",
        "$1\\,R_T$"
      ],
      "correta": 3,
      "gab": "$1\\,R_T$",
      "res": "$(R_T+h)^2 = 4R_T^2 \\implies h=R_T$."
    },
    {
      "id": "m4n16",
      "nivel": "intermediario",
      "q": "Se um planeta tem massa $2M_T$ e raio $2R_T$, sua gravidade superficial é:",
      "alternativas": [
        "$g_T/4$",
        "$g_T$",
        "$g_T / 2$",
        "$2g_T$"
      ],
      "correta": 2,
      "gab": "$g_T / 2$",
      "res": "$g \\propto M/R^2 = 2/4 = 0{,}5$."
    },
    {
      "id": "m4n17",
      "nivel": "intermediario",
      "q": "Se um satélite passa de $r$ para $4r$, seu período orbital fica multiplicado por:",
      "alternativas": [
        "$4$",
        "$2$",
        "$16$",
        "$8$"
      ],
      "correta": 3,
      "gab": "$8$",
      "res": "$T \\propto r^{3/2} = 4^{3/2}=8$."
    },
    {
      "id": "m4n18",
      "nivel": "intermediario",
      "q": "Na órbita de um cometa, $r_p=1\\,\\text{UA}$ e $r_a=5\\,\\text{UA}$. Qual a razão $v_p/v_a$?",
      "alternativas": [
        "$5$",
        "$1/5$",
        "$25$",
        "$\\sqrt{5}$"
      ],
      "correta": 0,
      "gab": "$5$",
      "res": "Conservação de $L$: $v_p r_p = v_a r_a$."
    },
    {
      "id": "m4n19",
      "nivel": "intermediario",
      "q": "Um astronauta na ISS parece \"flutuar\" porque:",
      "alternativas": [
        "Está em queda livre contínua com a estação",
        "Há magnetismo",
        "Não há gravidade lá",
        "A Lua anula o peso"
      ],
      "correta": 0,
      "gab": "Está em queda livre contínua com a estação",
      "res": "A gravidade ainda é $\\approx 90\\%$ da superfície."
    },
    {
      "id": "m4n20",
      "nivel": "intermediario",
      "q": "Para reduzir a força gravitacional a $1/16$ do valor original, devemos multiplicar $r$ por:",
      "alternativas": [
        "$8$",
        "$2$",
        "$4$",
        "$16$"
      ],
      "correta": 2,
      "gab": "$4$",
      "res": "$1/4^2 = 1/16$."
    },
    {
      "id": "m4n21",
      "nivel": "desafiador",
      "q": "Um planeta com órbita circular tem período de $27$ anos ao redor de uma estrela igual ao Sol. Qual seu raio orbital em UA?",
      "alternativas": [
        "$9\\,\\text{UA}$",
        "$27\\,\\text{UA}$",
        "$6\\,\\text{UA}$",
        "$3\\,\\text{UA}$"
      ],
      "correta": 0,
      "gab": "$9\\,\\text{UA}$",
      "res": "$r = T^{2/3} = 27^{2/3} = 9\\,\\text{UA}$."
    }
  ]
};
})();
