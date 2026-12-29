/* =========================================================================
   CFIS II — Módulo M1 • Trabalho de uma Força & Potência
   Questões baseadas em SAGGIORO (Cap. 2) e MACETI / BAE165 (Aula 1)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.M1_QUESTOES = {
  "professor": [
    {
      "id": "m1p1",
      "origem": "Professor • Saggioro Cap. 2 (Ex. 2)",
      "enunciado": "Uma caixa é puxada sobre uma superfície plana e horizontal por uma força $F = 600\\,\\text{N}$ que forma $30^\\circ$ com o sentido do movimento. Para um deslocamento de $50\\,\\text{m}$ (adote $\\cos 30^\\circ = 0{,}9$), determine o trabalho realizado por $F$.",
      "gab": "$27.000\\,\\text{J} = 27\\,\\text{kJ}$",
      "res": "$W = F\\cdot d\\cdot \\cos\\theta = 600 \\times 50 \\times 0{,}9 = 27.000\\,\\text{J} = 27\\,\\text{kJ}$.",
      "diagrama": "<svg viewBox=\"0 0 360 105\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Potência e rendimento\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0F766E);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#CCFBF1);stroke:var(--primary,#0F766E);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0F766E);font:800 11.5px ui-monospace,monospace;}</style><rect x=\"28\" y=\"32\" width=\"110\" height=\"40\" rx=\"6\" class=\"d-card\"/><text x=\"83\" y=\"56\" text-anchor=\"middle\" class=\"d-txt\">P_total</text><line x1=\"140\" y1=\"52\" x2=\"218\" y2=\"52\" class=\"d-pri\"/><polygon points=\"218,52 209,47 209,57\" fill=\"var(--primary,#0F766E)\"/><rect x=\"222\" y=\"32\" width=\"110\" height=\"40\" rx=\"6\" class=\"d-box\"/><text x=\"277\" y=\"56\" text-anchor=\"middle\" class=\"d-ptxt\">P_útil = η·P_tot</text></svg>"
    },
    {
      "id": "m1p2",
      "origem": "Professor • Saggioro Cap. 2 (Ex. 6, UFPE)",
      "enunciado": "Uma caixa d’água de $66\\,\\text{kg}$ é içada com velocidade constante até o telhado de um edifício de $18\\,\\text{m}$ de altura em $2{,}0\\,\\text{min}$. Calcule a potência mecânica mínima em watts ($g = 10\\,\\text{m/s}^2$).",
      "gab": "$99\\,\\text{W}$",
      "res": "$W = mgh = 66 \\times 10 \\times 18 = 11.880\\,\\text{J}$. $\\Delta t = 2{,}0 \\times 60 = 120\\,\\text{s}$. $P = 11.880 / 120 = 99\\,\\text{W}$."
    },
    {
      "id": "m1p3",
      "origem": "Professor • Saggioro Cap. 2 (Ex. 7, FGV)",
      "enunciado": "Duas fatias de pão de forma ($50\\,\\text{g}$) fornecem $100\\,\\text{kcal}$. Por quanto tempo uma lâmpada de $60\\,\\text{W}$ permaneceria acesa usando essa energia? (Dado: $1\\,\\text{cal} = 4{,}2\\,\\text{J}$.)",
      "gab": "$\\approx 117\\,\\text{min}$ (alt. mais próxima: $120\\,\\text{min}$)",
      "res": "$E = 100\\times 10^3 \\times 4{,}2 = 4{,}2\\times 10^5\\,\\text{J}$. $\\Delta t = E/P = 420.000 / 60 = 7.000\\,\\text{s} \\approx 116{,}7\\,\\text{min} \\approx 120\\,\\text{min}$."
    },
    {
      "id": "m1p4",
      "origem": "Professor • Força Variável (Saggioro Cap. 2)",
      "enunciado": "Uma força paralela ao deslocamento cresce linearmente de $0$ a $40\\,\\text{N}$ nos primeiros $4\\,\\text{m}$, permanece constante em $40\\,\\text{N}$ entre $4\\,\\text{m}$ e $10\\,\\text{m}$ e cai linearmente a $0$ em $12\\,\\text{m}$. Qual é o trabalho total realizado?",
      "gab": "$360\\,\\text{J}$",
      "res": "Área do trapézio: base maior $B = 12\\,\\text{m}$, base menor $b = 6\\,\\text{m}$ (de $4$ a $10$), altura $h = 40\\,\\text{N}$. $W = \\frac{(12+6)\\times 40}{2} = 360\\,\\text{J}$."
    },
    {
      "id": "m1p5",
      "origem": "Professor • Normal no Elevador (Maceti Aula 1)",
      "enunciado": "Um passageiro de $70\\,\\text{kg}$ sobe em um elevador com velocidade constante por $15\\,\\text{m}$ ($g = 10\\,\\text{m/s}^2$). Determine o trabalho da força **normal** do piso sobre o passageiro e o trabalho da força **peso**.",
      "gab": "$W_N = +10.500\\,\\text{J}$ • $W_P = -10.500\\,\\text{J}$",
      "res": "Como o deslocamento é vertical para cima e $a = 0$, $N = P = 700\\,\\text{N}$. A normal é paralela ao deslocamento ($\\theta = 0^\\circ$): $W_N = +700\\times 15 = +10.500\\,\\text{J}$. O peso é oposto ($\\theta = 180^\\circ$): $W_P = -10.500\\,\\text{J}$."
    }
  ],
  "aluno": [
    {
      "id": "m1a1",
      "origem": "Aluno • Saggioro Cap. 2 (Ex. 1)",
      "enunciado": "Um corpo recebe força constante de $20\\,\\text{N}$ no mesmo sentido do deslocamento de $50\\,\\text{cm}$. Calcule o trabalho realizado em joules.",
      "gab": "R.: $10\\,\\text{J}$",
      "res": "$d = 0{,}50\\,\\text{m} \\implies W = 20 \\times 0{,}50 = 10\\,\\text{J}$."
    },
    {
      "id": "m1a2",
      "origem": "Aluno • Saggioro Cap. 2 (Ex. 3)",
      "enunciado": "Uma caixa é puxada sem atrito por uma força de $50\\,\\text{N}$ formando $37^\\circ$ com o deslocamento de $4\\,\\text{m}$ ($\\cos 37^\\circ = 0{,}8$). Calcule $W$.",
      "gab": "R.: $160\\,\\text{J}$",
      "res": "$W = 50 \\times 4 \\times 0{,}8 = 160\\,\\text{J}$."
    },
    {
      "id": "m1a3",
      "origem": "Aluno • Saggioro Cap. 2 (Ex. 4, PUC-BA)",
      "enunciado": "Uma força de $30\\,\\text{N}$ atua a $60^\\circ$ do deslocamento de $10\\,\\text{m}$. Qual é o trabalho realizado?",
      "gab": "R.: $150\\,\\text{J}$",
      "res": "$W = 30 \\times 10 \\times \\cos 60^\\circ = 300 \\times 0{,}5 = 150\\,\\text{J}$."
    },
    {
      "id": "m1a4",
      "origem": "Aluno • Saggioro Cap. 2 (Ex. 8)",
      "enunciado": "Um pacote de açúcar de $5\\,\\text{kg}$ é erguido com velocidade constante até uma prateleira de $2\\,\\text{m}$ ($g = 10\\,\\text{m/s}^2$). Calcule: (a) o peso; (b) $W_{\\text{peso}}$; (c) $W_{\\text{resultante}}$.",
      "gab": "R.: (a) $50\\,\\text{N}$; (b) $-100\\,\\text{J}$; (c) $0\\,\\text{J}$",
      "res": "$P = mg = 50\\,\\text{N}$. Na subida, o peso opõe-se ao deslocamento: $W_P = -50\\times 2 = -100\\,\\text{J}$. Em velocidade constante, $F_R = 0 \\implies W_R = 0$."
    },
    {
      "id": "m1a5",
      "origem": "Aluno • Saggioro Cap. 2 (Ex. 9, PUC-RJ adapt.)",
      "enunciado": "O Cristo Redentor está a $710\\,\\text{m}$ acima do nível do mar e tem massa de $1.140\\,\\text{ton}$ ($g = 10\\,\\text{m/s}^2$). Qual é o trabalho mínimo para erguer todo esse material?",
      "gab": "R.: $8.094.000\\,\\text{kJ} = 8{,}09\\times 10^9\\,\\text{J}$",
      "res": "$m = 1{,}14\\times 10^6\\,\\text{kg} \\implies W = mgh = 1{,}14\\times 10^6 \\times 10 \\times 710 = 8{,}094\\times 10^9\\,\\text{J} = 8.094.000\\,\\text{kJ}$."
    },
    {
      "id": "m1a6",
      "origem": "Aluno • Saggioro Cap. 2 (Ex. 12, ITA)",
      "enunciado": "Um elevador de $370\\,\\text{kg}$ vazio sobe $32\\,\\text{m}$ em $40\\,\\text{s}$ com velocidade constante, consumindo $8{,}5\\,\\text{kW}$ ($g = 10\\,\\text{m/s}^2$). Qual é o número máximo de passageiros de $70\\,\\text{kg}$?",
      "gab": "R.: $9$ passageiros",
      "res": "$W = P\\Delta t = 8500 \\times 40 = 340.000\\,\\text{J}$. Como $W = M_{\\text{total}}gh$: $M_{\\text{total}} = 340.000 / 320 = 1.062{,}5\\,\\text{kg}$. Carga útil: $1062{,}5 - 370 = 692{,}5\\,\\text{kg}$. Passageiros: $692{,}5 / 70 \\approx 9{,}89 \\implies$ máx. **9 passageiros**."
    },
    {
      "id": "m1a7",
      "origem": "Aluno • Saggioro Cap. 2 (Ex. 13, ENEM)",
      "enunciado": "No teste Margaria, uma pessoa de $70\\,\\text{kg}$ sobe do $8^\\circ$ ao $12^\\circ$ degrau (cada degrau tem $18\\,\\text{cm}$ de altura) em $2{,}8\\,\\text{s}$ ($g = 10\\,\\text{m/s}^2$). Calcule a potência média.",
      "gab": "R.: $180\\,\\text{W}$",
      "res": "São $4$ degraus: $h = 4 \\times 0{,}18 = 0{,}72\\,\\text{m}$. $P = mgh/\\Delta t = (70 \\times 10 \\times 0{,}72)/2{,}8 = 504/2{,}8 = 180\\,\\text{W}$."
    },
    {
      "id": "m1a8",
      "origem": "Aluno • Saggioro Cap. 2 (Ex. 14)",
      "enunciado": "Uma bomba de $10\\,\\text{hp}$ ($1\\,\\text{hp} \\approx 750\\,\\text{W}$) enche uma caixa d’água de $9.000\\,\\text{L}$ a $20\\,\\text{m}$ de altura em $20\\,\\text{min}$ ($g = 10\\,\\text{m/s}^2$, $\\rho = 1\\,\\text{kg/L}$). Calcule: (a) o rendimento da bomba; (b) o tempo se o rendimento fosse $75\\%$ e a altura $15\\,\\text{m}$.",
      "gab": "R.: (a) $20\\%$ • (b) $4\\,\\text{min}$",
      "res": "(a) $P_{\\text{útil}} = \\frac{9000\\times 10\\times 20}{1200} = 1.500\\,\\text{W}$. $P_{\\text{total}} = 7.500\\,\\text{W}$. $\\eta = 1500/7500 = 20\\%$. (b) $P_{\\text{útil}} = 0{,}75\\times 7500 = 5.625\\,\\text{W}$; $W = 9000\\times 10\\times 15 = 1{,}35\\times 10^6\\,\\text{J} \\implies \\Delta t = 240\\,\\text{s} = 4\\,\\text{min}$."
    }
  ],
  "situacoesProblema": [
    {
      "id": "m1sp1",
      "tag": "SP1 • Engenharia Predial & Bombeamento",
      "titulo": "Dimensionamento de Bomba Hidráulica em Edifício Residencial",
      "bloom": "Decisão & Eficiência Energética",
      "texto": "Um engenheiro precisa elevar $15.000\\,\\text{L}$ de água por dia até um reservatório elevado a $24\\,\\text{m}$ de altura. Há duas bombas disponíveis: **Bomba A** ($2{,}0\\,\\text{cv}$, rendimento $50\\%$) e **Bomba B** ($2{,}0\\,\\text{hp}$, rendimento $75\\%$). Considere $g = 10\\,\\text{m/s}^2$, $1\\,\\text{cv} = 735{,}5\\,\\text{W}$, $1\\,\\text{hp} = 745{,}7\\,\\text{W}$ e tarifa de $\\text{R\\$}\\,0{,}85/\\text{kWh}$. Qual bomba enche mais rápido e qual gera menor custo mensal ($30$ dias) de energia?",
      "parecer": "<strong>Trabalho útil diário:</strong> $W_{\\text{útil}} = mgh = 15.000 \\times 10 \\times 24 = 3{,}6\\times 10^6\\,\\text{J} = 1{,}0\\,\\text{kWh}$.<br><strong>Bomba A:</strong> $P_{\\text{tot}} = 1.471\\,\\text{W}$, $P_{\\text{útil}} = 735{,}5\\,\\text{W} \\implies \\Delta t = 4.895\\,\\text{s} \\approx 81{,}6\\,\\text{min}$. Energia consumida/dia $= 1{,}0/0{,}50 = 2{,}0\\,\\text{kWh}$ → custo mensal $= 60 \\times 0{,}85 = \\text{R\\$}\\,51{,}00$.<br><strong>Bomba B:</strong> $P_{\\text{tot}} = 1.491{,}4\\,\\text{W}$, $P_{\\text{útil}} = 1.118{,}6\\,\\text{W} \\implies \\Delta t = 3.218\\,\\text{s} \\approx 53{,}6\\,\\text{min}$. Energia consumida/dia $= 1{,}0/0{,}75 = 1{,}33\\,\\text{kWh}$ → custo mensal $= 40 \\times 0{,}85 = \\text{R\\$}\\,34{,}00$.<br><strong>Conclusão:</strong> A <strong>Bomba B</strong> vence nos dois critérios — é ~34% mais rápida e economiza $\\text{R\\$}\\,17{,}00$/mês!",
      "diagrama": "<svg viewBox=\"0 0 400 115\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Trabalho de uma força inclinada\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0F766E);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#CCFBF1);stroke:var(--primary,#0F766E);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0F766E);font:800 11.5px ui-monospace,monospace;}</style><line x1=\"25\" y1=\"84\" x2=\"365\" y2=\"84\" class=\"d-axis\"/><rect x=\"55\" y=\"48\" width=\"56\" height=\"34\" rx=\"5\" class=\"d-box\"/><text x=\"83\" y=\"69\" text-anchor=\"middle\" class=\"d-txt\">m</text><line x1=\"111\" y1=\"62\" x2=\"195\" y2=\"28\" class=\"d-pri\"/><polygon points=\"195,28 185,27 189,36\" fill=\"var(--primary,#0F766E)\"/><line x1=\"111\" y1=\"62\" x2=\"295\" y2=\"62\" class=\"d-grn\" stroke-dasharray=\"5 3\"/><polygon points=\"295,62 286,57 286,67\" fill=\"var(--green,#15803D)\"/><text x=\"160\" y=\"34\" class=\"d-ptxt\">F (θ)</text><text x=\"240\" y=\"54\" class=\"d-sub\">Δs</text><text x=\"200\" y=\"104\" text-anchor=\"middle\" class=\"d-sub\">W = F·d·cosθ   •   P = W/Δt = F·v</text></svg>"
    },
    {
      "id": "m1sp2",
      "tag": "SP2 • Experimento de Joule (Maceti Aula 1)",
      "titulo": "Da Cervejaria de Salford ao Rendimento de um Misturador Industrial",
      "bloom": "Conversão & Análise Térmica",
      "texto": "Um tanque piloto de cervejaria contém $50\\,\\text{kg}$ de água e é agitado por pás mecânicas acionadas por um motor que fornece $2{,}0\\,\\text{kW}$ úteis ao fluido durante $10\\,\\text{min}$. Desprezando perdas para o ambiente, quanta energia mecânica (em $\\text{J}$ e em $\\text{kcal}$) foi transferida para a água? ($1\\,\\text{cal} = 4{,}184\\,\\text{J}$.) Se você souber que cada $1\\,\\text{kcal}$ aquece $1\\,\\text{kg}$ de água em $1\\,\\text{°C}$, qual será a elevação de temperatura $\\Delta T$? *(Prévia de Calorimetria — M10!)*",
      "parecer": "<strong>Energia em J:</strong> $W = P\\Delta t = 2.000\\,\\text{W} \\times 600\\,\\text{s} = 1{,}2\\times 10^6\\,\\text{J} = 1{,}2\\,\\text{MJ}$.<br><strong>Energia em kcal:</strong> $Q = 1{,}2\\times 10^6 / 4.184 \\approx 286{,}8\\,\\text{kcal}$.<br><strong>Aquecimento estimado:</strong> $\\Delta T = 286{,}8 / 50 \\approx \\mathbf{5{,}7\\,\\text{°C}}$ — exatamente o elo descoberto por Joule entre trabalho mecânico e calor!",
      "diagrama": "<svg viewBox=\"0 0 380 115\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Área sob gráfico F x d\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0F766E);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#CCFBF1);stroke:var(--primary,#0F766E);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0F766E);font:800 11.5px ui-monospace,monospace;}</style><line x1=\"40\" y1=\"90\" x2=\"345\" y2=\"90\" class=\"d-axis\"/><line x1=\"40\" y1=\"90\" x2=\"40\" y2=\"16\" class=\"d-axis\"/><polygon points=\"40,90 40,60 280,26 280,90\" fill=\"var(--primary,#0F766E)\" opacity=\"0.24\"/><line x1=\"40\" y1=\"60\" x2=\"280\" y2=\"26\" class=\"d-pri\"/><text x=\"160\" y=\"70\" text-anchor=\"middle\" class=\"d-ptxt\">Área = W (J)</text></svg>"
    }
  ],
  "banco": [
    {
      "id": "m1b1",
      "nivel": "basico",
      "q": "Uma força constante de $35\\,\\text{N}$ atua na mesma direção e sentido de um deslocamento de $8\\,\\text{m}$. Qual é o trabalho?",
      "alternativas": [
        "$28\\,\\text{J}$",
        "$4{,}38\\,\\text{J}$",
        "$140\\,\\text{J}$",
        "$280\\,\\text{J}$"
      ],
      "correta": 3,
      "gab": "$280\\,\\text{J}$",
      "res": "$W = 35 \\times 8 = 280\\,\\text{J}$."
    },
    {
      "id": "m1b2",
      "nivel": "basico",
      "q": "Uma força de $50\\,\\text{N}$ atua em sentido oposto ao deslocamento de $6\\,\\text{m}$. Calcule $W$ e classifique-o.",
      "alternativas": [
        "$-150\\,\\text{J}$",
        "$0\\,\\text{J}$",
        "$-300\\,\\text{J}$ (resistente)",
        "$+300\\,\\text{J}$"
      ],
      "correta": 2,
      "gab": "$-300\\,\\text{J}$ (resistente)",
      "res": "$\\theta = 180^\\circ \\implies \\cos 180^\\circ = -1 \\implies W = -300\\,\\text{J}$."
    },
    {
      "id": "m1b3",
      "nivel": "basico",
      "q": "Você segura uma mochila de $12\\,\\text{kg}$ parada na mão durante $5\\,\\text{min}$. Qual é o trabalho mecânico realizado sobre a mochila?",
      "alternativas": [
        "$0\\,\\text{J}$",
        "$120\\,\\text{J}$",
        "$60\\,\\text{J}$",
        "$12\\,\\text{J}$"
      ],
      "correta": 0,
      "gab": "$0\\,\\text{J}$",
      "res": "Não há deslocamento ($d = 0$), logo $W = 0$."
    },
    {
      "id": "m1b4",
      "nivel": "basico",
      "q": "Uma força perpendicular ao deslocamento realiza trabalho:",
      "alternativas": [
        "Infinito",
        "Negativo ($-Fd$)",
        "Máximo ($+Fd$)",
        "Nulo ($0\\,\\text{J}$)"
      ],
      "correta": 3,
      "gab": "Nulo ($0\\,\\text{J}$)",
      "res": "$\\cos 90^\\circ = 0 \\implies W = 0$."
    },
    {
      "id": "m1b5",
      "nivel": "basico",
      "q": "Um guindaste realiza $12.000\\,\\text{J}$ em $20\\,\\text{s}$. Qual é a potência média?",
      "alternativas": [
        "$600\\,\\text{W}$",
        "$240\\,\\text{W}$",
        "$2.400\\,\\text{W}$",
        "$60\\,\\text{W}$"
      ],
      "correta": 0,
      "gab": "$600\\,\\text{W}$",
      "res": "$P = W/\\Delta t = 12.000 / 20 = 600\\,\\text{W}$."
    },
    {
      "id": "m1b6",
      "nivel": "basico",
      "q": "Um carro se desloca em velocidade constante de $20\\,\\text{m/s}$ vencendo uma resistência total de $600\\,\\text{N}$. Qual é a potência útil do motor?",
      "alternativas": [
        "$12\\,\\text{kW}$ ($12.000\\,\\text{W}$)",
        "$1{,}2\\,\\text{kW}$",
        "$6\\,\\text{kW}$",
        "$30\\,\\text{W}$"
      ],
      "correta": 0,
      "gab": "$12\\,\\text{kW}$ ($12.000\\,\\text{W}$)",
      "res": "$P = F\\cdot v = 600 \\times 20 = 12.000\\,\\text{W} = 12\\,\\text{kW}$."
    },
    {
      "id": "m1b7",
      "nivel": "basico",
      "q": "Converta $2{,}0\\,\\text{kWh}$ para joules.",
      "alternativas": [
        "$3{,}6\\times 10^6\\,\\text{J}$",
        "$2{,}0\\times 10^6\\,\\text{J}$",
        "$7{,}2\\times 10^3\\,\\text{J}$",
        "$7{,}2\\times 10^6\\,\\text{J}$"
      ],
      "correta": 3,
      "gab": "$7{,}2\\times 10^6\\,\\text{J}$",
      "res": "$2{,}0 \\times 3{,}6\\times 10^6 = 7{,}2\\times 10^6\\,\\text{J}$."
    },
    {
      "id": "m1b8",
      "nivel": "basico",
      "q": "Qual é a potência aproximada em watts de um motor de $10\\,\\text{cv}$ ($1\\,\\text{cv} = 735{,}5\\,\\text{W}$)?",
      "alternativas": [
        "$7.355\\,\\text{W}$",
        "$7.457\\,\\text{W}$",
        "$735{,}5\\,\\text{W}$",
        "$10.000\\,\\text{W}$"
      ],
      "correta": 0,
      "gab": "$7.355\\,\\text{W}$",
      "res": "$10 \\times 735{,}5 = 7.355\\,\\text{W}$."
    },
    {
      "id": "m1b9",
      "nivel": "intermediario",
      "q": "Um trator aplica $800\\,\\text{N}$ a $60^\\circ$ acima da horizontal ao puxar um tronco por $15\\,\\text{m}$. Qual é o trabalho?",
      "alternativas": [
        "$10.392\\,\\text{J}$",
        "$12.000\\,\\text{J}$",
        "$3.000\\,\\text{J}$",
        "$6.000\\,\\text{J}$"
      ],
      "correta": 3,
      "gab": "$6.000\\,\\text{J}$",
      "res": "$W = 800 \\times 15 \\times 0{,}5 = 6.000\\,\\text{J}$."
    },
    {
      "id": "m1b10",
      "nivel": "intermediario",
      "q": "Uma força variável cresce linearmente de $10\\,\\text{N}$ (em $x = 0$) até $30\\,\\text{N}$ (em $x = 4\\,\\text{m}$). Qual é o trabalho realizado?",
      "gab": "$80\\,\\text{J}$",
      "res": "Área do trapézio: $W = \\frac{(10 + 30)\\times 4}{2} = 80\\,\\text{J}$."
    },
    {
      "id": "m1b11",
      "nivel": "intermediario",
      "q": "Um chuveiro de $5.500\\,\\text{W}$ funciona $12\\,\\text{min}$ por dia. Qual é o consumo energético diário em $\\text{kWh}$?",
      "gab": "$1{,}1\\,\\text{kWh}$",
      "res": "$12\\,\\text{min} = 0{,}2\\,\\text{h}$. $E = 5{,}5\\,\\text{kW} \\times 0{,}2\\,\\text{h} = 1{,}1\\,\\text{kWh}$."
    },
    {
      "id": "m1b12",
      "nivel": "intermediario",
      "q": "Um motor recebe $5.000\\,\\text{W}$ da rede e dissipa $1.250\\,\\text{W}$ em calor. Qual é o seu rendimento?",
      "gab": "$75\\%$",
      "res": "$P_{\\text{útil}} = 3.750\\,\\text{W} \\implies \\eta = 3.750/5.000 = 0{,}75 = 75\\%$."
    },
    {
      "id": "m1b13",
      "nivel": "intermediario",
      "q": "Calcule o trabalho da força elástica para esticar uma mola ($k = 400\\,\\text{N/m}$) de $x = 0$ até $x = 0{,}20\\,\\text{m}$ usando a área de $F \\times x$.",
      "gab": "$8\\,\\text{J}$",
      "res": "$F_{\\max} = kx = 80\\,\\text{N}$. Área do triângulo: $W = \\frac{0{,}20\\times 80}{2} = 8\\,\\text{J}$ (ou $\\frac{1}{2}kx^2$)."
    },
    {
      "id": "m1b14",
      "nivel": "desafiador",
      "q": "Um bloco de $10\\,\\text{kg}$ desloca-se $5\\,\\text{m}$ sobre uma mesa horizontal com $\\mu_c = 0{,}20$ ($g = 10\\,\\text{m/s}^2$) sob ação de $F = 50\\,\\text{N}$ horizontal. Calcule $W_F$, $W_{at}$ e $W_R$.",
      "gab": "$W_F = 250\\,\\text{J}$; $W_{at} = -100\\,\\text{J}$; $W_R = 150\\,\\text{J}$",
      "res": "$W_F = 50\\times 5 = 250\\,\\text{J}$. $f_{at} = 0{,}20\\times 100 = 20\\,\\text{N} \\implies W_{at} = -100\\,\\text{J}$. $W_R = 250 - 100 = 150\\,\\text{J}$."
    },
    {
      "id": "m1b15",
      "nivel": "desafiador",
      "q": "A força resultante sobre um carrinho varia com a posição como $F(x) = 20 - 4x$ (SI) de $x = 0$ até $x = 8\\,\\text{m}$. Qual é o trabalho líquido realizado?",
      "gab": "$32\\,\\text{J}$",
      "res": "$F$ cruza zero em $x = 5\\,\\text{m}$. De $0$ a $5$: área positiva $= \\frac{5\\times 20}{2} = +50\\,\\text{J}$. De $5$ a $8$: $F(8) = -12\\,\\text{N}$, área negativa $= -\\frac{3\\times 12}{2} = -18\\,\\text{J}$. Líquido: $50 - 18 = 32\\,\\text{J}$."
    },
    {
      "id": "m1b16",
      "nivel": "desafiador",
      "q": "Uma empilhadeira sobe uma rampa de $20^\\circ$ em velocidade constante de $2{,}0\\,\\text{m/s}$ carregando no total $1.500\\,\\text{kg}$ (sem atrito, $g = 10\\,\\text{m/s}^2$, $\\sin 20^\\circ \\approx 0{,}34$). Qual potência útil mínima é exigida?",
      "gab": "$\\approx 10{,}2\\,\\text{kW}$ ($\\approx 13{,}9\\,\\text{cv}$)",
      "res": "$F = P\\sin 20^\\circ = 15.000 \\times 0{,}34 = 5.100\\,\\text{N}$. $P = Fv = 5.100 \\times 2{,}0 = 10.200\\,\\text{W} = 10{,}2\\,\\text{kW}$."
    },
    {
      "id": "m1b17",
      "nivel": "desafiador",
      "q": "Uma esteira inclinada transporta $600$ sacos de $25\\,\\text{kg}$ por hora até uma altura de $6{,}0\\,\\text{m}$ ($g = 10\\,\\text{m/s}^2$). Com rendimento de $60\\%$, qual potência elétrica média consome?",
      "gab": "$\\approx 417\\,\\text{W}$",
      "res": "Massa/h $= 15.000\\,\\text{kg}$. $W_{\\text{útil}}/\\text{h} = 15.000 \\times 10 \\times 6 = 9\\times 10^5\\,\\text{J}$. $P_{\\text{útil}} = 9\\times 10^5 / 3600 = 250\\,\\text{W}$. $P_{\\text{el}} = 250/0{,}60 \\approx 416{,}7\\,\\text{W}$."
    },
    {
      "id": "m1b18",
      "nivel": "basico",
      "q": "Converta $250\\,\\text{cal}$ em joules ($1\\,\\text{cal} = 4{,}184\\,\\text{J}$).",
      "gab": "$1.046\\,\\text{J}$",
      "res": "$250 \\times 4{,}184 = 1.046\\,\\text{J}$."
    },
    {
      "id": "m1b19",
      "nivel": "basico",
      "q": "Um motor de $5\\,\\text{hp}$ ($1\\,\\text{hp} = 745{,}7\\,\\text{W}$) fornece aproximadamente quantos kilowatts?",
      "gab": "$\\approx 3{,}73\\,\\text{kW}$",
      "res": "$5 \\times 745{,}7 = 3.728{,}5\\,\\text{W} \\approx 3{,}73\\,\\text{kW}$."
    },
    {
      "id": "m1b20",
      "nivel": "basico",
      "q": "Qual é o trabalho da força peso sobre uma pedra de $2\\,\\text{kg}$ que cai $10\\,\\text{m}$ ($g = 10\\,\\text{m/s}^2$)?",
      "gab": "$+200\\,\\text{J}$",
      "res": "Na queda, peso e deslocamento têm mesmo sentido: $W_P = +mgh = 2 \\times 10 \\times 10 = +200\\,\\text{J}$."
    },
    {
      "id": "m1b21",
      "nivel": "intermediario",
      "q": "Uma pessoa empurra uma caixa por $6{,}0\\,\\text{m}$ com força horizontal de $120\\,\\text{N}$ em $15\\,\\text{s}$. Qual é a potência média desenvolvida?",
      "gab": "$48\\,\\text{W}$",
      "res": "$W = 120 \\times 6 = 720\\,\\text{J} \\implies P = 720 / 15 = 48\\,\\text{W}$."
    },
    {
      "id": "m1n1",
      "nivel": "basico",
      "q": "Uma força de $20\\,\\text{N}$ empurra um bloco por $6\\,\\text{m}$ no mesmo sentido. Qual o trabalho?",
      "alternativas": [
        "$3{,}33\\,\\text{J}$",
        "$26\\,\\text{J}$",
        "$120\\,\\text{J}$",
        "$60\\,\\text{J}$"
      ],
      "correta": 2,
      "gab": "$120\\,\\text{J}$",
      "res": "$W=20\\times 6=120\\,\\text{J}$."
    },
    {
      "id": "m1n2",
      "nivel": "basico",
      "q": "Qual a unidade de **trabalho** no SI?",
      "alternativas": [
        "pascal ($\\text{Pa}$)",
        "watt ($\\text{W}$)",
        "joule ($\\text{J}$)",
        "newton ($\\text{N}$)"
      ],
      "correta": 2,
      "gab": "joule ($\\text{J}$)",
      "res": "$1\\,\\text{J}=1\\,\\text{N}\\cdot\\text{m}$."
    },
    {
      "id": "m1n3",
      "nivel": "basico",
      "q": "Qual a unidade de **potência** no SI?",
      "alternativas": [
        "joule ($\\text{J}$)",
        "newton ($\\text{N}$)",
        "kWh",
        "watt ($\\text{W}$)"
      ],
      "correta": 3,
      "gab": "watt ($\\text{W}$)",
      "res": "$1\\,\\text{W}=1\\,\\text{J/s}$."
    },
    {
      "id": "m1n4",
      "nivel": "basico",
      "q": "Um motor realiza $3.000\\,\\text{J}$ em $5\\,\\text{s}$. Qual sua potência?",
      "alternativas": [
        "$300\\,\\text{W}$",
        "$60\\,\\text{W}$",
        "$600\\,\\text{W}$",
        "$15.000\\,\\text{W}$"
      ],
      "correta": 2,
      "gab": "$600\\,\\text{W}$",
      "res": "$P=3000/5=600\\,\\text{W}$."
    },
    {
      "id": "m1n5",
      "nivel": "basico",
      "q": "Se uma força faz $90^\\circ$ com o deslocamento, seu trabalho é:",
      "alternativas": [
        "$-Fd$",
        "$Fd$",
        "$Fd/2$",
        "$0\\,\\text{J}$"
      ],
      "correta": 3,
      "gab": "$0\\,\\text{J}$",
      "res": "$\\cos 90^\\circ = 0$."
    },
    {
      "id": "m1n6",
      "nivel": "basico",
      "q": "Uma força oposta ao movimento realiza trabalho:",
      "alternativas": [
        "Infinito",
        "Resistente (negativo)",
        "Nulo",
        "Motor (positivo)"
      ],
      "correta": 1,
      "gab": "Resistente (negativo)",
      "res": "$\\cos 180^\\circ=-1$."
    },
    {
      "id": "m1n7",
      "nivel": "basico",
      "q": "Um carro a $10\\,\\text{m/s}$ vence resistência de $400\\,\\text{N}$. Qual a potência útil?",
      "alternativas": [
        "$40\\,\\text{W}$",
        "$400\\,\\text{W}$",
        "$40\\,\\text{kW}$",
        "$4\\,\\text{kW}$"
      ],
      "correta": 3,
      "gab": "$4\\,\\text{kW}$",
      "res": "$P=Fv=400(10)=4.000\\,\\text{W}=4\\,\\text{kW}$."
    },
    {
      "id": "m1n8",
      "nivel": "basico",
      "q": "Converta $1{,}0\\,\\text{kWh}$ para joules.",
      "alternativas": [
        "$60\\times 10^3\\,\\text{J}$",
        "$1.000\\,\\text{J}$",
        "$3{,}6\\times 10^3\\,\\text{J}$",
        "$3{,}6\\times 10^6\\,\\text{J}$"
      ],
      "correta": 3,
      "gab": "$3{,}6\\times 10^6\\,\\text{J}$",
      "res": "$1000\\,\\text{W}\\times 3600\\,\\text{s}$."
    },
    {
      "id": "m1n9",
      "nivel": "basico",
      "q": "Quanto vale aproximadamente $1\\,\\text{cv}$ em watts?",
      "alternativas": [
        "$3{,}6\\,\\text{W}$",
        "$500\\,\\text{W}$",
        "$1.000\\,\\text{W}$",
        "$735{,}5\\,\\text{W}$"
      ],
      "correta": 3,
      "gab": "$735{,}5\\,\\text{W}$",
      "res": "Conversão padrão de engenharia."
    },
    {
      "id": "m1n10",
      "nivel": "basico",
      "q": "A área sob o gráfico $F \\times d$ representa:",
      "alternativas": [
        "Trabalho $W$",
        "Potência $P$",
        "Impulso $J$",
        "Aceleração $a$"
      ],
      "correta": 0,
      "gab": "Trabalho $W$",
      "res": "Integral da força pelo deslocamento."
    },
    {
      "id": "m1n11",
      "nivel": "basico",
      "q": "O trabalho é grandeza:",
      "alternativas": [
        "Vetorial",
        "Escalar",
        "Adimensional",
        "Tensorial"
      ],
      "correta": 1,
      "gab": "Escalar",
      "res": "Produto escalar $\\vec{F}\\cdot\\vec{d}$."
    },
    {
      "id": "m1n12",
      "nivel": "basico",
      "q": "Uma máquina recebe $1.000\\,\\text{W}$ e entrega $800\\,\\text{W}$ úteis. Qual seu rendimento $\\eta$?",
      "alternativas": [
        "$125\\%$",
        "$20\\%$",
        "$80\\%$",
        "$8\\%$"
      ],
      "correta": 2,
      "gab": "$80\\%$",
      "res": "$\\eta = 800/1000 = 80\\%$."
    },
    {
      "id": "m1n13",
      "nivel": "basico",
      "q": "Para $F=50\\,\\text{N}$, $d=4\\,\\text{m}$ e $\\theta=60^\\circ$, qual $W$?",
      "alternativas": [
        "$50\\,\\text{J}$",
        "$200\\,\\text{J}$",
        "$173\\,\\text{J}$",
        "$100\\,\\text{J}$"
      ],
      "correta": 3,
      "gab": "$100\\,\\text{J}$",
      "res": "$50(4)(0{,}5)=100\\,\\text{J}$."
    },
    {
      "id": "m1n14",
      "nivel": "intermediario",
      "q": "Uma bomba eleva $200\\,\\text{kg}$ de água a $15\\,\\text{m}$ em $10\\,\\text{s}$ ($g=10$). Qual a potência útil?",
      "alternativas": [
        "$1{,}5\\,\\text{kW}$",
        "$30\\,\\text{kW}$",
        "$300\\,\\text{W}$",
        "$3\\,\\text{kW}$"
      ],
      "correta": 3,
      "gab": "$3\\,\\text{kW}$",
      "res": "$P=mgh/t=200(10)(15)/10=3.000\\,\\text{W}$."
    },
    {
      "id": "m1n15",
      "nivel": "intermediario",
      "q": "Se a bomba acima tem rendimento de $60\\%$, qual a potência elétrica exigida?",
      "alternativas": [
        "$1{,}8\\,\\text{kW}$",
        "$3\\,\\text{kW}$",
        "$5\\,\\text{kW}$",
        "$6\\,\\text{kW}$"
      ],
      "correta": 2,
      "gab": "$5\\,\\text{kW}$",
      "res": "$P_{\\text{tot}}=3/0{,}6=5\\,\\text{kW}$."
    },
    {
      "id": "m1n16",
      "nivel": "intermediario",
      "q": "Um gráfico $F\\times d$ é um triângulo de base $10\\,\\text{m}$ e altura $40\\,\\text{N}$. Qual $W$?",
      "alternativas": [
        "$50\\,\\text{J}$",
        "$100\\,\\text{J}$",
        "$400\\,\\text{J}$",
        "$200\\,\\text{J}$"
      ],
      "correta": 3,
      "gab": "$200\\,\\text{J}$",
      "res": "$(10\\cdot 40)/2=200\\,\\text{J}$."
    },
    {
      "id": "m1n17",
      "nivel": "intermediario",
      "q": "Um motor de $2\\,\\text{kW}$ opera por $30\\,\\text{min}$. Qual a energia consumida em $\\text{kWh}$?",
      "alternativas": [
        "$0{,}5\\,\\text{kWh}$",
        "$2{,}0\\,\\text{kWh}$",
        "$1{,}0\\,\\text{kWh}$",
        "$60\\,\\text{kWh}$"
      ],
      "correta": 2,
      "gab": "$1{,}0\\,\\text{kWh}$",
      "res": "$2\\times 0{,}5=1{,}0\\,\\text{kWh}$."
    },
    {
      "id": "m1n18",
      "nivel": "intermediario",
      "q": "Um bloco de $5\\,\\text{kg}$ é empurrado por $40\\,\\text{N}$ com atrito $10\\,\\text{N}$ por $8\\,\\text{m}$. Qual $W_{\\text{resultante}}$?",
      "alternativas": [
        "$400\\,\\text{J}$",
        "$320\\,\\text{J}$",
        "$240\\,\\text{J}$",
        "$80\\,\\text{J}$"
      ],
      "correta": 2,
      "gab": "$240\\,\\text{J}$",
      "res": "$(40-10)(8)=240\\,\\text{J}$."
    },
    {
      "id": "m1n19",
      "nivel": "intermediario",
      "q": "Um guindaste de $5\\,\\text{kW}$ ergue uma carga de $2.500\\,\\text{N}$ a velocidade constante. Qual essa velocidade?",
      "alternativas": [
        "$2{,}0\\,\\text{m/s}$",
        "$1{,}0\\,\\text{m/s}$",
        "$0{,}5\\,\\text{m/s}$",
        "$5{,}0\\,\\text{m/s}$"
      ],
      "correta": 0,
      "gab": "$2{,}0\\,\\text{m/s}$",
      "res": "$v=5000/2500=2{,}0\\,\\text{m/s}$."
    },
    {
      "id": "m1n20",
      "nivel": "intermediario",
      "q": "Um chuveiro de $5{,}5\\,\\text{kW}$ ligado por $20\\,\\text{min}$ por dia consome em $30$ dias:",
      "alternativas": [
        "$165\\,\\text{kWh}$",
        "$33\\,\\text{kWh}$",
        "$55\\,\\text{kWh}$",
        "$11\\,\\text{kWh}$"
      ],
      "correta": 2,
      "gab": "$55\\,\\text{kWh}$",
      "res": "$5{,}5\\times (20/60)\\times 30 = 55\\,\\text{kWh}$."
    },
    {
      "id": "m1n21",
      "nivel": "desafiador",
      "q": "Uma força variável $F(x)=3x^2+2$ ($\\text{N}$) atua de $x=0$ a $x=2\\,\\text{m}$. Qual o trabalho realizado?",
      "alternativas": [
        "$16\\,\\text{J}$",
        "$10\\,\\text{J}$",
        "$8\\,\\text{J}$",
        "$12\\,\\text{J}$"
      ],
      "correta": 3,
      "gab": "$12\\,\\text{J}$",
      "res": "$\\int_0^2(3x^2+2)\\,dx = [x^3+2x]_0^2 = 8+4=12\\,\\text{J}$."
    }
  ]
};
})();
