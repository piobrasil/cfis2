/* =========================================================================
   CFIS II — Módulo M6 • Propriedades dos Fluidos, Stevin, Torricelli & Pascal
   Questões baseadas em SAGGIORO (Cap. 6) e MACETI / BAE165 (Aula 4)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.M6_QUESTOES = {
  "professor": [
    {
      "id": "m6p1",
      "origem": "Professor • Saggioro Cap. 6 (Conversão & Pressão)",
      "enunciado": "Um reservatório industrial cilíndrico possui base de área $A = 2{,}0\\,\\text{m}^2$ e contém $6.000\\,\\text{L}$ de glicerina ($\\rho = 1.260\\,\\text{kg/m}^3$). Considerando $g = 10\\,\\text{m/s}^2$, calcule a massa do líquido e a pressão manométrica no fundo do reservatório.",
      "gab": "$m = 7.560\\,\\text{kg}$ • $p_{\\text{man}} = 37{,}8\\,\\text{kPa}$",
      "res": "$V = 6.000\\,\\text{L} = 6{,}0\\,\\text{m}^3$. $m = \\rho V = 1.260 \\times 6{,}0 = 7.560\\,\\text{kg}$. $P = mg = 75.600\\,\\text{N}$. $p_{\\text{man}} = P/A = 75.600/2{,}0 = 37.800\\,\\text{Pa} = 37{,}8\\,\\text{kPa}$. (Note que $h = V/A = 3{,}0\\,\\text{m}$, logo $\\rho g h = 1260\\times 10\\times 3 = 37{,}8\\,\\text{kPa}$!)",
      "diagrama": "<svg viewBox=\"0 0 360 110\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Unidades de pressão\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0F766E);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#CCFBF1);stroke:var(--primary,#0F766E);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0F766E);font:800 11.5px ui-monospace,monospace;}</style><text x=\"180\" y=\"38\" text-anchor=\"middle\" class=\"d-ptxt\">1 atm ≈ 101,3 kPa ≈ 760 mmHg</text><text x=\"180\" y=\"68\" text-anchor=\"middle\" class=\"d-sub\">1 bar = 100 kPa   •   1 Pa = 1 N/m²</text></svg>"
    },
    {
      "id": "m6p2",
      "origem": "Professor • Teorema de Stevin (Maceti Aula 4)",
      "enunciado": "Um mergulhador desce até $20\\,\\text{m}$ de profundidade no oceano ($\\rho = 1.030\\,\\text{kg/m}^3$, $g = 9{,}8\\,\\text{m/s}^2$, $p_0 = 101{,}3\\,\\text{kPa}$). Determine: (a) a pressão absoluta em kPa e em atm; (b) a força resultante sobre a lente plana circular do seu óculos (área $80\\,\\text{cm}^2$) se o ar interno estiver a $1{,}0\\,\\text{atm}$.",
      "gab": "(a) $303{,}2\\,\\text{kPa}$ ($\\approx 2{,}99\\,\\text{atm}$) • (b) $1.615\\,\\text{N}$",
      "res": "(a) $p_{\\text{man}} = 1030 \\times 9{,}8 \\times 20 = 201{,}9\\,\\text{kPa}$. $p_{\\text{abs}} = 101{,}3 + 201{,}9 = 303{,}2\\,\\text{kPa} \\approx 2{,}99\\,\\text{atm}$. (b) $\\Delta p = p_{\\text{abs}} - p_0 = 201{,}9\\,\\text{kPa}$. $A = 80\\times 10^{-4} = 8{,}0\\times 10^{-3}\\,\\text{m}^2 \\implies F = \\Delta p\\cdot A = 201.900 \\times 0{,}008 \\approx 1.615\\,\\text{N}$."
    },
    {
      "id": "m6p3",
      "origem": "Professor • Tubo em U (Saggioro Cap. 6)",
      "enunciado": "Um tubo em U aberto nas duas extremidades contém água ($\\rho_a = 1.000\\,\\text{kg/m}^3$). Despeja-se no ramo esquerdo uma coluna de $25\\,\\text{cm}$ de um óleo imiscível, e o sistema entra em equilíbrio com a água elevando-se $20\\,\\text{cm}$ acima da interface óleo–água no ramo direito. Determine a massa específica do óleo.",
      "gab": "$800\\,\\text{kg/m}^3$ ($0{,}80\\,\\text{g/cm}^3$)",
      "res": "Na interface isobárica: $p_0 + \\rho_{\\text{óleo}} g h_{\\text{óleo}} = p_0 + \\rho_a g h_a \\implies \\rho_{\\text{óleo}} = \\rho_a \\frac{h_a}{h_{\\text{óleo}}} = 1000 \\times \\frac{20}{25} = 800\\,\\text{kg/m}^3$."
    },
    {
      "id": "m6p4",
      "origem": "Professor • Experiência de Torricelli",
      "enunciado": "Suponha que um barômetro de Torricelli seja preenchido com glicerina ($\\rho = 1.260\\,\\text{kg/m}^3$) em vez de mercúrio ao nível do mar ($p_0 = 1{,}013\\times 10^5\\,\\text{Pa}$, $g = 9{,}81\\,\\text{m/s}^2$). Qual seria a altura mínima do tubo de vidro necessária para medir a pressão atmosférica?",
      "gab": "$\\approx 8{,}20\\,\\text{m}$",
      "res": "$p_0 = \\rho g h \\implies h = \\frac{101.300}{1.260 \\times 9{,}81} = \\frac{101.300}{12.360{,}6} \\approx 8{,}20\\,\\text{m}$ (mais de $10\\times$ maior que o tubo de mercúrio de $0{,}76\\,\\text{m}$!)."
    },
    {
      "id": "m6p5",
      "origem": "Professor • Prensa Hidráulica de Pascal",
      "enunciado": "Em uma prensa hidráulica de oficina, o êmbolo menor tem diâmetro $D_1 = 6{,}0\\,\\text{cm}$ e o maior, $D_2 = 30\\,\\text{cm}$. Deseja-se erguer um automóvel de $1.500\\,\\text{kg}$ ($g = 10\\,\\text{m/s}^2$) por $20\\,\\text{cm}$. Determine: (a) a força mínima $F_1$; (b) o deslocamento acumulado $d_1$ do êmbolo menor; (c) o trabalho realizado.",
      "gab": "(a) $600\\,\\text{N}$ • (b) $5{,}0\\,\\text{m}$ • (c) $3.000\\,\\text{J}$",
      "res": "Razão das áreas: $A_2/A_1 = (D_2/D_1)^2 = (30/6)^2 = 25$. (a) $F_2 = 15.000\\,\\text{N} \\implies F_1 = 15.000/25 = 600\\,\\text{N}$. (b) $A_1 d_1 = A_2 d_2 \\implies d_1 = 25 \\times 0{,}20 = 5{,}0\\,\\text{m}$. (c) $W_1 = 600\\times 5{,}0 = 3.000\\,\\text{J} = 15.000\\times 0{,}20 = W_2$."
    }
  ],
  "aluno": [
    {
      "id": "m6a1",
      "origem": "Aluno • Saggioro Cap. 6",
      "enunciado": "Uma estátua de bronze tem massa $17{,}6\\,\\text{kg}$ e volume $2{,}0\\,\\text{dm}^3$ ($2{,}0\\,\\text{L}$). Calcule sua massa específica em $\\text{kg/m}^3$ e em $\\text{g/cm}^3$.",
      "gab": "R.: $8.800\\,\\text{kg/m}^3$ ($8{,}8\\,\\text{g/cm}^3$)",
      "res": "$V = 2{,}0\\times 10^{-3}\\,\\text{m}^3 \\implies \\rho = 17{,}6 / 0{,}002 = 8.800\\,\\text{kg/m}^3 = 8{,}8\\,\\text{g/cm}^3$."
    },
    {
      "id": "m6a2",
      "origem": "Aluno • Saggioro Cap. 6 (Pressão)",
      "enunciado": "Um tijolo maciço de $2{,}4\\,\\text{kg}$ ($g = 10\\,\\text{m/s}^2$) tem dimensões $20\\,\\text{cm} \\times 10\\,\\text{cm} \\times 5\\,\\text{cm}$. Calcule a menor e a maior pressão que ele pode exercer sobre uma mesa horizontal.",
      "gab": "R.: $1.200\\,\\text{Pa}$ e $4.800\\,\\text{Pa}$",
      "res": "$P = 24\\,\\text{N}$. Maior área $= 0{,}20 \\times 0{,}10 = 0{,}020\\,\\text{m}^2 \\implies p_{\\min} = 24/0{,}020 = 1.200\\,\\text{Pa}$. Menor área $= 0{,}10 \\times 0{,}05 = 0{,}005\\,\\text{m}^2 \\implies p_{\\max} = 24/0{,}005 = 4.800\\,\\text{Pa}$."
    },
    {
      "id": "m6a3",
      "origem": "Aluno • Maceti Aula 4 (Stevin)",
      "enunciado": "Uma piscina olímpica tem $3{,}0\\,\\text{m}$ de profundidade e contém água ($\\rho = 1.000\\,\\text{kg/m}^3$). Considerando $g = 10\\,\\text{m/s}^2$ e $p_0 = 1{,}0\\times 10^5\\,\\text{Pa}$, qual é a pressão absoluta no fundo da piscina?",
      "gab": "R.: $1{,}3\\times 10^5\\,\\text{Pa}$ ($130\\,\\text{kPa}$)",
      "res": "$p = p_0 + \\rho g h = 100.000 + 1000\\times 10\\times 3{,}0 = 130.000\\,\\text{Pa} = 130\\,\\text{kPa}$."
    },
    {
      "id": "m6a4",
      "origem": "Aluno • Saggioro Cap. 6 (Torricelli)",
      "enunciado": "Num determinado local serrano, um barômetro de Torricelli registra $h = 684\\,\\text{mmHg}$. Qual é a pressão atmosférica local em atm e em kPa?",
      "gab": "R.: $0{,}90\\,\\text{atm}$ ($91{,}2\\,\\text{kPa}$)",
      "res": "$684/760 = 0{,}90\\,\\text{atm}$. Em kPa: $0{,}90 \\times 101{,}3 = 91{,}2\\,\\text{kPa}$."
    },
    {
      "id": "m6a5",
      "origem": "Aluno • Maceti Aula 4 (Pascal)",
      "enunciado": "Em um elevador hidráulico, aplica-se $F_1 = 80\\,\\text{N}$ sobre um êmbolo de área $A_1 = 20\\,\\text{cm}^2$. Que área $A_2$ deve ter o segundo êmbolo para sustentar uma carga de $4.000\\,\\text{N}$?",
      "gab": "R.: $1.000\\,\\text{cm}^2$ ($0{,}10\\,\\text{m}^2$)",
      "res": "$A_2 = A_1 \\frac{F_2}{F_1} = 20 \\times \\frac{4000}{80} = 1.000\\,\\text{cm}^2 = 0{,}10\\,\\text{m}^2$."
    },
    {
      "id": "m6a6",
      "origem": "Aluno • Tubo em U",
      "enunciado": "Num tubo em U, uma coluna de $18\\,\\text{cm}$ de líquido desconhecido equilibra uma coluna de $27\\,\\text{cm}$ de água ($\\rho = 1.000\\,\\text{kg/m}^3$) acima da interface comum. Qual é a massa específica do líquido?",
      "gab": "R.: $1.500\\,\\text{kg/m}^3$",
      "res": "$\\rho_x \\cdot 18 = 1000 \\cdot 27 \\implies \\rho_x = 1.500\\,\\text{kg/m}^3$ ($1{,}5\\,\\text{g/cm}^3$)."
    }
  ],
  "situacoesProblema": [
    {
      "id": "m6sp1",
      "tag": "SP1 • Abastecimento Predial & mca",
      "titulo": "Dimensionando a Pressão de uma Coluna d’Água em Edifício de 12 Andares",
      "bloom": "Projeto & Conversão de Unidades",
      "texto": "Um prédio residencial possui caixa d’água no topo a $36\\,\\text{m}$ acima da válvula de entrada do térreo e a $9{,}0\\,\\text{m}$ acima do chuveiro do último andar ($12^\\circ$). Sabe-se que as válvulas redutoras são obrigatórias quando a pressão estática supera $40\\,\\text{mca}$ e que chuveiros comuns exigem no mínimo $2{,}0\\,\\text{mca}$. Calcule a pressão manométrica (em $\\text{mca}$, $\\text{kPa}$ e $\\text{bar}$, com $g = 9{,}81\\,\\text{m/s}^2$) no térreo e no $12^\\circ$ andar, indicando se há necessidade de válvula redutora ou pressurizador.",
      "parecer": "<strong>No térreo ($h = 36\\,\\text{m}$):</strong> $p_{\\text{man}} = 36\\,\\text{mca} = 1000 \\times 9{,}81 \\times 36 = \\mathbf{353{,}2\\,\\text{kPa}} = \\mathbf{3{,}53\\,\\text{bar}}$. Está próximo do limite normativo de $40\\,\\text{mca}$ (em picos ou prédios de $14+$ andares, exige-se válvula redutora!).<br><strong>No $12^\\circ$ andar ($h = 9{,}0\\,\\text{m}$):</strong> $p_{\\text{man}} = 9{,}0\\,\\text{mca} = \\mathbf{88{,}3\\,\\text{kPa}} = \\mathbf{0{,}88\\,\\text{bar}}$ — atende confortavelmente ao mínimo de $2{,}0\\,\\text{mca}$ sem necessidade de pressurizador.",
      "diagrama": "<svg viewBox=\"0 0 400 125\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Prensa hidráulica — Princípio de Pascal\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0F766E);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#CCFBF1);stroke:var(--primary,#0F766E);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0F766E);font:800 11.5px ui-monospace,monospace;}</style><rect x=\"65\" y=\"50\" width=\"40\" height=\"52\" class=\"d-box\"/><rect x=\"105\" y=\"76\" width=\"140\" height=\"26\" class=\"d-box\"/><rect x=\"245\" y=\"34\" width=\"90\" height=\"68\" class=\"d-box\"/><line x1=\"85\" y1=\"22\" x2=\"85\" y2=\"50\" class=\"d-pri\"/><polygon points=\"85,50 80,41 90,41\" fill=\"var(--primary,#0F766E)\"/><text x=\"64\" y=\"34\" class=\"d-sub\">F₁</text><line x1=\"290\" y1=\"34\" x2=\"290\" y2=\"8\" class=\"d-grn\"/><polygon points=\"290,8 285,17 295,17\" fill=\"var(--green,#15803D)\"/><text x=\"312\" y=\"22\" class=\"d-txt\">F₂</text><text x=\"200\" y=\"118\" text-anchor=\"middle\" class=\"d-ptxt\">Δp = F₁/A₁ = F₂/A₂</text></svg>"
    },
    {
      "id": "m6sp2",
      "tag": "SP2 • Segurança Industrial (Prensa & Freios)",
      "titulo": "Auditoria de Falha em Prensa Hidráulica de Estamparia",
      "bloom": "Diagnóstico & Conservação",
      "texto": "Uma prensa hidráulica usa cilindros de $D_1 = 4{,}0\\,\\text{cm}$ e $D_2 = 24\\,\\text{cm}$. Em operação normal, entrega $F_2 = 36\\,\\text{kN}$ quando o operador aciona o êmbolo primário com $F_1$. Durante um teste, uma pequena bolha de ar entrou na linha hidráulica e o operador notou que precisou descer $18\\,\\text{cm}$ a mais no êmbolo menor para atingir o mesmo deslocamento no maior. Calcule a pressão de trabalho $\\Delta p$ (em bar), a força $F_1$ nominal e explique fisicamente o efeito da bolha de ar.",
      "parecer": "<strong>Ganho de área:</strong> $(D_2/D_1)^2 = (24/4)^2 = 36$.<br><strong>Força $F_1$:</strong> $F_1 = 36.000/36 = \\mathbf{1.000\\,\\text{N}}$.<br><strong>Pressão de trabalho:</strong> $A_1 = \\pi(0{,}04)^2/4 = 1{,}257\\times 10^{-3}\\,\\text{m}^2 \\implies \\Delta p = 1000/0{,}001257 \\approx 796\\,\\text{kPa} \\approx \\mathbf{7{,}96\\,\\text{bar}}$.<br><strong>Efeito da bolha:</strong> o Princípio de Pascal com conservação direta de volume exige fluido <em>incompressível</em>. Como o ar é altamente compressível, parte do deslocamento $d_1$ e da energia $W_1$ foi desperdiçada comprimindo a bolha antes que a pressão subisse!",
      "diagrama": "<svg viewBox=\"0 0 380 120\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Lei de Stevin em coluna de fluido\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0F766E);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#CCFBF1);stroke:var(--primary,#0F766E);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0F766E);font:800 11.5px ui-monospace,monospace;}</style><rect x=\"105\" y=\"22\" width=\"100\" height=\"78\" class=\"d-box\"/><line x1=\"105\" y1=\"22\" x2=\"205\" y2=\"22\" class=\"d-axis\"/><text x=\"155\" y=\"15\" text-anchor=\"middle\" class=\"d-sub\">p₀ (atm)</text><line x1=\"225\" y1=\"22\" x2=\"225\" y2=\"84\" class=\"d-amb\"/><text x=\"240\" y=\"56\" class=\"d-ptxt\">h</text><text x=\"155\" y=\"88\" text-anchor=\"middle\" class=\"d-txt\">p = p₀ + ρgh</text></svg>"
    }
  ],
  "banco": [
    {
      "id": "m6b1",
      "nivel": "basico",
      "q": "Converta $0{,}78\\,\\text{g/cm}^3$ (etanol) para $\\text{kg/m}^3$.",
      "alternativas": [
        "$780\\,\\text{kg/m}^3$",
        "$0{,}78\\,\\text{kg/m}^3$",
        "$78\\,\\text{kg/m}^3$",
        "$7.800\\,\\text{kg/m}^3$"
      ],
      "correta": 0,
      "gab": "$780\\,\\text{kg/m}^3$",
      "res": "Multiplica-se por $1000$: $0{,}78 \\times 1000 = 780\\,\\text{kg/m}^3$."
    },
    {
      "id": "m6b2",
      "nivel": "basico",
      "q": "Qual é a massa de $4{,}0\\,\\text{L}$ de água pura ($\\rho = 1.000\\,\\text{kg/m}^3$)?",
      "alternativas": [
        "$4{,}0\\,\\text{kg}$",
        "$40\\,\\text{kg}$",
        "$400\\,\\text{kg}$",
        "$0{,}4\\,\\text{kg}$"
      ],
      "correta": 0,
      "gab": "$4{,}0\\,\\text{kg}$",
      "res": "$1\\,\\text{L} = 10^{-3}\\,\\text{m}^3 \\implies m = 1000 \\times 0{,}004 = 4{,}0\\,\\text{kg}$."
    },
    {
      "id": "m6b3",
      "nivel": "basico",
      "q": "Uma força perpendicular de $400\\,\\text{N}$ atua sobre uma placa de $0{,}25\\,\\text{m}^2$. Calcule a pressão em Pa.",
      "alternativas": [
        "$1.600\\,\\text{Pa}$ ($1{,}6\\,\\text{kPa}$)",
        "$100\\,\\text{Pa}$",
        "$160\\,\\text{Pa}$",
        "$16\\,\\text{kPa}$"
      ],
      "correta": 0,
      "gab": "$1.600\\,\\text{Pa}$ ($1{,}6\\,\\text{kPa}$)",
      "res": "$p = F/A = 400 / 0{,}25 = 1.600\\,\\text{Pa}$."
    },
    {
      "id": "m6b4",
      "nivel": "basico",
      "q": "Converta $3{,}0\\,\\text{bar}$ para quilopascals ($\\text{kPa}$).",
      "alternativas": [
        "$30\\,\\text{kPa}$",
        "$3.000\\,\\text{kPa}$",
        "$300\\,\\text{kPa}$",
        "$3\\,\\text{kPa}$"
      ],
      "correta": 2,
      "gab": "$300\\,\\text{kPa}$",
      "res": "$1\\,\\text{bar} = 100\\,\\text{kPa} \\implies 3{,}0\\,\\text{bar} = 300\\,\\text{kPa}$."
    },
    {
      "id": "m6b5",
      "nivel": "basico",
      "q": "Quantos $\\text{mmHg}$ correspondem a $0{,}50\\,\\text{atm}$?",
      "alternativas": [
        "$760\\,\\text{mmHg}$",
        "$190\\,\\text{mmHg}$",
        "$380\\,\\text{mmHg}$",
        "$500\\,\\text{mmHg}$"
      ],
      "correta": 2,
      "gab": "$380\\,\\text{mmHg}$",
      "res": "$0{,}50 \\times 760 = 380\\,\\text{mmHg}$."
    },
    {
      "id": "m6b6",
      "nivel": "basico",
      "q": "Qual é a pressão manométrica (em kPa) a $4{,}0\\,\\text{m}$ de profundidade na água ($\\rho = 1.000$, $g = 10$)?",
      "alternativas": [
        "$4\\,\\text{kPa}$",
        "$20\\,\\text{kPa}$",
        "$400\\,\\text{kPa}$",
        "$40\\,\\text{kPa}$"
      ],
      "correta": 3,
      "gab": "$40\\,\\text{kPa}$",
      "res": "$p_{\\text{man}} = \\rho g h = 1000 \\times 10 \\times 4{,}0 = 40.000\\,\\text{Pa} = 40\\,\\text{kPa}$."
    },
    {
      "id": "m6b7",
      "nivel": "basico",
      "q": "Se o líquido de uma prensa hidráulica tem $\\Delta p = 50\\,\\text{kPa}$ no êmbolo 1, qual é $\\Delta p$ no êmbolo 2 (no mesmo nível)?",
      "alternativas": [
        "$25\\,\\text{kPa}$",
        "$100\\,\\text{kPa}$",
        "$5\\,\\text{kPa}$",
        "$50\\,\\text{kPa}$"
      ],
      "correta": 3,
      "gab": "$50\\,\\text{kPa}$",
      "res": "Pelo Princípio de Pascal, a variação de pressão transmite-se integralmente."
    },
    {
      "id": "m6b8",
      "nivel": "basico",
      "q": "Em vasos comunicantes abertos contendo apenas água, qual vaso tem o nível mais alto?",
      "alternativas": [
        "O mais largo fica mais alto",
        "Depende da cor",
        "O mais fino fica mais baixo",
        "Todos têm a mesma altura"
      ],
      "correta": 3,
      "gab": "Todos têm a mesma altura",
      "res": "A pressão na base depende apenas de $h$, logo a altura livre é idêntica em todos os ramos."
    },
    {
      "id": "m6b9",
      "nivel": "basico",
      "q": "Por que uma faca afiada corta mais facilmente do que uma faca cega aplicando a mesma força?",
      "gab": "Menor área $\\implies$ maior pressão",
      "res": "$p = F/A$: reduzir $A$ aumenta proporcionalmente a pressão exercida sobre o alimento."
    },
    {
      "id": "m6b10",
      "nivel": "basico",
      "q": "O que existe acima da coluna de mercúrio em um barômetro de Torricelli ideal?",
      "alternativas": [
        "Pressão de $1\\,\\text{atm}$",
        "Água líquida",
        "Ar comprimido",
        "Vácuo (pressão $\\approx 0$)"
      ],
      "correta": 3,
      "gab": "Vácuo (pressão $\\approx 0$)",
      "res": "Sem ar aprisionado, somente a pressão atmosférica externa sustenta a coluna $\\rho g h$."
    },
    {
      "id": "m6b11",
      "nivel": "basico",
      "q": "Uma prensa tem $A_2 = 10 A_1$. Aplicando $F_1 = 50\\,\\text{N}$, qual é $F_2$?",
      "gab": "$500\\,\\text{N}$",
      "res": "$F_2 = F_1 \\cdot (A_2/A_1) = 50 \\times 10 = 500\\,\\text{N}$."
    },
    {
      "id": "m6b12",
      "nivel": "intermediario",
      "q": "Calcule a pressão absoluta no fundo de um tanque com $5{,}0\\,\\text{m}$ de óleo ($\\rho = 850\\,\\text{kg/m}^3$), sabendo $p_0 = 101{,}3\\,\\text{kPa}$ e $g = 10\\,\\text{m/s}^2$.",
      "gab": "$143{,}8\\,\\text{kPa}$",
      "res": "$p_{\\text{man}} = 850 \\times 10 \\times 5 = 42{,}5\\,\\text{kPa}$. $p_{\\text{abs}} = 101{,}3 + 42{,}5 = 143{,}8\\,\\text{kPa}$."
    },
    {
      "id": "m6b13",
      "nivel": "intermediario",
      "q": "Num tubo em U, $30\\,\\text{cm}$ de óleo ($\\rho = 800$) equilibram que altura de água ($\\rho = 1.000$)?",
      "gab": "$24\\,\\text{cm}$",
      "res": "$h_2 = 30 \\times (800/1000) = 24\\,\\text{cm}$."
    },
    {
      "id": "m6b14",
      "nivel": "intermediario",
      "q": "Em uma prensa hidráulica, $D_1 = 5\\,\\text{cm}$ e $D_2 = 15\\,\\text{cm}$. Para obter $F_2 = 4.500\\,\\text{N}$, qual deve ser $F_1$?",
      "gab": "$500\\,\\text{N}$",
      "res": "$(D_2/D_1)^2 = 3^2 = 9 \\implies F_1 = 4.500 / 9 = 500\\,\\text{N}$."
    },
    {
      "id": "m6b15",
      "nivel": "intermediario",
      "q": "Na questão anterior, se o êmbolo maior sobe $2{,}0\\,\\text{cm}$, quanto deve descer o êmbolo menor?",
      "gab": "$18\\,\\text{cm}$",
      "res": "$d_1 = d_2 \\cdot (A_2/A_1) = 2{,}0 \\times 9 = 18\\,\\text{cm}$."
    },
    {
      "id": "m6b16",
      "nivel": "intermediario",
      "q": "Um calibrador automotivo marca $220\\,\\text{kPa}$ ($32\\,\\text{psi}$). Ao nível do mar ($101\\,\\text{kPa}$), qual é a pressão absoluta interna do pneu?",
      "gab": "$321\\,\\text{kPa}$ ($\\approx 3{,}17\\,\\text{atm}$)",
      "res": "$p_{\\text{abs}} = p_{\\text{man}} + p_0 = 220 + 101 = 321\\,\\text{kPa}$."
    },
    {
      "id": "m6b17",
      "nivel": "intermediario",
      "q": "Converta $25\\,\\text{mca}$ em quilopascals ($\\text{kPa}$) e em $\\text{mmHg}$ ($g = 9{,}81\\,\\text{m/s}^2$).",
      "gab": "$245{,}3\\,\\text{kPa}$ ($\\approx 1.840\\,\\text{mmHg}$)",
      "res": "$p = 1000 \\times 9{,}81 \\times 25 = 245{,}25\\,\\text{kPa}$. Em mmHg: $245{,}25 \\times (760/101{,}325) \\approx 1.840\\,\\text{mmHg}$."
    },
    {
      "id": "m6b18",
      "nivel": "desafiador",
      "q": "Um tanque aberto contém uma camada de $2{,}0\\,\\text{m}$ de óleo ($\\rho = 850$) flutuando sobre $3{,}0\\,\\text{m}$ de água ($\\rho = 1.000$). Adote $g = 10\\,\\text{m/s}^2$ e $p_0 = 100\\,\\text{kPa}$. Qual é a pressão absoluta no fundo?",
      "gab": "$147\\,\\text{kPa}$",
      "res": "$p = p_0 + \\rho_{\\text{óleo}} g h_{\\text{óleo}} + \\rho_a g h_a = 100 + 17 + 30 = 147\\,\\text{kPa}$."
    },
    {
      "id": "m6b19",
      "nivel": "desafiador",
      "q": "Em uma comporta vertical retangular de $4{,}0\\,\\text{m}$ de largura e $6{,}0\\,\\text{m}$ de altura (totalmente submersa desde a superfície livre da água, $g = 10$), calcule a força hidrostática resultante sobre a comporta.",
      "gab": "$720\\,\\text{kN}$",
      "res": "A pressão média atua na profundidade média $\\bar{h} = 3{,}0\\,\\text{m}$: $p_m = 1000\\times 10\\times 3 = 30\\,\\text{kPa}$. Área $A = 4\\times 6 = 24\\,\\text{m}^2$. Logo $F = p_m A = 30\\times 24 = 720\\,\\text{kN}$."
    },
    {
      "id": "m6b20",
      "nivel": "desafiador",
      "q": "Num barômetro de Torricelli com defeito, há uma pequena bolha de ar no topo. Com pressão atmosférica real de $760\\,\\text{mmHg}$, a coluna marca $735\\,\\text{mmHg}$. Qual é a pressão (em kPa) do ar aprisionado?",
      "gab": "$\\approx 3{,}33\\,\\text{kPa}$ ($25\\,\\text{mmHg}$)",
      "res": "$p_{\\text{ar}} = 760 - 735 = 25\\,\\text{mmHg} \\implies 25 \\times (101{,}325/760) \\approx 3{,}33\\,\\text{kPa}$."
    },
    {
      "id": "m6b21",
      "nivel": "desafiador",
      "q": "Um elevador hidráulico de oficina tem pistões em desnível: o êmbolo menor (cheio de óleo $\\rho = 900\\,\\text{kg/m}^3$) está $1{,}0\\,\\text{m}$ <em>acima</em> do maior. Se $A_1 = 20\\,\\text{cm}^2$, $A_2 = 400\\,\\text{cm}^2$ e a carga é $F_2 = 10.000\\,\\text{N}$ ($g = 10$), qual é $F_1$?",
      "gab": "$482\\,\\text{N}$",
      "res": "Na base do êmbolo maior: $p_2 = F_2/A_2 = 10.000/0{,}04 = 250\\,\\text{kPa}$. Como o lado 1 está $1{,}0\\,\\text{m}$ acima, $p_1 + \\rho g h = p_2 \\implies p_1 = 250 - 9 = 241\\,\\text{kPa}$. Logo $F_1 = 241.000 \\times 0{,}002 = 482\\,\\text{N}$."
    },
    {
      "id": "m6n1",
      "nivel": "basico",
      "q": "Qual a unidade de **pressão** no SI?",
      "alternativas": [
        "newton ($\\text{N}$)",
        "bar",
        "pascal ($\\text{Pa}$)",
        "joule ($\\text{J}$)"
      ],
      "correta": 2,
      "gab": "pascal ($\\text{Pa}$)",
      "res": "$1\\,\\text{Pa}=1\\,\\text{N/m}^2$."
    },
    {
      "id": "m6n2",
      "nivel": "basico",
      "q": "Uma força de $200\\,\\text{N}$ age sobre área de $0{,}5\\,\\text{m}^2$. Qual a pressão?",
      "alternativas": [
        "$100\\,\\text{Pa}$",
        "$1.000\\,\\text{Pa}$",
        "$400\\,\\text{Pa}$",
        "$40\\,\\text{Pa}$"
      ],
      "correta": 2,
      "gab": "$400\\,\\text{Pa}$",
      "res": "$p=200/0{,}5=400\\,\\text{Pa}$."
    },
    {
      "id": "m6n3",
      "nivel": "basico",
      "q": "Converta $2{,}0\\,\\text{bar}$ para $\\text{kPa}$.",
      "alternativas": [
        "$2.000\\,\\text{kPa}$",
        "$200\\,\\text{kPa}$",
        "$2\\,\\text{kPa}$",
        "$20\\,\\text{kPa}$"
      ],
      "correta": 1,
      "gab": "$200\\,\\text{kPa}$",
      "res": "$1\\,\\text{bar}=100\\,\\text{kPa}$."
    },
    {
      "id": "m6n4",
      "nivel": "basico",
      "q": "Qual a pressão manométrica a $3\\,\\text{m}$ na água ($\\rho=1000$, $g=10$)?",
      "alternativas": [
        "$130\\,\\text{kPa}$",
        "$3\\,\\text{kPa}$",
        "$300\\,\\text{kPa}$",
        "$30\\,\\text{kPa}$"
      ],
      "correta": 3,
      "gab": "$30\\,\\text{kPa}$",
      "res": "$\\rho gh = 30.000\\,\\text{Pa} = 30\\,\\text{kPa}$."
    },
    {
      "id": "m6n5",
      "nivel": "basico",
      "q": "A pressão atmosférica padrão ao nível do mar vale aproximadamente:",
      "alternativas": [
        "$380\\,\\text{mmHg}$",
        "$101{,}3\\,\\text{kPa}$ ($760\\,\\text{mmHg}$)",
        "$1.000\\,\\text{kPa}$",
        "$10\\,\\text{kPa}$"
      ],
      "correta": 1,
      "gab": "$101{,}3\\,\\text{kPa}$ ($760\\,\\text{mmHg}$)",
      "res": "Equivalente a $1\\,\\text{atm}$."
    },
    {
      "id": "m6n6",
      "nivel": "basico",
      "q": "Converta $1{,}0\\,\\text{g/cm}^3$ para $\\text{kg/m}^3$.",
      "alternativas": [
        "$1.000\\,\\text{kg/m}^3$",
        "$10.000\\,\\text{kg/m}^3$",
        "$100\\,\\text{kg/m}^3$",
        "$10\\,\\text{kg/m}^3$"
      ],
      "correta": 0,
      "gab": "$1.000\\,\\text{kg/m}^3$",
      "res": "Fator $1.000$."
    },
    {
      "id": "m6n7",
      "nivel": "basico",
      "q": "No mesmo líquido em repouso, pontos na mesma horizontal têm:",
      "alternativas": [
        "Zero pressão",
        "Mesma velocidade",
        "Pressões diferentes",
        "A mesma pressão"
      ],
      "correta": 3,
      "gab": "A mesma pressão",
      "res": "Lei de Stevin."
    },
    {
      "id": "m6n8",
      "nivel": "basico",
      "q": "O Princípio de Pascal afirma que uma variação de pressão em fluido confinado:",
      "alternativas": [
        "Diminui pela metade",
        "Transmite-se integralmente a todos os pontos",
        "Só age no fundo",
        "Não se transmite"
      ],
      "correta": 1,
      "gab": "Transmite-se integralmente a todos os pontos",
      "res": "Base de freios e prensas hidráulicas."
    },
    {
      "id": "m6n9",
      "nivel": "basico",
      "q": "Para uma mesma força, diminuir a área de contato faz a pressão:",
      "alternativas": [
        "Diminuir",
        "Não mudar",
        "Zerar",
        "Aumentar"
      ],
      "correta": 3,
      "gab": "Aumentar",
      "res": "$p=F/A$."
    },
    {
      "id": "m6n10",
      "nivel": "basico",
      "q": "Qual é a massa de $3\\,\\text{L}$ de óleo ($\\rho=800\\,\\text{kg/m}^3$)?",
      "alternativas": [
        "$3{,}0\\,\\text{kg}$",
        "$24\\,\\text{kg}$",
        "$2{,}4\\,\\text{kg}$",
        "$0{,}24\\,\\text{kg}$"
      ],
      "correta": 2,
      "gab": "$2{,}4\\,\\text{kg}$",
      "res": "$m=800(0{,}003)=2{,}4\\,\\text{kg}$."
    },
    {
      "id": "m6n11",
      "nivel": "basico",
      "q": "A pressão hidrostática depende do formato do recipiente?",
      "alternativas": [
        "Depende da cor",
        "Não, só da profundidade $h$",
        "Sim, vasos largos têm mais",
        "Sim, vasos finos têm mais"
      ],
      "correta": 1,
      "gab": "Não, só da profundidade $h$",
      "res": "Paradoxo hidrostático."
    },
    {
      "id": "m6n12",
      "nivel": "basico",
      "q": "A pressão absoluta é igual a:",
      "alternativas": [
        "$\\rho g / h$",
        "$p_{\\text{man}}$ apenas",
        "$p_{\\text{atm}} + p_{\\text{man}}$",
        "$p_{\\text{atm}} - p_{\\text{man}}$"
      ],
      "correta": 2,
      "gab": "$p_{\\text{atm}} + p_{\\text{man}}$",
      "res": "Soma da pressão atmosférica com a efetiva."
    },
    {
      "id": "m6n13",
      "nivel": "basico",
      "q": "Na prensa hidráulica, $F_2/F_1$ é igual a:",
      "alternativas": [
        "$A_1/A_2$",
        "$1$",
        "$\\sqrt{A_2/A_1}$",
        "$A_2/A_1$"
      ],
      "correta": 3,
      "gab": "$A_2/A_1$",
      "res": "Mesmo $\\Delta p = F/A$."
    },
    {
      "id": "m6n14",
      "nivel": "intermediario",
      "q": "Uma prensa tem $A_1=20\\,\\text{cm}^2$ e $A_2=200\\,\\text{cm}^2$. Aplicando $F_1=50\\,\\text{N}$, qual $F_2$?",
      "alternativas": [
        "$5\\,\\text{N}$",
        "$500\\,\\text{N}$",
        "$5.000\\,\\text{N}$",
        "$100\\,\\text{N}$"
      ],
      "correta": 1,
      "gab": "$500\\,\\text{N}$",
      "res": "$F_2=50(200/20)=500\\,\\text{N}$."
    },
    {
      "id": "m6n15",
      "nivel": "intermediario",
      "q": "Qual a pressão absoluta a $10\\,\\text{m}$ de profundidade na água ($p_{\\text{atm}}=100\\,\\text{kPa}$, $g=10$)?",
      "alternativas": [
        "$110\\,\\text{kPa}$",
        "$100\\,\\text{kPa}$",
        "$200\\,\\text{kPa}$",
        "$300\\,\\text{kPa}$"
      ],
      "correta": 2,
      "gab": "$200\\,\\text{kPa}$",
      "res": "$100 + 100 = 200\\,\\text{kPa}$."
    },
    {
      "id": "m6n16",
      "nivel": "intermediario",
      "q": "Um tubo em U tem água ($\\rho=1000$) e óleo ($\\rho=800$). Se a coluna de óleo tem $25\\,\\text{cm}$, qual a de água?",
      "alternativas": [
        "$31{,}25\\,\\text{cm}$",
        "$20\\,\\text{cm}$",
        "$16\\,\\text{cm}$",
        "$25\\,\\text{cm}$"
      ],
      "correta": 1,
      "gab": "$20\\,\\text{cm}$",
      "res": "$1000 h_a = 800(25) \\implies h_a=20\\,\\text{cm}$."
    },
    {
      "id": "m6n17",
      "nivel": "intermediario",
      "q": "Por que uma prensa hidráulica multiplica a força mas não cria energia?",
      "alternativas": [
        "Não conserva volume",
        "O pistão maior desloca-se menos ($F_1d_1=F_2d_2$)",
        "O óleo aquece",
        "A massa do líquido cai"
      ],
      "correta": 1,
      "gab": "O pistão maior desloca-se menos ($F_1d_1=F_2d_2$)",
      "res": "Conservação do volume $A_1d_1=A_2d_2$."
    },
    {
      "id": "m6n18",
      "nivel": "intermediario",
      "q": "Se uma coluna de água equivale a $1\\,\\text{atm}$ ($101{,}3\\,\\text{kPa}$, $g=9{,}81$), sua altura é cerca de:",
      "alternativas": [
        "$76\\,\\text{m}$",
        "$10{,}3\\,\\text{m}$",
        "$1{,}0\\,\\text{m}$",
        "$100\\,\\text{m}$"
      ],
      "correta": 1,
      "gab": "$10{,}3\\,\\text{m}$",
      "res": "$101300/(1000\\cdot 9{,}81)\\approx 10{,}3\\,\\text{m}$."
    },
    {
      "id": "m6n19",
      "nivel": "intermediario",
      "q": "Se os raios dos êmbolos de uma prensa estão na razão $r_2/r_1 = 3$, qual a razão de forças $F_2/F_1$?",
      "alternativas": [
        "$9$",
        "$27$",
        "$6$",
        "$3$"
      ],
      "correta": 0,
      "gab": "$9$",
      "res": "$A_2/A_1 = (r_2/r_1)^2 = 9$."
    },
    {
      "id": "m6n20",
      "nivel": "intermediario",
      "q": "Qual a força exercida pela água no fundo plano de $2\\,\\text{m}^2$ de uma piscina de $3\\,\\text{m}$ de profundidade (manométrica, $g=10$)?",
      "alternativas": [
        "$15\\,\\text{kN}$",
        "$6\\,\\text{kN}$",
        "$60\\,\\text{kN}$",
        "$30\\,\\text{kN}$"
      ],
      "correta": 2,
      "gab": "$60\\,\\text{kN}$",
      "res": "$F = (\\rho gh)A = 30.000\\times 2 = 60\\,\\text{kN}$."
    },
    {
      "id": "m6n21",
      "nivel": "desafiador",
      "q": "Numa prensa ($r_1=2\\,\\text{cm}$, $r_2=10\\,\\text{cm}$), o êmbolo menor desce $25\\,\\text{cm}$. Quanto sobe o maior e qual o ganho de força?",
      "alternativas": [
        "$5\\,\\text{cm}$ e $5\\times$",
        "$2{,}5\\,\\text{cm}$ e $10\\times$",
        "$1\\,\\text{cm}$ e $25\\times$",
        "$1\\,\\text{cm}$ e $5\\times$"
      ],
      "correta": 2,
      "gab": "$1\\,\\text{cm}$ e $25\\times$",
      "res": "$A_2/A_1=(10/2)^2=25$; $d_2=25/25=1\\,\\text{cm}$."
    }
  ]
};
})();
