/* =========================================================================
   CFIS II — Módulo M11 • Dilatação Térmica de Sólidos e Líquidos
   Questões baseadas em SAGGIORO (Cap. 10) e MACETI / BAE165 (Aula 6.6–6.7)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.M11_QUESTOES = {
  "professor": [
    {
      "id": "m11p1",
      "origem": "Professor • Saggioro Cap. 10 (Dilatação Linear)",
      "enunciado": "Um trilho de aço ($\\alpha = 12\\times 10^{-6}\\,\\text{°C}^{-1}$) tem comprimento $L_0 = 20\\,\\text{m}$ a $10\\,\\text{°C}$. Qual é a dilatação $\\Delta L$ (em $\\text{mm}$) e o comprimento final quando sua temperatura sobe para $60\\,\\text{°C}$?",
      "gab": "$\\Delta L = 12\\,\\text{mm}$ • $L = 20{,}012\\,\\text{m}$",
      "res": "$\\Delta T = 60 - 10 = 50\\,\\text{°C}$. $\\Delta L = L_0\\alpha\\Delta T = 20 \\times 12\\times 10^{-6} \\times 50 = 1{,}2\\times 10^{-2}\\,\\text{m} = 12\\,\\text{mm}$. Logo $L = 20{,}012\\,\\text{m}$.",
      "diagrama": "<svg viewBox=\"0 0 360 105\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Dilatação aparente de líquidos\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0F766E);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#CCFBF1);stroke:var(--primary,#0F766E);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0F766E);font:800 11.5px ui-monospace,monospace;}</style><text x=\"180\" y=\"40\" text-anchor=\"middle\" class=\"d-ptxt\">γ_real = γ_aparente + γ_recipiente</text><text x=\"180\" y=\"68\" text-anchor=\"middle\" class=\"d-sub\">Água tem densidade máxima em ≈ 4 °C</text></svg>"
    },
    {
      "id": "m11p2",
      "origem": "Professor • Maceti Aula 6.6 (Lâmina Bimetálica)",
      "enunciado": "Uma lâmina bimetálica reta une uma tira de aço ($\\alpha = 12\\times 10^{-6}\\,\\text{°C}^{-1}$) e outra de cobre ($\\alpha = 17\\times 10^{-6}\\,\\text{°C}^{-1}$), ambas com $L_0 = 10\\,\\text{cm}$. Aquecida em $\\Delta T = 100\\,\\text{°C}$, determine $\\Delta L$ de cada tira e para qual lado a lâmina encurva.",
      "gab": "Aço: $0{,}12\\,\\text{mm}$ • Cobre: $0{,}17\\,\\text{mm}$ • curva p/ o **aço**",
      "res": "$\\Delta L_{\\text{aço}} = 100\\,\\text{mm}\\cdot 12\\times 10^{-6}\\cdot 100 = 0{,}12\\,\\text{mm}$; $\\Delta L_{\\text{Cu}} = 100\\cdot 17\\times 10^{-6}\\cdot 100 = 0{,}17\\,\\text{mm}$. Como o cobre dilata mais ($+0{,}05\\,\\text{mm}$), fica no lado externo (convexo) e a lâmina encurva em direção ao **aço**."
    },
    {
      "id": "m11p3",
      "origem": "Professor • Saggioro Cap. 10 (Chapa com Furo)",
      "enunciado": "Uma chapa quadrada de alumínio ($\\alpha = 24\\times 10^{-6}\\,\\text{°C}^{-1}$) possui um furo circular central de área $A_0 = 100\\,\\text{cm}^2$. Ao aquecê-la em $\\Delta T = 50\\,\\text{°C}$, o furo aumenta ou diminui? Calcule sua nova área.",
      "gab": "**Aumenta** para $100{,}24\\,\\text{cm}^2$",
      "res": "O furo dilata exatamente como o material da chapa! Com $\\beta = 2\\alpha = 48\\times 10^{-6}\\,\\text{°C}^{-1}$: $\\Delta A = 100 \\times 48\\times 10^{-6} \\times 50 = +0{,}24\\,\\text{cm}^2 \\implies A = 100{,}24\\,\\text{cm}^2$."
    },
    {
      "id": "m11p4",
      "origem": "Professor • Maceti Aula 6.7 (Líquidos)",
      "enunciado": "Um tanque de aço ($\\alpha = 12\\times 10^{-6}\\,\\text{°C}^{-1}$) com capacidade de $50\\,\\text{L}$ está completamente cheio de gasolina ($\\gamma = 950\\times 10^{-6}\\,\\text{°C}^{-1}$). Aquecido em $\\Delta T = 20\\,\\text{°C}$, determine $\\Delta V_{\\text{real}}$, $\\Delta V_{\\text{recip}}$ e o volume que transborda.",
      "gab": "$\\Delta V_{\\text{real}} = 0{,}95\\,\\text{L}$ • $\\Delta V_{\\text{recip}} = 0{,}036\\,\\text{L}$ • transborda $0{,}914\\,\\text{L}$",
      "res": "$\\gamma_{\\text{recip}} = 3\\alpha = 36\\times 10^{-6}\\,\\text{°C}^{-1}$. $\\Delta V_{\\text{real}} = 50\\cdot 950\\times 10^{-6}\\cdot 20 = 0{,}95\\,\\text{L}$; $\\Delta V_{\\text{recip}} = 50\\cdot 36\\times 10^{-6}\\cdot 20 = 0{,}036\\,\\text{L}$. Transbordamento: $\\Delta V_{\\text{ap}} = 0{,}95 - 0{,}036 = 0{,}914\\,\\text{L}$."
    },
    {
      "id": "m11p5",
      "origem": "Professor • Saggioro Cap. 10 (Anomalia da Água)",
      "enunciado": "Explique fisicamente o comportamento anômalo da água líquida entre $0\\,\\text{°C}$ e $4\\,\\text{°C}$ e por que lagos congelam apenas na superfície, preservando a vida aquática no fundo.",
      "gab": "Máxima densidade em $4\\,\\text{°C}$",
      "res": "Entre $0\\,\\text{°C}$ e $4\\,\\text{°C}$, a água <strong>contrai ao ser aquecida</strong> (e expande ao esfriar), atingindo máxima densidade em $4\\,\\text{°C}$. No inverno, a água mais densa ($4\\,\\text{°C}$) fica no fundo, enquanto a camada superficial resfria até $0\\,\\text{°C}$ e congela (gelo menos denso flutua), agindo como isolante térmico."
    }
  ],
  "aluno": [
    {
      "id": "m11a1",
      "origem": "Aluno • Saggioro Cap. 10",
      "enunciado": "Uma barra de cobre de $2{,}0\\,\\text{m}$ ($\\alpha = 17\\times 10^{-6}\\,\\text{°C}^{-1}$) é aquecida de $20\\,\\text{°C}$ para $120\\,\\text{°C}$. Qual é a sua dilatação em milímetros?",
      "gab": "R.: $3{,}4\\,\\text{mm}$",
      "res": "$\\Delta L = 2{,}0 \\times 17\\times 10^{-6} \\times 100 = 3{,}4\\times 10^{-3}\\,\\text{m} = 3{,}4\\,\\text{mm}$."
    },
    {
      "id": "m11a2",
      "origem": "Aluno • Saggioro Cap. 10",
      "enunciado": "Um fio metálico de $10\\,\\text{m}$ sofre uma dilatação de $6{,}0\\,\\text{mm}$ quando aquecido em $50\\,\\text{°C}$. Determine $\\alpha$ e identifique o provável metal.",
      "gab": "R.: $\\alpha = 12\\times 10^{-6}\\,\\text{°C}^{-1}$ (aço/ferro)",
      "res": "$\\alpha = \\Delta L/(L_0\\Delta T) = 0{,}006/(10\\times 50) = 12\\times 10^{-6}\\,\\text{°C}^{-1}$."
    },
    {
      "id": "m11a3",
      "origem": "Aluno • Maceti Aula 6.6",
      "enunciado": "Uma placa retangular de alumínio ($20\\,\\text{cm} \\times 50\\,\\text{cm}$, $\\alpha = 24\\times 10^{-6}\\,\\text{°C}^{-1}$) é aquecida em $\\Delta T = 50\\,\\text{°C}$. Calcule $\\Delta A$.",
      "gab": "R.: $2{,}4\\,\\text{cm}^2$",
      "res": "$A_0 = 1.000\\,\\text{cm}^2$, $\\beta = 2\\alpha = 48\\times 10^{-6}$. $\\Delta A = 1.000 \\times 48\\times 10^{-6} \\times 50 = 2{,}4\\,\\text{cm}^2$."
    },
    {
      "id": "m11a4",
      "origem": "Aluno • Maceti Aula 6.6",
      "enunciado": "Um cubo maciço de vidro comum ($V_0 = 500\\,\\text{cm}^3$, $\\alpha = 9{,}0\\times 10^{-6}\\,\\text{°C}^{-1}$) sofre $\\Delta T = 100\\,\\text{°C}$. Determine $\\Delta V$.",
      "gab": "R.: $1{,}35\\,\\text{cm}^3$",
      "res": "$\\gamma = 3\\alpha = 27\\times 10^{-6}$. $\\Delta V = 500 \\times 27\\times 10^{-6} \\times 100 = 1{,}35\\,\\text{cm}^3$."
    },
    {
      "id": "m11a5",
      "origem": "Aluno • Maceti Aula 6.7",
      "enunciado": "Um frasco de vidro ($\\gamma_r = 27\\times 10^{-6}\\,\\text{°C}^{-1}$) está cheio com $1.000\\,\\text{mL}$ de álcool ($\\gamma_l = 1.120\\times 10^{-6}\\,\\text{°C}^{-1}$). Aquecendo em $20\\,\\text{°C}$, quantos mL transbordam?",
      "gab": "R.: $21{,}86\\,\\text{mL}$",
      "res": "$\\gamma_{\\text{ap}} = 1.120 - 27 = 1.093\\times 10^{-6}$. $\\Delta V_{\\text{ap}} = 1.000 \\times 1.093\\times 10^{-6} \\times 20 = 21{,}86\\,\\text{mL}$."
    },
    {
      "id": "m11a6",
      "origem": "Aluno • Conceito de Furos (Saggioro)",
      "enunciado": "Um pino cilíndrico de latão entra com folga exata em um anel também de latão à temperatura ambiente. Se ambos forem igualmente aquecidos em $+150\\,\\text{°C}$, o pino ainda passará pelo anel?",
      "gab": "R.: Sim, com a mesma folga proporcional!",
      "res": "Como têm o mesmo material e sofrem o mesmo $\\Delta T$, o diâmetro externo do pino e o diâmetro interno do furo do anel dilatam na mesma proporção."
    }
  ],
  "situacoesProblema": [
    {
      "id": "m11sp1",
      "tag": "SP1 • Engenharia Civil & Pontes",
      "titulo": "Dimensionamento de Juntas de Dilatação em Viaduto",
      "bloom": "Projeto & Segurança Estrutural",
      "texto": "Um tabuleiro de ponte em estrutura metálica/concreto tem vão contínuo de $L_0 = 100\\,\\text{m}$ e coeficiente efetivo $\\alpha = 12\\times 10^{-6}\\,\\text{°C}^{-1}$. A região apresenta temperaturas extremas entre $-10\\,\\text{°C}$ (madrugada de inverno) e $+50\\,\\text{°C}$ (sol de verão). Qual deve ser a amplitude mínima da junta de dilatação? Recomende uma folga com fator de segurança de 25%.",
      "parecer": "<strong>Variação térmica máxima:</strong> $\\Delta T = 50 - (-10) = 60\\,\\text{°C}$.<br><strong>Dilatação total:</strong> $\\Delta L = 100 \\times 12\\times 10^{-6} \\times 60 = 0{,}072\\,\\text{m} = \\mathbf{7{,}2\\,\\text{cm}}$.<br><strong>Folga de projeto (+25%):</strong> $7{,}2 \\times 1{,}25 = \\mathbf{9{,}0\\,\\text{cm}}$ (distribuída entre as extremidades por juntas metálicas tipo pente ou elastoméricas).",
      "diagrama": "<svg viewBox=\"0 0 400 115\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Dilatação linear de uma barra\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0F766E);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#CCFBF1);stroke:var(--primary,#0F766E);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0F766E);font:800 11.5px ui-monospace,monospace;}</style><rect x=\"42\" y=\"46\" width=\"220\" height=\"24\" rx=\"3\" class=\"d-card\"/><rect x=\"262\" y=\"46\" width=\"54\" height=\"24\" rx=\"2\" class=\"d-box\"/><text x=\"152\" y=\"38\" text-anchor=\"middle\" class=\"d-txt\">L₀</text><text x=\"289\" y=\"38\" text-anchor=\"middle\" class=\"d-ptxt\">ΔL</text><text x=\"190\" y=\"96\" text-anchor=\"middle\" class=\"d-ptxt\">ΔL = L₀·α·ΔT   •   β = 2α   •   γ = 3α</text></svg>"
    },
    {
      "id": "m11sp2",
      "tag": "SP2 • Segurança em Combustíveis",
      "titulo": "Por que Não Abastecer o Tanque Até a Boca em Manhãs Frias?",
      "bloom": "Análise Aplicada & Risco",
      "texto": "Um automóvel tem tanque de aço ($\\gamma_r = 3{,}6\\times 10^{-5}\\,\\text{°C}^{-1}$) abastecido até a borda com $60\\,\\text{L}$ de gasolina ($\\gamma = 9{,}5\\times 10^{-4}\\,\\text{°C}^{-1}$) em uma madrugada a $12\\,\\text{°C}$. À tarde, estacionado ao sol, o conjunto atinge $37\\,\\text{°C}$. Quantos litros de combustível transbordam pelo suspiro?",
      "parecer": "<strong>Cálculo:</strong> $\\Delta T = 25\\,\\text{°C}$ e $\\gamma_{\\text{ap}} = 9{,}5\\times 10^{-4} - 0{,}36\\times 10^{-4} = 9{,}14\\times 10^{-4}\\,\\text{°C}^{-1}$.<br><strong>Volume derramado:</strong> $\\Delta V_{\\text{ap}} = 60 \\times 9{,}14\\times 10^{-4} \\times 25 \\approx \\mathbf{1{,}37\\,\\text{L}}$!<br><strong>Conclusão:</strong> além do desperdício financeiro e poluição ambiental, vapores e gasolina extravasada criam grave risco de incêndio!",
      "diagrama": "<svg viewBox=\"0 0 380 110\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Chapa com furo aquecida\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0F766E);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#CCFBF1);stroke:var(--primary,#0F766E);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0F766E);font:800 11.5px ui-monospace,monospace;}</style><rect x=\"95\" y=\"24\" width=\"110\" height=\"62\" rx=\"4\" class=\"d-box\"/><circle cx=\"150\" cy=\"55\" r=\"18\" fill=\"var(--bg-card,#FFFFFF)\" stroke=\"var(--amber,#D97706)\" stroke-width=\"2\"/><text x=\"295\" y=\"50\" text-anchor=\"middle\" class=\"d-txt\">Ao aquecer:</text><text x=\"295\" y=\"70\" text-anchor=\"middle\" class=\"d-ptxt\">o furo AUMENTA!</text></svg>"
    }
  ],
  "banco": [
    {
      "id": "m11b1",
      "nivel": "basico",
      "q": "Uma barra de $1{,}0\\,\\text{m}$ com $\\alpha = 20\\times 10^{-6}\\,\\text{°C}^{-1}$ sofre $\\Delta T = 50\\,\\text{°C}$. Qual é $\\Delta L$ em $\\text{mm}$?",
      "alternativas": [
        "$0{,}1\\,\\text{mm}$",
        "$10\\,\\text{mm}$",
        "$2{,}0\\,\\text{mm}$",
        "$1{,}0\\,\\text{mm}$"
      ],
      "correta": 3,
      "gab": "$1{,}0\\,\\text{mm}$",
      "res": "$\\Delta L = 1 \\times 20\\times 10^{-6} \\times 50 = 10^{-3}\\,\\text{m} = 1{,}0\\,\\text{mm}$."
    },
    {
      "id": "m11b2",
      "nivel": "basico",
      "q": "Se o coeficiente linear é $\\alpha = 15\\times 10^{-6}\\,\\text{°C}^{-1}$, quanto vale $\\beta$?",
      "alternativas": [
        "$30\\times 10^{-6}\\,\\text{°C}^{-1}$",
        "$45\\times 10^{-6}\\,\\text{°C}^{-1}$",
        "$15\\times 10^{-6}\\,\\text{°C}^{-1}$",
        "$7{,}5\\times 10^{-6}\\,\\text{°C}^{-1}$"
      ],
      "correta": 0,
      "gab": "$30\\times 10^{-6}\\,\\text{°C}^{-1}$",
      "res": "$\\beta = 2\\alpha = 30\\times 10^{-6}\\,\\text{°C}^{-1}$."
    },
    {
      "id": "m11b3",
      "nivel": "basico",
      "q": "Se o coeficiente linear é $\\alpha = 11\\times 10^{-6}\\,\\text{°C}^{-1}$, quanto vale $\\gamma$?",
      "alternativas": [
        "$11\\times 10^{-6}\\,\\text{°C}^{-1}$",
        "$44\\times 10^{-6}\\,\\text{°C}^{-1}$",
        "$22\\times 10^{-6}\\,\\text{°C}^{-1}$",
        "$33\\times 10^{-6}\\,\\text{°C}^{-1}$"
      ],
      "correta": 3,
      "gab": "$33\\times 10^{-6}\\,\\text{°C}^{-1}$",
      "res": "$\\gamma = 3\\alpha = 33\\times 10^{-6}\\,\\text{°C}^{-1}$."
    },
    {
      "id": "m11b4",
      "nivel": "basico",
      "q": "Ao aquecer uma chapa metálica com um furo circular central, a área do furo:",
      "alternativas": [
        "Permanece igual",
        "Diminui",
        "Aumenta",
        "Fecha completamente"
      ],
      "correta": 2,
      "gab": "Aumenta",
      "res": "O furo dilata na mesma proporção do material da chapa ($\\Delta A = A_0\\beta\\Delta T > 0$)."
    },
    {
      "id": "m11b5",
      "nivel": "basico",
      "q": "Entre $0\\,\\text{°C}$ e $4\\,\\text{°C}$, ao ser aquecida, a água líquida pura:",
      "alternativas": [
        "Congela",
        "Contrai (diminui de volume)",
        "Não altera o volume",
        "Expande normalmente"
      ],
      "correta": 1,
      "gab": "Contrai (diminui de volume)",
      "res": "É o comportamento anômalo da água; sua densidade aumenta até o máximo em $4\\,\\text{°C}$."
    },
    {
      "id": "m11b6",
      "nivel": "basico",
      "q": "Em qual temperatura a água líquida pura possui densidade máxima?",
      "alternativas": [
        "Aproximadamente $4\\,\\text{°C}$",
        "$100\\,\\text{°C}$",
        "$0\\,\\text{°C}$",
        "$20\\,\\text{°C}$"
      ],
      "correta": 0,
      "gab": "Aproximadamente $4\\,\\text{°C}$",
      "res": "Em $\\approx 3{,}98\\,\\text{°C} \\approx 4\\,\\text{°C}$ o volume é mínimo e $\\rho$ é máxima."
    },
    {
      "id": "m11b7",
      "nivel": "basico",
      "q": "Quando $\\Delta V_{\\text{ap}} > 0$ em um recipiente cheio, o que acontece?",
      "alternativas": [
        "O nível desce",
        "Nada ocorre",
        "O frasco contrai",
        "O líquido transborda"
      ],
      "correta": 3,
      "gab": "O líquido transborda",
      "res": "$\\Delta V_{\\text{real}} > \\Delta V_{\\text{recip}} \\implies$ excesso de volume escorre para fora."
    },
    {
      "id": "m11b8",
      "nivel": "basico",
      "q": "Em uma lâmina bimetálica aquecida, qual metal fica no lado externo (convexo)?",
      "alternativas": [
        "O metal de menor $\\alpha$",
        "O metal de maior coeficiente $\\alpha$",
        "Ambos no mesmo lado",
        "Não curva"
      ],
      "correta": 1,
      "gab": "O metal de maior coeficiente $\\alpha$",
      "res": "Por dilatar mais, ele forma o arco de maior raio."
    },
    {
      "id": "m11b9",
      "nivel": "basico",
      "q": "Para um corpo sólido aquecido (sem mudança de fase), sua densidade $\\rho = m/V$:",
      "alternativas": [
        "Aumenta",
        "Dobra",
        "Não muda",
        "Diminui"
      ],
      "correta": 3,
      "gab": "Diminui",
      "res": "A massa é constante e o volume aumenta."
    },
    {
      "id": "m11b10",
      "nivel": "basico",
      "q": "Qual é a relação entre $\\gamma_{\\text{real}}$, $\\gamma_{\\text{ap}}$ e $\\gamma_{\\text{recip}}$?",
      "gab": "$\\gamma_{\\text{real}} = \\gamma_{\\text{ap}} + \\gamma_{\\text{recip}}$",
      "res": "Parte da dilatação do líquido fica oculta pela expansão do recipiente."
    },
    {
      "id": "m11b11",
      "nivel": "basico",
      "q": "Por que uma tampa metálica apertada em um pote de vidro solta com água quente?",
      "gab": "Porque o metal dilata mais que o vidro",
      "res": "O diâmetro interno da tampa cresce mais rápido que o gargalo de vidro."
    },
    {
      "id": "m11b12",
      "nivel": "intermediario",
      "q": "Um cabo de alumínio ($L_0 = 50\\,\\text{m}$, $\\alpha = 24\\times 10^{-6}$) esfria de $40\\,\\text{°C}$ para $-10\\,\\text{°C}$. Qual é sua contração?",
      "gab": "$-60\\,\\text{mm}$ ($6{,}0\\,\\text{cm}$)",
      "res": "$\\Delta L = 50 \\times 24\\times 10^{-6} \\times (-50) = -0{,}060\\,\\text{m} = -60\\,\\text{mm}$."
    },
    {
      "id": "m11b13",
      "nivel": "intermediario",
      "q": "Uma chapa de aço ($A_0 = 2{,}0\\,\\text{m}^2$, $\\alpha = 12\\times 10^{-6}$) é aquecida em $\\Delta T = 100\\,\\text{°C}$. Calcule $\\Delta A$ em $\\text{cm}^2$.",
      "gab": "$48\\,\\text{cm}^2$",
      "res": "$\\beta = 24\\times 10^{-6}$. $\\Delta A = 2 \\times 24\\times 10^{-6} \\times 100 = 4{,}8\\times 10^{-3}\\,\\text{m}^2 = 48\\,\\text{cm}^2$."
    },
    {
      "id": "m11b14",
      "nivel": "intermediario",
      "q": "Um frasco de vidro ($\\alpha = 9\\times 10^{-6}$) com $200\\,\\text{mL}$ de mercúrio ($\\gamma = 18{,}2\\times 10^{-5}$) sofre $\\Delta T = 50\\,\\text{°C}$. Quanto transborda?",
      "gab": "$1{,}55\\,\\text{mL}$",
      "res": "$\\gamma_{\\text{ap}} = (18{,}2 - 2{,}7)\\times 10^{-5} = 15{,}5\\times 10^{-5}$. $\\Delta V_{\\text{ap}} = 200 \\times 15{,}5\\times 10^{-5} \\times 50 = 1{,}55\\,\\text{mL}$."
    },
    {
      "id": "m11b15",
      "nivel": "intermediario",
      "q": "Uma peça cúbica dilata $0{,}36\\%$ em volume para $\\Delta T = 100\\,\\text{°C}$. Qual é seu coeficiente linear $\\alpha$?",
      "gab": "$12\\times 10^{-6}\\,\\text{°C}^{-1}$",
      "res": "$\\gamma = 0{,}0036/100 = 36\\times 10^{-6} \\implies \\alpha = \\gamma/3 = 12\\times 10^{-6}\\,\\text{°C}^{-1}$."
    },
    {
      "id": "m11b16",
      "nivel": "intermediario",
      "q": "Uma barra de vidro ($\\alpha = 9\\times 10^{-6}$) e uma de aço ($\\alpha = 12\\times 10^{-6}$) medem $1{,}0\\,\\text{m}$ cada a $0\\,\\text{°C}$. Qual a diferença de comprimento a $100\\,\\text{°C}$?",
      "gab": "$0{,}30\\,\\text{mm}$",
      "res": "$\\Delta L_2 - \\Delta L_1 = 1{,}0\\times(12-9)\\times 10^{-6}\\times 100 = 3\\times 10^{-4}\\,\\text{m} = 0{,}30\\,\\text{mm}$."
    },
    {
      "id": "m11b17",
      "nivel": "intermediario",
      "q": "Um tanque de $1.000\\,\\text{L}$ de um líquido dilata realmente $18\\,\\text{L}$ enquanto o recipiente dilata $3\\,\\text{L}$. Qual foi $\\Delta V_{\\text{ap}}$?",
      "gab": "$15\\,\\text{L}$",
      "res": "$\\Delta V_{\\text{ap}} = \\Delta V_{\\text{real}} - \\Delta V_{\\text{recip}} = 18 - 3 = 15\\,\\text{L}$."
    },
    {
      "id": "m11b18",
      "nivel": "desafiador",
      "q": "Duas barras (A: $L_{0A}$, $\\alpha_A = 12\\times 10^{-6}$; B: $L_{0B}$, $\\alpha_B = 24\\times 10^{-6}$) devem manter uma diferença constante de comprimento $L_A - L_B = 10\\,\\text{cm}$ em qualquer temperatura. Determine $L_{0A}$ e $L_{0B}$.",
      "gab": "$L_{0A} = 20\\,\\text{cm}$ • $L_{0B} = 10\\,\\text{cm}$",
      "res": "Para $\\Delta L_A = \\Delta L_B$ em todo $\\Delta T$: $L_{0A}\\alpha_A = L_{0B}\\alpha_B \\implies L_{0A} = 2 L_{0B}$. Como $L_{0A} - L_{0B} = 10\\,\\text{cm}$, temos $L_{0B} = 10\\,\\text{cm}$ e $L_{0A} = 20\\,\\text{cm}$."
    },
    {
      "id": "m11b19",
      "nivel": "desafiador",
      "q": "Um recipiente de vidro de $V_0 = 500\\,\\text{cm}^3$ deve manter constante o volume <em>vazio</em> acima de um líquido de mercúrio ($\\gamma_{\\text{Hg}} = 18\\times 10^{-5}$) em qualquer temperatura. Que volume de mercúrio deve conter se $\\gamma_r = 3\\times 10^{-5}$?",
      "gab": "$83{,}3\\,\\text{cm}^3$",
      "res": "Volume vazio constante exige $\\Delta V_{\\text{Hg}} = \\Delta V_r \\implies V_{\\text{Hg}}\\gamma_{\\text{Hg}} = V_0\\gamma_r \\implies V_{\\text{Hg}} = 500 \\times (3/18) = 83{,}3\\,\\text{cm}^3$."
    },
    {
      "id": "m11b20",
      "nivel": "desafiador",
      "q": "Uma esfera metálica tem raio $R = 5{,}000\\,\\text{cm}$ a $20\\,\\text{°C}$ e precisa passar por um anel de raio $4{,}994\\,\\text{cm}$. Em quanto ($\\Delta T$) devemos resfriar a esfera ($\\alpha = 24\\times 10^{-6}$)?",
      "gab": "$-50\\,\\text{°C}$ (até $-30\\,\\text{°C}$)",
      "res": "$\\Delta R = -0{,}006\\,\\text{cm}$. $\\Delta T = \\Delta R/(R\\alpha) = -0{,}006/(5{,}0\\times 24\\times 10^{-6}) = -50\\,\\text{°C}$ ($T_f = -30\\,\\text{°C}$)."
    },
    {
      "id": "m11b21",
      "nivel": "desafiador",
      "q": "Um pêndulo simples de relógio feito de latão ($\\alpha = 20\\times 10^{-6}\\,\\text{°C}^{-1}$) é calibrado a $20\\,\\text{°C}$. Em um dia quente a $40\\,\\text{°C}$, ele adianta ou atrasa? Estime a variação percentual do período $T = 2\\pi\\sqrt{L/g}$.",
      "gab": "**Atrasa** em $\\approx +0{,}02\\%$ ($\\sim 17\\,\\text{s/dia}$)",
      "res": "$\\Delta L/L = \\alpha\\Delta T = 20\\times 10^{-6}\\times 20 = 4\\times 10^{-4}$ ($0{,}04\\%$). Como $T \\propto L^{1/2}$, $\\Delta T/T \\approx \\frac{1}{2}\\Delta L/L = +2\\times 10^{-4} = +0{,}02\\%$. Período maior $\\implies$ relógio atrasa $\\sim 0{,}0002 \\times 86.400 \\approx 17{,}3\\,\\text{s/dia}$!"
    },
    {
      "id": "m11n1",
      "nivel": "basico",
      "q": "A fórmula da dilatação linear é:",
      "alternativas": [
        "$\\Delta L = \\alpha/\\Delta T$",
        "$\\Delta L = L_0 \\beta \\Delta T$",
        "$\\Delta L = L_0 \\alpha \\Delta T$",
        "$\\Delta L = m\\alpha\\Delta T$"
      ],
      "correta": 2,
      "gab": "$\\Delta L = L_0 \\alpha \\Delta T$",
      "res": "Proporcional a $L_0$, $\\alpha$ e $\\Delta T$."
    },
    {
      "id": "m11n2",
      "nivel": "basico",
      "q": "A relação entre coeficiente superficial $\\beta$ e linear $\\alpha$ é:",
      "alternativas": [
        "$\\beta = \\alpha^2$",
        "$\\beta = \\alpha/2$",
        "$\\beta = 3\\alpha$",
        "$\\beta = 2\\alpha$"
      ],
      "correta": 3,
      "gab": "$\\beta = 2\\alpha$",
      "res": "Duas dimensões."
    },
    {
      "id": "m11n3",
      "nivel": "basico",
      "q": "A relação entre coeficiente volumétrico $\\gamma$ e linear $\\alpha$ é:",
      "alternativas": [
        "$\\gamma = 3\\alpha$",
        "$\\gamma = 2\\alpha$",
        "$\\gamma = \\alpha^3$",
        "$\\gamma = \\alpha/3$"
      ],
      "correta": 0,
      "gab": "$\\gamma = 3\\alpha$",
      "res": "Três dimensões."
    },
    {
      "id": "m11n4",
      "nivel": "basico",
      "q": "Qual a unidade de $\\alpha$ no SI?",
      "alternativas": [
        "$\\text{K}^{-1}$ (ou $\\text{°C}^{-1}$)",
        "$\\text{K/m}$",
        "$\\text{m}$",
        "$\\text{m/K}$"
      ],
      "correta": 0,
      "gab": "$\\text{K}^{-1}$ (ou $\\text{°C}^{-1}$)",
      "res": "Variação relativa por grau."
    },
    {
      "id": "m11n5",
      "nivel": "basico",
      "q": "Uma barra de $2\\,\\text{m}$ ($\\alpha=10\\times 10^{-6}\\,\\text{°C}^{-1}$) aquece $50\\,\\text{°C}$. Qual $\\Delta L$?",
      "alternativas": [
        "$10\\,\\text{mm}$",
        "$0{,}5\\,\\text{mm}$",
        "$1{,}0\\,\\text{mm}$",
        "$0{,}1\\,\\text{mm}$"
      ],
      "correta": 2,
      "gab": "$1{,}0\\,\\text{mm}$",
      "res": "$2(10^{-5})(50)=10^{-3}\\,\\text{m}=1\\,\\text{mm}$."
    },
    {
      "id": "m11n6",
      "nivel": "basico",
      "q": "Se uma chapa com um furo é **resfriada**, o furo:",
      "alternativas": [
        "Diminui",
        "Não muda",
        "Dobra",
        "Aumenta"
      ],
      "correta": 0,
      "gab": "Diminui",
      "res": "Contrai como se fosse preenchido pelo mesmo material."
    },
    {
      "id": "m11n7",
      "nivel": "basico",
      "q": "Os trilhos de trem possuem pequenas juntas de dilatação para:",
      "alternativas": [
        "Evitar flambagem no calor",
        "Economizar aço",
        "Reduzir o ruído",
        "Facilitar a drenagem"
      ],
      "correta": 0,
      "gab": "Evitar flambagem no calor",
      "res": "Absorver $\\Delta L$ nos dias quentes."
    },
    {
      "id": "m11n8",
      "nivel": "basico",
      "q": "A dilatação **anômala** da água ocorre entre:",
      "alternativas": [
        "$-10\\,\\text{°C}$ e $0\\,\\text{°C}$",
        "$0\\,\\text{°C}$ e $4\\,\\text{°C}$",
        "$50\\,\\text{°C}$ e $80\\,\\text{°C}$",
        "$4\\,\\text{°C}$ e $100\\,\\text{°C}$"
      ],
      "correta": 1,
      "gab": "$0\\,\\text{°C}$ e $4\\,\\text{°C}$",
      "res": "Nessa faixa ela contrai ao ser aquecida."
    },
    {
      "id": "m11n9",
      "nivel": "basico",
      "q": "Em lagos congelados no inverno, a água no fundo costuma ficar próxima de:",
      "alternativas": [
        "$4\\,\\text{°C}$",
        "$-10\\,\\text{°C}$",
        "$0\\,\\text{°C}$",
        "$10\\,\\text{°C}$"
      ],
      "correta": 0,
      "gab": "$4\\,\\text{°C}$",
      "res": "Temperatura de máxima densidade da água."
    },
    {
      "id": "m11n10",
      "nivel": "basico",
      "q": "Ao aquecer uma barra de metal, a densidade do material:",
      "alternativas": [
        "Diminui",
        "Zera",
        "Aumenta",
        "Não muda"
      ],
      "correta": 0,
      "gab": "Diminui",
      "res": "Mesma massa em volume maior."
    },
    {
      "id": "m11n11",
      "nivel": "basico",
      "q": "Uma lâmina bimetálica é muito usada em:",
      "alternativas": [
        "Balanças de precisão",
        "Motores a jato",
        "Termostatos e disjuntores",
        "Lentes ópticas"
      ],
      "correta": 2,
      "gab": "Termostatos e disjuntores",
      "res": "Curva com a temperatura."
    },
    {
      "id": "m11n12",
      "nivel": "basico",
      "q": "Se $\\Delta V_{\\text{liq}} = \\Delta V_{\\text{recip}}$, então $\\Delta V_{\\text{aparente}}$ é:",
      "alternativas": [
        "Positivo",
        "Dobrado",
        "Negativo",
        "$0$"
      ],
      "correta": 3,
      "gab": "$0$",
      "res": "O nível não varia no recipiente."
    },
    {
      "id": "m11n13",
      "nivel": "basico",
      "q": "Se uma ponte de $L_0=100\\,\\text{m}$ duplica seu comprimento ($200\\,\\text{m}$), para mesmo $\\Delta T$ sua dilatação $\\Delta L$:",
      "alternativas": [
        "Não muda",
        "Cai pela metade",
        "Quadruplica",
        "Dobra"
      ],
      "correta": 3,
      "gab": "Dobra",
      "res": "$\\Delta L \\propto L_0$."
    },
    {
      "id": "m11n14",
      "nivel": "intermediario",
      "q": "Uma ponte de aço ($L_0=100\\,\\text{m}$, $\\alpha=12\\times 10^{-6}\\,\\text{°C}^{-1}$) sofre $\\Delta T = 25\\,\\text{°C}$. Qual $\\Delta L$?",
      "alternativas": [
        "$0{,}3\\,\\text{cm}$",
        "$1{,}2\\,\\text{cm}$",
        "$3{,}0\\,\\text{cm}$",
        "$30\\,\\text{cm}$"
      ],
      "correta": 2,
      "gab": "$3{,}0\\,\\text{cm}$",
      "res": "$100(12\\times 10^{-6})(25) = 0{,}03\\,\\text{m} = 3\\,\\text{cm}$."
    },
    {
      "id": "m11n15",
      "nivel": "intermediario",
      "q": "Uma chapa de $2{,}0\\,\\text{m}^2$ ($\\alpha=15\\times 10^{-6}$) aquece $100\\,\\text{°C}$. Qual $\\Delta A$?",
      "alternativas": [
        "$90\\,\\text{cm}^2$",
        "$6\\,\\text{cm}^2$",
        "$30\\,\\text{cm}^2$",
        "$60\\,\\text{cm}^2$"
      ],
      "correta": 3,
      "gab": "$60\\,\\text{cm}^2$",
      "res": "$\\beta=30\\times 10^{-6}$; $\\Delta A=2(30\\times 10^{-6})(100)=6\\times 10^{-3}\\,\\text{m}^2=60\\,\\text{cm}^2$."
    },
    {
      "id": "m11n16",
      "nivel": "intermediario",
      "q": "Um frasco de $1.000\\,\\text{cm}^3$ cheio de líquido ($\\gamma_{\\text{liq}}=8\\times 10^{-4}$, $\\gamma_{\\text{rec}}=1\\times 10^{-4}$) aquece $50\\,\\text{°C}$. Quanto transborda?",
      "alternativas": [
        "$35\\,\\text{cm}^3$",
        "$5\\,\\text{cm}^3$",
        "$40\\,\\text{cm}^3$",
        "$45\\,\\text{cm}^3$"
      ],
      "correta": 0,
      "gab": "$35\\,\\text{cm}^3$",
      "res": "$\\gamma_{\\text{ap}}=7\\times 10^{-4}$; $\\Delta V_{\\text{ap}}=1000(7\\times 10^{-4})(50)=35\\,\\text{cm}^3$."
    },
    {
      "id": "m11n17",
      "nivel": "intermediario",
      "q": "Para dilatar $1\\,\\text{mm}$ em uma barra de $1\\,\\text{m}$ com $\\alpha=25\\times 10^{-6}\\,\\text{°C}^{-1}$, qual $\\Delta T$?",
      "alternativas": [
        "$20\\,\\text{°C}$",
        "$100\\,\\text{°C}$",
        "$25\\,\\text{°C}$",
        "$40\\,\\text{°C}$"
      ],
      "correta": 3,
      "gab": "$40\\,\\text{°C}$",
      "res": "$\\Delta T = 0{,}001/(25\\times 10^{-6}) = 40\\,\\text{°C}$."
    },
    {
      "id": "m11n18",
      "nivel": "intermediario",
      "q": "Em uma lâmina bimetálica **resfriada**, qual metal fica no lado interno (menor raio)?",
      "alternativas": [
        "Ficam iguais",
        "Não curva",
        "O de menor $\\alpha$",
        "O de maior coeficiente $\\alpha$"
      ],
      "correta": 3,
      "gab": "O de maior coeficiente $\\alpha$",
      "res": "Quem expande mais também contrai mais!"
    },
    {
      "id": "m11n19",
      "nivel": "intermediario",
      "q": "Um anel de cobre ($\\alpha=17\\times 10^{-6}$) tem folga justa em um eixo de aço ($\\alpha=11\\times 10^{-6}$). Para soltar o anel mais facilmente, deve-se:",
      "alternativas": [
        "Manter na mesma $T$",
        "Aquecer o conjunto",
        "Resfriar o conjunto",
        "Pintar o anel"
      ],
      "correta": 1,
      "gab": "Aquecer o conjunto",
      "res": "Cobre dilata mais que aço."
    },
    {
      "id": "m11n20",
      "nivel": "intermediario",
      "q": "Se uma esfera maciça de volume $V_0$ é aquecida com $\\gamma = 3\\times 10^{-5}\\,\\text{°C}^{-1}$ por $\\Delta T=100\\,\\text{°C}$, o aumento percentual de volume é:",
      "alternativas": [
        "$3\\%$",
        "$0{,}03\\%$",
        "$0{,}3\\%$",
        "$0{,}1\\%$"
      ],
      "correta": 2,
      "gab": "$0{,}3\\%$",
      "res": "$3\\times 10^{-5}\\times 100 = 0{,}003 = 0{,}3\\%$."
    },
    {
      "id": "m11n21",
      "nivel": "desafiador",
      "q": "Um fio de cobre ($L_0=10\\,\\text{m}$, $\\alpha=17\\times 10^{-6}$) e um de aço ($L_0=10\\,\\text{m}$, $\\alpha=11\\times 10^{-6}$) estão a $20\\,\\text{°C}$. A que temperatura a diferença de comprimento entre eles será de $3\\,\\text{mm}$?",
      "alternativas": [
        "$70\\,\\text{°C}$",
        "$100\\,\\text{°C}$",
        "$60\\,\\text{°C}$",
        "$50\\,\\text{°C}$"
      ],
      "correta": 0,
      "gab": "$70\\,\\text{°C}$",
      "res": "$10(6\\times 10^{-6})\\Delta T = 3\\times 10^{-3} \\implies \\Delta T = 50\\,\\text{°C} \\implies T_f = 70\\,\\text{°C}$."
    }
  ]
};
})();
