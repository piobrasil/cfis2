/* =========================================================================
   CFIS II — Módulo M5 • Energia Potencial Gravitacional & Velocidade de Escape
   Questões baseadas em SAGGIORO (Física Geral II, Cap. 5)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.M5_QUESTOES = {
  "professor": [
    {
      "id": "m5p1",
      "origem": "Professor • Saggioro Cap. 5 (Energia Potencial Geral)",
      "enunciado": "Um satélite de massa $m = 500\\,\\text{kg}$ encontra-se em uma órbita a $r = 2R_T$ do centro da Terra. Sabendo que $GM_T = 3{,}986\\times 10^{14}\\,\\text{m}^3/\\text{s}^2$ e $R_T = 6{,}371\\times 10^6\\,\\text{m}$, calcule sua energia potencial gravitacional $U(r)$ adotando o zero no infinito.",
      "gab": "$U \\approx -1{,}56\\times 10^{10}\\,\\text{J}$",
      "res": "$r = 2 \\times 6{,}371\\times 10^6 = 1{,}274\\times 10^7\\,\\text{m}$.<br>$U(r) = -\\dfrac{GM_T m}{r} = -\\dfrac{3{,}986\\times 10^{14} \\times 500}{1{,}274\\times 10^7} \\approx -1{,}56\\times 10^{10}\\,\\text{J}$. O sinal negativo indica que o satélite está <em>preso</em> (ligado) no poço de potencial da Terra.",
      "diagrama": "<svg viewBox=\"0 0 360 100\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Energia total em órbita circular\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0F766E);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#CCFBF1);stroke:var(--primary,#0F766E);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0F766E);font:800 11.5px ui-monospace,monospace;}</style><text x=\"180\" y=\"34\" text-anchor=\"middle\" class=\"d-ptxt\">E = K + U = −GMm/(2r)</text><text x=\"180\" y=\"64\" text-anchor=\"middle\" class=\"d-sub\">K = +GMm/(2r)   •   U = −GMm/r</text></svg>"
    },
    {
      "id": "m5p2",
      "origem": "Professor • Saggioro Cap. 5 (Ponte U(r) → mgh)",
      "enunciado": "Mostre que a variação de energia potencial gravitacional geral $\\Delta U = U(R+h) - U(R)$ reduz-se a $mgh$ quando a altura $h$ é muito menor que o raio do planeta ($h \\ll R$).",
      "gab": "$\\Delta U \\approx mgh$",
      "res": "$\\Delta U = -\\dfrac{GMm}{R+h} - \\left(-\\dfrac{GMm}{R}\\right) = GMm\\left(\\dfrac{1}{R} - \\dfrac{1}{R+h}\\right) = GMm\\dfrac{h}{R(R+h)}$.<br>Para $h \\ll R$, temos $R + h \\approx R$, logo $\\Delta U \\approx \\left(\\dfrac{GM}{R^2}\\right)mh = g_0 mh = mgh$."
    },
    {
      "id": "m5p3",
      "origem": "Professor • Saggioro Cap. 5 (Energia Total em Órbita Circular)",
      "enunciado": "Um satélite de $1.000\\,\\text{kg}$ orbita a Terra em trajetória circular de raio $r = 7{,}0\\times 10^6\\,\\text{m}$. Adote $GM_T = 4{,}0\\times 10^{14}\\,\\text{m}^3/\\text{s}^2$. Calcule: (a) a energia cinética $K$; (b) a energia potencial $U$; (c) a energia mecânica total $E$.",
      "gab": "$K = +2{,}86\\times 10^{10}\\,\\text{J}$ • $U = -5{,}71\\times 10^{10}\\,\\text{J}$ • $E = -2{,}86\\times 10^{10}\\,\\text{J}$",
      "res": "Em órbita circular: $K = +\\dfrac{GMm}{2r} = \\dfrac{4{,}0\\times 10^{14}\\times 10^3}{2\\times 7{,}0\\times 10^6} \\approx +2{,}86\\times 10^{10}\\,\\text{J}$.<br>$U = -\\dfrac{GMm}{r} = -2K \\approx -5{,}71\\times 10^{10}\\,\\text{J}$.<br>$E = K + U = -K = -\\dfrac{GMm}{2r} \\approx -2{,}86\\times 10^{10}\\,\\text{J}$ ($E < 0$: órbita ligada!)."
    },
    {
      "id": "m5p4",
      "origem": "Professor • Saggioro Cap. 5 (Velocidade de Escape da Terra)",
      "enunciado": "Desprezando a resistência atmosférica, calcule a velocidade de escape a partir da superfície terrestre ($g_0 = 9{,}82\\,\\text{m/s}^2$, $R_T = 6.371\\,\\text{km}$). Compare-a com a velocidade orbital rasante $v_1 = \\sqrt{g_0 R_T}$.",
      "gab": "$v_{\\text{esc}} \\approx 11{,}19\\,\\text{km/s} = \\sqrt{2}\\,v_1$",
      "res": "Pela conservação de energia ($E_{\\text{superf}} = E_\\infty = 0$): $\\frac{1}{2}mv_{\\text{esc}}^2 - \\frac{GMm}{R_T} = 0 \\implies v_{\\text{esc}} = \\sqrt{\\dfrac{2GM}{R_T}} = \\sqrt{2g_0 R_T}$.<br>$v_{\\text{esc}} = \\sqrt{2 \\times 9{,}82 \\times 6{,}371\\times 10^6} \\approx 11.186\\,\\text{m/s} \\approx 11{,}19\\,\\text{km/s} \\approx 40.300\\,\\text{km/h}$, exatamente $\\sqrt{2} \\approx 1{,}414$ vezes maior que $v_1 \\approx 7{,}91\\,\\text{km/s}$."
    },
    {
      "id": "m5p5",
      "origem": "Professor • Saggioro Cap. 5 (Energia para Mudar de Órbita)",
      "enunciado": "Qual é o trabalho mínimo que os motores devem fornecer para elevar um satélite de massa $m = 200\\,\\text{kg}$ da órbita circular $r_1 = R_T$ para $r_2 = 3R_T$? (Dados: $GM_T = 3{,}986\\times 10^{14}$ SI e $R_T = 6{,}371\\times 10^6\\,\\text{m}$.)",
      "gab": "$W \\approx +4{,}17\\times 10^9\\,\\text{J}$",
      "res": "$W = E_2 - E_1 = \\left(-\\dfrac{GMm}{2(3R_T)}\\right) - \\left(-\\dfrac{GMm}{2R_T}\\right) = \\dfrac{GMm}{2R_T}\\left(1 - \\dfrac{1}{3}\\right) = \\dfrac{GMm}{3R_T}$.<br>$W = \\dfrac{3{,}986\\times 10^{14}\\times 200}{3\\times 6{,}371\\times 10^6} \\approx +4{,}17\\times 10^9\\,\\text{J}$ ($4{,}17\\,\\text{GJ}$)."
    }
  ],
  "aluno": [
    {
      "id": "m5a1",
      "origem": "Aluno • Saggioro Cap. 5 (Velocidade de Escape na Lua)",
      "enunciado": "A Lua possui $g_L \\approx 1{,}62\\,\\text{m/s}^2$ e raio $R_L \\approx 1.737\\,\\text{km}$. Calcule a velocidade de escape na superfície lunar e explique por que a Lua não retém atmosfera significativa.",
      "gab": "R.: $v_{\\text{esc}} \\approx 2{,}37\\,\\text{km/s}$",
      "res": "$v_{\\text{esc}} = \\sqrt{2g_L R_L} = \\sqrt{2 \\times 1{,}62 \\times 1{,}737\\times 10^6} \\approx 2.372\\,\\text{m/s} \\approx 2{,}37\\,\\text{km/s}$. Como é muito baixa, moléculas leves aquecidas pelo Sol atingem facilmente essa velocidade e escapam ao espaço."
    },
    {
      "id": "m5a2",
      "origem": "Aluno • Saggioro Cap. 5 (Energia no Poço)",
      "enunciado": "Uma sonda possui energia mecânica total $E = -2{,}0\\,\\text{GJ}$ em torno de Marte e sua energia potencial em determinado ponto vale $U = -5{,}5\\,\\text{GJ}$. Qual é a sua energia cinética $K$ nesse ponto e qual é o tipo de órbita?",
      "gab": "R.: $K = +3{,}5\\,\\text{GJ}$ • Órbita ligada (fechada)",
      "res": "$E = K + U \\implies K = E - U = -2{,}0 - (-5{,}5) = +3{,}5\\,\\text{GJ}$. Como $E < 0$, o sistema é <strong>ligado</strong> (órbita elíptica ou circular)."
    },
    {
      "id": "m5a3",
      "origem": "Aluno • Saggioro Cap. 5 (Lançamento Vertical sem Atmosfera)",
      "enunciado": "Um foguete é disparado verticalmente da superfície da Terra com velocidade inicial $v_0 = \\dfrac{v_{\\text{esc}}}{\\sqrt{2}}$ (sem atrito). Qual é a altura máxima $h_{\\max}$ alcançada acima da superfície em função de $R_T$?",
      "gab": "R.: $h_{\\max} = R_T$ ($r_{\\max} = 2R_T$)",
      "res": "Conservação da energia ($v_f = 0$): $\\frac{1}{2}m\\left(\\frac{v_{\\text{esc}}^2}{2}\\right) - \\frac{GMm}{R_T} = -\\frac{GMm}{r_{\\max}}$. Como $\\frac{1}{2}mv_{\\text{esc}}^2 = \\frac{GMm}{R_T}$, temos $\\frac{1}{2}\\frac{GMm}{R_T} - \\frac{GMm}{R_T} = -\\frac{GMm}{r_{\\max}} \\implies r_{\\max} = 2R_T \\implies h_{\\max} = R_T$."
    },
    {
      "id": "m5a4",
      "origem": "Aluno • Saggioro Cap. 5 (Energia de Escape em Júpiter)",
      "enunciado": "Júpiter tem $GM_J \\approx 1{,}267\\times 10^{17}\\,\\text{m}^3/\\text{s}^2$ e raio $R_J \\approx 6{,}991\\times 10^7\\,\\text{m}$. Determine sua velocidade de escape aproximada.",
      "gab": "R.: $v_{\\text{esc}} \\approx 60{,}2\\,\\text{km/s}$",
      "res": "$v_{\\text{esc}} = \\sqrt{\\dfrac{2\\times 1{,}267\\times 10^{17}}{6{,}991\\times 10^7}} = \\sqrt{3{,}625\\times 10^9} \\approx 60.200\\,\\text{m/s} \\approx 60{,}2\\,\\text{km/s}$ (mais de 5 vezes a da Terra!)."
    },
    {
      "id": "m5a5",
      "origem": "Aluno • Saggioro Cap. 5 (Velocidade no Infinito)",
      "enunciado": "Uma sonda é lançada da superfície terrestre com $v_0 = 15\\,\\text{km/s}$ (acima de $v_{\\text{esc}} = 11{,}2\\,\\text{km/s}$). Qual será sua velocidade residual $v_\\infty$ muito longe da Terra?",
      "gab": "R.: $v_\\infty \\approx 10{,}0\\,\\text{km/s}$",
      "res": "$\\frac{1}{2}mv_0^2 - \\frac{GMm}{R_T} = \\frac{1}{2}mv_\\infty^2 \\implies v_\\infty = \\sqrt{v_0^2 - v_{\\text{esc}}^2} = \\sqrt{15^2 - 11{,}2^2} = \\sqrt{225 - 125{,}4} = \\sqrt{99{,}6} \\approx 10{,}0\\,\\text{km/s}$."
    },
    {
      "id": "m5a6",
      "origem": "Aluno • Saggioro Cap. 5 (Teorema do Virial em Órbita)",
      "enunciado": "Um satélite está em órbita circular com energia mecânica total $E = -4{,}5\\,\\text{GJ}$. Determine imediatamente sua energia cinética $K$ e sua energia potencial $U$.",
      "gab": "R.: $K = +4{,}5\\,\\text{GJ}$ • $U = -9{,}0\\,\\text{GJ}$",
      "res": "Em toda órbita circular gravitacional: $K = -E = +4{,}5\\,\\text{GJ}$ e $U = 2E = -9{,}0\\,\\text{GJ}$. Confira: $K + U = 4{,}5 - 9{,}0 = -4{,}5\\,\\text{GJ} = E$!"
    }
  ],
  "situacoesProblema": [
    {
      "id": "m5sp1",
      "tag": "SP1 • Missões Interplanetárias & Janela de Escape",
      "titulo": "Por que Escapar da Terra Exige Tanto Combustível?",
      "bloom": "Análise Energética & Sustentabilidade Espacial",
      "texto": "Para enviar uma cápsula de $5.000\\,\\text{kg}$ até fora do campo gravitacional terrestre ($E = 0$), calcule a energia cinética mínima necessária na superfície ($v_{\\text{esc}} = 11{,}19\\,\\text{km/s}$). Converta esse valor para $\\text{kWh}$ e compare com o consumo médio mensal de uma residência brasileira ($\\approx 150\\,\\text{kWh}$). Em seguida, explique por que usar a órbita da ISS ($r = 6.779\\,\\text{km}$, $v = 7{,}67\\,\\text{km/s}$) como ponto de partida reduz o $\\Delta v$ adicional necessário.",
      "parecer": "<strong>Energia mínima de escape:</strong> $K_{\\min} = \\frac{1}{2}mv_{\\text{esc}}^2 = 0{,}5 \\times 5.000 \\times (11.186)^2 \\approx \\mathbf{3{,}13\\times 10^{11}\\,\\text{J}}$ ($313\\,\\text{GJ}$).<br><strong>Em kWh:</strong> $3{,}13\\times 10^{11} / (3{,}6\\times 10^6) \\approx \\mathbf{86.900\\,\\text{kWh}}$ — equivalente ao consumo elétrico de uma residência durante <strong>579 meses (~48 anos!)</strong>, isso <em>sem contar</em> o peso do próprio combustível e do arrasto atmosférico!<br><strong>Partindo da órbita da ISS:</strong> lá a velocidade de escape local cai para $v_{\\text{esc}}(r) = \\sqrt{2}\\,v_{\\text{orb}} = \\sqrt{2}\\times 7{,}67 \\approx 10{,}85\\,\\text{km/s}$. Como a cápsula já viaja a $7{,}67\\,\\text{km/s}$, o impulso extra $\\Delta v$ é de apenas $10{,}85 - 7{,}67 \\approx \\mathbf{3{,}18\\,\\text{km/s}}$!",
      "diagrama": "<svg viewBox=\"0 0 400 125\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Curva de energia potencial gravitacional U(r)\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0F766E);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#CCFBF1);stroke:var(--primary,#0F766E);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0F766E);font:800 11.5px ui-monospace,monospace;}</style><line x1=\"42\" y1=\"26\" x2=\"365\" y2=\"26\" class=\"d-axis\"/><line x1=\"42\" y1=\"26\" x2=\"42\" y2=\"112\" class=\"d-axis\"/><path d=\"M 62 108 Q 105 42 355 31\" class=\"d-pri\"/><text x=\"315\" y=\"20\" class=\"d-sub\">U(∞) = 0</text><text x=\"210\" y=\"78\" text-anchor=\"middle\" class=\"d-ptxt\">U(r) = −GMm/r &lt; 0</text><text x=\"200\" y=\"114\" text-anchor=\"middle\" class=\"d-sub\">E &lt; 0: ligada  •  E = 0: parabólica  •  E &gt; 0: hiperbólica</text></svg>"
    },
    {
      "id": "m5sp2",
      "tag": "SP2 • Astrofísica & Buracos Negros",
      "titulo": "Raio de Schwarzschild: Quando Nem a Luz Escapa!",
      "bloom": "Modelagem & Extrapolação Conceitual",
      "texto": "Se comprimirmos a massa $M$ de um astro em um raio cada vez menor, sua velocidade de escape $v_{\\text{esc}} = \\sqrt{2GM/R}$ cresce até atingir a velocidade da luz $c = 3{,}0\\times 10^8\\,\\text{m/s}$. Mostre a expressão do raio crítico (chamado <strong>Raio de Schwarzschild</strong>, $R_S$) e calcule qual seria o tamanho da Terra ($M_T = 5{,}972\\times 10^{24}\\,\\text{kg}$) e do Sol ($M_\\odot = 1{,}989\\times 10^{30}\\,\\text{kg}$) se fossem comprimidos em buracos negros ($G = 6{,}674\\times 10^{-11}$ SI).",
      "parecer": "<strong>Expressão de $R_S$:</strong> igualando $\\sqrt{2GM/R_S} = c \\implies \\mathbf{R_S = \\dfrac{2GM}{c^2}}$. (Curiosamente, a fórmula newtoniana coincide exatamente com o resultado da Relatividade Geral de Einstein!)<br><strong>Terra como buraco negro:</strong> $R_{S,T} = \\dfrac{2\\times 6{,}674\\times 10^{-11}\\times 5{,}972\\times 10^{24}}{(3{,}0\\times 10^8)^2} \\approx \\mathbf{8{,}86\\,\\text{mm}}$ (do tamanho de uma bolinha de gude!).<br><strong>Sol como buraco negro:</strong> $R_{S,\\odot} \\approx \\mathbf{2{,}95\\,\\text{km}}$ (menos que um bairro pequeno!).",
      "diagrama": "<svg viewBox=\"0 0 380 105\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Relação velocidade de escape e orbital\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0F766E);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#CCFBF1);stroke:var(--primary,#0F766E);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0F766E);font:800 11.5px ui-monospace,monospace;}</style><rect x=\"30\" y=\"28\" width=\"135\" height=\"44\" rx=\"8\" class=\"d-card\"/><text x=\"97\" y=\"54\" text-anchor=\"middle\" class=\"d-txt\">v_orb = √(GM/R)</text><rect x=\"205\" y=\"28\" width=\"150\" height=\"44\" rx=\"8\" class=\"d-box\"/><text x=\"280\" y=\"54\" text-anchor=\"middle\" class=\"d-ptxt\">v_esc = √2·v_orb</text><text x=\"190\" y=\"94\" text-anchor=\"middle\" class=\"d-sub\">Na Terra: v_orb ≈ 7,9 km/s  •  v_esc ≈ 11,2 km/s</text></svg>"
    }
  ],
  "banco": [
    {
      "id": "m5b1",
      "nivel": "basico",
      "q": "Por que a energia potencial gravitacional geral $U(r) = -GMm/r$ é escrita com sinal negativo?",
      "gab": "Porque o zero é fixado no infinito e a gravidade é atrativa",
      "res": "Ao trazer uma massa do infinito até $r$, a gravidade realiza trabalho positivo, reduzindo $U$ abaixo de zero."
    },
    {
      "id": "m5b2",
      "nivel": "basico",
      "q": "Quanto vale a energia potencial gravitacional $U(r)$ quando duas massas estão infinitamente afastadas ($r \\to \\infty$)?",
      "alternativas": [
        "Constante positiva",
        "Zero ($0\\,\\text{J}$)",
        "Infinita",
        "Negativa infinita"
      ],
      "correta": 1,
      "gab": "Zero ($0\\,\\text{J}$)",
      "res": "Por convenção universal na gravitação, $\\lim_{r\\to\\infty}(-GMm/r) = 0$."
    },
    {
      "id": "m5b3",
      "nivel": "basico",
      "q": "Quando uma nave se afasta da Terra ($r$ aumenta), sua energia potencial gravitacional $U(r) = -GMm/r$ aumenta ou diminui?",
      "alternativas": [
        "Aumenta (torna-se menos negativa)",
        "Não muda",
        "Fica zero",
        "Diminui (mais negativa)"
      ],
      "correta": 0,
      "gab": "Aumenta (torna-se menos negativa)",
      "res": "Por exemplo, passar de $-10\\,\\text{GJ}$ para $-5\\,\\text{GJ}$ representa um aumento de $+5\\,\\text{GJ}$!"
    },
    {
      "id": "m5b4",
      "nivel": "basico",
      "q": "Um satélite tem energia mecânica total $E < 0$. Sua órbita é ligada (fechada) ou aberta (escape)?",
      "alternativas": [
        "Parabólica",
        "Aberta (hiperbólica)",
        "Impossível existir",
        "Ligada (elíptica ou circular)"
      ],
      "correta": 3,
      "gab": "Ligada (elíptica ou circular)",
      "res": "Energia negativa indica que o corpo não possui energia suficiente para alcançar o infinito ($U_\\infty = 0$)."
    },
    {
      "id": "m5b5",
      "nivel": "basico",
      "q": "Qual é o valor mínimo de energia mecânica total $E$ para que uma sonda escape definitivamente de um planeta?",
      "alternativas": [
        "$E = +GMm/R$",
        "$E = -GMm/R$",
        "$E = 0$",
        "$E = -1$"
      ],
      "correta": 2,
      "gab": "$E = 0$",
      "res": "Com $E = 0$, a sonda chega ao infinito com velocidade nula (trajetória parabólica limite)."
    },
    {
      "id": "m5b6",
      "nivel": "basico",
      "q": "A velocidade de escape de um planeta depende da massa $m$ do foguete lançado?",
      "alternativas": [
        "Depende da cor",
        "Sim, quanto maior $m$ maior $v_{\\text{esc}}$",
        "Sim, só vale para foguetes",
        "Não"
      ],
      "correta": 3,
      "gab": "Não",
      "res": "A massa $m$ cancela na equação $\\frac{1}{2}mv_{\\text{esc}}^2 = GMm/R$."
    },
    {
      "id": "m5b7",
      "nivel": "basico",
      "q": "Qual é a relação entre a velocidade de escape $v_{\\text{esc}}$ e a velocidade orbital circular $v_{\\text{orb}}$ na mesma altitude?",
      "alternativas": [
        "$v_{\\text{esc}} = v_{\\text{orb}}$",
        "$v_{\\text{esc}} = 2\\,v_{\\text{orb}}$",
        "$v_{\\text{esc}} = \\sqrt{2}\\,v_{\\text{orb}}$",
        "$v_{\\text{esc}} = v_{\\text{orb}}/\\sqrt{2}$"
      ],
      "correta": 2,
      "gab": "$v_{\\text{esc}} = \\sqrt{2}\\,v_{\\text{orb}}$",
      "res": "Dividindo $\\sqrt{2GM/r}$ por $\\sqrt{GM/r}$, obtém-se exatamente $\\sqrt{2} \\approx 1{,}414$."
    },
    {
      "id": "m5b8",
      "nivel": "basico",
      "q": "Qual é a velocidade de escape aproximada a partir da superfície da Terra?",
      "alternativas": [
        "$\\approx 11{,}2\\,\\text{km/s}$",
        "$2{,}4\\,\\text{km/s}$",
        "$7{,}9\\,\\text{km/s}$",
        "$22{,}4\\,\\text{km/s}$"
      ],
      "correta": 0,
      "gab": "$\\approx 11{,}2\\,\\text{km/s}$",
      "res": "$v_{\\text{esc}} = \\sqrt{2g_0 R_T} \\approx 11{,}19\\,\\text{km/s} \\approx 40.300\\,\\text{km/h}$."
    },
    {
      "id": "m5b9",
      "nivel": "basico",
      "q": "Que tipo de trajetória descreve uma sonda espacial lançada com energia total $E > 0$?",
      "alternativas": [
        "Elíptica fechada",
        "Circular",
        "Hiperbólica (aberta, com escape)",
        "Retilínea constante"
      ],
      "correta": 2,
      "gab": "Hiperbólica (aberta, com escape)",
      "res": "A sonda escapa e ainda conserva velocidade residual $v_\\infty = \\sqrt{2E/m} > 0$ no infinito."
    },
    {
      "id": "m5b10",
      "nivel": "basico",
      "q": "Aproximando $U(r) = -GMm/r$ para pequenas variações de altura $h \\ll R$ acima da superfície, qual expressão recuperamos?",
      "alternativas": [
        "$\\Delta U \\approx mgh$",
        "$\\Delta U \\approx -mgh$",
        "$\\Delta U \\approx \\frac{1}{2}mgh$",
        "$\\Delta U = 0$"
      ],
      "correta": 0,
      "gab": "$\\Delta U \\approx mgh$",
      "res": "É a ponte exata entre a gravitação universal e a energia potencial estudada em Física I."
    },
    {
      "id": "m5b11",
      "nivel": "basico",
      "q": "O campo gravitacional é uma força conservativa ou dissipativa?",
      "gab": "Conservativa",
      "res": "O trabalho da gravidade independe da trajetória, permitindo definir $U(r)$ e conservar $E = K + U$."
    },
    {
      "id": "m5b12",
      "nivel": "intermediario",
      "q": "Em uma órbita circular, $U = -8{,}0\\,\\text{GJ}$. Quanto valem a energia cinética $K$ e a energia total $E$?",
      "gab": "$K = +4{,}0\\,\\text{GJ}$ • $E = -4{,}0\\,\\text{GJ}$",
      "res": "Em órbitas circulares: $K = -U/2 = +4{,}0\\,\\text{GJ}$ e $E = U/2 = -4{,}0\\,\\text{GJ}$."
    },
    {
      "id": "m5b13",
      "nivel": "intermediario",
      "q": "Um planeta tem $4$ vezes a massa da Terra e o mesmo raio $R_T$. Qual é sua velocidade de escape em função de $v_{\\text{esc},T}$?",
      "gab": "$2\\,v_{\\text{esc},T}$ ($\\approx 22{,}4\\,\\text{km/s}$)",
      "res": "Como $v_{\\text{esc}} \\propto \\sqrt{M/R}$, multiplicar $M$ por $4$ multiplica $v_{\\text{esc}}$ por $\\sqrt{4} = 2$."
    },
    {
      "id": "m5b14",
      "nivel": "intermediario",
      "q": "Um satélite sofre um leve arrasto na alta atmosfera e perde energia mecânica total ($E$ fica mais negativo). O raio orbital $r$ e a velocidade $v$ aumentam ou diminuem?",
      "gab": "$r$ diminui e $v$ aumenta",
      "res": "Como $E = -GMm/(2r)$, um $E$ mais negativo implica menor $r$. E como $v = \\sqrt{GM/r}$, menor $r$ implica maior velocidade (<em>paradoxo do arrasto orbital</em>!)."
    },
    {
      "id": "m5b15",
      "nivel": "intermediario",
      "q": "Calcule a velocidade de escape em Marte sabendo que $g_M = 3{,}72\\,\\text{m/s}^2$ e $R_M = 3.390\\,\\text{km}$.",
      "gab": "$\\approx 5{,}02\\,\\text{km/s}$",
      "res": "$v_{\\text{esc}} = \\sqrt{2\\times 3{,}72\\times 3{,}39\\times 10^6} \\approx 5.022\\,\\text{m/s} \\approx 5{,}02\\,\\text{km/s}$."
    },
    {
      "id": "m5b16",
      "nivel": "intermediario",
      "q": "Qual é a energia mínima (de ligação) necessária para libertar para o infinito um satélite de massa $m$ em órbita circular de raio $r$?",
      "gab": "$W = +\\dfrac{GMm}{2r}$",
      "res": "Como $E_i = -\\dfrac{GMm}{2r}$ e $E_f = 0$, temos $W = E_f - E_i = +\\dfrac{GMm}{2r} = K$."
    },
    {
      "id": "m5b17",
      "nivel": "intermediario",
      "q": "Em uma órbita elíptica de semieixo maior $a$, a velocidade no periélio é maior ou menor que no afélio? E a energia mecânica total $E$ muda?",
      "gab": "$v_p > v_a$ • $E$ permanece constante",
      "res": "No periélio $U$ é mais negativo (mais fundo no poço), logo $K$ é máximo; porém $E = K + U = -GMm/(2a)$ é constante em toda a órbita."
    },
    {
      "id": "m5b18",
      "nivel": "desafiador",
      "q": "Um corpo é abandonado do repouso em $r = 3R_T$ (sem atmosfera). Qual será sua velocidade ao atingir a superfície da Terra em função de $v_{\\text{esc}}$?",
      "gab": "$v = \\sqrt{\\dfrac{2}{3}}\\,v_{\\text{esc}} \\approx 9{,}13\\,\\text{km/s}$",
      "res": "$-\\frac{GMm}{3R_T} = \\frac{1}{2}mv^2 - \\frac{GMm}{R_T} \\implies \\frac{1}{2}mv^2 = \\frac{2}{3}\\frac{GMm}{R_T} \\implies v = \\sqrt{\\frac{2}{3}\\cdot\\frac{2GM}{R_T}} = \\sqrt{\\frac{2}{3}}\\,v_{\\text{esc}}$."
    },
    {
      "id": "m5b19",
      "nivel": "desafiador",
      "q": "Uma sonda em órbita circular de raio $r$ dispara seus foguetes instantaneamente para aumentar sua velocidade de $v_{\\text{orb}}$ para $v_0 = \\sqrt{3}\\,v_{\\text{orb}}$. Qual será sua velocidade residual $v_\\infty$ no infinito?",
      "gab": "$v_\\infty = v_{\\text{orb}}$",
      "res": "Energia após o disparo: $E = \\frac{1}{2}m(3v_{\\text{orb}}^2) - \\frac{GMm}{r}$. Como $v_{\\text{orb}}^2 = GM/r$: $E = \\frac{3}{2}mv_{\\text{orb}}^2 - mv_{\\text{orb}}^2 = \\frac{1}{2}mv_{\\text{orb}}^2 = \\frac{1}{2}mv_\\infty^2 \\implies v_\\infty = v_{\\text{orb}}$."
    },
    {
      "id": "m5b20",
      "nivel": "desafiador",
      "q": "Mostre a velocidade de escape na superfície de um planeta esférico homogêneo de raio $R$ e densidade média $\\rho$.",
      "gab": "$v_{\\text{esc}} = R\\sqrt{\\dfrac{8\\pi G\\rho}{3}}$",
      "res": "Substituindo $M = \\frac{4}{3}\\pi R^3 \\rho$ em $v_{\\text{esc}} = \\sqrt{\\frac{2GM}{R}}$: $v_{\\text{esc}} = \\sqrt{\\frac{8}{3}\\pi G\\rho R^2} = R\\sqrt{\\frac{8\\pi G\\rho}{3}}$."
    },
    {
      "id": "m5b21",
      "nivel": "desafiador",
      "q": "Calcule o erro percentual ao usar a fórmula aproximada $mgh$ em vez da fórmula exata $\\Delta U = GMm\\left(\\frac{1}{R} - \\frac{1}{R+h}\\right)$ para elevar uma carga a $h = 0{,}25\\,R_T$ ($\\approx 1.593\\,\\text{km}$).",
      "gab": "$+25\\%$ (superestimação)",
      "res": "Razão: $\\dfrac{mgh}{\\Delta U} = \\dfrac{R+h}{R} = 1 + \\dfrac{h}{R} = 1{,}25$. Logo $mgh$ superestima a energia real necessária em exatamente $25\\%$!"
    },
    {
      "id": "m5n1",
      "nivel": "basico",
      "q": "A fórmula geral da energia potencial gravitacional é:",
      "alternativas": [
        "$U = +GMm/r$",
        "$U(r) = -GMm/r$",
        "$U = mvr$",
        "$U = -GMm/r^2$"
      ],
      "correta": 1,
      "gab": "$U(r) = -GMm/r$",
      "res": "Referência nula no infinito."
    },
    {
      "id": "m5n2",
      "nivel": "basico",
      "q": "Quanto vale $U(r)$ quando $r \\to \\infty$?",
      "alternativas": [
        "$-\\infty$",
        "$GMm$",
        "$0\\,\\text{J}$",
        "$+\\infty$"
      ],
      "correta": 2,
      "gab": "$0\\,\\text{J}$",
      "res": "Definição do zero potencial."
    },
    {
      "id": "m5n3",
      "nivel": "basico",
      "q": "Para escapar da gravidade de um planeta, exige-se energia mecânica total:",
      "alternativas": [
        "$E = -100\\,\\text{J}$",
        "$K = 0$",
        "$E \\ge 0$",
        "$E < 0$"
      ],
      "correta": 2,
      "gab": "$E \\ge 0$",
      "res": "Órbita aberta (parabólica ou hiperbólica)."
    },
    {
      "id": "m5n4",
      "nivel": "basico",
      "q": "Se $E < 0$, a trajetória orbital é:",
      "alternativas": [
        "Parabólica",
        "Aberta (hiperbólica)",
        "Retilínea",
        "Fechada (elíptica/circular)"
      ],
      "correta": 3,
      "gab": "Fechada (elíptica/circular)",
      "res": "Corpo ligado gravitacionalmente."
    },
    {
      "id": "m5n5",
      "nivel": "basico",
      "q": "A fórmula da velocidade de escape na superfície é:",
      "alternativas": [
        "$v_{\\text{esc}} = \\sqrt{GM/R}$",
        "$v_{\\text{esc}} = \\sqrt{2GM/R}$",
        "$v_{\\text{esc}} = \\sqrt{g/R}$",
        "$v_{\\text{esc}} = 2GM/R$"
      ],
      "correta": 1,
      "gab": "$v_{\\text{esc}} = \\sqrt{2GM/R}$",
      "res": "De $\\frac{1}{2}mv^2 - GMm/R = 0$."
    },
    {
      "id": "m5n6",
      "nivel": "basico",
      "q": "A velocidade de escape depende da massa da nave?",
      "alternativas": [
        "Sim, linearmente",
        "Não",
        "Sim, quadraticamente",
        "Só acima de $10\\,\\text{t}$"
      ],
      "correta": 1,
      "gab": "Não",
      "res": "A massa $m$ da nave cancela."
    },
    {
      "id": "m5n7",
      "nivel": "basico",
      "q": "A velocidade de escape na Terra é aproximadamente:",
      "alternativas": [
        "$7{,}9\\,\\text{km/s}$",
        "$300.000\\,\\text{km/s}$",
        "$340\\,\\text{m/s}$",
        "$11{,}2\\,\\text{km/s}$"
      ],
      "correta": 3,
      "gab": "$11{,}2\\,\\text{km/s}$",
      "res": "Valor clássico terrestre."
    },
    {
      "id": "m5n8",
      "nivel": "basico",
      "q": "Se $v_{\\text{orb}} = 7{,}9\\,\\text{km/s}$, qual a velocidade de escape a partir da mesma altitude?",
      "alternativas": [
        "$5{,}6\\,\\text{km/s}$",
        "$15{,}8\\,\\text{km/s}$",
        "$7{,}9\\,\\text{km/s}$",
        "$\\approx 11{,}2\\,\\text{km/s}$"
      ],
      "correta": 3,
      "gab": "$\\approx 11{,}2\\,\\text{km/s}$",
      "res": "$\\sqrt{2}\\times 7{,}9 \\approx 11{,}2\\,\\text{km/s}$."
    },
    {
      "id": "m5n9",
      "nivel": "basico",
      "q": "Se um foguete dobra sua distância $r$ ao centro da Terra, $|U|$:",
      "alternativas": [
        "Dobra",
        "Não muda",
        "Cai pela metade",
        "Cai por $4$"
      ],
      "correta": 2,
      "gab": "Cai pela metade",
      "res": "$|U| \\propto 1/r$."
    },
    {
      "id": "m5n10",
      "nivel": "basico",
      "q": "Quando $r$ aumenta, a energia potencial $U = -GMm/r$:",
      "alternativas": [
        "Aumenta (menos negativa)",
        "Diminui",
        "Fica positiva",
        "Zera logo"
      ],
      "correta": 0,
      "gab": "Aumenta (menos negativa)",
      "res": "Aproxima-se de zero por baixo."
    },
    {
      "id": "m5n11",
      "nivel": "basico",
      "q": "Uma órbita exatamente parabólica tem energia mecânica:",
      "alternativas": [
        "$E > 0$",
        "$E = -U$",
        "$E = 0$",
        "$E < 0$"
      ],
      "correta": 2,
      "gab": "$E = 0$",
      "res": "Limite exato de escape."
    },
    {
      "id": "m5n12",
      "nivel": "basico",
      "q": "Uma sonda com $v > v_{\\text{esc}}$ segue trajetória:",
      "alternativas": [
        "Hiperbólica",
        "Circular",
        "Elíptica",
        "Parabólica"
      ],
      "correta": 0,
      "gab": "Hiperbólica",
      "res": "$E > 0$ garante escape com velocidade residual."
    },
    {
      "id": "m5n13",
      "nivel": "basico",
      "q": "Em órbita circular, a relação entre energia cinética $K$ e potencial $U$ é:",
      "alternativas": [
        "$K = -U$",
        "$K = U$",
        "$K = -U/2$",
        "$K = 2U$"
      ],
      "correta": 2,
      "gab": "$K = -U/2$",
      "res": "$K = GMm/(2r)$ e $U = -GMm/r$."
    },
    {
      "id": "m5n14",
      "nivel": "intermediario",
      "q": "Em órbita circular com $U = -80\\,\\text{MJ}$, quanto valem $K$ e $E$?",
      "alternativas": [
        "$K = +20$ e $E = -60$",
        "$K = +40\\,\\text{MJ}$ e $E = -40\\,\\text{MJ}$",
        "$K = +40$ e $E = +40$",
        "$K = +80$ e $E = 0$"
      ],
      "correta": 1,
      "gab": "$K = +40\\,\\text{MJ}$ e $E = -40\\,\\text{MJ}$",
      "res": "$K=-U/2$ e $E=U/2$."
    },
    {
      "id": "m5n15",
      "nivel": "intermediario",
      "q": "Para elevar um satélite de $r_1$ para $r_2 > r_1$, a energia total $E$:",
      "alternativas": [
        "Permanece igual",
        "Aumenta (menos negativa)",
        "Torna-se positiva",
        "Diminui"
      ],
      "correta": 1,
      "gab": "Aumenta (menos negativa)",
      "res": "É preciso trabalho positivo dos propulsores."
    },
    {
      "id": "m5n16",
      "nivel": "intermediario",
      "q": "Um planeta tem $M=4M_T$ e $R=R_T$. Sua velocidade de escape é:",
      "alternativas": [
        "$v_{\\text{esc},T}$",
        "$4\\,v_{\\text{esc},T}$",
        "$2\\,v_{\\text{esc},T}$",
        "$\\sqrt{2}\\,v_{\\text{esc},T}$"
      ],
      "correta": 2,
      "gab": "$2\\,v_{\\text{esc},T}$",
      "res": "$\\sqrt{4} = 2$."
    },
    {
      "id": "m5n17",
      "nivel": "intermediario",
      "q": "A velocidade de escape da Lua ($\\approx 2{,}4\\,\\text{km/s}$) é menor que a da Terra porque:",
      "alternativas": [
        "Gira mais devagar",
        "É mais fria",
        "Sua massa/raio ($M/R$) é menor",
        "Não tem atmosfera"
      ],
      "correta": 2,
      "gab": "Sua massa/raio ($M/R$) é menor",
      "res": "$v_{\\text{esc}} \\propto \\sqrt{M/R}$."
    },
    {
      "id": "m5n18",
      "nivel": "intermediario",
      "q": "A altitude onde $v_{\\text{esc}}$ cai à metade da superfície ocorre em:",
      "alternativas": [
        "$r = 4R_T$ ($h = 3R_T$)",
        "$r = 2R_T$",
        "$r = 8R_T$",
        "$r = 1{,}4R_T$"
      ],
      "correta": 0,
      "gab": "$r = 4R_T$ ($h = 3R_T$)",
      "res": "$1/\\sqrt{4}=1/2$."
    },
    {
      "id": "m5n19",
      "nivel": "intermediario",
      "q": "O trabalho externo mínimo para levar um corpo de $m$ da superfície ($R$) até o infinito é:",
      "alternativas": [
        "$+GMm/(2R)$",
        "$-GMm/R$",
        "$0$",
        "$+GMm/R$"
      ],
      "correta": 3,
      "gab": "$+GMm/R$",
      "res": "$W = U(\\infty) - U(R) = +GMm/R$."
    },
    {
      "id": "m5n20",
      "nivel": "intermediario",
      "q": "Numa órbita elíptica, ao passar do afélio para o periélio, $U$ diminui e $K$:",
      "alternativas": [
        "Não muda",
        "Diminui",
        "Zera",
        "Aumenta na mesma quantidade"
      ],
      "correta": 3,
      "gab": "Aumenta na mesma quantidade",
      "res": "Conservação de energia mecânica."
    },
    {
      "id": "m5n21",
      "nivel": "desafiador",
      "q": "Um foguete parte com velocidade $v_0 = \\sqrt{2}\\,v_{\\text{esc}}$. Qual será sua velocidade no infinito ($v_\\infty$)?",
      "alternativas": [
        "$0$",
        "$0{,}5\\,v_{\\text{esc}}$",
        "$\\sqrt{2}\\,v_{\\text{esc}}$",
        "$v_{\\text{esc}}$"
      ],
      "correta": 3,
      "gab": "$v_{\\text{esc}}$",
      "res": "$\\frac{1}{2}m(2v_{\\text{esc}}^2) - \\frac{1}{2}mv_{\\text{esc}}^2 = \\frac{1}{2}mv_\\infty^2 \\implies v_\\infty = v_{\\text{esc}}$."
    }
  ]
};
})();
