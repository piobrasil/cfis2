/* =========================================================================
   CFIS II — Módulo M0 • Revisão de Física I & Formulário-Ponte
   Questões baseadas em SAGGIORO, B. Z. Física Geral II (Cap. 1)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.M0_QUESTOES = {
  "professor": [
    {
      "id": "m0p1",
      "origem": "Professor • Saggioro Cap. 1 (Ex. 3, Vunesp)",
      "enunciado": "Um automóvel percorre $90\\,\\text{km}$ a $60\\,\\text{km/h}$, depois $100\\,\\text{km}$ a $100\\,\\text{km/h}$ e por fim $210\\,\\text{km}$ a $60\\,\\text{km/h}$. Calcule a velocidade média no trajeto total.",
      "gab": "$v_m \\approx 66{,}7\\,\\text{km/h}$",
      "res": "Calcule os tempos: $\\Delta t_1 = 90/60 = 1{,}5\\,\\text{h}$, $\\Delta t_2 = 100/100 = 1{,}0\\,\\text{h}$, $\\Delta t_3 = 210/60 = 3{,}5\\,\\text{h}$. Total: $\\Delta s = 400\\,\\text{km}$ e $\\Delta t = 6{,}0\\,\\text{h} \\implies v_m = 400/6 \\approx 66{,}7\\,\\text{km/h}$.",
      "diagrama": "<svg viewBox=\"0 0 360 100\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Conversões SI rápidas\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0F766E);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#CCFBF1);stroke:var(--primary,#0F766E);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0F766E);font:800 11.5px ui-monospace,monospace;}</style><text x=\"180\" y=\"36\" text-anchor=\"middle\" class=\"d-ptxt\">1 m³ = 1.000 L  •  1 t = 1.000 kg</text><text x=\"180\" y=\"64\" text-anchor=\"middle\" class=\"d-sub\">km/h ÷ 3,6 = m/s  •  ρ = m/V (kg/m³)</text></svg>"
    },
    {
      "id": "m0p2",
      "origem": "Professor • Saggioro Cap. 1 (Ex. 7, UFRJ)",
      "enunciado": "Um avião decola do repouso em pista retilínea com aceleração média de $2{,}0\\,\\text{m/s}^2$, atingindo $80\\,\\text{m/s}$. Determine: (a) o tempo de permanência na pista; (b) o menor comprimento possível da pista.",
      "gab": "(a) $40\\,\\text{s}$ • (b) $1.600\\,\\text{m}$",
      "res": "(a) $v = v_0 + at \\implies 80 = 2{,}0t \\implies t = 40\\,\\text{s}$. (b) $v^2 = v_0^2 + 2a\\Delta s \\implies 6400 = 4\\Delta s \\implies \\Delta s = 1.600\\,\\text{m}$."
    },
    {
      "id": "m0p3",
      "origem": "Professor • Saggioro Cap. 1 (Ex. 8, Vunesp)",
      "enunciado": "Desprezando a resistência do ar, uma maçã cai do repouso de uma altura de $5{,}0\\,\\text{m}$ ($g = 10\\,\\text{m/s}^2$). Qual é sua velocidade ao chegar ao solo, em $\\text{km/h}$?",
      "gab": "$36\\,\\text{km/h}$",
      "res": "Torricelli: $v^2 = 2gh = 2(10)(5) = 100 \\implies v = 10\\,\\text{m/s} = 10 \\times 3{,}6 = 36\\,\\text{km/h}$."
    },
    {
      "id": "m0p4",
      "origem": "Professor • Dinâmica & Atrito",
      "enunciado": "Um bloco de $10\\,\\text{kg}$ é puxado sobre superfície horizontal ($\\mu_c = 0{,}20$, $g = 10\\,\\text{m/s}^2$) por uma força horizontal $F = 50\\,\\text{N}$. Calcule a força de atrito cinético e a aceleração do bloco.",
      "gab": "$f_{at} = 20\\,\\text{N}$ • $a = 3{,}0\\,\\text{m/s}^2$",
      "res": "$N = P = 100\\,\\text{N} \\implies f_{at} = \\mu_c N = 0{,}20 \\times 100 = 20\\,\\text{N}$. Pela 2ª Lei: $F - f_{at} = ma \\implies 30 = 10a \\implies a = 3{,}0\\,\\text{m/s}^2$."
    }
  ],
  "aluno": [
    {
      "id": "m0a1",
      "origem": "Aluno • Saggioro Cap. 1 (Ex. 1, UEL)",
      "enunciado": "Em 1984, Amyr Klink remou aproximadamente $7.000\\,\\text{km}$ em $100$ dias pelo Atlântico. Qual foi sua velocidade média aproximada em $\\text{km/h}$?",
      "gab": "R.: $\\approx 2{,}9\\,\\text{km/h}$",
      "res": "$\\Delta t = 100 \\times 24 = 2.400\\,\\text{h} \\implies v_m = 7.000 / 2.400 \\approx 2{,}92\\,\\text{km/h}$."
    },
    {
      "id": "m0a2",
      "origem": "Aluno • Saggioro Cap. 1 (Ex. 2, Fuvest)",
      "enunciado": "Uma pessoa caminha numa pista de $300\\,\\text{m}$ com velocidade média de $1{,}5\\,\\text{m/s}$. Quantas voltas ela completa em $40\\,\\text{min}$?",
      "gab": "R.: $12$ voltas",
      "res": "$\\Delta t = 40 \\times 60 = 2.400\\,\\text{s} \\implies \\Delta s = 1{,}5 \\times 2.400 = 3.600\\,\\text{m}$. Voltas: $3.600 / 300 = 12$."
    },
    {
      "id": "m0a3",
      "origem": "Aluno • Saggioro Cap. 1 (Ex. 9, Vunesp)",
      "enunciado": "Fisicamente, a obrigatoriedade do uso do cinto de segurança nos automóveis está diretamente relacionada a qual lei fundamental?",
      "gab": "R.: 1ª Lei de Newton (Inércia)",
      "res": "Em uma freada brusca ou colisão, por inércia o passageiro tende a continuar em movimento; o cinto aplica a força que o desacelera junto ao veículo."
    },
    {
      "id": "m0a4",
      "origem": "Aluno • Decomposição Vetorial",
      "enunciado": "Uma força de $100\\,\\text{N}$ é aplicada a $60^\\circ$ acima da horizontal. Determine suas componentes $F_x$ e $F_y$. (Dados: $\\cos 60^\\circ = 0{,}5$; $\\sin 60^\\circ \\approx 0{,}87$.)",
      "gab": "R.: $F_x = 50\\,\\text{N}$ • $F_y \\approx 87\\,\\text{N}$",
      "res": "$F_x = F\\cos 60^\\circ = 100 \\times 0{,}5 = 50\\,\\text{N}$; $F_y = F\\sin 60^\\circ \\approx 100 \\times 0{,}87 = 87\\,\\text{N}$."
    },
    {
      "id": "m0a5",
      "origem": "Aluno • Plano Inclinado",
      "enunciado": "Um caixote de $20\\,\\text{kg}$ repousa sobre uma rampa de $30^\\circ$ ($g = 10\\,\\text{m/s}^2$). Calcule as componentes do peso $P_x$ (paralela) e $P_y$ (perpendicular).",
      "gab": "R.: $P_x = 100\\,\\text{N}$ • $P_y \\approx 173\\,\\text{N}$",
      "res": "$P = 200\\,\\text{N}$. $P_x = P\\sin 30^\\circ = 100\\,\\text{N}$; $P_y = P\\cos 30^\\circ \\approx 200 \\times 0{,}866 \\approx 173\\,\\text{N}$."
    },
    {
      "id": "m0a6",
      "origem": "Aluno • Conversão de Área e Volume",
      "enunciado": "Converta para o SI: (a) $500\\,\\text{cm}^2$; (b) $250\\,\\text{L}$; (c) $1{,}2\\,\\text{g/cm}^3$.",
      "gab": "R.: (a) $0{,}05\\,\\text{m}^2$; (b) $0{,}25\\,\\text{m}^3$; (c) $1.200\\,\\text{kg/m}^3$",
      "res": "$1\\,\\text{m}^2 = 10^4\\,\\text{cm}^2$; $1\\,\\text{m}^3 = 1.000\\,\\text{L}$; $1\\,\\text{g/cm}^3 = 1.000\\,\\text{kg/m}^3$."
    }
  ],
  "situacoesProblema": [
    {
      "id": "m0sp1",
      "tag": "SP1 • Ponte Física I → II",
      "titulo": "Rampa de Carga Industrial: Quando a Força Precisa Vencer o Atrito e a Gravidade",
      "bloom": "Aplicação & Modelagem",
      "texto": "Um pallet de $120\\,\\text{kg}$ precisa subir uma rampa de $5{,}0\\,\\text{m}$ de comprimento inclinada a $30^\\circ$ com velocidade constante ($g = 10\\,\\text{m/s}^2$, $\\mu_c = 0{,}25$). Qual deve ser a força paralela à rampa exercida pelo guincho? Qual altura vertical $h$ o pallet atinge? Guarde esses valores: em **M1**, você verá que o produto $F \\cdot d$ dá exatamente o trabalho do guincho!",
      "parecer": "<strong>Peso:</strong> $P = 1.200\\,\\text{N}$. <strong>Componentes:</strong> $P_x = 1200\\sin 30^\\circ = 600\\,\\text{N}$; $N = P_y = 1200\\cos 30^\\circ \\approx 1.039\\,\\text{N}$.<br><strong>Atrito cinético:</strong> $f_{at} = 0{,}25 \\times 1039 \\approx 260\\,\\text{N}$.<br><strong>Força do guincho (MRU):</strong> $F = P_x + f_{at} \\approx 860\\,\\text{N}$.<br><strong>Altura vertical:</strong> $h = d\\sin 30^\\circ = 2{,}5\\,\\text{m}$.<br><em>Ponte para M1:</em> $W_{\\text{guincho}} = F\\cdot d \\approx 4.300\\,\\text{J}$; $W_P = -mgh = -3.000\\,\\text{J}$; $W_{at} \\approx -1.300\\,\\text{J}$ — soma $= 0$!",
      "diagrama": "<svg viewBox=\"0 0 380 115\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Ponte Física I para Física II\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0F766E);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#CCFBF1);stroke:var(--primary,#0F766E);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0F766E);font:800 11.5px ui-monospace,monospace;}</style><rect x=\"20\" y=\"30\" width=\"135\" height=\"48\" rx=\"8\" class=\"d-card\"/><text x=\"87\" y=\"52\" text-anchor=\"middle\" class=\"d-txt\">Forças &amp; Leis</text><text x=\"87\" y=\"68\" text-anchor=\"middle\" class=\"d-sub\">F_R = m·a</text><line x1=\"158\" y1=\"54\" x2=\"218\" y2=\"54\" class=\"d-pri\"/><polygon points=\"218,54 209,49 209,59\" fill=\"var(--primary,#0F766E)\"/><rect x=\"222\" y=\"30\" width=\"138\" height=\"48\" rx=\"8\" class=\"d-box\"/><text x=\"291\" y=\"52\" text-anchor=\"middle\" class=\"d-ptxt\">Energia &amp; Fluidos</text><text x=\"291\" y=\"68\" text-anchor=\"middle\" class=\"d-sub\">W = F·d  •  p = F/A</text></svg>"
    },
    {
      "id": "m0sp2",
      "tag": "SP2 • Diagnóstico de Erros de Unidade",
      "titulo": "O Perigo de Misturar Unidades em Projetos de Transportes",
      "bloom": "Análise Crítica",
      "texto": "Um relatório preliminar de bombeamento registrou: vazão $Q = 120\\,\\text{L/min}$, massa específica $\\rho = 1{,}0\\,\\text{g/cm}^3$, área da tubulação $A = 20\\,\\text{cm}^2$ e pressão $p = 2{,}0\\,\\text{bar}$. Converta todos os dados para o SI e calcule a velocidade média de escoamento $v = Q/A$.",
      "parecer": "<strong>Conversões SI:</strong> $Q = 120\\times 10^{-3}/60 = 2{,}0\\times 10^{-3}\\,\\text{m}^3/\\text{s}$; $\\rho = 1.000\\,\\text{kg/m}^3$; $A = 20\\times 10^{-4} = 2{,}0\\times 10^{-3}\\,\\text{m}^2$; $p = 2{,}0\\times 10^5\\,\\text{Pa}$.<br><strong>Velocidade:</strong> $v = Q/A = \\frac{2{,}0\\times 10^{-3}}{2{,}0\\times 10^{-3}} = \\mathbf{1{,}0\\,\\text{m/s}}$.",
      "diagrama": "<svg viewBox=\"0 0 380 110\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Decomposição em plano inclinado\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0F766E);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#CCFBF1);stroke:var(--primary,#0F766E);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0F766E);font:800 11.5px ui-monospace,monospace;}</style><polygon points=\"45,86 285,86 285,26\" class=\"d-card\"/><text x=\"95\" y=\"80\" class=\"d-sub\">30°</text><text x=\"220\" y=\"45\" class=\"d-ptxt\">a = g·senθ</text><text x=\"200\" y=\"102\" text-anchor=\"middle\" class=\"d-sub\">P_x = mg·senθ   •   N = mg·cosθ</text></svg>"
    }
  ],
  "banco": [
    {
      "id": "m0b1",
      "nivel": "basico",
      "q": "Converta $108\\,\\text{km/h}$ para $\\text{m/s}$.",
      "alternativas": [
        "$388{,}8\\,\\text{m/s}$",
        "$30\\,\\text{m/s}$",
        "$20\\,\\text{m/s}$",
        "$10\\,\\text{m/s}$"
      ],
      "correta": 1,
      "gab": "$30\\,\\text{m/s}$",
      "res": "$108 \\div 3{,}6 = 30\\,\\text{m/s}$."
    },
    {
      "id": "m0b2",
      "nivel": "basico",
      "q": "Converta $15\\,\\text{m/s}$ para $\\text{km/h}$.",
      "alternativas": [
        "$4{,}17\\,\\text{km/h}$",
        "$54\\,\\text{km/h}$",
        "$36\\,\\text{km/h}$",
        "$60\\,\\text{km/h}$"
      ],
      "correta": 1,
      "gab": "$54\\,\\text{km/h}$",
      "res": "$15 \\times 3{,}6 = 54\\,\\text{km/h}$."
    },
    {
      "id": "m0b3",
      "nivel": "basico",
      "q": "Qual é o peso de uma massa de $65\\,\\text{kg}$ em um local onde $g = 10\\,\\text{m/s}^2$?",
      "alternativas": [
        "$65\\,\\text{N}$",
        "$6{,}5\\,\\text{N}$",
        "$6.500\\,\\text{N}$",
        "$650\\,\\text{N}$"
      ],
      "correta": 3,
      "gab": "$650\\,\\text{N}$",
      "res": "$P = mg = 65 \\times 10 = 650\\,\\text{N}$."
    },
    {
      "id": "m0b4",
      "nivel": "basico",
      "q": "Um corpo de $4\\,\\text{kg}$ acelera a $3\\,\\text{m/s}^2$. Qual é a força resultante?",
      "alternativas": [
        "$12\\,\\text{N}$",
        "$7\\,\\text{N}$",
        "$24\\,\\text{N}$",
        "$1{,}33\\,\\text{N}$"
      ],
      "correta": 0,
      "gab": "$12\\,\\text{N}$",
      "res": "$F_R = ma = 4 \\times 3 = 12\\,\\text{N}$."
    },
    {
      "id": "m0b5",
      "nivel": "basico",
      "q": "Quantos litros cabem em $2{,}5\\,\\text{m}^3$?",
      "alternativas": [
        "$25\\,\\text{L}$",
        "$2.500\\,\\text{L}$",
        "$25.000\\,\\text{L}$",
        "$250\\,\\text{L}$"
      ],
      "correta": 1,
      "gab": "$2.500\\,\\text{L}$",
      "res": "$1\\,\\text{m}^3 = 1.000\\,\\text{L} \\implies 2{,}5 \\times 1.000 = 2.500\\,\\text{L}$."
    },
    {
      "id": "m0b6",
      "nivel": "basico",
      "q": "Um móvel em MRUV parte do repouso com $a = 4\\,\\text{m/s}^2$. Qual é sua velocidade após $5\\,\\text{s}$?",
      "alternativas": [
        "$9\\,\\text{m/s}$",
        "$50\\,\\text{m/s}$",
        "$10\\,\\text{m/s}$",
        "$20\\,\\text{m/s}$"
      ],
      "correta": 3,
      "gab": "$20\\,\\text{m/s}$",
      "res": "$v = v_0 + at = 0 + 4(5) = 20\\,\\text{m/s}$."
    },
    {
      "id": "m0b7",
      "nivel": "basico",
      "q": "Qual é a unidade de massa específica (densidade) no SI?",
      "alternativas": [
        "$\\text{g/L}$",
        "$\\text{N/m}^3$",
        "$\\text{kg/m}^3$",
        "$\\text{kg/m}^2$"
      ],
      "correta": 2,
      "gab": "$\\text{kg/m}^3$",
      "res": "$\\rho = m/V \\implies \\text{kg}/\\text{m}^3$."
    },
    {
      "id": "m0b8",
      "nivel": "basico",
      "q": "Se um vetor $\\vec{F}$ tem módulo $40\\,\\text{N}$ e faz $0^\\circ$ com o eixo $x$, qual é sua componente $F_x$?",
      "alternativas": [
        "$34{,}6\\,\\text{N}$",
        "$0\\,\\text{N}$",
        "$20\\,\\text{N}$",
        "$40\\,\\text{N}$"
      ],
      "correta": 3,
      "gab": "$40\\,\\text{N}$",
      "res": "$F_x = 40\\cos 0^\\circ = 40\\,\\text{N}$."
    },
    {
      "id": "m0b9",
      "nivel": "intermediario",
      "q": "No gráfico $v \\times t$, a velocidade sobe linearmente de $0$ a $10\\,\\text{m/s}$ em $4\\,\\text{s}$ e mantém-se constante por mais $6\\,\\text{s}$. Qual é o deslocamento total?",
      "gab": "$80\\,\\text{m}$",
      "res": "Área = triângulo ($\\frac{4\\cdot 10}{2} = 20$) + retângulo ($6\\cdot 10 = 60$) $= 80\\,\\text{m}$."
    },
    {
      "id": "m0b10",
      "nivel": "intermediario",
      "q": "Um bloco de $8\\,\\text{kg}$ desliza em rampa lisa de $30^\\circ$ ($g = 10\\,\\text{m/s}^2$). Qual é sua aceleração?",
      "alternativas": [
        "$8{,}66\\,\\text{m/s}^2$",
        "$2{,}5\\,\\text{m/s}^2$",
        "$5\\,\\text{m/s}^2$",
        "$10\\,\\text{m/s}^2$"
      ],
      "correta": 2,
      "gab": "$5\\,\\text{m/s}^2$",
      "res": "$a = g\\sin 30^\\circ = 10 \\times 0{,}5 = 5\\,\\text{m/s}^2$."
    },
    {
      "id": "m0b11",
      "nivel": "intermediario",
      "q": "Um carro a $20\\,\\text{m/s}$ freia uniformemente com $|a| = 5\\,\\text{m/s}^2$ até parar. Qual é a distância de frenagem?",
      "gab": "$40\\,\\text{m}$",
      "res": "$0 = 20^2 - 2(5)\\Delta s \\implies \\Delta s = 400/10 = 40\\,\\text{m}$."
    },
    {
      "id": "m0b12",
      "nivel": "intermediario",
      "q": "Uma mola de constante $k = 200\\,\\text{N/m}$ é esticada em $15\\,\\text{cm}$. Qual é a força elástica?",
      "gab": "$30\\,\\text{N}$",
      "res": "$x = 0{,}15\\,\\text{m} \\implies F = kx = 200 \\times 0{,}15 = 30\\,\\text{N}$."
    },
    {
      "id": "m0b13",
      "nivel": "desafiador",
      "q": "Duas forças perpendiculares de $9\\,\\text{N}$ e $12\\,\\text{N}$ atuam sobre um bloco de $3\\,\\text{kg}$. Qual é a aceleração resultante?",
      "gab": "$5\\,\\text{m/s}^2$",
      "res": "$F_R = \\sqrt{9^2 + 12^2} = 15\\,\\text{N} \\implies a = 15/3 = 5\\,\\text{m/s}^2$."
    },
    {
      "id": "m0b14",
      "nivel": "desafiador",
      "q": "Um bloco está na iminência de deslizar em uma rampa inclinada de $\\theta$ onde $\\sin\\theta = 0{,}6$ e $\\cos\\theta = 0{,}8$. Determine $\\mu_e$.",
      "gab": "$\\mu_e = 0{,}75$",
      "res": "$\\mu_e = \\tan\\theta = \\sin\\theta/\\cos\\theta = 0{,}6/0{,}8 = 0{,}75$."
    },
    {
      "id": "m0b15",
      "nivel": "desafiador",
      "q": "Mostre que $1\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}^2$ é equivalente a $1\\,\\text{N}\\cdot\\text{m}$ (Joule).",
      "gab": "$1\\,\\text{J} = 1\\,\\text{N}\\cdot\\text{m} = 1\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}^2$",
      "res": "Como $1\\,\\text{N} = 1\\,\\text{kg}\\cdot\\text{m/s}^2$, multiplicando por $\\text{m}$ obtemos $\\text{kg}\\cdot\\text{m}^2/\\text{s}^2$."
    },
    {
      "id": "m0b16",
      "nivel": "basico",
      "q": "Converta $250\\,\\text{cm}^2$ para $\\text{m}^2$.",
      "gab": "$0{,}025\\,\\text{m}^2$",
      "res": "$1\\,\\text{m}^2 = 10^4\\,\\text{cm}^2 \\implies 250 \\div 10.000 = 0{,}025\\,\\text{m}^2$."
    },
    {
      "id": "m0b17",
      "nivel": "basico",
      "q": "Um óleo tem massa específica de $0{,}80\\,\\text{g/cm}^3$. Qual é esse valor em $\\text{kg/m}^3$?",
      "gab": "$800\\,\\text{kg/m}^3$",
      "res": "$0{,}80 \\times 1.000 = 800\\,\\text{kg/m}^3$."
    },
    {
      "id": "m0b18",
      "nivel": "basico",
      "q": "Um corpo de $2\\,\\text{kg}$ move-se em MRU a $10\\,\\text{m/s}$. Qual é a força resultante sobre ele?",
      "gab": "$0\\,\\text{N}$",
      "res": "Velocidade constante implica $a = 0 \\implies F_R = ma = 0\\,\\text{N}$."
    },
    {
      "id": "m0b19",
      "nivel": "intermediario",
      "q": "Um bloco de $6\\,\\text{kg}$ sobe uma rampa com velocidade constante sob $F = 45\\,\\text{N}$ paralela à rampa. Se $P_x = 30\\,\\text{N}$, qual é o módulo da força de atrito?",
      "gab": "$15\\,\\text{N}$",
      "res": "Em MRU: $F = P_x + f_{at} \\implies f_{at} = 45 - 30 = 15\\,\\text{N}$ (descendo a rampa)."
    },
    {
      "id": "m0b20",
      "nivel": "intermediario",
      "q": "Converta uma vazão de $180\\,\\text{L/min}$ para o SI ($\\text{m}^3/\\text{s}$).",
      "gab": "$3{,}0\\times 10^{-3}\\,\\text{m}^3/\\text{s}$",
      "res": "$180\\,\\text{L/min} = 3\\,\\text{L/s} = 3\\times 10^{-3}\\,\\text{m}^3/\\text{s}$."
    },
    {
      "id": "m0b21",
      "nivel": "desafiador",
      "q": "Um bloco de $5\\,\\text{kg}$ desliza em rampa de $37^\\circ$ ($\\sin 37^\\circ = 0{,}6$; $\\cos 37^\\circ = 0{,}8$; $g = 10\\,\\text{m/s}^2$) com $\\mu_c = 0{,}25$. Calcule sua aceleração de descida.",
      "gab": "$4{,}0\\,\\text{m/s}^2$",
      "res": "$P_x = 50(0{,}6) = 30\\,\\text{N}$; $N = 50(0{,}8) = 40\\,\\text{N}$; $f_{at} = 0{,}25(40) = 10\\,\\text{N}$. Logo $a = (30 - 10)/5 = 4{,}0\\,\\text{m/s}^2$."
    },
    {
      "id": "m0n1",
      "nivel": "basico",
      "q": "Converta $72\\,\\text{km/h}$ para $\\text{m/s}$.",
      "alternativas": [
        "$10\\,\\text{m/s}$",
        "$259{,}2\\,\\text{m/s}$",
        "$20\\,\\text{m/s}$",
        "$15\\,\\text{m/s}$"
      ],
      "correta": 2,
      "gab": "$20\\,\\text{m/s}$",
      "res": "$72/3{,}6=20\\,\\text{m/s}$."
    },
    {
      "id": "m0n2",
      "nivel": "basico",
      "q": "Converta $10\\,\\text{m/s}$ para $\\text{km/h}$.",
      "alternativas": [
        "$40\\,\\text{km/h}$",
        "$36\\,\\text{km/h}$",
        "$30\\,\\text{km/h}$",
        "$2{,}78\\,\\text{km/h}$"
      ],
      "correta": 1,
      "gab": "$36\\,\\text{km/h}$",
      "res": "$10\\times 3{,}6=36\\,\\text{km/h}$."
    },
    {
      "id": "m0n3",
      "nivel": "basico",
      "q": "Qual a unidade de **força** no SI?",
      "alternativas": [
        "pascal ($\\text{Pa}$)",
        "newton ($\\text{N}$)",
        "joule ($\\text{J}$)",
        "watt ($\\text{W}$)"
      ],
      "correta": 1,
      "gab": "newton ($\\text{N}$)",
      "res": "$1\\,\\text{N}=1\\,\\text{kg}\\cdot\\text{m/s}^2$."
    },
    {
      "id": "m0n4",
      "nivel": "basico",
      "q": "Qual o peso de $20\\,\\text{kg}$ com $g=10\\,\\text{m/s}^2$?",
      "alternativas": [
        "$200\\,\\text{N}$",
        "$2\\,\\text{N}$",
        "$2.000\\,\\text{N}$",
        "$20\\,\\text{N}$"
      ],
      "correta": 0,
      "gab": "$200\\,\\text{N}$",
      "res": "$P=mg=200\\,\\text{N}$."
    },
    {
      "id": "m0n5",
      "nivel": "basico",
      "q": "Converta $500\\,\\text{L}$ para $\\text{m}^3$.",
      "alternativas": [
        "$5\\,\\text{m}^3$",
        "$50\\,\\text{m}^3$",
        "$0{,}05\\,\\text{m}^3$",
        "$0{,}5\\,\\text{m}^3$"
      ],
      "correta": 3,
      "gab": "$0{,}5\\,\\text{m}^3$",
      "res": "$500/1000=0{,}5\\,\\text{m}^3$."
    },
    {
      "id": "m0n6",
      "nivel": "basico",
      "q": "Qual a aceleração de $5\\,\\text{kg}$ sob $30\\,\\text{N}$ resultantes?",
      "alternativas": [
        "$25\\,\\text{m/s}^2$",
        "$0{,}17\\,\\text{m/s}^2$",
        "$150\\,\\text{m/s}^2$",
        "$6\\,\\text{m/s}^2$"
      ],
      "correta": 3,
      "gab": "$6\\,\\text{m/s}^2$",
      "res": "$a=F/m=30/5=6\\,\\text{m/s}^2$."
    },
    {
      "id": "m0n7",
      "nivel": "basico",
      "q": "No MRU, quanto vale a aceleração?",
      "alternativas": [
        "$0$",
        "Crescente",
        "$9{,}8\\,\\text{m/s}^2$",
        "Constante não nula"
      ],
      "correta": 0,
      "gab": "$0$",
      "res": "Velocidade constante $\\implies a=0$."
    },
    {
      "id": "m0n8",
      "nivel": "basico",
      "q": "Em $v(t) = 4 + 3t$ (SI), qual é $v(5)$?",
      "alternativas": [
        "$35\\,\\text{m/s}$",
        "$19\\,\\text{m/s}$",
        "$12\\,\\text{m/s}$",
        "$15\\,\\text{m/s}$"
      ],
      "correta": 1,
      "gab": "$19\\,\\text{m/s}$",
      "res": "$4+3(5)=19\\,\\text{m/s}$."
    },
    {
      "id": "m0n9",
      "nivel": "basico",
      "q": "Qual a massa específica da água pura?",
      "alternativas": [
        "$1\\,\\text{kg/m}^3$",
        "$10.000\\,\\text{kg/m}^3$",
        "$1.000\\,\\text{kg/m}^3$",
        "$100\\,\\text{kg/m}^3$"
      ],
      "correta": 2,
      "gab": "$1.000\\,\\text{kg/m}^3$",
      "res": "$1\\,\\text{g/cm}^3 = 1.000\\,\\text{kg/m}^3$."
    },
    {
      "id": "m0n10",
      "nivel": "basico",
      "q": "A componente vertical de um vetor de $20\\,\\text{N}$ a $30^\\circ$ vale:",
      "alternativas": [
        "$5\\,\\text{N}$",
        "$10\\,\\text{N}$",
        "$20\\,\\text{N}$",
        "$17{,}3\\,\\text{N}$"
      ],
      "correta": 1,
      "gab": "$10\\,\\text{N}$",
      "res": "$20\\sin 30^\\circ=10\\,\\text{N}$."
    },
    {
      "id": "m0n11",
      "nivel": "basico",
      "q": "A área sob o gráfico $v\\times t$ representa:",
      "alternativas": [
        "Força",
        "Deslocamento $\\Delta s$",
        "Aceleração",
        "Energia"
      ],
      "correta": 1,
      "gab": "Deslocamento $\\Delta s$",
      "res": "Integral da velocidade no tempo."
    },
    {
      "id": "m0n12",
      "nivel": "basico",
      "q": "Converta $2{,}5\\,\\text{t}$ para $\\text{kg}$.",
      "alternativas": [
        "$25\\,\\text{kg}$",
        "$250\\,\\text{kg}$",
        "$2.500\\,\\text{kg}$",
        "$25.000\\,\\text{kg}$"
      ],
      "correta": 2,
      "gab": "$2.500\\,\\text{kg}$",
      "res": "$1\\,\\text{t}=1.000\\,\\text{kg}$."
    },
    {
      "id": "m0n13",
      "nivel": "basico",
      "q": "Qual o módulo do vetor $(3,\\,4)$?",
      "alternativas": [
        "$5$",
        "$1$",
        "$12$",
        "$7$"
      ],
      "correta": 0,
      "gab": "$5$",
      "res": "$\\sqrt{9+16}=5$."
    },
    {
      "id": "m0n14",
      "nivel": "intermediario",
      "q": "Um carro a $20\\,\\text{m/s}$ freia a $-4\\,\\text{m/s}^2$. Qual a distância até parar?",
      "alternativas": [
        "$100\\,\\text{m}$",
        "$25\\,\\text{m}$",
        "$40\\,\\text{m}$",
        "$50\\,\\text{m}$"
      ],
      "correta": 3,
      "gab": "$50\\,\\text{m}$",
      "res": "$20^2/(2\\cdot 4)=50\\,\\text{m}$."
    },
    {
      "id": "m0n15",
      "nivel": "intermediario",
      "q": "Um bloco de $6\\,\\text{kg}$ recebe $40\\,\\text{N}$ e atrito de $10\\,\\text{N}$. Qual $a$?",
      "alternativas": [
        "$3\\,\\text{m/s}^2$",
        "$5\\,\\text{m/s}^2$",
        "$8{,}33\\,\\text{m/s}^2$",
        "$6{,}67\\,\\text{m/s}^2$"
      ],
      "correta": 1,
      "gab": "$5\\,\\text{m/s}^2$",
      "res": "$(40-10)/6=5\\,\\text{m/s}^2$."
    },
    {
      "id": "m0n16",
      "nivel": "intermediario",
      "q": "Um corpo tem $\\rho = 800\\,\\text{kg/m}^3$ e volume $0{,}25\\,\\text{m}^3$. Qual sua massa?",
      "alternativas": [
        "$200\\,\\text{kg}$",
        "$3.200\\,\\text{kg}$",
        "$400\\,\\text{kg}$",
        "$20\\,\\text{kg}$"
      ],
      "correta": 0,
      "gab": "$200\\,\\text{kg}$",
      "res": "$m = \\rho V = 200\\,\\text{kg}$."
    },
    {
      "id": "m0n17",
      "nivel": "intermediario",
      "q": "Num plano liso de $30^\\circ$ ($g=10$), qual a força paralela ao plano para $m=12\\,\\text{kg}$?",
      "alternativas": [
        "$120\\,\\text{N}$",
        "$60\\,\\text{N}$",
        "$30\\,\\text{N}$",
        "$103{,}9\\,\\text{N}$"
      ],
      "correta": 1,
      "gab": "$60\\,\\text{N}$",
      "res": "$P_x=120\\sin 30^\\circ=60\\,\\text{N}$."
    },
    {
      "id": "m0n18",
      "nivel": "intermediario",
      "q": "Partindo do repouso com $a=2\\,\\text{m/s}^2$, quanto percorre em $10\\,\\text{s}$?",
      "alternativas": [
        "$200\\,\\text{m}$",
        "$50\\,\\text{m}$",
        "$20\\,\\text{m}$",
        "$100\\,\\text{m}$"
      ],
      "correta": 3,
      "gab": "$100\\,\\text{m}$",
      "res": "$\\frac{1}{2}(2)(100)=100\\,\\text{m}$."
    },
    {
      "id": "m0n19",
      "nivel": "intermediario",
      "q": "Um reservatório cilíndrico de base $2\\,\\text{m}^2$ e altura $3\\,\\text{m}$ contém quantos litros?",
      "alternativas": [
        "$6.000\\,\\text{L}$",
        "$6\\,\\text{L}$",
        "$600\\,\\text{L}$",
        "$5.000\\,\\text{L}$"
      ],
      "correta": 0,
      "gab": "$6.000\\,\\text{L}$",
      "res": "$V=6\\,\\text{m}^3=6.000\\,\\text{L}$."
    },
    {
      "id": "m0n20",
      "nivel": "intermediario",
      "q": "Dois vetores perpendiculares de $6\\,\\text{N}$ e $8\\,\\text{N}$ geram resultante:",
      "alternativas": [
        "$48\\,\\text{N}$",
        "$14\\,\\text{N}$",
        "$10\\,\\text{N}$",
        "$2\\,\\text{N}$"
      ],
      "correta": 2,
      "gab": "$10\\,\\text{N}$",
      "res": "$\\sqrt{36+64}=10\\,\\text{N}$."
    },
    {
      "id": "m0n21",
      "nivel": "desafiador",
      "q": "Um bloco de $5\\,\\text{kg}$ em mesa com $\\mu_c=0{,}3$ ($g=10$) é puxado por $35\\,\\text{N}$. Qual a velocidade após $4\\,\\text{s}$ partindo do repouso?",
      "alternativas": [
        "$28\\,\\text{m/s}$",
        "$12\\,\\text{m/s}$",
        "$16\\,\\text{m/s}$",
        "$20\\,\\text{m/s}$"
      ],
      "correta": 2,
      "gab": "$16\\,\\text{m/s}$",
      "res": "$f_c=15\\,\\text{N}$; $a=(35-15)/5=4\\,\\text{m/s}^2 \\implies v=16\\,\\text{m/s}$."
    }
  ]
};
})();
