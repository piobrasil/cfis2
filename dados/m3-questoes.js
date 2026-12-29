/* =========================================================================
   CFIS II — Módulo M3 • Sistemas Conservativos, Dissipativos & Crise Energética
   Questões baseadas em SAGGIORO (Cap. 4) e MACETI / BAE165 (Aula 3)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.M3_QUESTOES = {
  "professor": [
    {
      "id": "m3p1",
      "origem": "Professor • Saggioro Cap. 4 (Montanha-Russa)",
      "enunciado": "Um carrinho de montanha-russa de $400\\,\\text{kg}$ parte do repouso a $h_A = 20\\,\\text{m}$ de altura em um trilho sem atrito ($g = 10\\,\\text{m/s}^2$). Calcule: (a) a velocidade na base ($h_B = 0$); (b) a velocidade ao passar por uma elevação de $h_C = 12\\,\\text{m}$.",
      "gab": "(a) $20\\,\\text{m/s}$ • (b) $\\approx 12{,}6\\,\\text{m/s}$ ($4\\sqrt{10}$)",
      "res": "(a) $v_B = \\sqrt{2gh_A} = \\sqrt{400} = 20\\,\\text{m/s}$. (b) $mgh_A = mgh_C + \\frac{1}{2}mv_C^2 \\implies v_C = \\sqrt{2\\cdot 10\\cdot 8} = \\sqrt{160} = 4\\sqrt{10} \\approx 12{,}6\\,\\text{m/s}$.",
      "diagrama": "<svg viewBox=\"0 0 360 110\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Pêndulo simples\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0F766E);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#CCFBF1);stroke:var(--primary,#0F766E);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0F766E);font:800 11.5px ui-monospace,monospace;}</style><circle cx=\"180\" cy=\"18\" r=\"4\" fill=\"var(--text-main,#1e293b)\"/><line x1=\"180\" y1=\"18\" x2=\"115\" y2=\"72\" class=\"d-line\" stroke-dasharray=\"4 3\"/><line x1=\"180\" y1=\"18\" x2=\"180\" y2=\"88\" class=\"d-axis\"/><circle cx=\"115\" cy=\"72\" r=\"8\" class=\"d-card\"/><circle cx=\"180\" cy=\"88\" r=\"8\" class=\"d-box\"/><text x=\"275\" y=\"54\" text-anchor=\"middle\" class=\"d-ptxt\">Extremo: v = 0</text><text x=\"275\" y=\"74\" text-anchor=\"middle\" class=\"d-sub\">Base: v = √(2gh)</text></svg>"
    },
    {
      "id": "m3p2",
      "origem": "Professor • Saggioro Cap. 4 (Sistema Dissipativo)",
      "enunciado": "Uma esfera de $2{,}0\\,\\text{kg}$ é abandonada do repouso no alto de um tobogã de $h = 5{,}0\\,\\text{m}$ e chega à base com $v = 8{,}0\\,\\text{m/s}$ ($g = 10\\,\\text{m/s}^2$). Determine a energia mecânica dissipada e o rendimento mecânico do tobogã.",
      "gab": "$E_{\\text{térm}} = 36\\,\\text{J}$ • $\\eta = 64\\%$",
      "res": "$E_{m,i} = 2\\times 10\\times 5 = 100\\,\\text{J}$. $E_{m,f} = \\frac{1}{2}\\cdot 2\\cdot 64 = 64\\,\\text{J}$. Logo $E_{\\text{térm}} = 36\\,\\text{J}$ e $\\eta = 64/100 = 64\\%$."
    },
    {
      "id": "m3p3",
      "origem": "Professor • Mola + Rampa (Saggioro Cap. 4)",
      "enunciado": "Uma mola horizontal ($k = 800\\,\\text{N/m}$) comprimida em $x = 0{,}50\\,\\text{m}$ lança um bloco de $2{,}0\\,\\text{kg}$ sem atrito para uma rampa inclinada ($g = 10\\,\\text{m/s}^2$). Qual é a altura máxima $h_{\\max}$ alcançada pelo bloco?",
      "gab": "$5{,}0\\,\\text{m}$",
      "res": "$E_{p,el} = \\frac{1}{2}\\cdot 800\\cdot 0{,}25 = 100\\,\\text{J}$. Como $E_{p,el} = mgh_{\\max}$: $h_{\\max} = 100 / (2\\times 10) = 5{,}0\\,\\text{m}$."
    },
    {
      "id": "m3p4",
      "origem": "Professor • Pêndulo Simples (Maceti Aula 3)",
      "enunciado": "Um pêndulo simples de comprimento $L = 2{,}0\\,\\text{m}$ é solto do repouso a $\\theta_0 = 60^\\circ$ ($\\cos 60^\\circ = 0{,}5$, $g = 10\\,\\text{m/s}^2$). Desprezando o ar, determine a velocidade máxima na passagem pela vertical.",
      "gab": "$\\approx 4{,}47\\,\\text{m/s}$ ($2\\sqrt{5}$)",
      "res": "$h_0 = L(1 - \\cos 60^\\circ) = 2{,}0\\times 0{,}5 = 1{,}0\\,\\text{m}$. Logo $v_{\\max} = \\sqrt{2gh_0} = \\sqrt{20} \\approx 4{,}47\\,\\text{m/s}$."
    },
    {
      "id": "m3p5",
      "origem": "Professor • Crise Energética (Maceti Aula 3)",
      "enunciado": "Uma indústria substituiu $200$ lâmpadas antigas de $60\\,\\text{W}$ por lâmpadas LED de $10\\,\\text{W}$ que operam $10\\,\\text{h/dia}$, $25$ dias/mês. Calcule a economia mensal de energia em $\\text{kWh}$ e em $\\text{R\\$}$ (tarifa $\\text{R\\$}\\,0{,}80/\\text{kWh}$).",
      "gab": "$2.500\\,\\text{kWh/mês}$ • $\\text{R\\$}\\,2.000{,}00/\\text{mês}$",
      "res": "Economia de potência $= 200\\times(60 - 10) = 10.000\\,\\text{W} = 10\\,\\text{kW}$. Horas/mês $= 250\\,\\text{h}$. Economia $= 10\\times 250 = 2.500\\,\\text{kWh} \\implies \\text{R\\$}\\,2.000{,}00$/mês!"
    }
  ],
  "aluno": [
    {
      "id": "m3a1",
      "origem": "Aluno • Saggioro Cap. 4 (Queda Ideal)",
      "enunciado": "Um objeto de $3{,}0\\,\\text{kg}$ cai do repouso de $h = 15\\,\\text{m}$ sem resistência do ar ($g = 10\\,\\text{m/s}^2$). Qual é sua energia cinética ao passar por $h = 5{,}0\\,\\text{m}$?",
      "gab": "R.: $300\\,\\text{J}$",
      "res": "$E_m = 3\\times 10\\times 15 = 450\\,\\text{J}$. Em $5\\,\\text{m}$, $E_{pg} = 150\\,\\text{J} \\implies E_c = 450 - 150 = 300\\,\\text{J}$."
    },
    {
      "id": "m3a2",
      "origem": "Aluno • Saggioro Cap. 4 (Rampa com Atrito)",
      "enunciado": "Um bloco de $5{,}0\\,\\text{kg}$ com velocidade inicial $10\\,\\text{m/s}$ desliza sobre um piso horizontal áspero ($\\mu_c = 0{,}25$, $g = 10\\,\\text{m/s}^2$). Que distância ele percorre até parar?",
      "gab": "R.: $20\\,\\text{m}$",
      "res": "$E_{c,0} = \\mu_c mgd \\implies \\frac{1}{2}v_0^2 = \\mu_c gd \\implies d = 50 / 2{,}5 = 20\\,\\text{m}$."
    },
    {
      "id": "m3a3",
      "origem": "Aluno • Canhão de Mola",
      "enunciado": "Um lançador vertical com mola ($k = 500\\,\\text{N/m}$) comprimida em $20\\,\\text{cm}$ dispara uma bolinha de $0{,}20\\,\\text{kg}$ ($g = 10\\,\\text{m/s}^2$). Desprezando perdas, qual altura máxima ela atinge?",
      "gab": "R.: $5{,}0\\,\\text{m}$",
      "res": "$E_{p,el} = \\frac{1}{2}\\cdot 500\\cdot 0{,}04 = 10\\,\\text{J}$. Igualando a $mgh$: $h = 10 / (0{,}20\\times 10) = 5{,}0\\,\\text{m}$."
    },
    {
      "id": "m3a4",
      "origem": "Aluno • Montanha-Russa Real",
      "enunciado": "Um carrinho desce de $h_0 = 25\\,\\text{m}$ e, por causa do atrito, consegue subir apenas até $h_f = 18\\,\\text{m}$ na colina seguinte ($m = 100\\,\\text{kg}$, $g = 10\\,\\text{m/s}^2$). Qual foi a energia dissipada?",
      "gab": "R.: $7.000\\,\\text{J}$ ($7\\,\\text{kJ}$)",
      "res": "$E_{\\text{térm}} = mg(h_0 - h_f) = 100\\times 10\\times 7 = 7.000\\,\\text{J}$."
    },
    {
      "id": "m3a5",
      "origem": "Aluno • Pêndulo",
      "enunciado": "Um pêndulo é solto de uma altura $h_0 = 0{,}45\\,\\text{m}$ acima do seu ponto mais baixo ($g = 10\\,\\text{m/s}^2$). Qual é a sua rapidez no fundo?",
      "gab": "R.: $3{,}0\\,\\text{m/s}$",
      "res": "$v = \\sqrt{2gh_0} = \\sqrt{2\\times 10\\times 0{,}45} = \\sqrt{9} = 3{,}0\\,\\text{m/s}$."
    },
    {
      "id": "m3a6",
      "origem": "Aluno • Maceti Aula 3 (Renováveis)",
      "enunciado": "Explique por que um sistema de freio regenerativo em um ônibus elétrico melhora a eficiência energética global em comparação aos freios convencionais.",
      "gab": "R.: Recupera $E_c$ em energia elétrica (bateria)",
      "res": "Enquanto o freio a disco dissipa $E_c$ como calor irreversível ($W_{\\text{at}} < 0$), o freio regenerativo converte parte de $E_c$ em energia elétrica via gerador, recarregando as baterias."
    }
  ],
  "situacoesProblema": [
    {
      "id": "m3sp1",
      "tag": "SP1 • Armazenamento em Grande Escala",
      "titulo": "Usina Hidrelétrica Reversível (Bateria Gravitacional)",
      "bloom": "Análise & Sustentabilidade (ODS 7)",
      "texto": "Para armazenar o excesso de geração solar durante o dia, uma concessionária planeja bombear $10^6\\,\\text{kg}$ de água ($1.000\\,\\text{m}^3$) para um reservatório situado $180\\,\\text{m}$ acima da turbina ($g = 10\\,\\text{m/s}^2$). Se o bombeamento tem rendimento $\\eta_1 = 80\\%$ e a turbinação posterior tem rendimento $\\eta_2 = 85\\%$, quanta energia elétrica (em $\\text{kWh}$) precisa ser gasta para encher o tanque e quanta retorna à rede no período noturno?",
      "parecer": "<strong>Energia potencial armazenada:</strong> $E_{pg} = mgh = 10^6\\times 10\\times 180 = 1{,}8\\times 10^9\\,\\text{J} = \\mathbf{500\\,\\text{kWh}}$.<br><strong>Consumo no bombeamento:</strong> $E_{\\text{in}} = 500 / 0{,}80 = \\mathbf{625\\,\\text{kWh}}$.<br><strong>Retorno na geração:</strong> $E_{\\text{out}} = 500 \\times 0{,}85 = \\mathbf{425\\,\\text{kWh}}$.<br><strong>Eficiência ciclo completo:</strong> $\\eta_{\\text{ciclo}} = 0{,}80\\times 0{,}85 = \\mathbf{68\\%}$ (perda de $200\\,\\text{kWh}$ em calor/atrito hidráulico!).",
      "diagrama": "<svg viewBox=\"0 0 400 120\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Montanha-russa e conservação da energia\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0F766E);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#CCFBF1);stroke:var(--primary,#0F766E);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0F766E);font:800 11.5px ui-monospace,monospace;}</style><path d=\"M 35 28 C 95 28 115 96 155 96 C 195 96 225 54 275 54 C 315 54 330 96 360 96\" class=\"d-pri\"/><line x1=\"25\" y1=\"96\" x2=\"375\" y2=\"96\" class=\"d-axis\"/><circle cx=\"52\" cy=\"29.94\" r=\"6\" fill=\"var(--amber,#D97706)\"/><text x=\"52\" y=\"18\" text-anchor=\"middle\" class=\"d-sub\">E_m = mgh</text><circle cx=\"155\" cy=\"96\" r=\"6\" fill=\"var(--green,#15803D)\"/><text x=\"155\" y=\"114\" text-anchor=\"middle\" class=\"d-sub\">v = √(2gh)</text><text x=\"290\" y=\"34\" text-anchor=\"middle\" class=\"d-ptxt\">E_mi = E_mf + |W_at|</text></svg>"
    },
    {
      "id": "m3sp2",
      "tag": "SP2 • Segurança em Parques de Diversão",
      "titulo": "Altura Mínima no Looping e Perdas por Atrito",
      "bloom": "Projeto & Avaliação Crítica",
      "texto": "Em uma montanha-russa com looping circular de raio $R = 8{,}0\\,\\text{m}$ (diâmetro $2R = 16\\,\\text{m}$), a velocidade mínima teórica no topo do looping para não perder contato é $v_{\\min} = \\sqrt{gR}$. Desprezando o atrito, qual é a altura mínima de partida $h_{\\min}$? Na prática, por que os engenheiros constroem a torre inicial bem mais alta que $2{,}5R$?",
      "parecer": "<strong>Caso ideal (conservativo):</strong> $mgh_{\\min} = mg(2R) + \\frac{1}{2}m(gR) \\implies h_{\\min} = \\frac{5}{2}R = 2{,}5\\times 8{,}0 = \\mathbf{20\\,\\text{m}}$.<br><strong>Na engenharia real:</strong> existem perdas contínuas por atrito nos trilhos e arrasto aerodinâmico ($E_{\\text{térm}} > 0$), além da necessidade de margem de segurança para passageiros com diferentes massas — por isso $h_0$ é projetada significativamente acima de $20\\,\\text{m}$!",
      "diagrama": "<svg viewBox=\"0 0 380 110\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Sistema conservativo vs dissipativo\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0F766E);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#CCFBF1);stroke:var(--primary,#0F766E);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0F766E);font:800 11.5px ui-monospace,monospace;}</style><rect x=\"24\" y=\"24\" width=\"158\" height=\"62\" rx=\"8\" class=\"d-box\"/><text x=\"103\" y=\"48\" text-anchor=\"middle\" class=\"d-ptxt\">Conservativo</text><text x=\"103\" y=\"68\" text-anchor=\"middle\" class=\"d-sub\">E_m = constante</text><rect x=\"198\" y=\"24\" width=\"158\" height=\"62\" rx=\"8\" class=\"d-card\"/><text x=\"277\" y=\"48\" text-anchor=\"middle\" class=\"d-txt\">Dissipativo</text><text x=\"277\" y=\"68\" text-anchor=\"middle\" class=\"d-sub\">E_mf = E_mi − |W_at|</text></svg>"
    }
  ],
  "banco": [
    {
      "id": "m3b1",
      "nivel": "basico",
      "q": "Em um sistema conservativo sem atrito, a energia mecânica total:",
      "alternativas": [
        "Permanece constante",
        "Sempre diminui",
        "Sempre aumenta",
        "Zera"
      ],
      "correta": 0,
      "gab": "Permanece constante",
      "res": "Não há trabalho de forças dissipativas ($W_{\\text{nc}} = 0$), logo $E_{m,f} = E_{m,i}$."
    },
    {
      "id": "m3b2",
      "nivel": "basico",
      "q": "Qual é a energia mecânica de um corpo de $2\\,\\text{kg}$ a $h = 5\\,\\text{m}$ com $v = 4\\,\\text{m/s}$ ($g=10$)?",
      "alternativas": [
        "$116\\,\\text{J}$",
        "$16\\,\\text{J}$",
        "$100\\,\\text{J}$",
        "$58\\,\\text{J}$"
      ],
      "correta": 0,
      "gab": "$116\\,\\text{J}$",
      "res": "$E_m = 2\\cdot 10\\cdot 5 + \\frac{1}{2}\\cdot 2\\cdot 16 = 100 + 16 = 116\\,\\text{J}$."
    },
    {
      "id": "m3b3",
      "nivel": "basico",
      "q": "Uma esfera cai do repouso de $h = 20\\,\\text{m}$ sem ar ($g = 10\\,\\text{m/s}^2$). Com que velocidade atinge o solo?",
      "alternativas": [
        "$20\\,\\text{m/s}$",
        "$10\\,\\text{m/s}$",
        "$14{,}1\\,\\text{m/s}$",
        "$40\\,\\text{m/s}$"
      ],
      "correta": 0,
      "gab": "$20\\,\\text{m/s}$",
      "res": "$v = \\sqrt{2gh} = \\sqrt{400} = 20\\,\\text{m/s}$."
    },
    {
      "id": "m3b4",
      "nivel": "basico",
      "q": "Um exemplo clássico de força <strong>dissipativa</strong> é:",
      "alternativas": [
        "Força peso",
        "Força elástica",
        "Força gravitacional",
        "Força de atrito cinético (ou arrasto do ar)"
      ],
      "correta": 3,
      "gab": "Força de atrito cinético (ou arrasto do ar)",
      "res": "Transforma energia mecânica em calor, dependendo da trajetória."
    },
    {
      "id": "m3b5",
      "nivel": "basico",
      "q": "Um exemplo clássico de força <strong>conservativa</strong> é:",
      "alternativas": [
        "Atrito cinético",
        "Força peso (ou força elástica)",
        "Resistência viscosa",
        "Arrasto do ar"
      ],
      "correta": 1,
      "gab": "Força peso (ou força elástica)",
      "res": "O trabalho depende apenas das posições inicial e final."
    },
    {
      "id": "m3b6",
      "nivel": "basico",
      "q": "Em um sistema com atrito, se $E_{m,i} = 100\\,\\text{J}$ e $E_{m,f} = 72\\,\\text{J}$, quanto vale o trabalho do atrito?",
      "alternativas": [
        "$-72\\,\\text{J}$",
        "$-28\\,\\text{J}$",
        "$-172\\,\\text{J}$",
        "$+28\\,\\text{J}$"
      ],
      "correta": 1,
      "gab": "$-28\\,\\text{J}$",
      "res": "$W_{\\text{at}} = E_{m,f} - E_{m,i} = 72 - 100 = -28\\,\\text{J}$."
    },
    {
      "id": "m3b7",
      "nivel": "basico",
      "q": "No ponto mais alto de um pêndulo simples (extremo da oscilação), qual energia é nula?",
      "alternativas": [
        "Energia potencial ($E_p = 0$)",
        "Energia cinética ($E_c = 0$)",
        "Aceleração tangencial",
        "Energia mecânica ($E_m = 0$)"
      ],
      "correta": 1,
      "gab": "Energia cinética ($E_c = 0$)",
      "res": "O corpo para instantaneamente para inverter o sentido ($v = 0$)."
    },
    {
      "id": "m3b8",
      "nivel": "basico",
      "q": "Em uma pista sem atrito, um bloco de $1\\,\\text{kg}$ e outro de $5\\,\\text{kg}$ soltos da mesma altura chegam à base com velocidades:",
      "alternativas": [
        "Iguais",
        "Impossível saber",
        "O de $1\\,\\text{kg}$ é mais rápido",
        "O de $10\\,\\text{kg}$ é 10× mais rápido"
      ],
      "correta": 0,
      "gab": "Iguais",
      "res": "Em $v = \\sqrt{2gh}$, a massa cancela!"
    },
    {
      "id": "m3b9",
      "nivel": "basico",
      "q": "Aproximadamente qual percentual da matriz <em>elétrica</em> brasileira provém de fontes renováveis?",
      "alternativas": [
        "Cerca de $100\\%$",
        "Cerca de $85\\%$ a $89\\%$",
        "Cerca de $50\\%$",
        "Cerca de $20\\%$"
      ],
      "correta": 1,
      "gab": "Cerca de $85\\%$ a $89\\%$",
      "res": "Liderada por hidrelétrica, eólica, solar e biomassa."
    },
    {
      "id": "m3b10",
      "nivel": "basico",
      "q": "Qual é o rendimento aproximado de um motor elétrico moderno comparado ao de combustão interna?",
      "gab": "Elétrico (~88%) $\\gg$ Combustão (~30%)",
      "res": "Motores a combustão perdem a maior parte da energia química em calor."
    },
    {
      "id": "m3b11",
      "nivel": "basico",
      "q": "Em uma queda de paraquedas com velocidade constante, a energia mecânica do paraquedista:",
      "gab": "Diminui (vira calor no ar)",
      "res": "$E_c$ fica constante enquanto $E_{pg}$ cai continuamente."
    },
    {
      "id": "m3b12",
      "nivel": "intermediario",
      "q": "Um pêndulo de $L = 1{,}6\\,\\text{m}$ é solto de $\\theta_0 = 60^\\circ$ ($\\cos 60^\\circ = 0{,}5$, $g=10$). Qual é $v_{\\max}$ na base?",
      "gab": "$4{,}0\\,\\text{m/s}$",
      "res": "$h_0 = 1{,}6\\times 0{,}5 = 0{,}80\\,\\text{m} \\implies v = \\sqrt{2\\cdot 10\\cdot 0{,}80} = \\sqrt{16} = 4{,}0\\,\\text{m/s}$."
    },
    {
      "id": "m3b13",
      "nivel": "intermediario",
      "q": "Uma mola ($k = 200\\,\\text{N/m}$) comprimida em $0{,}30\\,\\text{m}$ lança horizontalmente um bloco de $0{,}50\\,\\text{kg}$ sem atrito. Qual é a velocidade de saída?",
      "gab": "$6{,}0\\,\\text{m/s}$",
      "res": "$E_{p,el} = 9\\,\\text{J} = \\frac{1}{2}\\cdot 0{,}50\\cdot v^2 \\implies v = \\sqrt{36} = 6{,}0\\,\\text{m/s}$."
    },
    {
      "id": "m3b14",
      "nivel": "intermediario",
      "q": "Um skatista de $60\\,\\text{kg}$ parte do repouso a $h=4{,}0\\,\\text{m}$ e chega à base a $7{,}0\\,\\text{m/s}$ ($g=10$). Quanta energia foi dissipada?",
      "gab": "$930\\,\\text{J}$",
      "res": "$E_{m,i} = 2.400\\,\\text{J}$, $E_{c,f} = 30\\times 49 = 1.470\\,\\text{J} \\implies E_{\\text{térm}} = 930\\,\\text{J}$."
    },
    {
      "id": "m3b15",
      "nivel": "intermediario",
      "q": "Um carrinho desliza sobre pista horizontal a $8{,}0\\,\\text{m/s}$ com $\\mu_c = 0{,}40$ ($g=10$). Qual distância percorre até parar?",
      "gab": "$8{,}0\\,\\text{m}$",
      "res": "$d = v_0^2/(2\\mu_c g) = 64/8 = 8{,}0\\,\\text{m}$."
    },
    {
      "id": "m3b16",
      "nivel": "intermediario",
      "q": "Uma pedra lançada verticalmente para cima atinge $h_{\\max} = 20\\,\\text{m}$ sem ar ($g=10$). A que altura sua velocidade vale metade da inicial?",
      "gab": "$15\\,\\text{m}$",
      "res": "Metade da velocidade $\\implies \\frac{1}{4}$ de $E_c \\implies \\frac{3}{4}$ de $E_{pg} = 15\\,\\text{m}$."
    },
    {
      "id": "m3b17",
      "nivel": "intermediario",
      "q": "Um bloco cai sem atrito de $h = 5\\,\\text{m}$ e para em uma mola ($k = 1.000\\,\\text{N/m}$, $m = 2\\,\\text{kg}$, $g=10$, desprezando compressão em $h$). Qual é a compressão $x$?",
      "gab": "$\\approx 0{,}45\\,\\text{m}$",
      "res": "$mgh = 100\\,\\text{J} = \\frac{1}{2}\\cdot 1000\\cdot x^2 \\implies x^2 = 0{,}20 \\implies x \\approx 0{,}447\\,\\text{m}$."
    },
    {
      "id": "m3b18",
      "nivel": "desafiador",
      "q": "Qual é a altura mínima $h_{\\min}$ para um bloco completar sem atrito um looping vertical de raio $R = 6{,}0\\,\\text{m}$ partindo do repouso?",
      "gab": "$15\\,\\text{m}$ ($2{,}5R$)",
      "res": "$h_{\\min} = \\frac{5}{2}R = 2{,}5\\times 6 = 15\\,\\text{m}$."
    },
    {
      "id": "m3b19",
      "nivel": "desafiador",
      "q": "Uma mola ($k = 800\\,\\text{N/m}$) comprimida em $0{,}40\\,\\text{m}$ lança um bloco de $2\\,\\text{kg}$ para uma rampa de $45^\\circ$ com $\\mu_c = 0{,}20$ ($g=10$). Determine $h_{\\max}$.",
      "gab": "$\\approx 2{,}67\\,\\text{m}$",
      "res": "$E_{p,el} = 64\\,\\text{J}$. $h_{\\max} = \\frac{64}{2\\cdot 10\\cdot(1 + 0{,}20\\cot 45^\\circ)} = \\frac{64}{24} \\approx 2{,}67\\,\\text{m}$."
    },
    {
      "id": "m3b20",
      "nivel": "desafiador",
      "q": "Um bloco de $2\\,\\text{kg}$ desce do repouso uma rampa de $5\\,\\text{m}$ de comprimento e $30^\\circ$, continuando em piso horizontal com $\\mu_c = 0{,}25$ em todo o trajeto ($g=10$, $\\cos 30^\\circ \\approx 0{,}87$). Que distância percorre no piso horizontal?",
      "gab": "$5{,}65\\,\\text{m}$",
      "res": "$h = 2{,}5\\,\\text{m} \\implies E_{pg} = 50\\,\\text{J}$. Na rampa: $|W_{\\text{at,r}}| = 0{,}25\\cdot 20\\cdot 0{,}87\\cdot 5 = 21{,}75\\,\\text{J}$. Restam $28{,}25\\,\\text{J}$. No piso: $d = 28{,}25/(0{,}25\\cdot 20) = 5{,}65\\,\\text{m}$."
    },
    {
      "id": "m3b21",
      "nivel": "desafiador",
      "q": "Uma usina reversível bombeia água ($\\eta_1 = 75\\%$) e depois gera eletricidade ($\\eta_2 = 80\\%$). Se $1.000\\,\\text{MWh}$ de eletricidade são gastos no bombeamento, quantos MWh retornam à rede?",
      "gab": "$600\\,\\text{MWh}$",
      "res": "$\\eta_{\\text{ciclo}} = 0{,}75\\times 0{,}80 = 0{,}60 \\implies E_{\\text{out}} = 600\\,\\text{MWh}$."
    },
    {
      "id": "m3n1",
      "nivel": "basico",
      "q": "Um bloco cai sem ar de $h=5\\,\\text{m}$ ($g=10$). Qual sua velocidade ao chegar ao solo?",
      "alternativas": [
        "$20\\,\\text{m/s}$",
        "$10\\,\\text{m/s}$",
        "$5\\,\\text{m/s}$",
        "$50\\,\\text{m/s}$"
      ],
      "correta": 1,
      "gab": "$10\\,\\text{m/s}$",
      "res": "$v=\\sqrt{2gh}=\\sqrt{100}=10\\,\\text{m/s}$."
    },
    {
      "id": "m3n2",
      "nivel": "basico",
      "q": "Qual a energia mecânica de $3\\,\\text{kg}$ parado a $10\\,\\text{m}$ ($g=10$)?",
      "alternativas": [
        "$300\\,\\text{J}$",
        "$30\\,\\text{J}$",
        "$150\\,\\text{J}$",
        "$0\\,\\text{J}$"
      ],
      "correta": 0,
      "gab": "$300\\,\\text{J}$",
      "res": "$E_m=mgh=300\\,\\text{J}$."
    },
    {
      "id": "m3n3",
      "nivel": "basico",
      "q": "Num sistema conservativo, se $K$ aumenta em $40\\,\\text{J}$, a energia potencial $U$:",
      "alternativas": [
        "Zera",
        "Aumenta $40\\,\\text{J}$",
        "Não muda",
        "Diminui $40\\,\\text{J}$"
      ],
      "correta": 3,
      "gab": "Diminui $40\\,\\text{J}$",
      "res": "$\\Delta K + \\Delta U = 0$."
    },
    {
      "id": "m3n4",
      "nivel": "basico",
      "q": "Se $E_{m,i}=200\\,\\text{J}$ e $E_{m,f}=140\\,\\text{J}$, qual a energia dissipada?",
      "alternativas": [
        "$140\\,\\text{J}$",
        "$60\\,\\text{J}$",
        "$0\\,\\text{J}$",
        "$340\\,\\text{J}$"
      ],
      "correta": 1,
      "gab": "$60\\,\\text{J}$",
      "res": "$200-140=60\\,\\text{J}$."
    },
    {
      "id": "m3n5",
      "nivel": "basico",
      "q": "Qual força transforma energia mecânica em energia térmica?",
      "alternativas": [
        "Gravitacional",
        "Atrito cinético",
        "Peso",
        "Elástica ideal"
      ],
      "correta": 1,
      "gab": "Atrito cinético",
      "res": "Força dissipativa."
    },
    {
      "id": "m3n6",
      "nivel": "basico",
      "q": "Num pêndulo ideal, a energia cinética é máxima:",
      "alternativas": [
        "No ponto mais baixo",
        "É constante",
        "Nos extremos",
        "A meia altura"
      ],
      "correta": 0,
      "gab": "No ponto mais baixo",
      "res": "Onde $U$ é mínima."
    },
    {
      "id": "m3n7",
      "nivel": "basico",
      "q": "No ponto mais baixo de um pêndulo ideal solto de $h=0{,}8\\,\\text{m}$ ($g=10$), qual $v$?",
      "alternativas": [
        "$4\\,\\text{m/s}$",
        "$2\\,\\text{m/s}$",
        "$16\\,\\text{m/s}$",
        "$8\\,\\text{m/s}$"
      ],
      "correta": 0,
      "gab": "$4\\,\\text{m/s}$",
      "res": "$v=\\sqrt{16}=4\\,\\text{m/s}$."
    },
    {
      "id": "m3n8",
      "nivel": "basico",
      "q": "Uma bola lançada verticalmente atinge $h_{\\max}$ quando:",
      "alternativas": [
        "$K = 0$ e $U = E_m$",
        "$K = E_m$",
        "$K = U$",
        "$U = 0$"
      ],
      "correta": 0,
      "gab": "$K = 0$ e $U = E_m$",
      "res": "Toda energia cinética virou potencial."
    },
    {
      "id": "m3n9",
      "nivel": "basico",
      "q": "Sem atrito, a velocidade final na base de uma rampa depende da massa?",
      "alternativas": [
        "Sim, proporcional a $m^2$",
        "Sim, proporcional a $m$",
        "Depende do raio",
        "Não"
      ],
      "correta": 3,
      "gab": "Não",
      "res": "$mgh=\\frac{1}{2}mv^2$ cancela $m$."
    },
    {
      "id": "m3n10",
      "nivel": "basico",
      "q": "O rendimento típico de um motor a combustão interna gira em torno de:",
      "alternativas": [
        "$99\\%$",
        "$5\\%$",
        "$85\\%$ a $95\\%$",
        "$25\\%$ a $35\\%$"
      ],
      "correta": 3,
      "gab": "$25\\%$ a $35\\%$",
      "res": "Grande parte perde-se como calor."
    },
    {
      "id": "m3n11",
      "nivel": "basico",
      "q": "A maior parcela renovável da matriz elétrica brasileira é:",
      "alternativas": [
        "Nuclear",
        "Carvão",
        "Hidrelétrica",
        "Geotérmica"
      ],
      "correta": 2,
      "gab": "Hidrelétrica",
      "res": "Lidera a geração elétrica no país."
    },
    {
      "id": "m3n12",
      "nivel": "basico",
      "q": "Numa pista lisa, se um carrinho solto de $h_A=10\\,\\text{m}$ sobe até $h_B=10\\,\\text{m}$, sua velocidade em B é:",
      "alternativas": [
        "$10\\,\\text{m/s}$",
        "$5\\,\\text{m/s}$",
        "$14\\,\\text{m/s}$",
        "$0\\,\\text{m/s}$"
      ],
      "correta": 3,
      "gab": "$0\\,\\text{m/s}$",
      "res": "Mesma altura implica mesma $U$ e $K=0$."
    },
    {
      "id": "m3n13",
      "nivel": "basico",
      "q": "Qual a unidade de energia térmica dissipada?",
      "alternativas": [
        "m/s",
        "newton ($\\text{N}$)",
        "joule ($\\text{J}$)",
        "watt ($\\text{W}$)"
      ],
      "correta": 2,
      "gab": "joule ($\\text{J}$)",
      "res": "Toda energia usa $\\text{J}$ no SI."
    },
    {
      "id": "m3n14",
      "nivel": "intermediario",
      "q": "Um bloco de $2\\,\\text{kg}$ cai de $h=10\\,\\text{m}$ e chega ao solo a $12\\,\\text{m/s}$ ($g=10$). Quanta energia foi dissipada?",
      "alternativas": [
        "$56\\,\\text{J}$",
        "$0\\,\\text{J}$",
        "$200\\,\\text{J}$",
        "$144\\,\\text{J}$"
      ],
      "correta": 0,
      "gab": "$56\\,\\text{J}$",
      "res": "$E_i=200$; $K_f=\\frac{1}{2}(2)(144)=144$; perda $=56\\,\\text{J}$."
    },
    {
      "id": "m3n15",
      "nivel": "intermediario",
      "q": "Um carrinho de $4\\,\\text{kg}$ a $10\\,\\text{m/s}$ comprime uma mola de $k=100\\,\\text{N/m}$ sem atrito. Qual a compressão máxima?",
      "alternativas": [
        "$1\\,\\text{m}$",
        "$2\\,\\text{m}$",
        "$4\\,\\text{m}$",
        "$0{,}5\\,\\text{m}$"
      ],
      "correta": 1,
      "gab": "$2\\,\\text{m}$",
      "res": "$\\frac{1}{2}(4)(100)=200=50x^2 \\implies x=2\\,\\text{m}$."
    },
    {
      "id": "m3n16",
      "nivel": "intermediario",
      "q": "Na montanha-russa ($R=5\\,\\text{m}$), qual a altura mínima $h$ para completar um looping vertical sem perder contato?",
      "alternativas": [
        "$15\\,\\text{m}$",
        "$12{,}5\\,\\text{m}$",
        "$10\\,\\text{m}$",
        "$5\\,\\text{m}$"
      ],
      "correta": 1,
      "gab": "$12{,}5\\,\\text{m}$",
      "res": "$h_{\\min} = \\frac{5}{2}R = 2{,}5(5) = 12{,}5\\,\\text{m}$."
    },
    {
      "id": "m3n17",
      "nivel": "intermediario",
      "q": "Um bloco de $5\\,\\text{kg}$ parte do repouso a $h=4\\,\\text{m}$ e para após $8\\,\\text{m}$ na base rugosa ($g=10$). Qual $f_c$?",
      "alternativas": [
        "$10\\,\\text{N}$",
        "$50\\,\\text{N}$",
        "$20\\,\\text{N}$",
        "$25\\,\\text{N}$"
      ],
      "correta": 3,
      "gab": "$25\\,\\text{N}$",
      "res": "$f_c\\cdot 8 = 200 \\implies f_c=25\\,\\text{N}$."
    },
    {
      "id": "m3n18",
      "nivel": "intermediario",
      "q": "Num sistema com $\\eta = 80\\%$, para obter $400\\,\\text{J}$ úteis é preciso fornecer:",
      "alternativas": [
        "$320\\,\\text{J}$",
        "$480\\,\\text{J}$",
        "$500\\,\\text{J}$",
        "$600\\,\\text{J}$"
      ],
      "correta": 2,
      "gab": "$500\\,\\text{J}$",
      "res": "$400/0{,}8=500\\,\\text{J}$."
    },
    {
      "id": "m3n19",
      "nivel": "intermediario",
      "q": "Uma bola cai de $10\\,\\text{m}$ e perde $20\\%$ da energia no choque. Qual a nova altura?",
      "alternativas": [
        "$8\\,\\text{m}$",
        "$5\\,\\text{m}$",
        "$9\\,\\text{m}$",
        "$6\\,\\text{m}$"
      ],
      "correta": 0,
      "gab": "$8\\,\\text{m}$",
      "res": "$80\\%$ de $10\\,\\text{m} = 8\\,\\text{m}$."
    },
    {
      "id": "m3n20",
      "nivel": "intermediario",
      "q": "Um bloco desce rampa lisa de $h=1{,}8\\,\\text{m}$ ($g=10$). Sua velocidade na base é:",
      "alternativas": [
        "$3\\,\\text{m/s}$",
        "$6\\,\\text{m/s}$",
        "$9\\,\\text{m/s}$",
        "$12\\,\\text{m/s}$"
      ],
      "correta": 1,
      "gab": "$6\\,\\text{m/s}$",
      "res": "$\\sqrt{2(10)(1{,}8)}=\\sqrt{36}=6\\,\\text{m/s}$."
    },
    {
      "id": "m3n21",
      "nivel": "desafiador",
      "q": "Um bloco de $1\\,\\text{kg}$ comprimindo mola ($k=200\\,\\text{N/m}$, $x=0{,}5\\,\\text{m}$) sobe rampa com atrito ($|W_{\\text{at}}|=5\\,\\text{J}$, $g=10$). Qual a altura máxima?",
      "alternativas": [
        "$2{,}0\\,\\text{m}$",
        "$3{,}0\\,\\text{m}$",
        "$2{,}5\\,\\text{m}$",
        "$1{,}5\\,\\text{m}$"
      ],
      "correta": 0,
      "gab": "$2{,}0\\,\\text{m}$",
      "res": "$E_{el}=0{,}5(200)(0{,}25)=25\\,\\text{J}$; $mgh=25-5=20 \\implies h=2{,}0\\,\\text{m}$."
    }
  ]
};
})();
