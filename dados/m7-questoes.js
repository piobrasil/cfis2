/* =========================================================================
   CFIS II — Módulo M7 • Empuxo & Flutuação (Princípio de Arquimedes)
   Questões baseadas em SAGGIORO (Cap. 6) e MACETI / BAE165 (Aula 4)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.M7_QUESTOES = {
  "professor": [
    {
      "id": "m7p1",
      "origem": "Professor • Saggioro Cap. 6 (Empuxo Básico)",
      "enunciado": "Um bloco metálico maciço de volume $V = 2{,}5\\,\\text{L}$ é totalmente submerso em água ($\\rho_a = 1.000\\,\\text{kg/m}^3$) e depois em glicerina ($\\rho_g = 1.260\\,\\text{kg/m}^3$). Considerando $g = 10\\,\\text{m/s}^2$, calcule o empuxo em cada líquido e a diferença entre eles.",
      "gab": "$E_a = 25\\,\\text{N}$ • $E_g = 31{,}5\\,\\text{N}$ • $\\Delta E = 6{,}5\\,\\text{N}$",
      "res": "$V = 2{,}5\\times 10^{-3}\\,\\text{m}^3$. $E_a = 1000\\times 0{,}0025\\times 10 = 25\\,\\text{N}$. $E_g = 1260\\times 0{,}0025\\times 10 = 31{,}5\\,\\text{N}$. Diferença: $6{,}5\\,\\text{N}$.",
      "diagrama": "<svg viewBox=\"0 0 360 100\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Peso aparente\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0F766E);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#CCFBF1);stroke:var(--primary,#0F766E);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0F766E);font:800 11.5px ui-monospace,monospace;}</style><text x=\"180\" y=\"40\" text-anchor=\"middle\" class=\"d-ptxt\">P_ap = P − E</text><text x=\"180\" y=\"68\" text-anchor=\"middle\" class=\"d-sub\">Na flutuação: E = P ⇒ P_ap = 0</text></svg>"
    },
    {
      "id": "m7p2",
      "origem": "Professor • Balança Hidrostática (Coroa de Arquimedes)",
      "enunciado": "Uma peça metálica pesa $54\\,\\text{N}$ no ar e apresenta peso aparente de $34\\,\\text{N}$ quando totalmente imersa em água ($\\rho_a = 1.000\\,\\text{kg/m}^3$, $g = 10\\,\\text{m/s}^2$). Determine: (a) o empuxo; (b) o volume da peça; (c) a massa específica e o provável material.",
      "gab": "(a) $20\\,\\text{N}$ • (b) $2{,}0\\,\\text{L}$ • (c) $2.700\\,\\text{kg/m}^3$ (alumínio)",
      "res": "(a) $E = P - P_{\\text{ap}} = 54 - 34 = 20\\,\\text{N}$. (b) $V = E/(\\rho_a g) = 20/10.000 = 2{,}0\\times 10^{-3}\\,\\text{m}^3 = 2{,}0\\,\\text{L}$. (c) $\\rho_c = \\rho_a \\frac{P}{E} = 1000 \\times \\frac{54}{20} = 2.700\\,\\text{kg/m}^3$ — alumínio!"
    },
    {
      "id": "m7p3",
      "origem": "Professor • Iceberg (Maceti Aula 4)",
      "enunciado": "Um iceberg de gelo puro ($\\rho_{\\text{gelo}} = 917\\,\\text{kg/m}^3$) flutua no oceano ($\\rho_{\\text{mar}} = 1.025\\,\\text{kg/m}^3$). Qual percentual do seu volume total permanece submerso e qual fica visível acima da superfície? Se a parte emersa tiver $108\\,\\text{m}^3$, qual é o volume total do iceberg?",
      "gab": "$89{,}5\\%$ submerso • $10{,}5\\%$ emerso • $V_{\\text{tot}} \\approx 1.025\\,\\text{m}^3$",
      "res": "$f_{\\text{sub}} = 917/1025 \\approx 0{,}8946$ ($89{,}5\\%$). $f_{\\text{eme}} = 1 - 0{,}8946 = 0{,}1054$ ($10{,}5\\%$). Logo $V_{\\text{tot}} = 108 / 0{,}1054 \\approx 1.025\\,\\text{m}^3$."
    },
    {
      "id": "m7p4",
      "origem": "Professor • Bloco em Dois Fluidos Imiscíveis",
      "enunciado": "Um cubo de madeira de aresta $20\\,\\text{cm}$ ($V = 8\\,\\text{L}$) flutua na interface entre óleo ($\\rho_o = 800\\,\\text{kg/m}^3$) e água ($\\rho_a = 1.000\\,\\text{kg/m}^3$), ficando com $75\\%$ do seu volume na água e $25\\%$ no óleo. Determine a densidade do cubo.",
      "gab": "$950\\,\\text{kg/m}^3$ ($0{,}95\\,\\text{g/cm}^3$)",
      "res": "No equilíbrio: $P = E_a + E_o \\implies \\rho_c V g = \\rho_a(0{,}75 V)g + \\rho_o(0{,}25 V)g \\implies \\rho_c = 1000(0{,}75) + 800(0{,}25) = 750 + 200 = 950\\,\\text{kg/m}^3$."
    },
    {
      "id": "m7p5",
      "origem": "Professor • Aceleração Inicial de Objeto Submerso",
      "enunciado": "Uma esfera de madeira ($\\rho_c = 600\\,\\text{kg/m}^3$) é liberada em repouso no fundo de uma piscina de água doce ($\\rho_f = 1.000\\,\\text{kg/m}^3$, $g = 10\\,\\text{m/s}^2$). Desprezando o arrasto viscoso, calcule sua aceleração inicial vertical para cima.",
      "gab": "$\\approx 6{,}67\\,\\text{m/s}^2$",
      "res": "$F_R = E - P = (\\rho_f - \\rho_c)Vg$. Como $m = \\rho_c V$: $a = \\frac{\\rho_f - \\rho_c}{\\rho_c} g = \\frac{1000 - 600}{600} \\times 10 = \\frac{4000}{600} \\approx 6{,}67\\,\\text{m/s}^2$."
    }
  ],
  "aluno": [
    {
      "id": "m7a1",
      "origem": "Aluno • Saggioro Cap. 6",
      "enunciado": "Um objeto de $4{,}0\\,\\text{L}$ está totalmente submerso em água ($\\rho = 1.000\\,\\text{kg/m}^3$, $g = 10\\,\\text{m/s}^2$). Qual é o módulo do empuxo recebido?",
      "gab": "R.: $40\\,\\text{N}$",
      "res": "$V = 0{,}004\\,\\text{m}^3 \\implies E = 1000 \\times 0{,}004 \\times 10 = 40\\,\\text{N}$."
    },
    {
      "id": "m7a2",
      "origem": "Aluno • Peso Aparente",
      "enunciado": "Uma pedra tem massa $3{,}0\\,\\text{kg}$ e volume $1{,}0\\,\\text{L}$. Pendurada em um dinamômetro e imersa totalmente na água ($g = 10\\,\\text{m/s}^2$), qual será a leitura do dinamômetro?",
      "gab": "R.: $20\\,\\text{N}$",
      "res": "$P = mg = 30\\,\\text{N}$; $E = 1000\\times 0{,}001\\times 10 = 10\\,\\text{N}$. Logo $P_{\\text{ap}} = 30 - 10 = 20\\,\\text{N}$."
    },
    {
      "id": "m7a3",
      "origem": "Aluno • Fração Submersa",
      "enunciado": "Uma tora de madeira cilíndrica de densidade $720\\,\\text{kg/m}^3$ flutua em um lago de água doce ($1.000\\,\\text{kg/m}^3$). Qual percentual da tora fica fora da água?",
      "gab": "R.: $28\\%$",
      "res": "$f_{\\text{sub}} = 720/1000 = 72\\% \\implies f_{\\text{eme}} = 100\\% - 72\\% = 28\\%$."
    },
    {
      "id": "m7a4",
      "origem": "Aluno • Ferro no Mercúrio",
      "enunciado": "Um cubo de ferro ($\\rho = 7.850\\,\\text{kg/m}^3$) é colocado em uma cuba cheia de mercúrio ($\\rho = 13.600\\,\\text{kg/m}^3$). Ele afunda ou flutua? Qual fração fica submersa?",
      "gab": "R.: Flutua com $\\approx 57{,}7\\%$ submerso",
      "res": "Como $7.850 < 13.600$, flutua! $V_{\\text{sub}}/V = 7.850/13.600 \\approx 0{,}577 = 57{,}7\\%$."
    },
    {
      "id": "m7a5",
      "origem": "Aluno • Carga Máxima em Balsa",
      "enunciado": "Uma jangada de madeira tem volume $2{,}0\\,\\text{m}^3$ e massa própria $800\\,\\text{kg}$. Qual é a carga máxima adicional (em kg) que ela pode transportar na água doce ($\\rho = 1.000\\,\\text{kg/m}^3$) antes de submergir totalmente?",
      "gab": "R.: $1.200\\,\\text{kg}$",
      "res": "Empuxo máximo: $E_{\\max} = 1000\\times 2{,}0\\times g$ (suporta até $2.000\\,\\text{kg}$ totais). Subtraindo a jangada: $2.000 - 800 = 1.200\\,\\text{kg}$."
    },
    {
      "id": "m7a6",
      "origem": "Aluno • Empuxo no Ar",
      "enunciado": "Um balão meteorológico inflado tem volume $5{,}0\\,\\text{m}^3$ e massa total (invólucro + hélio) de $2{,}5\\,\\text{kg}$. Se $\\rho_{\\text{ar}} = 1{,}2\\,\\text{kg/m}^3$ e $g = 10\\,\\text{m/s}^2$, calcule a força resultante vertical inicial para cima.",
      "gab": "R.: $35\\,\\text{N}$",
      "res": "$E = 1{,}2 \\times 5{,}0 \\times 10 = 60\\,\\text{N}$. $P = 2{,}5 \\times 10 = 25\\,\\text{N}$. $F_R = E - P = 35\\,\\text{N}$ para cima."
    }
  ],
  "situacoesProblema": [
    {
      "id": "m7sp1",
      "tag": "SP1 • Engenharia Naval (Rio vs. Mar)",
      "titulo": "A Linha de Plimsoll: Por que Navios Carregados Afundam Mais nos Rios?",
      "bloom": "Projeto & Análise de Segurança",
      "texto": "Um navio cargueiro de massa total $10.250\\,\\text{ton}$ ($1{,}025\\times 10^7\\,\\text{kg}$) sai do porto marítimo ($\\rho_{\\text{mar}} = 1.025\\,\\text{kg/m}^3$) e navega até um terminal fluvial em água doce ($\\rho_{\\text{rio}} = 1.000\\,\\text{kg/m}^3$). Sabendo que a área horizontal da seção do casco na linha d’água vale aproximadamente $2.500\\,\\text{m}^2$, calcule: (a) o volume deslocado no mar e no rio; (b) quantos centímetros o navio afunda a mais ao entrar na água doce.",
      "parecer": "<strong>(a) Volumes deslocados:</strong> como o navio flutua, $E = P \\implies V_{\\text{sub}} = m/\\rho_f$. No mar: $V_{\\text{mar}} = 1{,}025\\times 10^7 / 1025 = \\mathbf{10.000\\,\\text{m}^3}$. No rio: $V_{\\text{rio}} = 1{,}025\\times 10^7 / 1000 = \\mathbf{10.250\\,\\text{m}^3}$ (acréscimo de $250\\,\\text{m}^3$!).<br><strong>(b) Aumento do calado:</strong> $\\Delta h = \\Delta V / A = 250 / 2500 = 0{,}10\\,\\text{m} = \\mathbf{10\\,\\text{cm}}$. Por isso navios exibem as marcas de <em>Plimsoll</em> diferenciando água salgada e doce!",
      "diagrama": "<svg viewBox=\"0 0 400 130\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Força de empuxo e peso (Arquimedes)\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0F766E);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#CCFBF1);stroke:var(--primary,#0F766E);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0F766E);font:800 11.5px ui-monospace,monospace;}</style><rect x=\"100\" y=\"28\" width=\"200\" height=\"84\" class=\"d-box\" opacity=\"0.55\"/><rect x=\"172\" y=\"48\" width=\"56\" height=\"44\" rx=\"4\" class=\"d-card\"/><line x1=\"200\" y1=\"48\" x2=\"200\" y2=\"12\" class=\"d-grn\"/><polygon points=\"200,12 195,21 205,21\" fill=\"var(--green,#15803D)\"/><text x=\"220\" y=\"24\" class=\"d-txt\">E = ρ_f·V_sub·g</text><line x1=\"200\" y1=\"92\" x2=\"200\" y2=\"122\" class=\"d-pri\"/><polygon points=\"200,122 195,113 205,113\" fill=\"var(--primary,#0F766E)\"/><text x=\"220\" y=\"114\" class=\"d-ptxt\">P = mg</text></svg>"
    },
    {
      "id": "m7sp2",
      "tag": "SP2 • Tanques de Lastro (Submarino)",
      "titulo": "Controlando a Imersão Neutra de um Veículo Subaquático (ROV)",
      "bloom": "Decisão & Modelagem",
      "texto": "Um pequeno submarino de pesquisa possui volume externo rígido $V = 10\\,\\text{m}^3$ e massa seca (casco + equipamentos, tanques vazios) de $8.800\\,\\text{kg}$. Para submergir em equilíbrio indiferente na água do mar ($\\rho_{\\text{mar}} = 1.025\\,\\text{kg/m}^3$), quantos litros de água do mar devem ser admitidos nos tanques de lastro? E se ele quiser voltar rapidamente à superfície emergindo com $20\\%$ fora d’água, o que precisa fazer?",
      "parecer": "<strong>Flutuabilidade neutra:</strong> a massa total deve igualar a água deslocada: $m_{\\text{tot}} = \\rho_{\\text{mar}} V = 1025 \\times 10 = \\mathbf{10.250\\,\\text{kg}}$.<br><strong>Água de lastro necessária:</strong> $m_{\\text{lastro}} = 10.250 - 8.800 = 1.450\\,\\text{kg} \\implies V_{\\text{lastro}} = 1450 / 1025 \\approx 1{,}415\\,\\text{m}^3 = \\mathbf{1.415\\,\\text{L}}$.<br><strong>Para emergir com $20\\%$ fora d’água:</strong> basta expulsar água com ar comprimido até que $\\rho_{\\text{ef}} = 0{,}80\\times 1025 = 820\\,\\text{kg/m}^3$ ($m_{\\text{tot}} = 8.200\\,\\text{kg}$, impossível sem reduzir massa ou aumentar volume — com tanques vazios a massa mínima é $8.800\\,\\text{kg}$, logo ele emerge com no máximo $1 - 8800/10250 \\approx \\mathbf{14{,}1\\%}$ emerso!).",
      "diagrama": "<svg viewBox=\"0 0 380 110\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Fração submersa na flutuação\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0F766E);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#CCFBF1);stroke:var(--primary,#0F766E);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0F766E);font:800 11.5px ui-monospace,monospace;}</style><rect x=\"115\" y=\"48\" width=\"150\" height=\"48\" class=\"d-box\" opacity=\"0.5\"/><rect x=\"160\" y=\"30\" width=\"60\" height=\"42\" rx=\"3\" class=\"d-card\"/><text x=\"190\" y=\"108\" text-anchor=\"middle\" class=\"d-ptxt\">V_sub / V_total = ρ_corpo / ρ_fluido</text></svg>"
    }
  ],
  "banco": [
    {
      "id": "m7b1",
      "nivel": "basico",
      "q": "Um corpo de $2{,}0\\,\\text{L}$ está totalmente submerso em água ($\\rho = 1.000\\,\\text{kg/m}^3$, $g = 10$). Qual é o empuxo?",
      "alternativas": [
        "$20\\,\\text{N}$",
        "$10\\,\\text{N}$",
        "$2\\,\\text{N}$",
        "$200\\,\\text{N}$"
      ],
      "correta": 0,
      "gab": "$20\\,\\text{N}$",
      "res": "$E = 1000 \\times 0{,}002 \\times 10 = 20\\,\\text{N}$."
    },
    {
      "id": "m7b2",
      "nivel": "basico",
      "q": "Uma peça pesa $15\\,\\text{N}$ no ar e $11\\,\\text{N}$ totalmente submersa na água. Qual é o módulo do empuxo?",
      "alternativas": [
        "$15\\,\\text{N}$",
        "$11\\,\\text{N}$",
        "$26\\,\\text{N}$",
        "$4\\,\\text{N}$"
      ],
      "correta": 3,
      "gab": "$4\\,\\text{N}$",
      "res": "$E = P - P_{\\text{ap}} = 15 - 11 = 4\\,\\text{N}$."
    },
    {
      "id": "m7b3",
      "nivel": "basico",
      "q": "Se $\\rho_c = 500\\,\\text{kg/m}^3$ e $\\rho_f = 1.000\\,\\text{kg/m}^3$, que fração do corpo fica submersa ao flutuar?",
      "alternativas": [
        "$25\\%$",
        "$100\\%$",
        "$50\\%$ ($1/2$)",
        "$75\\%$"
      ],
      "correta": 2,
      "gab": "$50\\%$ ($1/2$)",
      "res": "$V_{\\text{sub}}/V = 500/1000 = 0{,}50 = 50\\%$."
    },
    {
      "id": "m7b4",
      "nivel": "basico",
      "q": "Um barco de $4.000\\,\\text{N}$ flutua parado em um lago. Qual é o empuxo que a água exerce sobre ele?",
      "alternativas": [
        "$4.000\\,\\text{N}$",
        "$8.000\\,\\text{N}$",
        "$2.000\\,\\text{N}$",
        "$0\\,\\text{N}$"
      ],
      "correta": 0,
      "gab": "$4.000\\,\\text{N}$",
      "res": "Em repouso flutuando, $E = P = 4.000\\,\\text{N}$."
    },
    {
      "id": "m7b5",
      "nivel": "basico",
      "q": "Qual é a direção e o sentido da força de empuxo?",
      "alternativas": [
        "Vertical, para baixo",
        "Vertical, para cima",
        "Radial ao centro",
        "Horizontal"
      ],
      "correta": 1,
      "gab": "Vertical, para cima",
      "res": "A pressão hidrostática é sempre maior embaixo do que em cima."
    },
    {
      "id": "m7b6",
      "nivel": "basico",
      "q": "Duas esferas de mesmo volume ($1\\,\\text{L}$), uma de madeira e outra de chumbo, são mantidas totalmente submersas na água. Qual sofre maior empuxo?",
      "alternativas": [
        "Nenhuma sofre empuxo",
        "A de chumbo sofre maior empuxo",
        "Ambas sofrem o mesmo empuxo",
        "A de madeira sofre maior empuxo"
      ],
      "correta": 2,
      "gab": "Ambas sofrem o mesmo empuxo",
      "res": "$E = \\rho_f V_{\\text{sub}} g$ não depende do material do corpo!"
    },
    {
      "id": "m7b7",
      "nivel": "basico",
      "q": "Um bloco de plástico tem $\\rho = 1.200\\,\\text{kg/m}^3$. Em água doce ($1.000\\,\\text{kg/m}^3$), ele flutua ou afunda?",
      "alternativas": [
        "Salta para fora",
        "Fica em equilíbrio submerso",
        "Flutua parcialmente",
        "Afunda"
      ],
      "correta": 3,
      "gab": "Afunda",
      "res": "Como $\\rho_c > \\rho_f$, o peso supera o empuxo máximo."
    },
    {
      "id": "m7b8",
      "nivel": "basico",
      "q": "Em qual líquido um mesmo bloco totalmente submerso sofre maior empuxo: óleo ($850$) ou água salgada ($1.025$)?",
      "alternativas": [
        "Álcool",
        "Água salgada",
        "Água doce",
        "Gasolina"
      ],
      "correta": 1,
      "gab": "Água salgada",
      "res": "Maior $\\rho_f$ gera maior empuxo para o mesmo $V_{\\text{sub}}$."
    },
    {
      "id": "m7b9",
      "nivel": "basico",
      "q": "Quando uma bola de borracha é solta totalmente debaixo d’água, por que ela acelera para cima?",
      "alternativas": [
        "$E_{\\max} > P$",
        "$E < P$",
        "$E = 0$",
        "$E = P$"
      ],
      "correta": 0,
      "gab": "$E_{\\max} > P$",
      "res": "Seu volume deslocado gera empuxo superior ao seu peso."
    },
    {
      "id": "m7b10",
      "nivel": "basico",
      "q": "O que acontece com o peso aparente de um bloco flutuando livremente na superfície?",
      "gab": "$P_{\\text{ap}} = 0$",
      "res": "No equilíbrio de flutuação, $E = P$, logo $P_{\\text{ap}} = P - E = 0$."
    },
    {
      "id": "m7b11",
      "nivel": "basico",
      "q": "Um sólido desloca $3{,}0\\,\\text{kg}$ de água ao ser imerso ($g = 10\\,\\text{m/s}^2$). Qual é o empuxo?",
      "gab": "$30\\,\\text{N}$",
      "res": "Pelo Princípio de Arquimedes, $E = P_{f,\\text{desl}} = 3{,}0 \\times 10 = 30\\,\\text{N}$."
    },
    {
      "id": "m7b12",
      "nivel": "intermediario",
      "q": "Um objeto pesa $80\\,\\text{N}$ no ar e $60\\,\\text{N}$ submerso em óleo ($\\rho = 800\\,\\text{kg/m}^3$). Calcule a densidade do objeto.",
      "gab": "$3.200\\,\\text{kg/m}^3$",
      "res": "$\\rho_c = \\rho_f \\frac{P}{P - P_{\\text{ap}}} = 800 \\times \\frac{80}{20} = 3.200\\,\\text{kg/m}^3$."
    },
    {
      "id": "m7b13",
      "nivel": "intermediario",
      "q": "Um cubo de madeira ($\\rho = 650\\,\\text{kg/m}^3$) de aresta $0{,}20\\,\\text{m}$ flutua na água ($1.000\\,\\text{kg/m}^3$). Que altura do cubo fica submersa?",
      "gab": "$13\\,\\text{cm}$ ($0{,}13\\,\\text{m}$)",
      "res": "Por seção constante: $h_{\\text{sub}} = h\\cdot(\\rho_c/\\rho_f) = 20 \\times 0{,}65 = 13\\,\\text{cm}$."
    },
    {
      "id": "m7b14",
      "nivel": "intermediario",
      "q": "Qual é o empuxo (em kN) sobre um bloco de concreto de $0{,}50\\,\\text{m}^3$ submerso na água do mar ($\\rho = 1.025\\,\\text{kg/m}^3$, $g = 9{,}81$)?",
      "gab": "$\\approx 5{,}03\\,\\text{kN}$",
      "res": "$E = 1025 \\times 0{,}50 \\times 9{,}81 = 5.027{,}6\\,\\text{N} \\approx 5{,}03\\,\\text{kN}$."
    },
    {
      "id": "m7b15",
      "nivel": "intermediario",
      "q": "Uma esfera flutua com $75\\%$ do volume submerso na água ($1.000\\,\\text{kg/m}^3$). Qual é a densidade média da esfera?",
      "gab": "$750\\,\\text{kg/m}^3$",
      "res": "$\\rho_c = 0{,}75 \\times 1000 = 750\\,\\text{kg/m}^3$."
    },
    {
      "id": "m7b16",
      "nivel": "intermediario",
      "q": "Um cilindro de alumínio ($\\rho = 2.700\\,\\text{kg/m}^3$) tem massa $5{,}4\\,\\text{kg}$. Qual é seu peso aparente na água ($g = 10$)?",
      "gab": "$34\\,\\text{N}$",
      "res": "$V = 5{,}4/2700 = 0{,}002\\,\\text{m}^3$. $P = 54\\,\\text{N}$, $E = 20\\,\\text{N} \\implies P_{\\text{ap}} = 34\\,\\text{N}$."
    },
    {
      "id": "m7b17",
      "nivel": "intermediario",
      "q": "Uma pedra afunda em um lago até o fundo. Se $P = 90\\,\\text{N}$ e $E = 30\\,\\text{N}$, qual é a força normal exercida pelo fundo?",
      "gab": "$60\\,\\text{N}$",
      "res": "No fundo: $N + E = P \\implies N = 90 - 30 = 60\\,\\text{N}$."
    },
    {
      "id": "m7b18",
      "nivel": "desafiador",
      "q": "Uma coroa de $1{,}93\\,\\text{kg}$ pesa $17{,}8\\,\\text{N}$ submersa em água ($g = 10\\,\\text{m/s}^2$, $\\rho_a = 1.000$). É de ouro puro ($19.300\\,\\text{kg/m}^3$)?",
      "gab": "Não! ($\\rho \\approx 12.867\\,\\text{kg/m}^3$)",
      "res": "$P = 19{,}3\\,\\text{N}$, $E = 19{,}3 - 17{,}8 = 1{,}5\\,\\text{N} \\implies \\rho_c = 1000 \\times (19{,}3/1{,}5) \\approx 12.867\\,\\text{kg/m}^3$. É liga adulterada!"
    },
    {
      "id": "m7b19",
      "nivel": "desafiador",
      "q": "Um bloco de $2{,}0\\,\\text{kg}$ e densidade $400\\,\\text{kg/m}^3$ é mantido totalmente submerso na água por um fio preso ao fundo ($g = 10$). Qual é a tração no fio?",
      "gab": "$30\\,\\text{N}$",
      "res": "$V = 2/400 = 0{,}005\\,\\text{m}^3$. $E = 50\\,\\text{N}$, $P = 20\\,\\text{N} \\implies T = E - P = 30\\,\\text{N}$."
    },
    {
      "id": "m7b20",
      "nivel": "desafiador",
      "q": "Um cubo de madeira ($\\rho = 700$) flutua em água ($1.000$) e é coberto por óleo ($800$) até ficar totalmente imerso. Que fração do volume fica na água?",
      "gab": "$0\\%$ na água ($87{,}5\\%$ no óleo)",
      "res": "Seja $x$ a fração na água e $1-x$ no óleo: $1000x + 800(1-x) = 700 \\implies 200x = -100$. Logo o óleo ($800 > 700$) sozinho já sustenta o cubo! Ele sobe e flutua no óleo com $700/800 = \\mathbf{87{,}5\\%}$ submerso no óleo."
    },
    {
      "id": "m7b21",
      "nivel": "desafiador",
      "q": "Uma boia cilíndrica de $50\\,\\text{kg}$ e área transversal $0{,}25\\,\\text{m}^2$ flutua na água ($1.000\\,\\text{kg/m}^3$). Ao subir nela uma pessoa de $75\\,\\text{kg}$, quantos centímetros adicionais a boia afunda?",
      "gab": "$30\\,\\text{cm}$ ($0{,}30\\,\\text{m}$)",
      "res": "Volume extra deslocado: $\\Delta V = 75 / 1000 = 0{,}075\\,\\text{m}^3$. Logo $\\Delta h = \\Delta V/A = 0{,}075/0{,}25 = 0{,}30\\,\\text{m} = 30\\,\\text{cm}$."
    },
    {
      "id": "m7n1",
      "nivel": "basico",
      "q": "A fórmula do empuxo de Arquimedes é:",
      "alternativas": [
        "$E = \\rho_c V g$",
        "$E = \\rho_f V_{\\text{sub}} g$",
        "$E = mg$",
        "$E = p/A$"
      ],
      "correta": 1,
      "gab": "$E = \\rho_f V_{\\text{sub}} g$",
      "res": "Igual ao peso do fluido deslocado."
    },
    {
      "id": "m7n2",
      "nivel": "basico",
      "q": "Qual a unidade de empuxo no SI?",
      "alternativas": [
        "pascal ($\\text{Pa}$)",
        "newton ($\\text{N}$)",
        "kg/m³",
        "joule ($\\text{J}$)"
      ],
      "correta": 1,
      "gab": "newton ($\\text{N}$)",
      "res": "É uma força vertical para cima."
    },
    {
      "id": "m7n3",
      "nivel": "basico",
      "q": "Um bloco submerso desloca $5\\,\\text{L}$ de água ($\\rho=1000$, $g=10$). Qual o empuxo?",
      "alternativas": [
        "$5\\,\\text{N}$",
        "$10\\,\\text{N}$",
        "$50\\,\\text{N}$",
        "$500\\,\\text{N}$"
      ],
      "correta": 2,
      "gab": "$50\\,\\text{N}$",
      "res": "$E=1000(0{,}005)(10)=50\\,\\text{N}$."
    },
    {
      "id": "m7n4",
      "nivel": "basico",
      "q": "Se $\\rho_c < \\rho_f$ e o corpo é solto no líquido, ele:",
      "alternativas": [
        "Fica parado no meio",
        "Evapora",
        "Afunda",
        "Sobe e flutua parcialmente"
      ],
      "correta": 3,
      "gab": "Sobe e flutua parcialmente",
      "res": "Empuxo máximo supera o peso."
    },
    {
      "id": "m7n5",
      "nivel": "basico",
      "q": "Se $\\rho_c = \\rho_f$, um corpo totalmente imerso:",
      "alternativas": [
        "Acelera para cima",
        "Afunda sempre",
        "Fica em equilíbrio onde for posto",
        "Sobe à superfície"
      ],
      "correta": 2,
      "gab": "Fica em equilíbrio onde for posto",
      "res": "$E = P$."
    },
    {
      "id": "m7n6",
      "nivel": "basico",
      "q": "Um cubo de madeira flutua com $70\\%$ submerso na água. Sua densidade é:",
      "alternativas": [
        "$1.700\\,\\text{kg/m}^3$",
        "$70\\,\\text{kg/m}^3$",
        "$700\\,\\text{kg/m}^3$",
        "$300\\,\\text{kg/m}^3$"
      ],
      "correta": 2,
      "gab": "$700\\,\\text{kg/m}^3$",
      "res": "$\\rho_c/\\rho_f = 0{,}7$."
    },
    {
      "id": "m7n7",
      "nivel": "basico",
      "q": "Um corpo pesa $20\\,\\text{N}$ no ar e $14\\,\\text{N}$ na água. Qual o empuxo?",
      "alternativas": [
        "$20\\,\\text{N}$",
        "$6\\,\\text{N}$",
        "$14\\,\\text{N}$",
        "$34\\,\\text{N}$"
      ],
      "correta": 1,
      "gab": "$6\\,\\text{N}$",
      "res": "$E = P - P_{\\text{ap}} = 6\\,\\text{N}$."
    },
    {
      "id": "m7n8",
      "nivel": "basico",
      "q": "Por que um navio de aço flutua?",
      "alternativas": [
        "Seu formato oco reduz a densidade média abaixo da água",
        "O aço é menos denso que a água",
        "Água salgada não tem empuxo",
        "Não há gravidade no mar"
      ],
      "correta": 0,
      "gab": "Seu formato oco reduz a densidade média abaixo da água",
      "res": "Grande volume interno de ar."
    },
    {
      "id": "m7n9",
      "nivel": "basico",
      "q": "O empuxo sobre um bloco totalmente submerso aumenta se afundarmos ele mais (fluido incompressível)?",
      "alternativas": [
        "Sim, cai à metade",
        "Não, permanece constante",
        "Zera no fundo",
        "Sim, dobra"
      ],
      "correta": 1,
      "gab": "Não, permanece constante",
      "res": "Depende do volume deslocado, não da profundidade."
    },
    {
      "id": "m7n10",
      "nivel": "basico",
      "q": "Um bloco de $10\\,\\text{N}$ flutua parado em água. Qual o módulo do empuxo?",
      "alternativas": [
        "$5\\,\\text{N}$",
        "$10\\,\\text{N}$",
        "$20\\,\\text{N}$",
        "$0\\,\\text{N}$"
      ],
      "correta": 1,
      "gab": "$10\\,\\text{N}$",
      "res": "Equilíbrio vertical: $E=P$."
    },
    {
      "id": "m7n11",
      "nivel": "basico",
      "q": "Cerca de qual fração de um iceberg ($\\rho \\approx 900$) fica submersa na água do mar ($\\rho \\approx 1000$)?",
      "alternativas": [
        "$100\\%$",
        "$90\\%$",
        "$10\\%$",
        "$50\\%$"
      ],
      "correta": 1,
      "gab": "$90\\%$",
      "res": "$900/1000 = 90\\%$."
    },
    {
      "id": "m7n12",
      "nivel": "basico",
      "q": "Quando uma pessoa flutua no Mar Morto (muito salgado), ela fica mais fora da água porque:",
      "alternativas": [
        "A gravidade é menor",
        "O sal anula $P$",
        "O peso da pessoa cai",
        "$\\rho_f$ é maior, exigindo menor $V_{\\text{sub}}$"
      ],
      "correta": 3,
      "gab": "$\\rho_f$ é maior, exigindo menor $V_{\\text{sub}}$",
      "res": "$E = \\rho_f V_{\\text{sub}} g = P$."
    },
    {
      "id": "m7n13",
      "nivel": "basico",
      "q": "A densidade relativa de um material em relação à água é $2{,}5$. Sua $\\rho$ é:",
      "alternativas": [
        "$25.000\\,\\text{kg/m}^3$",
        "$250\\,\\text{kg/m}^3$",
        "$2.500\\,\\text{kg/m}^3$",
        "$2{,}5\\,\\text{kg/m}^3$"
      ],
      "correta": 2,
      "gab": "$2.500\\,\\text{kg/m}^3$",
      "res": "$2{,}5\\times 1000 = 2.500\\,\\text{kg/m}^3$."
    },
    {
      "id": "m7n14",
      "nivel": "intermediario",
      "q": "Uma peça de $10\\,\\text{N}$ pesa $8\\,\\text{N}$ na água ($\\rho=1000$, $g=10$). Qual seu volume?",
      "alternativas": [
        "$2\\,\\text{L}$",
        "$1\\,\\text{L}$",
        "$2\\times 10^{-4}\\,\\text{m}^3$ ($0{,}2\\,\\text{L}$)",
        "$0{,}8\\,\\text{L}$"
      ],
      "correta": 2,
      "gab": "$2\\times 10^{-4}\\,\\text{m}^3$ ($0{,}2\\,\\text{L}$)",
      "res": "$E=2\\,\\text{N} \\implies V = 2/10000 = 2\\times 10^{-4}\\,\\text{m}^3$."
    },
    {
      "id": "m7n15",
      "nivel": "intermediario",
      "q": "Qual a densidade da peça acima ($P=10\\,\\text{N}$, $V=2\\times 10^{-4}\\,\\text{m}^3$, $g=10$)?",
      "alternativas": [
        "$8.000\\,\\text{kg/m}^3$",
        "$2.000\\,\\text{kg/m}^3$",
        "$4.000\\,\\text{kg/m}^3$",
        "$5.000\\,\\text{kg/m}^3$"
      ],
      "correta": 3,
      "gab": "$5.000\\,\\text{kg/m}^3$",
      "res": "$m=1\\,\\text{kg}$; $\\rho=1/0{,}0002 = 5.000\\,\\text{kg/m}^3$."
    },
    {
      "id": "m7n16",
      "nivel": "intermediario",
      "q": "Uma jangada de $0{,}5\\,\\text{m}^3$ e $\\rho=600\\,\\text{kg/m}^3$ flutua na água ($\\rho=1000$, $g=10$). Qual carga extra máxima suporta antes de afundar?",
      "alternativas": [
        "$3.000\\,\\text{N}$",
        "$5.000\\,\\text{N}$",
        "$2.000\\,\\text{N}$",
        "$1.000\\,\\text{N}$"
      ],
      "correta": 2,
      "gab": "$2.000\\,\\text{N}$",
      "res": "$E_{\\max}=5000\\,\\text{N}$; $P=3000\\,\\text{N}$; sobra $2000\\,\\text{N}$."
    },
    {
      "id": "m7n17",
      "nivel": "intermediario",
      "q": "Uma esfera de $\\rho=800\\,\\text{kg/m}^3$ e volume $2\\,\\text{L}$ é presa no fundo da água por um fio ($g=10$). Qual a tração no fio?",
      "alternativas": [
        "$16\\,\\text{N}$",
        "$8\\,\\text{N}$",
        "$20\\,\\text{N}$",
        "$4\\,\\text{N}$"
      ],
      "correta": 3,
      "gab": "$4\\,\\text{N}$",
      "res": "$E=20\\,\\text{N}$, $P=16\\,\\text{N}$, $T = E-P = 4\\,\\text{N}$."
    },
    {
      "id": "m7n18",
      "nivel": "intermediario",
      "q": "Um bloco que tem $60\\%$ submerso na água é colocado no óleo ($\\rho=800$). Que fração fica submersa?",
      "alternativas": [
        "$80\\%$",
        "$48\\%$",
        "$60\\%$",
        "$75\\%$"
      ],
      "correta": 3,
      "gab": "$75\\%$",
      "res": "$600/800 = 0{,}75 = 75\\%$."
    },
    {
      "id": "m7n19",
      "nivel": "intermediario",
      "q": "Um cubo de gelo flutua num copo cheio até a borda com água. Quando derrete, o nível da água:",
      "alternativas": [
        "Desce muito",
        "Permanece exatamente o mesmo",
        "Transborda",
        "Evapora"
      ],
      "correta": 1,
      "gab": "Permanece exatamente o mesmo",
      "res": "O volume de água fundida iguala o volume deslocado."
    },
    {
      "id": "m7n20",
      "nivel": "intermediario",
      "q": "Uma esfera de $3\\,\\text{kg}$ e volume $1\\,\\text{L}$ afunda na água ($g=10$). Qual sua aceleração inicial descendente?",
      "alternativas": [
        "$10\\,\\text{m/s}^2$",
        "$5\\,\\text{m/s}^2$",
        "$6{,}67\\,\\text{m/s}^2$",
        "$3{,}33\\,\\text{m/s}^2$"
      ],
      "correta": 2,
      "gab": "$6{,}67\\,\\text{m/s}^2$",
      "res": "$P=30\\,\\text{N}, E=10\\,\\text{N} \\implies a = 20/3 \\approx 6{,}67\\,\\text{m/s}^2$."
    },
    {
      "id": "m7n21",
      "nivel": "desafiador",
      "q": "Um bloco de $\\rho_c=400\\,\\text{kg/m}^3$ é solto do fundo de uma piscina de água ($\\rho=1000$, $g=10$). Qual sua aceleração inicial para cima?",
      "alternativas": [
        "$6\\,\\text{m/s}^2$",
        "$25\\,\\text{m/s}^2$",
        "$15\\,\\text{m/s}^2$",
        "$10\\,\\text{m/s}^2$"
      ],
      "correta": 2,
      "gab": "$15\\,\\text{m/s}^2$",
      "res": "$a = (\\frac{\\rho_f}{\\rho_c} - 1)g = (2{,}5 - 1)10 = 15\\,\\text{m/s}^2$."
    }
  ]
};
})();
