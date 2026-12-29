/* =========================================================================
   CFIS II — Módulo M8 • Hidrodinâmica & Usinas de Energia
   Questões baseadas em SAGGIORO (Cap. 7) e MACETI / BAE165 (Aula 5)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.M8_QUESTOES = {
  "professor": [
    {
      "id": "m8p1",
      "origem": "Professor • Saggioro Cap. 7 (Continuidade)",
      "enunciado": "Água escoa em regime permanente por uma tubulação horizontal cujo diâmetro se reduz de $d_1 = 20\\,\\text{cm}$ para $d_2 = 10\\,\\text{cm}$. Sabendo que a velocidade na seção mais larga é $v_1 = 1{,}5\\,\\text{m/s}$, determine: (a) a vazão volumétrica $Q$ (em $\\text{m}^3/\\text{s}$ e $\\text{L/s}$); (b) a velocidade $v_2$ na seção estreita.",
      "gab": "(a) $Q \\approx 4{,}71\\times 10^{-2}\\,\\text{m}^3/\\text{s} = 47{,}1\\,\\text{L/s}$ • (b) $v_2 = 6{,}0\\,\\text{m/s}$",
      "res": "(a) $r_1 = 0{,}10\\,\\text{m} \\implies A_1 = \\pi (0{,}10)^2 \\approx 0{,}0314\\,\\text{m}^2$. Logo $Q = A_1 v_1 = 0{,}0314 \\times 1{,}5 \\approx 4{,}71\\times 10^{-2}\\,\\text{m}^3/\\text{s} = 47{,}1\\,\\text{L/s}$.<br>(b) Como $A \\propto d^2$, reduzir o diâmetro pela metade divide a área por $4$. Pela continuidade ($A_1 v_1 = A_2 v_2$): $v_2 = 4 v_1 = 4 \\times 1{,}5 = 6{,}0\\,\\text{m/s}$.",
      "diagrama": "<svg viewBox=\"0 0 360 100\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Potência de usina hidrelétrica\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0F766E);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#CCFBF1);stroke:var(--primary,#0F766E);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0F766E);font:800 11.5px ui-monospace,monospace;}</style><text x=\"180\" y=\"40\" text-anchor=\"middle\" class=\"d-ptxt\">P = η · ρ · g · Q · H</text><text x=\"180\" y=\"68\" text-anchor=\"middle\" class=\"d-sub\">Q em m³/s   •   H = queda útil (m)</text></svg>"
    },
    {
      "id": "m8p2",
      "origem": "Professor • Saggioro Cap. 7 (Bernoulli / Venturi)",
      "enunciado": "Em um tubo de Venturi horizontal conduzindo água ($\\rho = 1.000\\,\\text{kg/m}^3$), a pressão na região larga é $p_1 = 180\\,\\text{kPa}$ e a velocidade é $v_1 = 2{,}0\\,\\text{m/s}$. Na garganta estreita, a velocidade sobe para $v_2 = 6{,}0\\,\\text{m/s}$. Desprezando perdas viscosas, calcule a pressão $p_2$ na garganta.",
      "gab": "$p_2 = 164\\,\\text{kPa}$",
      "res": "Com o tubo horizontal ($h_1 = h_2$), a equação de Bernoulli reduz-se a $p_1 + \\frac{1}{2}\\rho v_1^2 = p_2 + \\frac{1}{2}\\rho v_2^2$.<br>$p_2 = p_1 - \\frac{1}{2}\\rho (v_2^2 - v_1^2) = 180.000 - 500 \\times (36 - 4) = 180.000 - 16.000 = 164.000\\,\\text{Pa} = 164\\,\\text{kPa}$."
    },
    {
      "id": "m8p3",
      "origem": "Professor • Saggioro Cap. 7 (Torricelli & Alcance)",
      "enunciado": "Um reservatório cilíndrico largo possui coluna de água de altura total $H = 5{,}0\\,\\text{m}$ e é aberto à atmosfera no topo ($g = 10\\,\\text{m/s}^2$). Um pequeno orifício é aberto a uma profundidade $h = 1{,}8\\,\\text{m}$ abaixo da superfície livre. Determine: (a) a velocidade inicial de saída do jato; (b) o alcance horizontal $x$ ao atingir a base do reservatório.",
      "gab": "(a) $v = 6{,}0\\,\\text{m/s}$ • (b) $x = 4{,}8\\,\\text{m}$",
      "res": "(a) Pela equação de Torricelli: $v = \\sqrt{2gh} = \\sqrt{2 \\times 10 \\times 1{,}8} = \\sqrt{36} = 6{,}0\\,\\text{m/s}$.<br>(b) Altura de queda até a base: $y = H - h = 5{,}0 - 1{,}8 = 3{,}2\\,\\text{m}$. Tempo de queda: $t = \\sqrt{\\frac{2y}{g}} = \\sqrt{\\frac{6{,}4}{10}} = 0{,}80\\,\\text{s}$. Alcance: $x = v \\cdot t = 6{,}0 \\times 0{,}80 = 4{,}8\\,\\text{m}$ (também pela fórmula $x = 2\\sqrt{h(H-h)} = 2\\sqrt{5{,}76} = 4{,}8\\,\\text{m}$)."
    },
    {
      "id": "m8p4",
      "origem": "Professor • Maceti BAE165 Aula 5 (Usina Hidrelétrica)",
      "enunciado": "Uma usina hidrelétrica de médio porte opera com queda útil $H = 80\\,\\text{m}$, vazão turbinada $Q = 150\\,\\text{m}^3/\\text{s}$ e rendimento global conjunto (turbina + gerador) de $\\eta = 85\\%$. Adote $\\rho = 1.000\\,\\text{kg/m}^3$ e $g = 10\\,\\text{m/s}^2$. Calcule: (a) a potência hidráulica bruta; (b) a potência elétrica entregue em $\\text{MW}$; (c) o número aproximado de residências abastecidas considerando consumo médio de $0{,}5\\,\\text{kW}$ por residência.",
      "gab": "(a) $120\\,\\text{MW}$ • (b) $102\\,\\text{MW}$ • (c) $204.000$ residências",
      "res": "(a) $P_{\\text{bruta}} = \\rho g Q H = 1.000 \\times 10 \\times 150 \\times 80 = 1{,}2 \\times 10^8\\,\\text{W} = 120\\,\\text{MW}$.<br>(b) $P_{\\text{útil}} = \\eta P_{\\text{bruta}} = 0{,}85 \\times 120 = 102\\,\\text{MW}$.<br>(c) $N = \\frac{102.000\\,\\text{kW}}{0{,}5\\,\\text{kW/res}} = 204.000$ residências."
    },
    {
      "id": "m8p5",
      "origem": "Professor • Maceti BAE165 Aula 5 (Termelétrica vs. Hidrelétrica)",
      "enunciado": "Uma usina termelétrica a gás natural gera a mesma potência elétrica útil de $102\\,\\text{MW}$ da hidrelétrica anterior, porém opera com rendimento térmico-elétrico de $\\eta = 34\\%$. Qual é a taxa de energia química (em $\\text{MW}$) consumida do combustível e qual potência térmica é rejeitada ao ambiente (rio/torre de resfriamento)?",
      "gab": "$P_{\\text{comb}} = 300\\,\\text{MW}$ • $P_{\\text{rejeitada}} = 198\\,\\text{MW}$",
      "res": "$P_{\\text{comb}} = \\frac{P_{\\text{útil}}}{\\eta} = \\frac{102}{0{,}34} = 300\\,\\text{MW}$.<br>Pelo balanço energético: $P_{\\text{rejeitada}} = P_{\\text{comb}} - P_{\\text{útil}} = 300 - 102 = 198\\,\\text{MW}$ (66% da energia vira calor dissipado no condensador e gases de exaustão — contraste marcante com os 85%–92% das hidrelétricas!)."
    }
  ],
  "aluno": [
    {
      "id": "m8a1",
      "origem": "Aluno • Saggioro Cap. 7 (Vazão)",
      "enunciado": "Uma mangueira enche um reservatório de $180\\,\\text{L}$ em $30\\,\\text{s}$. Calcule a vazão volumétrica em $\\text{L/s}$ e em $\\text{m}^3/\\text{s}$.",
      "gab": "R.: $6{,}0\\,\\text{L/s} = 6{,}0\\times 10^{-3}\\,\\text{m}^3/\\text{s}$",
      "res": "$Q = V/\\Delta t = 180 / 30 = 6{,}0\\,\\text{L/s}$. Como $1\\,\\text{m}^3 = 1.000\\,\\text{L}$, $Q = 6{,}0 \\times 10^{-3}\\,\\text{m}^3/\\text{s}$."
    },
    {
      "id": "m8a2",
      "origem": "Aluno • Saggioro Cap. 7 (Continuidade)",
      "enunciado": "Uma artéria de seção transversal $A_1 = 3{,}0\\,\\text{cm}^2$ conduz sangue a $v_1 = 20\\,\\text{cm/s}$ e se ramifica em $12$ capilares iguais de seção $A_c = 0{,}50\\,\\text{cm}^2$ cada. Determine a velocidade do sangue em cada capilar.",
      "gab": "R.: $10\\,\\text{cm/s}$",
      "res": "Área total final: $A_2 = 12 \\times 0{,}50 = 6{,}0\\,\\text{cm}^2$. Pela continuidade: $3{,}0 \\times 20 = 6{,}0 \\times v_2 \\implies v_2 = 10\\,\\text{cm/s}$."
    },
    {
      "id": "m8a3",
      "origem": "Aluno • Saggioro Cap. 7 (Bernoulli)",
      "enunciado": "Água ($\\rho = 1.000\\,\\text{kg/m}^3$) escoa sem atrito por um cano horizontal passando de $v_1 = 1{,}0\\,\\text{m/s}$ para $v_2 = 5{,}0\\,\\text{m/s}$. Qual é a queda de pressão $\\Delta p = p_1 - p_2$ entre as duas seções?",
      "gab": "R.: $12\\,\\text{kPa}$",
      "res": "$p_1 - p_2 = \\frac{1}{2}\\rho (v_2^2 - v_1^2) = 500 \\times (25 - 1) = 12.000\\,\\text{Pa} = 12\\,\\text{kPa}$."
    },
    {
      "id": "m8a4",
      "origem": "Aluno • Saggioro Cap. 7 (Torricelli)",
      "enunciado": "Uma caixa d’água aberta tem furo lateral $3{,}2\\,\\text{m}$ abaixo do nível da água ($g = 10\\,\\text{m/s}^2$). Qual é a velocidade de saída do jato logo após o orifício?",
      "gab": "R.: $8{,}0\\,\\text{m/s}$",
      "res": "$v = \\sqrt{2gh} = \\sqrt{2 \\times 10 \\times 3{,}2} = \\sqrt{64} = 8{,}0\\,\\text{m/s}$."
    },
    {
      "id": "m8a5",
      "origem": "Aluno • Saggioro Cap. 7 (Alcance Máximo)",
      "enunciado": "Um tanque aberto apoiado no chão tem coluna de água de altura $H = 8{,}0\\,\\text{m}$. Em que profundidade $h$ deve ser feito um pequeno furo para que o jato tenha o **maior alcance horizontal possível**, e quanto vale esse alcance?",
      "gab": "R.: $h = 4{,}0\\,\\text{m}$ • $x_{\\max} = 8{,}0\\,\\text{m}$",
      "res": "O alcance $x = 2\\sqrt{h(H-h)}$ é máximo quando $h = H/2 = 4{,}0\\,\\text{m}$. Nesse ponto, $x_{\\max} = 2\\sqrt{4{,}0 \\times 4{,}0} = 8{,}0\\,\\text{m} = H$."
    },
    {
      "id": "m8a6",
      "origem": "Aluno • Maceti BAE165 Aula 5 (Usina)",
      "enunciado": "Uma pequena central hidrelétrica (PCH) dispõe de queda $H = 25\\,\\text{m}$ e vazão $Q = 12\\,\\text{m}^3/\\text{s}$. Com rendimento global $\\eta = 80\\%$ ($\\rho = 1.000\\,\\text{kg/m}^3$, $g = 10\\,\\text{m/s}^2$), qual é a potência elétrica produzida em $\\text{MW}$?",
      "gab": "R.: $2{,}4\\,\\text{MW}$",
      "res": "$P = \\eta \\rho g Q H = 0{,}80 \\times 1.000 \\times 10 \\times 12 \\times 25 = 2{,}4 \\times 10^6\\,\\text{W} = 2{,}4\\,\\text{MW}$."
    }
  ],
  "situacoesProblema": [
    {
      "id": "m8sp1",
      "tag": "SP1 • Engenharia de Irrigação & Bombeamento",
      "titulo": "Efeito Venturi em Medidores de Vazão Agrícolas",
      "bloom": "Diagnóstico & Instrumentação",
      "texto": "Um engenheiro monitora a vazão de água ($\\rho = 1.000\\,\\text{kg/m}^3$) em um duto horizontal de $A_1 = 0{,}04\\,\\text{m}^2$ usando um medidor de Venturi com garganta $A_2 = 0{,}01\\,\\text{m}^2$. Um manômetro diferencial registra $p_1 - p_2 = 30\\,\\text{kPa}$. Qual é a velocidade $v_1$ na entrada e a vazão real $Q$ (em $\\text{L/s}$) que passa pela tubulação?",
      "parecer": "<strong>Continuidade:</strong> $A_1 v_1 = A_2 v_2 \\implies v_2 = 4 v_1$.<br><strong>Bernoulli:</strong> $p_1 - p_2 = \\frac{1}{2}\\rho (v_2^2 - v_1^2) = 500 \\times (16 v_1^2 - v_1^2) = 7.500\\,v_1^2$.<br><strong>Resolução:</strong> $30.000 = 7.500\\,v_1^2 \\implies v_1^2 = 4 \\implies \\mathbf{v_1 = 2{,}0\\,\\text{m/s}}$ (e $v_2 = 8{,}0\\,\\text{m/s}$).<br><strong>Vazão:</strong> $Q = A_1 v_1 = 0{,}04 \\times 2{,}0 = 0{,}08\\,\\text{m}^3/\\text{s} = \\mathbf{80\\,\\text{L/s}}$.",
      "diagrama": "<svg viewBox=\"0 0 400 120\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Tubo de Venturi — Continuidade e Bernoulli\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0F766E);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#CCFBF1);stroke:var(--primary,#0F766E);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0F766E);font:800 11.5px ui-monospace,monospace;}</style><path d=\"M 35 28 L 135 28 Q 165 28 180 44 L 220 44 Q 235 28 265 28 L 365 28 L 365 88 L 265 88 Q 235 88 220 72 L 180 72 Q 165 88 135 88 L 35 88 Z\" class=\"d-box\" opacity=\"0.45\"/><text x=\"85\" y=\"62\" text-anchor=\"middle\" class=\"d-txt\">A₁, v₁, p₁↑</text><text x=\"200\" y=\"62\" text-anchor=\"middle\" class=\"d-ptxt\">v₂↑, p₂↓</text><text x=\"315\" y=\"62\" text-anchor=\"middle\" class=\"d-txt\">A₁, v₁</text><text x=\"200\" y=\"108\" text-anchor=\"middle\" class=\"d-sub\">Q = A₁v₁ = A₂v₂   •   p + ½ρv² + ρgh = cte</text></svg>"
    },
    {
      "id": "m8sp2",
      "tag": "SP2 • Matriz Energética & Decisão Sustentável",
      "titulo": "Comparando Itaipu, PCH e Termelétrica em Período de Seca",
      "bloom": "Avaliação Técnica & Ambiental",
      "texto": "Em uma estiagem severa, o reservatório de uma usina hidrelétrica ($\\eta = 88\\%$, $Q = 200\\,\\text{m}^3/\\text{s}$) cai de $H = 100\\,\\text{m}$ para $H = 70\\,\\text{m}$. (a) Quantos $\\text{MW}$ de potência são perdidos nessa redução de nível? (b) Se uma termelétrica a carvão ($\\eta = 35\\%$) for acionada para compensar exatamente essa perda, que potência térmica de combustível precisará queimar por segundo? ($\\rho = 1.000\\,\\text{kg/m}^3$, $g = 10\\,\\text{m/s}^2$.)",
      "parecer": "<strong>(a) Perda hidrelétrica:</strong> $\\Delta P = \\eta \\rho g Q \\Delta H = 0{,}88 \\times 1.000 \\times 10 \\times 200 \\times (100 - 70) = 52{,}8\\times 10^6\\,\\text{W} = \\mathbf{52{,}8\\,\\text{MW}}$.<br><strong>(b) Combustível exigido:</strong> $P_{\\text{comb}} = \\frac{52{,}8}{0{,}35} \\approx \\mathbf{150{,}9\\,\\text{MW}}$ — dos quais $\\approx 98{,}1\\,\\text{MW}$ são rejeitados como calor ao ambiente! Esse cálculo explica por que a gestão de níveis dos reservatórios e a eficiência energética impactam diretamente o custo e as emissões de $\\text{CO}_2$.",
      "diagrama": "<svg viewBox=\"0 0 380 120\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Teorema de Torricelli\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0F766E);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#CCFBF1);stroke:var(--primary,#0F766E);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0F766E);font:800 11.5px ui-monospace,monospace;}</style><rect x=\"65\" y=\"20\" width=\"90\" height=\"82\" class=\"d-box\" opacity=\"0.55\"/><path d=\"M 155 82 Q 235 82 285 104\" class=\"d-pri\"/><line x1=\"50\" y1=\"20\" x2=\"50\" y2=\"82\" class=\"d-amb\"/><text x=\"36\" y=\"54\" class=\"d-sub\">h</text><text x=\"265\" y=\"54\" text-anchor=\"middle\" class=\"d-ptxt\">v = √(2gh)</text><text x=\"265\" y=\"74\" text-anchor=\"middle\" class=\"d-sub\">Alcance máx: h = H/2</text></svg>"
    }
  ],
  "banco": [
    {
      "id": "m8b1",
      "nivel": "basico",
      "q": "Uma torneira despeja $24\\,\\text{L}$ de água em $8\\,\\text{s}$. Qual é a vazão volumétrica em $\\text{L/s}$?",
      "alternativas": [
        "$192\\,\\text{L/s}$",
        "$3{,}0\\,\\text{L/s}$",
        "$0{,}33\\,\\text{L/s}$",
        "$16\\,\\text{L/s}$"
      ],
      "correta": 1,
      "gab": "$3{,}0\\,\\text{L/s}$",
      "res": "$Q = V/\\Delta t = 24 / 8 = 3{,}0\\,\\text{L/s}$."
    },
    {
      "id": "m8b2",
      "nivel": "basico",
      "q": "Converta uma vazão de $500\\,\\text{L/s}$ para $\\text{m}^3/\\text{s}$.",
      "alternativas": [
        "$0{,}50\\,\\text{m}^3/\\text{s}$",
        "$5{,}0\\,\\text{m}^3/\\text{s}$",
        "$0{,}05\\,\\text{m}^3/\\text{s}$",
        "$50\\,\\text{m}^3/\\text{s}$"
      ],
      "correta": 0,
      "gab": "$0{,}50\\,\\text{m}^3/\\text{s}$",
      "res": "Dividimos por $1.000$: $500 / 1.000 = 0{,}50\\,\\text{m}^3/\\text{s}$."
    },
    {
      "id": "m8b3",
      "nivel": "basico",
      "q": "Água flui a $2{,}0\\,\\text{m/s}$ em um tubo de área $0{,}05\\,\\text{m}^2$. Qual é a vazão $Q$ em $\\text{m}^3/\\text{s}$?",
      "alternativas": [
        "$1{,}0\\,\\text{m}^3/\\text{s}$",
        "$0{,}10\\,\\text{m}^3/\\text{s}$",
        "$0{,}025\\,\\text{m}^3/\\text{s}$",
        "$40\\,\\text{m}^3/\\text{s}$"
      ],
      "correta": 1,
      "gab": "$0{,}10\\,\\text{m}^3/\\text{s}$",
      "res": "$Q = A \\cdot v = 0{,}05 \\times 2{,}0 = 0{,}10\\,\\text{m}^3/\\text{s}$ ($100\\,\\text{L/s}$)."
    },
    {
      "id": "m8b4",
      "nivel": "basico",
      "q": "Ao apertar a ponta de uma mangueira de jardim, a área diminui. O que ocorre com a velocidade de saída da água (em regime estacionário)?",
      "alternativas": [
        "Zera",
        "Não muda",
        "Diminui",
        "Aumenta"
      ],
      "correta": 3,
      "gab": "Aumenta",
      "res": "Pela continuidade $A_1 v_1 = A_2 v_2$, para vazão constante menor área implica maior velocidade."
    },
    {
      "id": "m8b5",
      "nivel": "basico",
      "q": "Em um tubo horizontal ideal (mesma altura), quando a velocidade do fluido aumenta, o que acontece com sua pressão estática?",
      "alternativas": [
        "Não muda",
        "Aumenta",
        "Dobra",
        "Diminui"
      ],
      "correta": 3,
      "gab": "Diminui",
      "res": "Pela equação de Bernoulli ($p + \\frac{1}{2}\\rho v^2 = \\text{cte}$), se $\\frac{1}{2}\\rho v^2$ cresce, $p$ precisa cair."
    },
    {
      "id": "m8b6",
      "nivel": "basico",
      "q": "O princípio físico que explica o funcionamento do tubo de Venturi e do borrifador de perfume é:",
      "gab": "Efeito Bernoulli (conservação de energia no fluido)",
      "res": "O estreitamento acelera o fluido e reduz a pressão estática local."
    },
    {
      "id": "m8b7",
      "nivel": "basico",
      "q": "Um fluido incompressível passa por um tubo cuja seção transversal cai à metade. A velocidade do fluido:",
      "alternativas": [
        "Quadruplica",
        "Não muda",
        "Dobra",
        "Cai pela metade"
      ],
      "correta": 2,
      "gab": "Dobra",
      "res": "$A_2 = A_1/2 \\implies v_2 = 2 v_1$."
    },
    {
      "id": "m8b8",
      "nivel": "basico",
      "q": "Calcule a velocidade de saída de água por um furo situado $5{,}0\\,\\text{m}$ abaixo da superfície livre ($g = 10\\,\\text{m/s}^2$).",
      "alternativas": [
        "$20\\,\\text{m/s}$",
        "$5\\,\\text{m/s}$",
        "$100\\,\\text{m/s}$",
        "$10\\,\\text{m/s}$"
      ],
      "correta": 3,
      "gab": "$10\\,\\text{m/s}$",
      "res": "$v = \\sqrt{2gh} = \\sqrt{2 \\times 10 \\times 5{,}0} = \\sqrt{100} = 10\\,\\text{m/s}$."
    },
    {
      "id": "m8b9",
      "nivel": "basico",
      "q": "Para um reservatório aberto de altura total $H$ apoiado no solo, em que profundidade $h$ o furo gera alcance horizontal máximo?",
      "alternativas": [
        "$h = 0$ (base)",
        "$h = H$ (topo)",
        "$h = H/2$ (metade da altura)",
        "$h = H/4$"
      ],
      "correta": 2,
      "gab": "$h = H/2$ (metade da altura)",
      "res": "$x = 2\\sqrt{h(H-h)}$ é máximo quando $h = H - h = H/2$."
    },
    {
      "id": "m8b10",
      "nivel": "basico",
      "q": "Na fórmula $P = \\eta \\rho g Q H$ de uma usina hidrelétrica, qual grandeza representa a letra $Q$?",
      "alternativas": [
        "Velocidade ($\\text{m/s}$)",
        "Vazão volumétrica ($\\text{m}^3/\\text{s}$)",
        "Massa específica ($\\text{kg/m}^3$)",
        "Pressão ($\\text{Pa}$)"
      ],
      "correta": 1,
      "gab": "Vazão volumétrica ($\\text{m}^3/\\text{s}$)",
      "res": "No SI, $\\rho Q$ é a vazão mássica ($\\text{kg/s}$), de modo que $\\rho Q g H$ tem unidade de $\\text{J/s} = \\text{W}$."
    },
    {
      "id": "m8b11",
      "nivel": "basico",
      "q": "Qual é a principal sequência de transformações de energia em uma usina hidrelétrica?",
      "gab": "Potencial gravitacional → Cinética → Mecânica (turbina) → Elétrica",
      "res": "A água armazenada na represa desce pelo duto forçado, gira a turbina e aciona o gerador elétrico."
    },
    {
      "id": "m8b12",
      "nivel": "intermediario",
      "q": "Água escoa em um cano de raio $r_1 = 6{,}0\\,\\text{cm}$ a $v_1 = 1{,}0\\,\\text{m/s}$ e entra em um estreitamento de raio $r_2 = 2{,}0\\,\\text{cm}$. Qual é a nova velocidade $v_2$?",
      "gab": "$9{,}0\\,\\text{m/s}$",
      "res": "$A_1/A_2 = (r_1/r_2)^2 = (6/2)^2 = 9 \\implies v_2 = 9 v_1 = 9{,}0\\,\\text{m/s}$."
    },
    {
      "id": "m8b13",
      "nivel": "intermediario",
      "q": "Num escoamento horizontal ideal de água ($\\rho = 1.000\\,\\text{kg/m}^3$), $p_1 = 120\\,\\text{kPa}$, $v_1 = 2{,}0\\,\\text{m/s}$ e $v_2 = 4{,}0\\,\\text{m/s}$. Determine $p_2$.",
      "gab": "$114\\,\\text{kPa}$",
      "res": "$p_2 = 120.000 - 500\\,(16 - 4) = 120.000 - 6.000 = 114.000\\,\\text{Pa} = 114\\,\\text{kPa}$."
    },
    {
      "id": "m8b14",
      "nivel": "intermediario",
      "q": "Qual deve ser a profundidade $h$ de um orifício em um reservatório aberto ($g = 10\\,\\text{m/s}^2$) para que a água saia a $v = 12\\,\\text{m/s}$?",
      "gab": "$7{,}2\\,\\text{m}$",
      "res": "$v^2 = 2gh \\implies h = 144 / 20 = 7{,}2\\,\\text{m}$."
    },
    {
      "id": "m8b15",
      "nivel": "intermediario",
      "q": "Um tanque aberto de $H = 10\\,\\text{m}$ tem furo a $h = 2{,}0\\,\\text{m}$ abaixo da superfície livre. Qual é o alcance horizontal $x$ do jato até a base?",
      "gab": "$8{,}0\\,\\text{m}$",
      "res": "$x = 2\\sqrt{h(H-h)} = 2\\sqrt{2 \\times 8} = 2\\sqrt{16} = 8{,}0\\,\\text{m}$."
    },
    {
      "id": "m8b16",
      "nivel": "intermediario",
      "q": "Uma hidrelétrica tem queda $H = 50\\,\\text{m}$, vazão $Q = 40\\,\\text{m}^3/\\text{s}$ e $\\eta = 90\\%$ ($\\rho = 1.000\\,\\text{kg/m}^3$, $g = 10\\,\\text{m/s}^2$). Qual é a potência elétrica gerada?",
      "gab": "$18\\,\\text{MW}$",
      "res": "$P = 0{,}90 \\times 1.000 \\times 10 \\times 40 \\times 50 = 1{,}8 \\times 10^7\\,\\text{W} = 18\\,\\text{MW}$."
    },
    {
      "id": "m8b17",
      "nivel": "intermediario",
      "q": "Se dobrarmos a vazão $Q$ e mantivermos $H$ e $\\eta$ constantes em uma hidrelétrica, o que ocorre com a potência gerada $P$?",
      "gab": "Dobra",
      "res": "Como $P = \\eta \\rho g Q H$ é diretamente proporcional a $Q$, dobrar $Q$ dobra $P$."
    },
    {
      "id": "m8b18",
      "nivel": "desafiador",
      "q": "Água ($\\rho = 1.000\\,\\text{kg/m}^3$, $g = 10\\,\\text{m/s}^2$) sobe por um tubo inclinado de $h_1 = 0$ até $h_2 = 5{,}0\\,\\text{m}$ enquanto sua velocidade cai de $v_1 = 6{,}0\\,\\text{m/s}$ para $v_2 = 2{,}0\\,\\text{m/s}$. Se $p_1 = 200\\,\\text{kPa}$, calcule $p_2$.",
      "gab": "$166\\,\\text{kPa}$",
      "res": "$p_2 = p_1 + \\frac{1}{2}\\rho(v_1^2 - v_2^2) - \\rho g (h_2 - h_1) = 200.000 + 500(36 - 4) - 50.000 = 200.000 + 16.000 - 50.000 = 166.000\\,\\text{Pa} = 166\\,\\text{kPa}$."
    },
    {
      "id": "m8b19",
      "nivel": "desafiador",
      "q": "Num tanque aberto de altura $H = 9{,}0\\,\\text{m}$, dois furos situados em profundidades diferentes produzem exatamente o mesmo alcance horizontal $x = 6{,}0\\,\\text{m}$. Quais são essas duas profundidades?",
      "gab": "$h_1 \\approx 1{,}15\\,\\text{m}$ e $h_2 \\approx 7{,}85\\,\\text{m}$",
      "res": "De $x = 2\\sqrt{h(H-h)}$, temos $h(9-h) = (6/2)^2 = 9 \\implies h^2 - 9h + 9 = 0$. Logo $h = \\frac{9 \\pm \\sqrt{81-36}}{2} = \\frac{9 \\pm \\sqrt{45}}{2} \\approx 4{,}5 \\pm 3{,}35$, isto é, $h_1 \\approx 1{,}15\\,\\text{m}$ e $h_2 \\approx 7{,}85\\,\\text{m}$ (simétricos em torno de $H/2 = 4{,}5\\,\\text{m}$!)."
    },
    {
      "id": "m8b20",
      "nivel": "desafiador",
      "q": "Para gerar $P = 90\\,\\text{MW}$ com queda $H = 60\\,\\text{m}$ e rendimento $\\eta = 75\\%$ ($\\rho = 1.000\\,\\text{kg/m}^3$, $g = 10\\,\\text{m/s}^2$), qual vazão mínima $Q$ precisa passar pelas turbinas?",
      "gab": "$200\\,\\text{m}^3/\\text{s}$",
      "res": "$Q = \\frac{P}{\\eta \\rho g H} = \\frac{90 \\times 10^6}{0{,}75 \\times 1.000 \\times 10 \\times 60} = \\frac{90 \\times 10^6}{4{,}5 \\times 10^5} = 200\\,\\text{m}^3/\\text{s}$."
    },
    {
      "id": "m8b21",
      "nivel": "desafiador",
      "q": "Em uma termelétrica a vapor de $600\\,\\text{MW}$ elétricos com $\\eta = 40\\%$, toda a potência rejeitada ($P_{\\text{rej}}$) aquece água de um rio ($\\rho = 1.000\\,\\text{kg/m}^3$, $c = 4.200\\,\\text{J/(kg}\\cdot^\\circ\\text{C)}$) em $\\Delta T = 5{,}0\\,\\text{°C}$. Qual é a vazão $Q$ mínima de água de resfriamento?",
      "gab": "$\\approx 42{,}9\\,\\text{m}^3/\\text{s}$",
      "res": "$P_{\\text{comb}} = 600 / 0{,}40 = 1.500\\,\\text{MW} \\implies P_{\\text{rej}} = 900\\,\\text{MW}$. De $P_{\\text{rej}} = \\rho Q c \\Delta T$: $Q = \\frac{900 \\times 10^6}{1.000 \\times 4.200 \\times 5} \\approx 42{,}9\\,\\text{m}^3/\\text{s}$."
    },
    {
      "id": "m8n1",
      "nivel": "basico",
      "q": "A equação da continuidade para fluido incompressível é:",
      "alternativas": [
        "$A_1/v_1 = A_2/v_2$",
        "$p_1 A_1 = p_2 A_2$",
        "$A_1 v_1 = A_2 v_2$",
        "$v_1 = v_2$"
      ],
      "correta": 2,
      "gab": "$A_1 v_1 = A_2 v_2$",
      "res": "Conservação da vazão volumétrica $Q$."
    },
    {
      "id": "m8n2",
      "nivel": "basico",
      "q": "Um tubo tem área $0{,}02\\,\\text{m}^2$ e velocidade $4\\,\\text{m/s}$. Qual a vazão $Q$?",
      "alternativas": [
        "$200\\,\\text{m}^3/\\text{s}$",
        "$8\\,\\text{m}^3/\\text{s}$",
        "$0{,}005\\,\\text{m}^3/\\text{s}$",
        "$0{,}08\\,\\text{m}^3/\\text{s}$"
      ],
      "correta": 3,
      "gab": "$0{,}08\\,\\text{m}^3/\\text{s}$",
      "res": "$Q = A\\cdot v = 0{,}08\\,\\text{m}^3/\\text{s}$."
    },
    {
      "id": "m8n3",
      "nivel": "basico",
      "q": "Converta $0{,}05\\,\\text{m}^3/\\text{s}$ para $\\text{L/s}$.",
      "alternativas": [
        "$50\\,\\text{L/s}$",
        "$5\\,\\text{L/s}$",
        "$500\\,\\text{L/s}$",
        "$0{,}5\\,\\text{L/s}$"
      ],
      "correta": 0,
      "gab": "$50\\,\\text{L/s}$",
      "res": "$0{,}05\\times 1000 = 50\\,\\text{L/s}$."
    },
    {
      "id": "m8n4",
      "nivel": "basico",
      "q": "Se o diâmetro de um tubo cai pela metade, a área da seção:",
      "alternativas": [
        "Não muda",
        "Cai para $1/4$",
        "Dobra",
        "Cai pela metade"
      ],
      "correta": 1,
      "gab": "Cai para $1/4$",
      "res": "$A = \\pi D^2/4$."
    },
    {
      "id": "m8n5",
      "nivel": "basico",
      "q": "No caso acima ($D$ pela metade), a velocidade do fluido:",
      "alternativas": [
        "Quadruplica ($4\\times$)",
        "Dobra ($2\\times$)",
        "Cai pela metade",
        "Não muda"
      ],
      "correta": 0,
      "gab": "Quadruplica ($4\\times$)",
      "res": "$Q = Av = \\text{cte}$."
    },
    {
      "id": "m8n6",
      "nivel": "basico",
      "q": "Na equação de Bernoulli ($p + \\frac{1}{2}\\rho v^2 + \\rho gh = \\text{cte}$), em mesma altura, se $v$ aumenta, a pressão $p$:",
      "alternativas": [
        "Aumenta",
        "Diminui",
        "Dobra",
        "Não muda"
      ],
      "correta": 1,
      "gab": "Diminui",
      "res": "Conservação de energia mecânica no escoamento."
    },
    {
      "id": "m8n7",
      "nivel": "basico",
      "q": "A velocidade de saída de água num furo a $h=1{,}8\\,\\text{m}$ abaixo da superfície ($g=10$) é:",
      "alternativas": [
        "$12\\,\\text{m/s}$",
        "$18\\,\\text{m/s}$",
        "$6\\,\\text{m/s}$",
        "$3\\,\\text{m/s}$"
      ],
      "correta": 2,
      "gab": "$6\\,\\text{m/s}$",
      "res": "$v=\\sqrt{2gh}=\\sqrt{36}=6\\,\\text{m/s}$."
    },
    {
      "id": "m8n8",
      "nivel": "basico",
      "q": "Qual a fórmula da potência elétrica de uma hidrelétrica?",
      "alternativas": [
        "$P = \\eta\\rho gQH$",
        "$P = Q/H$",
        "$P = \\frac{1}{2}mH^2$",
        "$P = \\rho gH/Q$"
      ],
      "correta": 0,
      "gab": "$P = \\eta\\rho gQH$",
      "res": "Rendimento vezes potência hidráulica disponível."
    },
    {
      "id": "m8n9",
      "nivel": "basico",
      "q": "Um tanque despeja $600\\,\\text{L}$ em $2\\,\\text{min}$. Qual a vazão em $\\text{L/s}$?",
      "alternativas": [
        "$10\\,\\text{L/s}$",
        "$5\\,\\text{L/s}$",
        "$12\\,\\text{L/s}$",
        "$300\\,\\text{L/s}$"
      ],
      "correta": 1,
      "gab": "$5\\,\\text{L/s}$",
      "res": "$600/120 = 5\\,\\text{L/s}$."
    },
    {
      "id": "m8n10",
      "nivel": "basico",
      "q": "A sustentação de uma asa de avião envolve:",
      "alternativas": [
        "Maior pressão no topo",
        "Empuxo hidrostático apenas",
        "Ausência de ar",
        "Maior velocidade e menor pressão no topo da asa"
      ],
      "correta": 3,
      "gab": "Maior velocidade e menor pressão no topo da asa",
      "res": "Princípio de Bernoulli + Newton."
    },
    {
      "id": "m8n11",
      "nivel": "basico",
      "q": "A equação de Bernoulli aplica-se idealmente a fluido:",
      "alternativas": [
        "Incompressível, sem viscosidade e regime permanente",
        "Parado apenas",
        "Sólido elástico",
        "Compressível e turbulento"
      ],
      "correta": 0,
      "gab": "Incompressível, sem viscosidade e regime permanente",
      "res": "Hipóteses do escoamento ideal."
    },
    {
      "id": "m8n12",
      "nivel": "basico",
      "q": "No efeito Venturi, a pressão mais baixa ocorre:",
      "alternativas": [
        "Na parte mais larga",
        "É igual em todo tubo",
        "Na garganta (seção mais estreita)",
        "Na entrada apenas"
      ],
      "correta": 2,
      "gab": "Na garganta (seção mais estreita)",
      "res": "Onde a velocidade é máxima."
    },
    {
      "id": "m8n13",
      "nivel": "basico",
      "q": "A energia de queda d’água convertida na turbina é principalmente:",
      "alternativas": [
        "Química $\\to$ Elétrica",
        "Solar $\\to$ Elétrica",
        "Potencial gravitacional $\\to$ Cinética $\\to$ Elétrica",
        "Nuclear $\\to$ Térmica"
      ],
      "correta": 2,
      "gab": "Potencial gravitacional $\\to$ Cinética $\\to$ Elétrica",
      "res": "Cadeia da hidrelétrica."
    },
    {
      "id": "m8n14",
      "nivel": "intermediario",
      "q": "Uma mangueira ($A_1=4\\,\\text{cm}^2$, $v_1=2\\,\\text{m/s}$) tem bocal de $A_2=1\\,\\text{cm}^2$. Qual $v_2$?",
      "alternativas": [
        "$8\\,\\text{m/s}$",
        "$0{,}5\\,\\text{m/s}$",
        "$16\\,\\text{m/s}$",
        "$4\\,\\text{m/s}$"
      ],
      "correta": 0,
      "gab": "$8\\,\\text{m/s}$",
      "res": "$v_2=2(4/1)=8\\,\\text{m/s}$."
    },
    {
      "id": "m8n15",
      "nivel": "intermediario",
      "q": "Uma usina tem $Q=100\\,\\text{m}^3/\\text{s}$, $H=50\\,\\text{m}$, $\\eta=80\\%$, $\\rho=1000$, $g=10$. Qual a potência elétrica?",
      "alternativas": [
        "$50\\,\\text{MW}$",
        "$40\\,\\text{MW}$",
        "$4\\,\\text{MW}$",
        "$400\\,\\text{MW}$"
      ],
      "correta": 1,
      "gab": "$40\\,\\text{MW}$",
      "res": "$0{,}8\\times 1000\\times 10\\times 100\\times 50 = 40\\times 10^6\\,\\text{W}$."
    },
    {
      "id": "m8n16",
      "nivel": "intermediario",
      "q": "Água flui horizontalmente com $p_1=120\\,\\text{kPa}$, $v_1=2\\,\\text{m/s}$ até um estreitamento onde $v_2=6\\,\\text{m/s}$. Qual $p_2$?",
      "alternativas": [
        "$112\\,\\text{kPa}$",
        "$104\\,\\text{kPa}$",
        "$100\\,\\text{kPa}$",
        "$136\\,\\text{kPa}$"
      ],
      "correta": 1,
      "gab": "$104\\,\\text{kPa}$",
      "res": "$p_2 = 120 - 0{,}5(1)(36-4) = 120-16=104\\,\\text{kPa}$."
    },
    {
      "id": "m8n17",
      "nivel": "intermediario",
      "q": "Para dobrar a velocidade de saída de Torricelli ($v=\\sqrt{2gh}$), a profundidade $h$ deve ser:",
      "alternativas": [
        "Dobrada ($2\\times$)",
        "Não muda",
        "Triplicada",
        "Quadruplicada ($4\\times$)"
      ],
      "correta": 3,
      "gab": "Quadruplicada ($4\\times$)",
      "res": "$h \\propto v^2$."
    },
    {
      "id": "m8n18",
      "nivel": "intermediario",
      "q": "Quantos tubos de $2\\,\\text{cm}^2$ são necessários para manter a mesma velocidade que um tubo único de $10\\,\\text{cm}^2$?",
      "alternativas": [
        "$5$ tubos",
        "$25$ tubos",
        "$2$ tubos",
        "$10$ tubos"
      ],
      "correta": 0,
      "gab": "$5$ tubos",
      "res": "$A_{\\text{tot}}=5\\times 2=10\\,\\text{cm}^2$."
    },
    {
      "id": "m8n19",
      "nivel": "intermediario",
      "q": "Em um reservatório de altura $H=8\\,\\text{m}$, o furo que dá maior alcance horizontal fica em $h=4\\,\\text{m}$. Qual esse alcance máximo?",
      "alternativas": [
        "$4\\,\\text{m}$",
        "$16\\,\\text{m}$",
        "$2\\,\\text{m}$",
        "$8\\,\\text{m}$"
      ],
      "correta": 3,
      "gab": "$8\\,\\text{m}$",
      "res": "$A_{\\max} = 2\\sqrt{h(H-h)} = H = 8\\,\\text{m}$."
    },
    {
      "id": "m8n20",
      "nivel": "intermediario",
      "q": "Se uma hidrelétrica dobra a queda $H$ e dobra a vazão $Q$, a potência útil:",
      "alternativas": [
        "Triplica",
        "Quadruplica ($4\\times$)",
        "Dobra ($2\\times$)",
        "Não muda"
      ],
      "correta": 1,
      "gab": "Quadruplica ($4\\times$)",
      "res": "$P \\propto Q\\cdot H$."
    },
    {
      "id": "m8n21",
      "nivel": "desafiador",
      "q": "Um duto horizontal reduz o diâmetro de $D_1=20\\,\\text{cm}$ para $D_2=10\\,\\text{cm}$. Se $v_1=1\\,\\text{m/s}$, qual a queda de pressão $\\Delta p = p_1 - p_2$ na água ($\\rho=1000$)?",
      "alternativas": [
        "$15\\,\\text{kPa}$",
        "$1{,}5\\,\\text{kPa}$",
        "$4{,}0\\,\\text{kPa}$",
        "$7{,}5\\,\\text{kPa}$"
      ],
      "correta": 3,
      "gab": "$7{,}5\\,\\text{kPa}$",
      "res": "$v_2 = 4v_1 = 4\\,\\text{m/s}$; $\\Delta p = \\frac{1}{2}(1000)(16-1)=7.500\\,\\text{Pa}=7{,}5\\,\\text{kPa}$."
    }
  ]
};
})();
