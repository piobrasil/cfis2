/* =========================================================================
   CFIS II — Módulo M10 • Calorimetria & Trocas de Calor
   Questões baseadas em SAGGIORO (Cap. 9) e MACETI / BAE165 (Aula 6.4–6.5)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.M10_QUESTOES = {
  "professor": [
    {
      "id": "m10p1",
      "origem": "Professor • Saggioro Cap. 9 (Calor Sensível)",
      "enunciado": "Determine a quantidade de calor necessária para aquecer $500\\,\\text{g}$ de água de $20\\,\\text{°C}$ até $80\\,\\text{°C}$, em calorias, quilocalorias e quilojoules. (Dados: $c_{\\text{água}} = 1{,}00\\,\\text{cal/(g}\\cdot^\\circ\\text{C)}$; $1\\,\\text{cal} = 4{,}184\\,\\text{J}$.)",
      "gab": "$30.000\\,\\text{cal} = 30\\,\\text{kcal} = 125{,}52\\,\\text{kJ}$",
      "res": "$Q = mc\\Delta T = 500 \\times 1{,}00 \\times (80 - 20) = 30.000\\,\\text{cal} = 30\\,\\text{kcal}$. Convertendo: $30 \\times 4{,}184 = 125{,}52\\,\\text{kJ}$.",
      "diagrama": "<svg viewBox=\"0 0 360 100\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Conversão caloria para joule\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0F766E);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#CCFBF1);stroke:var(--primary,#0F766E);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0F766E);font:800 11.5px ui-monospace,monospace;}</style><text x=\"180\" y=\"42\" text-anchor=\"middle\" class=\"d-ptxt\">1 cal ≈ 4,184 J   •   1 kcal ≈ 4,184 kJ</text><text x=\"180\" y=\"68\" text-anchor=\"middle\" class=\"d-sub\">Água: c = 1 cal/(g·°C) = 4.184 J/(kg·K)</text></svg>"
    },
    {
      "id": "m10p2",
      "origem": "Professor • Maceti Aula 6.4 (Curva em 5 Trechos)",
      "enunciado": "Uma amostra de $200\\,\\text{g}$ de gelo a $-10\\,\\text{°C}$ é transformada em vapor a $110\\,\\text{°C}$ sob pressão normal ($1\\,\\text{atm}$). Calcule o calor total absorvido em $\\text{kcal}$. (Dados: $c_g = 0{,}50$, $L_f = 80$, $c_a = 1{,}00$, $L_v = 540$, $c_v = 0{,}48$, em $\\text{cal/g}$ e $\\text{cal/(g}\\cdot^\\circ\\text{C)}$.)",
      "gab": "$145{,}96\\,\\text{kcal}$",
      "res": "$Q_1 = 200\\cdot 0{,}50\\cdot 10 = 1.000\\,\\text{cal}$; $Q_2 = 200\\cdot 80 = 16.000\\,\\text{cal}$; $Q_3 = 200\\cdot 1{,}00\\cdot 100 = 20.000\\,\\text{cal}$; $Q_4 = 200\\cdot 540 = 108.000\\,\\text{cal}$; $Q_5 = 200\\cdot 0{,}48\\cdot 10 = 960\\,\\text{cal}$. Total: $145.960\\,\\text{cal} = 145{,}96\\,\\text{kcal}$."
    },
    {
      "id": "m10p3",
      "origem": "Professor • Maceti Aula 6.5 (Chá + Gelo)",
      "enunciado": "Em um calorímetro ideal, $300\\,\\text{g}$ de chá (com $c = 1{,}00\\,\\text{cal/(g}\\cdot^\\circ\\text{C)}$) a $80\\,\\text{°C}$ recebem $100\\,\\text{g}$ de gelo a $0\\,\\text{°C}$ ($L_f = 80\\,\\text{cal/g}$). Determine a temperatura final de equilíbrio térmico.",
      "gab": "$40\\,\\text{°C}$",
      "res": "Teste de fase: $Q_{\\text{disp}} = 300\\cdot 1\\cdot 80 = 24.000\\,\\text{cal} > Q_{\\text{fus}} = 100\\cdot 80 = 8.000\\,\\text{cal}$ (todo gelo funde). Logo: $300(T_{\\text{eq}}-80) + 8.000 + 100(T_{\\text{eq}}-0) = 0 \\implies 400 T_{\\text{eq}} = 16.000 \\implies T_{\\text{eq}} = 40\\,\\text{°C}$."
    },
    {
      "id": "m10p4",
      "origem": "Professor • Maceti (Fusão Parcial)",
      "enunciado": "Colocam-se $100\\,\\text{g}$ de gelo a $0\\,\\text{°C}$ dentro de $200\\,\\text{g}$ de água a $20\\,\\text{°C}$ em um calorímetro ideal. Determine $T_{\\text{eq}}$, a massa de gelo derretida e a composição final.",
      "gab": "$T_{\\text{eq}} = 0\\,\\text{°C}$ • $50\\,\\text{g}$ de gelo + $250\\,\\text{g}$ de água",
      "res": "$Q_{\\text{disp}} = 200\\cdot 1\\cdot 20 = 4.000\\,\\text{cal}$ e $Q_{\\text{fus}} = 100\\cdot 80 = 8.000\\,\\text{cal}$. Como $Q_{\\text{disp}} < Q_{\\text{fus}}$, ocorre fusão parcial: $T_{\\text{eq}} = 0\\,\\text{°C}$ e $m_{\\text{fund}} = 4.000/80 = 50\\,\\text{g}$. Restam $50\\,\\text{g}$ de gelo e $250\\,\\text{g}$ de água líquida."
    },
    {
      "id": "m10p5",
      "origem": "Professor • Saggioro Cap. 9 (Calorímetro Real)",
      "enunciado": "Um calorímetro de capacidade térmica $C = 50\\,\\text{cal/}^\\circ\\text{C}$ contém $200\\,\\text{g}$ de água a $20\\,\\text{°C}$. Introduz-se um bloco metálico de $500\\,\\text{g}$ ($c_m = 0{,}10\\,\\text{cal/(g}\\cdot^\\circ\\text{C)}$) a $140\\,\\text{°C}$. Calcule $T_{\\text{eq}}$.",
      "gab": "$40\\,\\text{°C}$",
      "res": "$\\sum Q_i = 0$: $(200\\cdot 1 + 50)(T_{\\text{eq}} - 20) + 500\\cdot 0{,}10\\cdot(T_{\\text{eq}} - 140) = 0 \\implies 250(T_{\\text{eq}}-20) + 50(T_{\\text{eq}}-140) = 0 \\implies 300 T_{\\text{eq}} = 12.000 \\implies T_{\\text{eq}} = 40\\,\\text{°C}$."
    }
  ],
  "aluno": [
    {
      "id": "m10a1",
      "origem": "Aluno • Saggioro Cap. 9",
      "enunciado": "Calcule o calor recebido por $400\\,\\text{g}$ de alumínio ($c = 0{,}22\\,\\text{cal/(g}\\cdot^\\circ\\text{C)}$) ao ser aquecido de $25\\,\\text{°C}$ para $75\\,\\text{°C}$.",
      "gab": "R.: $4.400\\,\\text{cal}$ ($4{,}4\\,\\text{kcal}$)",
      "res": "$Q = 400 \\times 0{,}22 \\times 50 = 4.400\\,\\text{cal} = 4{,}4\\,\\text{kcal}$."
    },
    {
      "id": "m10a2",
      "origem": "Aluno • Saggioro Cap. 9",
      "enunciado": "Um corpo de $250\\,\\text{g}$ recebe $1.500\\,\\text{cal}$ e tem sua temperatura elevada de $20\\,\\text{°C}$ para $50\\,\\text{°C}$. Determine: (a) sua capacidade térmica $C$; (b) o calor específico $c$ do material.",
      "gab": "R.: (a) $50\\,\\text{cal/}^\\circ\\text{C}$ • (b) $0{,}20\\,\\text{cal/(g}\\cdot^\\circ\\text{C)}$",
      "res": "(a) $C = Q/\\Delta T = 1.500/30 = 50\\,\\text{cal/}^\\circ\\text{C}$. (b) $c = C/m = 50/250 = 0{,}20\\,\\text{cal/(g}\\cdot^\\circ\\text{C)}$."
    },
    {
      "id": "m10a3",
      "origem": "Aluno • Maceti Aula 6.4",
      "enunciado": "Quantas quilocalorias são necessárias para vaporizar completamente $150\\,\\text{g}$ de água líquida já a $100\\,\\text{°C}$ ($L_v = 540\\,\\text{cal/g}$)?",
      "gab": "R.: $81\\,\\text{kcal}$",
      "res": "$Q = mL_v = 150 \\times 540 = 81.000\\,\\text{cal} = 81\\,\\text{kcal}$."
    },
    {
      "id": "m10a4",
      "origem": "Aluno • Potência Térmica (Saggioro)",
      "enunciado": "Um aquecedor elétrico de $840\\,\\text{W}$ e rendimento de $100\\%$ aquece $1{,}0\\,\\text{kg}$ de água de $20\\,\\text{°C}$ a $100\\,\\text{°C}$ ($c = 1{,}0\\,\\text{cal/(g}\\cdot^\\circ\\text{C)}$, $1\\,\\text{cal} = 4{,}2\\,\\text{J}$). Quanto tempo leva?",
      "gab": "R.: $400\\,\\text{s}$ ($6\\,\\text{min}\\,40\\,\\text{s}$)",
      "res": "$Q = 1.000 \\times 1 \\times 80 = 80.000\\,\\text{cal} = 336.000\\,\\text{J}$. $\\Delta t = Q/P = 336.000/840 = 400\\,\\text{s}$."
    },
    {
      "id": "m10a5",
      "origem": "Aluno • Misturas (Maceti Aula 6.5)",
      "enunciado": "Misturam-se $200\\,\\text{g}$ de água a $80\\,\\text{°C}$ com $600\\,\\text{g}$ de água a $20\\,\\text{°C}$ em um recipiente ideal. Qual é a temperatura de equilíbrio térmico?",
      "gab": "R.: $35\\,\\text{°C}$",
      "res": "$T_{\\text{eq}} = \\frac{200\\cdot 80 + 600\\cdot 20}{200 + 600} = \\frac{28.000}{800} = 35\\,\\text{°C}$."
    },
    {
      "id": "m10a6",
      "origem": "Aluno • Resfriamento & Solidificação",
      "enunciado": "Quanto calor deve ser retirado de $250\\,\\text{g}$ de água a $40\\,\\text{°C}$ para transformá-la totalmente em gelo a $0\\,\\text{°C}$?",
      "gab": "R.: $30\\,\\text{kcal}$ cedidas ($Q = -30\\,\\text{kcal}$)",
      "res": "$Q_1 = 250\\cdot 1\\cdot(0 - 40) = -10.000\\,\\text{cal}$; $Q_2 = 250\\cdot(-80) = -20.000\\,\\text{cal}$. Total: $Q = -30.000\\,\\text{cal} = -30\\,\\text{kcal}$."
    }
  ],
  "situacoesProblema": [
    {
      "id": "m10sp1",
      "tag": "SP1 • Aquecimento Solar Residencial",
      "titulo": "Proporção de Água Quente e Fria no Misturador de Banho",
      "bloom": "Aplicação & Projeto Térmico",
      "texto": "Um reservatório solar mantém água quente a $65\\,\\text{°C}$, enquanto a rede fria chega a $20\\,\\text{°C}$. Para um banho de $100\\,\\text{L}$ a uma temperatura confortável de $38\\,\\text{°C}$ (desprezando perdas nas tubulações), quantos litros de água quente e quantos de água fria devem ser misturados? ($\\rho_{\\text{água}} = 1\\,\\text{kg/L}$.)",
      "parecer": "<strong>Balanço térmico:</strong> $m_q c (38 - 65) + m_f c (38 - 20) = 0 \\implies -27 m_q + 18 m_f = 0 \\implies m_f = 1{,}5\\,m_q$.<br><strong>Balanço de massa:</strong> $m_q + m_f = 100 \\implies 2{,}5\\,m_q = 100 \\implies m_q = \\mathbf{40\\,\\text{L}}$ e $m_f = \\mathbf{60\\,\\text{L}}$.<br><strong>Impacto prático:</strong> apenas 40% do volume precisa ser aquecido, reduzindo drasticamente o tamanho do boiler solar.",
      "diagrama": "<svg viewBox=\"0 0 400 125\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Curva de aquecimento T x Q\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0F766E);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#CCFBF1);stroke:var(--primary,#0F766E);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0F766E);font:800 11.5px ui-monospace,monospace;}</style><line x1=\"42\" y1=\"98\" x2=\"365\" y2=\"98\" class=\"d-axis\"/><line x1=\"42\" y1=\"98\" x2=\"42\" y2=\"16\" class=\"d-axis\"/><polyline points=\"42,92 95,74 165,74 240,36 315,36 355,18\" class=\"d-pri\"/><text x=\"130\" y=\"66\" text-anchor=\"middle\" class=\"d-sub\">Fusão (L_f)</text><text x=\"278\" y=\"28\" text-anchor=\"middle\" class=\"d-sub\">Ebulição (L_v)</text><text x=\"200\" y=\"114\" text-anchor=\"middle\" class=\"d-ptxt\">Q = mcΔT (rampa)   •   Q = mL (patamar)</text></svg>"
    },
    {
      "id": "m10sp2",
      "tag": "SP2 • Indústria Alimentícia",
      "titulo": "Resfriamento Rápido de Bebida Quente com Gelo",
      "bloom": "Análise & Controle de Processo",
      "texto": "Uma linha piloto precisa resfriar $10\\,\\text{kg}$ de chá/suco recém-pasteurizado ($c \\approx 1{,}00\\,\\text{kcal/(kg}\\cdot^\\circ\\text{C)}$) de $60\\,\\text{°C}$ para $10\\,\\text{°C}$ adicionando gelo fundente a $0\\,\\text{°C}$ ($L_f = 80\\,\\text{kcal/kg}$), em tanque bem isolado. Qual massa de gelo deve ser adicionada?",
      "parecer": "<strong>Equação de equilíbrio:</strong> o suco cede $Q_{\\text{suco}} = 10\\cdot 1\\cdot(10 - 60) = -500\\,\\text{kcal}$. Cada kg de gelo absorve $80\\,\\text{kcal}$ na fusão e mais $1\\cdot(10 - 0) = 10\\,\\text{kcal}$ no aquecimento, totalizando $90\\,\\text{kcal/kg}$.<br><strong>Cálculo:</strong> $m_{\\text{gelo}} = 500 / 90 \\approx \\mathbf{5{,}56\\,\\text{kg}}$.<br><strong>Observação industrial:</strong> por diluir a bebida em mais de 50%, na prática real usam-se trocadores de calor indiretos (serpentinas ou placas)!",
      "diagrama": "<svg viewBox=\"0 0 380 100\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Trocas de calor em calorímetro ideal\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0F766E);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#CCFBF1);stroke:var(--primary,#0F766E);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0F766E);font:800 11.5px ui-monospace,monospace;}</style><text x=\"190\" y=\"42\" text-anchor=\"middle\" class=\"d-ptxt\">Σ Q_i = 0   ⇒   Q_cedido + Q_recebido = 0</text><text x=\"190\" y=\"70\" text-anchor=\"middle\" class=\"d-sub\">C = m·c (cal/°C ou J/K)</text></svg>"
    }
  ],
  "banco": [
    {
      "id": "m10b1",
      "nivel": "basico",
      "q": "Quantas calorias aquecem $100\\,\\text{g}$ de água de $15\\,\\text{°C}$ para $35\\,\\text{°C}$ ($c = 1{,}0$)?",
      "alternativas": [
        "$200\\,\\text{cal}$",
        "$2.000\\,\\text{cal}$ ($2\\,\\text{kcal}$)",
        "$1.500\\,\\text{cal}$",
        "$20.000\\,\\text{cal}$"
      ],
      "correta": 1,
      "gab": "$2.000\\,\\text{cal}$ ($2\\,\\text{kcal}$)",
      "res": "$Q = 100 \\times 1{,}0 \\times 20 = 2.000\\,\\text{cal}$."
    },
    {
      "id": "m10b2",
      "nivel": "basico",
      "q": "Qual é a capacidade térmica $C$ de um bloco de ferro de $500\\,\\text{g}$ ($c = 0{,}11\\,\\text{cal/(g}\\cdot^\\circ\\text{C)}$)?",
      "alternativas": [
        "$500\\,\\text{cal/}^\\circ\\text{C}$",
        "$0{,}11\\,\\text{cal/}^\\circ\\text{C}$",
        "$110\\,\\text{cal/}^\\circ\\text{C}$",
        "$55\\,\\text{cal/}^\\circ\\text{C}$"
      ],
      "correta": 3,
      "gab": "$55\\,\\text{cal/}^\\circ\\text{C}$",
      "res": "$C = m\\cdot c = 500 \\times 0{,}11 = 55\\,\\text{cal/}^\\circ\\text{C}$."
    },
    {
      "id": "m10b3",
      "nivel": "basico",
      "q": "Qual é o calor necessário para derreter $50\\,\\text{g}$ de gelo a $0\\,\\text{°C}$ ($L_f = 80\\,\\text{cal/g}$)?",
      "alternativas": [
        "$4.000\\,\\text{cal}$ ($4\\,\\text{kcal}$)",
        "$130\\,\\text{cal}$",
        "$8.000\\,\\text{cal}$",
        "$400\\,\\text{cal}$"
      ],
      "correta": 0,
      "gab": "$4.000\\,\\text{cal}$ ($4\\,\\text{kcal}$)",
      "res": "$Q = m L_f = 50 \\times 80 = 4.000\\,\\text{cal}$."
    },
    {
      "id": "m10b4",
      "nivel": "basico",
      "q": "Durante a ebulição da água pura ao nível do mar, a temperatura:",
      "alternativas": [
        "Permanece constante em $100\\,\\text{°C}$",
        "Sobe continuamente",
        "Oscila",
        "Cai para $0\\,\\text{°C}$"
      ],
      "correta": 0,
      "gab": "Permanece constante em $100\\,\\text{°C}$",
      "res": "Todo calor recebido é latente ($Q = mL_v$), mantendo $T = 100\\,\\text{°C}$."
    },
    {
      "id": "m10b5",
      "nivel": "basico",
      "q": "Qual é o calor para vaporizar $20\\,\\text{g}$ de água já a $100\\,\\text{°C}$ ($L_v = 540\\,\\text{cal/g}$)?",
      "alternativas": [
        "$10.800\\,\\text{cal}$ ($10{,}8\\,\\text{kcal}$)",
        "$5.400\\,\\text{cal}$",
        "$1.600\\,\\text{cal}$",
        "$21.600\\,\\text{cal}$"
      ],
      "correta": 0,
      "gab": "$10.800\\,\\text{cal}$ ($10{,}8\\,\\text{kcal}$)",
      "res": "$Q = 20 \\times 540 = 10.800\\,\\text{cal}$."
    },
    {
      "id": "m10b6",
      "nivel": "basico",
      "q": "Converta $10\\,\\text{kcal}$ em quilojoules ($1\\,\\text{cal} = 4{,}184\\,\\text{J}$).",
      "alternativas": [
        "$41{,}84\\,\\text{kJ}$",
        "$4{,}184\\,\\text{kJ}$",
        "$2{,}39\\,\\text{kJ}$",
        "$418{,}4\\,\\text{kJ}$"
      ],
      "correta": 0,
      "gab": "$41{,}84\\,\\text{kJ}$",
      "res": "$10 \\times 4{,}184 = 41{,}84\\,\\text{kJ}$."
    },
    {
      "id": "m10b7",
      "nivel": "basico",
      "q": "Misturam-se $100\\,\\text{g}$ de água a $20\\,\\text{°C}$ e $100\\,\\text{g}$ de água a $60\\,\\text{°C}$ (ideal). Qual é $T_{\\text{eq}}$?",
      "alternativas": [
        "$40\\,\\text{°C}$",
        "$30\\,\\text{°C}$",
        "$50\\,\\text{°C}$",
        "$60\\,\\text{°C}$"
      ],
      "correta": 0,
      "gab": "$40\\,\\text{°C}$",
      "res": "Massas iguais do mesmo líquido: média $(20 + 60)/2 = 40\\,\\text{°C}$."
    },
    {
      "id": "m10b8",
      "nivel": "basico",
      "q": "Um corpo cede $800\\,\\text{cal}$ e esfria $20\\,\\text{°C}$. Qual é a sua capacidade térmica?",
      "alternativas": [
        "$40\\,\\text{cal/}^\\circ\\text{C}$",
        "$16.000\\,\\text{cal/}^\\circ\\text{C}$",
        "$20\\,\\text{cal/}^\\circ\\text{C}$",
        "$80\\,\\text{cal/}^\\circ\\text{C}$"
      ],
      "correta": 0,
      "gab": "$40\\,\\text{cal/}^\\circ\\text{C}$",
      "res": "$C = |Q|/\\Delta T = 800/20 = 40\\,\\text{cal/}^\\circ\\text{C}$."
    },
    {
      "id": "m10b9",
      "nivel": "basico",
      "q": "Em um gráfico $T \\times Q$, os trechos horizontais representam:",
      "alternativas": [
        "Resfriamento rápido",
        "Aquecimento sensível",
        "Perda para o ar",
        "Mudanças de estado físico (calor latente)"
      ],
      "correta": 3,
      "gab": "Mudanças de estado físico (calor latente)",
      "res": "Temperatura constante enquanto $Q = mL$."
    },
    {
      "id": "m10b10",
      "nivel": "basico",
      "q": "Por que a água é tão utilizada em sistemas de arrefecimento (radiadores)?",
      "gab": "Por seu elevado calor específico ($c = 1{,}00\\,\\text{cal/(g}\\cdot^\\circ\\text{C)}$)",
      "res": "Absorve muito calor sofrendo pequena elevação de temperatura."
    },
    {
      "id": "m10b11",
      "nivel": "basico",
      "q": "Quanto calor cede $100\\,\\text{g}$ de vapor ao condensar a $100\\,\\text{°C}$ ($L_c = -540\\,\\text{cal/g}$)?",
      "gab": "$-54\\,\\text{kcal}$ ($54\\,\\text{kcal}$ cedidas)",
      "res": "$Q = 100 \\times (-540) = -54.000\\,\\text{cal} = -54\\,\\text{kcal}$."
    },
    {
      "id": "m10b12",
      "nivel": "intermediario",
      "q": "Aquecem-se $200\\,\\text{g}$ de gelo de $-20\\,\\text{°C}$ até água líquida a $0\\,\\text{°C}$ ($c_g = 0{,}50$, $L_f = 80$). Calcule $Q$.",
      "gab": "$18\\,\\text{kcal}$",
      "res": "$Q_1 = 200\\cdot 0{,}5\\cdot 20 = 2\\,\\text{kcal}$; $Q_2 = 200\\cdot 80 = 16\\,\\text{kcal}$. Total $= 18\\,\\text{kcal}$."
    },
    {
      "id": "m10b13",
      "nivel": "intermediario",
      "q": "Misturam-se $500\\,\\text{g}$ de alumínio ($c = 0{,}22$) a $100\\,\\text{°C}$ com $110\\,\\text{g}$ de água ($c = 1{,}00$) a $20\\,\\text{°C}$ (ideal). Qual é $T_{\\text{eq}}$?",
      "gab": "$60\\,\\text{°C}$",
      "res": "$C_{\\text{Al}} = 500\\cdot 0{,}22 = 110\\,\\text{cal/}^\\circ\\text{C} = C_{\\text{água}}$! Logo $T_{\\text{eq}} = (100 + 20)/2 = 60\\,\\text{°C}$."
    },
    {
      "id": "m10b14",
      "nivel": "intermediario",
      "q": "Uma fonte térmica fornece $1.000\\,\\text{cal/min}$ a $200\\,\\text{g}$ de água a $20\\,\\text{°C}$. Em quanto tempo ela atinge $100\\,\\text{°C}$?",
      "gab": "$16\\,\\text{min}$",
      "res": "$Q = 200\\cdot 1\\cdot 80 = 16.000\\,\\text{cal} \\implies \\Delta t = 16.000/1.000 = 16\\,\\text{min}$."
    },
    {
      "id": "m10b15",
      "nivel": "intermediario",
      "q": "Um líquido recebe $2.400\\,\\text{cal}$ e aquece $15\\,\\text{°C}$ antes de começar a ferver. Se $m = 400\\,\\text{g}$, qual é seu calor específico?",
      "gab": "$0{,}40\\,\\text{cal/(g}\\cdot^\\circ\\text{C)}$",
      "res": "$c = Q/(m\\Delta T) = 2.400/(400\\cdot 15) = 0{,}40\\,\\text{cal/(g}\\cdot^\\circ\\text{C)}$."
    },
    {
      "id": "m10b16",
      "nivel": "intermediario",
      "q": "Calcule o calor total para transformar $100\\,\\text{g}$ de água a $50\\,\\text{°C}$ em vapor a $100\\,\\text{°C}$.",
      "gab": "$59\\,\\text{kcal}$",
      "res": "$Q_1 = 100\\cdot 1\\cdot 50 = 5\\,\\text{kcal}$; $Q_2 = 100\\cdot 540 = 54\\,\\text{kcal}$. Total $= 59\\,\\text{kcal}$."
    },
    {
      "id": "m10b17",
      "nivel": "intermediario",
      "q": "Qual massa máxima de gelo a $0\\,\\text{°C}$ pode ser fundida por $400\\,\\text{g}$ de água a $30\\,\\text{°C}$ antes de o equilíbrio atingir $0\\,\\text{°C}$?",
      "gab": "$150\\,\\text{g}$",
      "res": "$Q_{\\text{disp}} = 400\\cdot 1\\cdot 30 = 12.000\\,\\text{cal}$. $m = 12.000/80 = 150\\,\\text{g}$."
    },
    {
      "id": "m10b18",
      "nivel": "desafiador",
      "q": "Em um calorímetro ideal, $100\\,\\text{g}$ de vapor a $100\\,\\text{°C}$ são injetados em $1.000\\,\\text{g}$ de água a $20\\,\\text{°C}$. Verifique se todo o vapor condensa e calcule $T_{\\text{eq}}$.",
      "gab": "$T_{\\text{eq}} \\approx 76{,}4\\,\\text{°C}$ (condensação total)",
      "res": "Para levar a água até $100\\,\\text{°C}$: $Q_{\\text{água}} = 1.000\\cdot 80 = 80\\,\\text{kcal} > 54\\,\\text{kcal}$ (todo vapor condensa!). Logo: $-54.000 + 100(T_{\\text{eq}}-100) + 1.000(T_{\\text{eq}}-20) = 0 \\implies 1.100\\,T_{\\text{eq}} = 84.000 \\implies T_{\\text{eq}} \\approx 76{,}4\\,\\text{°C}$."
    },
    {
      "id": "m10b19",
      "nivel": "desafiador",
      "q": "Um projétil de chumbo ($c = 0{,}03\\,\\text{cal/(g}\\cdot^\\circ\\text{C)}$) a $200\\,\\text{m/s}$ crava em um alvo e 50% de sua energia cinética vira calor no próprio projétil. Estime $\\Delta T$ ($1\\,\\text{cal} = 4{,}2\\,\\text{J}$).",
      "gab": "$\\approx 79{,}4\\,\\text{°C}$",
      "res": "$0{,}5 \\cdot \\frac{1}{2}mv^2 = m c \\Delta T$. Com $c$ em SI: $0{,}03\\times 4.200 = 126\\,\\text{J/(kg}\\cdot\\text{K)}$. $\\Delta T = \\frac{0{,}25 \\times 200^2}{126} = \\frac{10.000}{126} \\approx 79{,}4\\,\\text{°C}$."
    },
    {
      "id": "m10b20",
      "nivel": "desafiador",
      "q": "Colocam-se $200\\,\\text{g}$ de gelo a $-10\\,\\text{°C}$ em $400\\,\\text{g}$ de água a $30\\,\\text{°C}$ ($c_g = 0{,}50$, $L_f = 80$). Qual é $T_{\\text{eq}}$ e quanto gelo resta?",
      "gab": "$T_{\\text{eq}} = 0\\,\\text{°C}$ • restam $62{,}5\\,\\text{g}$ de gelo",
      "res": "Aquecer o gelo a $0\\,\\text{°C}$: $Q_1 = 200\\cdot 0{,}5\\cdot 10 = 1.000\\,\\text{cal}$. Calor da água até $0\\,\\text{°C}$: $Q_{\\text{disp}} = 400\\cdot 30 = 12.000\\,\\text{cal}$. Sobram $11.000\\,\\text{cal}$ para fusão ($< 16.000\\,\\text{cal}$). Fundem $11.000/80 = 137{,}5\\,\\text{g}$; restam $62{,}5\\,\\text{g}$ de gelo a $0\\,\\text{°C}$."
    },
    {
      "id": "m10b21",
      "nivel": "desafiador",
      "q": "Um calorímetro ideal recebe $100\\,\\text{g}$ de água a $10\\,\\text{°C}$, $200\\,\\text{g}$ de água a $40\\,\\text{°C}$ e $200\\,\\text{g}$ de água a $80\\,\\text{°C}$. Determine $T_{\\text{eq}}$.",
      "gab": "$50\\,\\text{°C}$",
      "res": "$T_{\\text{eq}} = \\frac{100\\cdot 10 + 200\\cdot 40 + 200\\cdot 80}{500} = \\frac{1.000 + 8.000 + 16.000}{500} = \\frac{25.000}{500} = 50\\,\\text{°C}$."
    },
    {
      "id": "m10n1",
      "nivel": "basico",
      "q": "A fórmula do calor sensível é:",
      "alternativas": [
        "$Q = mc\\Delta T$",
        "$Q = \\Delta L/L_0$",
        "$Q = mL$",
        "$Q = kA\\Delta T/e$"
      ],
      "correta": 0,
      "gab": "$Q = mc\\Delta T$",
      "res": "Quando não há mudança de fase."
    },
    {
      "id": "m10n2",
      "nivel": "basico",
      "q": "A fórmula do calor latente é:",
      "alternativas": [
        "$Q = P\\Delta t$",
        "$Q = C\\Delta T$",
        "$Q = mL$",
        "$Q = mc\\Delta T$"
      ],
      "correta": 2,
      "gab": "$Q = mL$",
      "res": "Durante a mudança de estado físico."
    },
    {
      "id": "m10n3",
      "nivel": "basico",
      "q": "Quanto calor aquece $50\\,\\text{g}$ de água ($c=1$) de $20\\,\\text{°C}$ para $40\\,\\text{°C}$?",
      "alternativas": [
        "$2.000\\,\\text{cal}$",
        "$500\\,\\text{cal}$",
        "$1.000\\,\\text{cal}$",
        "$200\\,\\text{cal}$"
      ],
      "correta": 2,
      "gab": "$1.000\\,\\text{cal}$",
      "res": "$50(1)(20)=1.000\\,\\text{cal}$."
    },
    {
      "id": "m10n4",
      "nivel": "basico",
      "q": "Qual a capacidade térmica $C$ de $200\\,\\text{g}$ de alumínio ($c=0{,}22$)?",
      "alternativas": [
        "$44\\,\\text{cal/}^\\circ\\text{C}$",
        "$22\\,\\text{cal/}^\\circ\\text{C}$",
        "$440\\,\\text{cal/}^\\circ\\text{C}$",
        "$909\\,\\text{cal/}^\\circ\\text{C}$"
      ],
      "correta": 0,
      "gab": "$44\\,\\text{cal/}^\\circ\\text{C}$",
      "res": "$C=mc=200(0{,}22)=44$."
    },
    {
      "id": "m10n5",
      "nivel": "basico",
      "q": "Quanto calor funde $100\\,\\text{g}$ de gelo a $0\\,\\text{°C}$ ($L_f=80\\,\\text{cal/g}$)?",
      "alternativas": [
        "$54.000\\,\\text{cal}$",
        "$8.000\\,\\text{cal}$",
        "$800\\,\\text{cal}$",
        "$180\\,\\text{cal}$"
      ],
      "correta": 1,
      "gab": "$8.000\\,\\text{cal}$",
      "res": "$100\\times 80 = 8.000\\,\\text{cal}$."
    },
    {
      "id": "m10n6",
      "nivel": "basico",
      "q": "Durante a fusão do gelo puro a $1\\,\\text{atm}$, a temperatura:",
      "alternativas": [
        "Permanece constante em $0\\,\\text{°C}$",
        "Sobe rapidamente",
        "Cai para $-10\\,\\text{°C}$",
        "Fica em $100\\,\\text{°C}$"
      ],
      "correta": 0,
      "gab": "Permanece constante em $0\\,\\text{°C}$",
      "res": "Calor usado para quebrar ligações."
    },
    {
      "id": "m10n7",
      "nivel": "basico",
      "q": "A unidade de calor específico $c$ em calorimetria usual é:",
      "alternativas": [
        "$\\text{cal/}^\\circ\\text{C}$",
        "$\\text{J/s}$",
        "$\\text{cal/(g}\\cdot^\\circ\\text{C)}$",
        "$\\text{cal/g}$"
      ],
      "correta": 2,
      "gab": "$\\text{cal/(g}\\cdot^\\circ\\text{C)}$",
      "res": "Calor por massa por grau."
    },
    {
      "id": "m10n8",
      "nivel": "basico",
      "q": "O valor de $1\\,\\text{cal}$ em joules é aproximadamente:",
      "alternativas": [
        "$4{,}184\\,\\text{J}$",
        "$0{,}24\\,\\text{J}$",
        "$10\\,\\text{J}$",
        "$100\\,\\text{J}$"
      ],
      "correta": 0,
      "gab": "$4{,}184\\,\\text{J}$",
      "res": "Equivalente mecânico do calor."
    },
    {
      "id": "m10n9",
      "nivel": "basico",
      "q": "Misturando massas iguais de água a $10\\,\\text{°C}$ e $50\\,\\text{°C}$, a temperatura de equilíbrio é:",
      "alternativas": [
        "$40\\,\\text{°C}$",
        "$20\\,\\text{°C}$",
        "$30\\,\\text{°C}$",
        "$60\\,\\text{°C}$"
      ],
      "correta": 2,
      "gab": "$30\\,\\text{°C}$",
      "res": "Média simples $(10+50)/2$."
    },
    {
      "id": "m10n10",
      "nivel": "basico",
      "q": "Qual metal aquece mais rápido com o mesmo calor fornecido (mesma massa)?",
      "alternativas": [
        "O de maior $c$",
        "Todos igual",
        "O mais claro",
        "O de menor calor específico $c$"
      ],
      "correta": 3,
      "gab": "O de menor calor específico $c$",
      "res": "$\\Delta T = Q/(mc)$."
    },
    {
      "id": "m10n11",
      "nivel": "basico",
      "q": "Em um calorímetro ideal isolado:",
      "alternativas": [
        "$\\sum Q_i = 0$",
        "$Q_{\\text{ced}} = Q_{\\text{rec}}$ com mesmo sinal",
        "$Q_{\\text{tot}} > 0$",
        "$T_f = 0$"
      ],
      "correta": 0,
      "gab": "$\\sum Q_i = 0$",
      "res": "Sem troca de calor com o ambiente."
    },
    {
      "id": "m10n12",
      "nivel": "basico",
      "q": "Na curva $T\\times Q$, as rampas inclinadas correspondem a:",
      "alternativas": [
        "Ebulição",
        "Fusão",
        "Calor sensível",
        "Calor latente"
      ],
      "correta": 2,
      "gab": "Calor sensível",
      "res": "Temperatura varia com $Q$."
    },
    {
      "id": "m10n13",
      "nivel": "basico",
      "q": "Qual o calor latente de vaporização da água a $1\\,\\text{atm}$?",
      "alternativas": [
        "$540\\,\\text{cal/g}$",
        "$80\\,\\text{cal/g}$",
        "$100\\,\\text{cal/g}$",
        "$1\\,\\text{cal/g}$"
      ],
      "correta": 0,
      "gab": "$540\\,\\text{cal/g}$",
      "res": "Valor padrão em calorimetria."
    },
    {
      "id": "m10n14",
      "nivel": "intermediario",
      "q": "Misturam-se $200\\,\\text{g}$ de água a $20\\,\\text{°C}$ com $100\\,\\text{g}$ a $80\\,\\text{°C}$. Qual $T_{\\text{eq}}$?",
      "alternativas": [
        "$35\\,\\text{°C}$",
        "$40\\,\\text{°C}$",
        "$60\\,\\text{°C}$",
        "$50\\,\\text{°C}$"
      ],
      "correta": 1,
      "gab": "$40\\,\\text{°C}$",
      "res": "$(200\\cdot 20 + 100\\cdot 80)/300 = 12000/300 = 40\\,\\text{°C}$."
    },
    {
      "id": "m10n15",
      "nivel": "intermediario",
      "q": "Quanto calor total transforma $10\\,\\text{g}$ de gelo a $0\\,\\text{°C}$ em água a $50\\,\\text{°C}$ ($L_f=80, c=1$)?",
      "alternativas": [
        "$1.800\\,\\text{cal}$",
        "$500\\,\\text{cal}$",
        "$1.300\\,\\text{cal}$",
        "$800\\,\\text{cal}$"
      ],
      "correta": 2,
      "gab": "$1.300\\,\\text{cal}$",
      "res": "$800 + 500 = 1.300\\,\\text{cal}$."
    },
    {
      "id": "m10n16",
      "nivel": "intermediario",
      "q": "Um ebulidor de $1.000\\,\\text{W}$ aquece $1\\,\\text{kg}$ de água ($c=4.200\\,\\text{J/(kg}\\cdot\\text{K)}$) de $20\\,\\text{°C}$ a $70\\,\\text{°C}$. Quanto tempo leva?",
      "alternativas": [
        "$210\\,\\text{s}$",
        "$420\\,\\text{s}$",
        "$50\\,\\text{s}$",
        "$100\\,\\text{s}$"
      ],
      "correta": 0,
      "gab": "$210\\,\\text{s}$",
      "res": "$Q = 210.000\\,\\text{J}$; $t = 210.000/1.000 = 210\\,\\text{s}$."
    },
    {
      "id": "m10n17",
      "nivel": "intermediario",
      "q": "Um bloco metálico ($m=200\\,\\text{g}$, $T=100\\,\\text{°C}$) é colocado em $200\\,\\text{g}$ de água a $20\\,\\text{°C}$ e estabiliza em $28\\,\\text{°C}$. Qual o $c$ do metal?",
      "alternativas": [
        "$0{,}11\\,\\text{cal/(g}\\cdot^\\circ\\text{C)}$",
        "$0{,}50$",
        "$0{,}22$",
        "$0{,}05$"
      ],
      "correta": 0,
      "gab": "$0{,}11\\,\\text{cal/(g}\\cdot^\\circ\\text{C)}$",
      "res": "$200 c(72) = 200(1)(8) \\implies c = 8/72 \\approx 0{,}11$."
    },
    {
      "id": "m10n18",
      "nivel": "intermediario",
      "q": "A água tem $c=1{,}0$ e o ferro $c=0{,}11$. Para mesma massa e $\\Delta T$, a água absorve cerca de:",
      "alternativas": [
        "Metade do calor",
        "$2\\times$ mais calor",
        "$9\\times$ mais calor",
        "O mesmo calor"
      ],
      "correta": 2,
      "gab": "$9\\times$ mais calor",
      "res": "$1/0{,}11 \\approx 9$."
    },
    {
      "id": "m10n19",
      "nivel": "intermediario",
      "q": "Um corpo perde $600\\,\\text{cal}$ ao passar de $60\\,\\text{°C}$ para $30\\,\\text{°C}$. Sua capacidade térmica é:",
      "alternativas": [
        "$10\\,\\text{cal/}^\\circ\\text{C}$",
        "$20\\,\\text{cal/}^\\circ\\text{C}$",
        "$18.000\\,\\text{cal/}^\\circ\\text{C}$",
        "$30\\,\\text{cal/}^\\circ\\text{C}$"
      ],
      "correta": 1,
      "gab": "$20\\,\\text{cal/}^\\circ\\text{C}$",
      "res": "$600/30 = 20\\,\\text{cal/}^\\circ\\text{C}$."
    },
    {
      "id": "m10n20",
      "nivel": "intermediario",
      "q": "Quantos $\\text{cal}$ liberam $10\\,\\text{g}$ de vapor a $100\\,\\text{°C}$ ao condensarem para água líquida a $100\\,\\text{°C}$?",
      "alternativas": [
        "$800\\,\\text{cal}$",
        "$540\\,\\text{cal}$",
        "$1.000\\,\\text{cal}$",
        "$5.400\\,\\text{cal}$"
      ],
      "correta": 3,
      "gab": "$5.400\\,\\text{cal}$",
      "res": "$10\\times 540 = 5.400\\,\\text{cal}$."
    },
    {
      "id": "m10n21",
      "nivel": "desafiador",
      "q": "Um bloco de $50\\,\\text{g}$ de gelo a $0\\,\\text{°C}$ ($L_f=80$) é misturado com $100\\,\\text{g}$ de água a $60\\,\\text{°C}$. Qual a temperatura final?",
      "alternativas": [
        "$30{,}0\\,\\text{°C}$",
        "$20{,}0\\,\\text{°C}$",
        "$13{,}3\\,\\text{°C}$",
        "$0\\,\\text{°C}$"
      ],
      "correta": 2,
      "gab": "$13{,}3\\,\\text{°C}$",
      "res": "Fusão consome $4.000\\,\\text{cal}$. Água esfria $40\\,\\text{°C}$ sobrando $2.000\\,\\text{cal}$ p/ $150\\,\\text{g}$: $T_f = 2000/150 \\approx 13{,}3\\,\\text{°C}$."
    }
  ]
};
})();
