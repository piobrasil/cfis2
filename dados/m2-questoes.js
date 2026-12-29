/* =========================================================================
   CFIS II — Módulo M2 • Energia Cinética, Peso, Elástica & Transformações
   Questões baseadas em SAGGIORO (Cap. 3) e MACETI / BAE165 (Aula 2)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.M2_QUESTOES = {
  "professor": [
    {
      "id": "m2p1",
      "origem": "Professor • Saggioro Cap. 3 (TEC)",
      "enunciado": "Um automóvel de $1.000\\,\\text{kg}$ trafega a $72\\,\\text{km/h}$ ($20\\,\\text{m/s}$) e freia em linha reta horizontal até parar em $50\\,\\text{m}$. Usando o TEC, determine: (a) a variação de energia cinética; (b) a força resultante média de frenagem.",
      "gab": "(a) $-2{,}0\\times 10^5\\,\\text{J}$ • (b) $-4.000\\,\\text{N}$",
      "res": "$E_{c,0} = \\frac{1}{2}\\cdot 1000\\cdot 20^2 = 200.000\\,\\text{J}$. Como $v_f = 0$, $W_R = \\Delta E_c = -200.000\\,\\text{J}$. Logo $F_R = W_R/d = -200.000/50 = -4.000\\,\\text{N}$.",
      "diagrama": "<svg viewBox=\"0 0 360 110\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Energia potencial gravitacional\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0F766E);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#CCFBF1);stroke:var(--primary,#0F766E);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0F766E);font:800 11.5px ui-monospace,monospace;}</style><line x1=\"30\" y1=\"90\" x2=\"330\" y2=\"90\" class=\"d-axis\"/><circle cx=\"110\" cy=\"30\" r=\"10\" class=\"d-box\"/><line x1=\"110\" y1=\"40\" x2=\"110\" y2=\"90\" class=\"d-amb\" stroke-dasharray=\"4 3\"/><text x=\"90\" y=\"68\" class=\"d-sub\">h</text><text x=\"235\" y=\"56\" text-anchor=\"middle\" class=\"d-ptxt\">U_g = m·g·h</text><text x=\"235\" y=\"76\" text-anchor=\"middle\" class=\"d-sub\">W_peso = −ΔU_g</text></svg>"
    },
    {
      "id": "m2p2",
      "origem": "Professor • Saggioro Cap. 3 (Frenagem Quadrática)",
      "enunciado": "Se o automóvel da questão anterior estivesse a $144\\,\\text{km/h}$ ($40\\,\\text{m/s}$) com a mesma força média de frenagem ($-4.000\\,\\text{N}$), qual seria a nova distância de parada?",
      "gab": "$200\\,\\text{m}$ (4× maior!)",
      "res": "Como $v$ dobrou, $E_{c,0}$ quadruplica para $800.000\\,\\text{J}$. Assim $d = 800.000/4.000 = 200\\,\\text{m}$."
    },
    {
      "id": "m2p3",
      "origem": "Professor • Trabalho do Peso (Saggioro Cap. 3)",
      "enunciado": "Um operário ergue um saco de cimento de $50\\,\\text{kg}$ até um andaime de $6{,}0\\,\\text{m}$ de altura usando uma rampa de $12\\,\\text{m}$ ($g = 10\\,\\text{m/s}^2$). Calcule o trabalho realizado pela força peso durante a subida.",
      "gab": "$-3.000\\,\\text{J}$",
      "res": "O trabalho do peso depende apenas do desnível vertical $h = 6{,}0\\,\\text{m}$ (e não do comprimento da rampa): $W_P = -mgh = -50\\times 10\\times 6{,}0 = -3.000\\,\\text{J}$."
    },
    {
      "id": "m2p4",
      "origem": "Professor • Lei de Hooke (Saggioro Cap. 3)",
      "enunciado": "Uma mola helicoidal ideal de constante $k = 500\\,\\text{N/m}$ é esticada de $x_i = 0{,}10\\,\\text{m}$ até $x_f = 0{,}30\\,\\text{m}$. Determine o trabalho realizado pela <strong>força elástica</strong> nesse intervalo.",
      "gab": "$-20\\,\\text{J}$",
      "res": "$W_{el} = -\\frac{1}{2}k(x_f^2 - x_i^2) = -\\frac{1}{2}\\cdot 500\\cdot(0{,}09 - 0{,}01) = -250\\times 0{,}08 = -20\\,\\text{J}$."
    },
    {
      "id": "m2p5",
      "origem": "Professor • Transformações em Série (Maceti Aula 2)",
      "enunciado": "Uma usina termelétrica converte energia química do combustível em térmica na caldeira ($\\eta_1 = 80\\%$), térmica em mecânica na turbina ($\\eta_2 = 40\\%$) e mecânica em elétrica no gerador ($\\eta_3 = 95\\%$). Qual é o rendimento global da usina e quanta energia elétrica é obtida a partir de $100\\,\\text{MJ}$ de combustível?",
      "gab": "$\\eta = 30{,}4\\%$ • $E_{\\text{el}} = 30{,}4\\,\\text{MJ}$",
      "res": "$\\eta = 0{,}80 \\times 0{,}40 \\times 0{,}95 = 0{,}304 = 30{,}4\\%$. Logo $E_{\\text{el}} = 30{,}4\\,\\text{MJ}$ ($69{,}6\\,\\text{MJ}$ dissipados como calor!)."
    }
  ],
  "aluno": [
    {
      "id": "m2a1",
      "origem": "Aluno • Saggioro Cap. 3 (TEC)",
      "enunciado": "Um corpo de $4{,}0\\,\\text{kg}$ passa de $2{,}0\\,\\text{m/s}$ para $6{,}0\\,\\text{m/s}$. Calcule o trabalho da força resultante.",
      "gab": "R.: $+64\\,\\text{J}$",
      "res": "$W_R = \\frac{1}{2}\\cdot 4\\cdot(6^2 - 2^2) = 2\\cdot(36 - 4) = 64\\,\\text{J}$."
    },
    {
      "id": "m2a2",
      "origem": "Aluno • Saggioro Cap. 3 (Balística)",
      "enunciado": "Um projétil de $20\\,\\text{g}$ atinge um alvo a $300\\,\\text{m/s}$ e penetra $15\\,\\text{cm}$ até parar. Estime a força média de resistência.",
      "gab": "R.: $6.000\\,\\text{N}$",
      "res": "$m = 0{,}02\\,\\text{kg}$, $d = 0{,}15\\,\\text{m}$. $E_{c,0} = \\frac{1}{2}\\cdot 0{,}02\\cdot 90000 = 900\\,\\text{J}$. $F = 900/0{,}15 = 6.000\\,\\text{N}$."
    },
    {
      "id": "m2a3",
      "origem": "Aluno • Saggioro Cap. 3 (Peso em Escada)",
      "enunciado": "Uma estudante de $60\\,\\text{kg}$ desce uma escada de $20$ degraus de $18\\,\\text{cm}$ cada ($g = 10\\,\\text{m/s}^2$). Qual é o trabalho da força peso?",
      "gab": "R.: $+2.160\\,\\text{J}$",
      "res": "$h = 20 \\times 0{,}18 = 3{,}6\\,\\text{m}$. Na descida: $W_P = +mgh = 60\\times 10\\times 3{,}6 = +2.160\\,\\text{J}$."
    },
    {
      "id": "m2a4",
      "origem": "Aluno • Saggioro Cap. 3 (Mola)",
      "enunciado": "Para comprimir uma mola em $10\\,\\text{cm}$, aplica-se uma força máxima de $80\\,\\text{N}$. Determine: (a) a constante $k$; (b) a energia potencial elástica armazenada.",
      "gab": "R.: (a) $800\\,\\text{N/m}$ • (b) $4{,}0\\,\\text{J}$",
      "res": "(a) $k = F/x = 80/0{,}10 = 800\\,\\text{N/m}$. (b) $E_{p,el} = \\frac{1}{2}\\cdot 800\\cdot 0{,}10^2 = 4{,}0\\,\\text{J}$."
    },
    {
      "id": "m2a5",
      "origem": "Aluno • TEC com Atrito",
      "enunciado": "Um bloco de $2{,}0\\,\\text{kg}$ parte do repouso no alto de uma rampa de $h = 5{,}0\\,\\text{m}$ e chega à base com $v = 8{,}0\\,\\text{m/s}$ ($g = 10\\,\\text{m/s}^2$). Calcule o trabalho realizado pela força de atrito.",
      "gab": "R.: $-36\\,\\text{J}$",
      "res": "$W_P + W_{at} = \\Delta E_c \\implies 2\\cdot 10\\cdot 5 + W_{at} = \\frac{1}{2}\\cdot 2\\cdot 64 \\implies 100 + W_{at} = 64 \\implies W_{at} = -36\\,\\text{J}$."
    },
    {
      "id": "m2a6",
      "origem": "Aluno • Maceti Aula 2 (Energia Solar)",
      "enunciado": "Uma residência consome $300\\,\\text{kWh/mês}$. Se um painel fotovoltaico converte radiação solar em energia elétrica com rendimento de $20\\%$, quanta energia solar incidente (em $\\text{kWh}$ e em $\\text{MJ}$) é necessária no mês?",
      "gab": "R.: $1.500\\,\\text{kWh} = 5.400\\,\\text{MJ}$",
      "res": "$E_{\\text{sol}} = 300 / 0{,}20 = 1.500\\,\\text{kWh}$. Como $1\\,\\text{kWh} = 3{,}6\\,\\text{MJ}$, temos $1.500 \\times 3{,}6 = 5.400\\,\\text{MJ}$."
    }
  ],
  "situacoesProblema": [
    {
      "id": "m2sp1",
      "tag": "SP1 • Segurança Viária & Engenharia Automotiva",
      "titulo": "Impacto do Excesso de Velocidade na Distância de Frenagem",
      "bloom": "Aplicação & Tomada de Decisão",
      "texto": "Um veículo de $1.200\\,\\text{kg}$ precisa respeitar o limite urbano de $36\\,\\text{km/h}$ ($10\\,\\text{m/s}$) diante de uma faixa de pedestres. Com pneus novos e asfalto seco, os freios exercem força média constante de $6.000\\,\\text{N}$. Compare a distância mínima de frenagem a $36\\,\\text{km/h}$, a $54\\,\\text{km/h}$ ($15\\,\\text{m/s}$) e a $72\\,\\text{km/h}$ ($20\\,\\text{m/s}$). Se um obstáculo está a $25\\,\\text{m}$, em qual(is) velocidade(s) ocorre colisão?",
      "parecer": "<strong>A $10\\,\\text{m/s}$:</strong> $E_c = 60\\,\\text{kJ} \\implies d = 60.000/6.000 = \\mathbf{10\\,\\text{m}}$ (para com folga!).<br><strong>A $15\\,\\text{m/s}$:</strong> $E_c = 135\\,\\text{kJ} \\implies d = \\mathbf{22{,}5\\,\\text{m}}$ (por pouco não colide!).<br><strong>A $20\\,\\text{m/s}$:</strong> $E_c = 240\\,\\text{kJ} \\implies d = \\mathbf{40\\,\\text{m}}$ (colisão violenta — restam ainda $90\\,\\text{kJ}$ de energia cinética!).<br><strong>Lição de engenharia:</strong> dobrar a velocidade quadruplica a energia a dissipar.",
      "diagrama": "<svg viewBox=\"0 0 400 115\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Teorema Energia Cinética\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0F766E);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#CCFBF1);stroke:var(--primary,#0F766E);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0F766E);font:800 11.5px ui-monospace,monospace;}</style><rect x=\"28\" y=\"34\" width=\"110\" height=\"44\" rx=\"8\" class=\"d-card\"/><text x=\"83\" y=\"60\" text-anchor=\"middle\" class=\"d-txt\">Kᵢ = ½mvᵢ²</text><line x1=\"140\" y1=\"56\" x2=\"255\" y2=\"56\" class=\"d-pri\"/><polygon points=\"255,56 246,51 246,61\" fill=\"var(--primary,#0F766E)\"/><text x=\"198\" y=\"44\" text-anchor=\"middle\" class=\"d-ptxt\">+ W_res</text><rect x=\"260\" y=\"34\" width=\"112\" height=\"44\" rx=\"8\" class=\"d-box\"/><text x=\"316\" y=\"60\" text-anchor=\"middle\" class=\"d-ptxt\">K_f = ½mv_f²</text><text x=\"200\" y=\"102\" text-anchor=\"middle\" class=\"d-sub\">W_res = ΔK = ½mv_f² − ½mvᵢ²</text></svg>"
    },
    {
      "id": "m2sp2",
      "tag": "SP2 • Amortecedores & Absorção de Impacto",
      "titulo": "Dimensionamento de Mola de Segurança para Elevador de Carga",
      "bloom": "Análise & Projeto",
      "texto": "No fundo do poço de um monta-cargas de $400\\,\\text{kg}$ há uma mola de segurança destinada a absorver o impacto caso o elevador atinja o batente a $2{,}0\\,\\text{m/s}$. Se o deslocamento máximo permitido para a mola é $0{,}25\\,\\text{m}$, qual constante elástica mínima $k$ (em $\\text{N/m}$) é necessária? *(Despreze o pequeno desnível adicional $mgx$ nesta estimativa inicial.)*",
      "parecer": "<strong>Energia cinética a absorver:</strong> $E_c = \\frac{1}{2}mv^2 = \\frac{1}{2}\\cdot 400\\cdot 2^2 = \\mathbf{800\\,\\text{J}}$.<br><strong>Igualando à energia elástica:</strong> $\\frac{1}{2}kx^2 = 800 \\implies k = \\frac{2\\times 800}{0{,}25^2} = \\frac{1.600}{0{,}0625} = \\mathbf{25.600\\,\\text{N/m}}$.<br><strong>Verificação de pico de força:</strong> $F_{\\max} = kx = 6.400\\,\\text{N}$ ($1{,}6\\times$ o peso do elevador — desaceleração suave!).",
      "diagrama": "<svg viewBox=\"0 0 380 110\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Energia potencial elástica\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0F766E);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#CCFBF1);stroke:var(--primary,#0F766E);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0F766E);font:800 11.5px ui-monospace,monospace;}</style><rect x=\"25\" y=\"34\" width=\"12\" height=\"46\" fill=\"var(--text-sec,#475569)\" opacity=\"0.5\"/><polyline points=\"37,57 57,42 77,72 97,42 117,72 137,42 157,57\" class=\"d-pri\"/><rect x=\"157\" y=\"40\" width=\"48\" height=\"34\" rx=\"5\" class=\"d-box\"/><text x=\"285\" y=\"54\" text-anchor=\"middle\" class=\"d-ptxt\">E_el = ½kx²</text><text x=\"285\" y=\"74\" text-anchor=\"middle\" class=\"d-sub\">F_el = k·x (linear)</text></svg>"
    }
  ],
  "banco": [
    {
      "id": "m2b1",
      "nivel": "basico",
      "q": "Qual é a energia cinética de um corpo de $6\\,\\text{kg}$ movendo-se a $4\\,\\text{m/s}$?",
      "alternativas": [
        "$96\\,\\text{J}$",
        "$12\\,\\text{J}$",
        "$48\\,\\text{J}$",
        "$24\\,\\text{J}$"
      ],
      "correta": 2,
      "gab": "$48\\,\\text{J}$",
      "res": "$E_c = \\frac{1}{2}\\cdot 6\\cdot 4^2 = 48\\,\\text{J}$."
    },
    {
      "id": "m2b2",
      "nivel": "basico",
      "q": "Uma esfera de $2\\,\\text{kg}$ tem energia cinética de $36\\,\\text{J}$. Qual é o módulo de sua velocidade?",
      "alternativas": [
        "$3\\,\\text{m/s}$",
        "$6\\,\\text{m/s}$",
        "$12\\,\\text{m/s}$",
        "$18\\,\\text{m/s}$"
      ],
      "correta": 1,
      "gab": "$6\\,\\text{m/s}$",
      "res": "$v = \\sqrt{2E_c/m} = \\sqrt{72/2} = 6\\,\\text{m/s}$."
    },
    {
      "id": "m2b3",
      "nivel": "basico",
      "q": "Se a velocidade de uma partícula triplica, sua energia cinética fica multiplicada por:",
      "alternativas": [
        "$6$",
        "$9$",
        "$1{,}5$",
        "$3$"
      ],
      "correta": 1,
      "gab": "$9$",
      "res": "Como $E_c \\propto v^2$, temos $3^2 = 9$."
    },
    {
      "id": "m2b4",
      "nivel": "basico",
      "q": "Um corpo de $3\\,\\text{kg}$ cai verticalmente $8\\,\\text{m}$ ($g = 10\\,\\text{m/s}^2$). Qual é o trabalho da força peso?",
      "alternativas": [
        "$+240\\,\\text{J}$",
        "$-240\\,\\text{J}$",
        "$0\\,\\text{J}$",
        "$+120\\,\\text{J}$"
      ],
      "correta": 0,
      "gab": "$+240\\,\\text{J}$",
      "res": "$W_P = +mgh = 3\\times 10\\times 8 = +240\\,\\text{J}$."
    },
    {
      "id": "m2b5",
      "nivel": "basico",
      "q": "Qual é o trabalho da força peso sobre uma mala de $15\\,\\text{kg}$ erguida $2{,}0\\,\\text{m}$ verticalmente ($g = 10\\,\\text{m/s}^2$)?",
      "alternativas": [
        "$-300\\,\\text{J}$",
        "$-150\\,\\text{J}$",
        "$+300\\,\\text{J}$",
        "$0\\,\\text{J}$"
      ],
      "correta": 0,
      "gab": "$-300\\,\\text{J}$",
      "res": "Na subida: $W_P = -mgh = -15\\times 10\\times 2 = -300\\,\\text{J}$."
    },
    {
      "id": "m2b6",
      "nivel": "basico",
      "q": "Um bloco desliza $10\\,\\text{m}$ sobre uma mesa perfeitamente horizontal. Qual é o trabalho realizado pela força peso?",
      "alternativas": [
        "$100\\,\\text{J}$",
        "$-100\\,\\text{J}$",
        "$10\\,\\text{J}$",
        "$0\\,\\text{J}$"
      ],
      "correta": 3,
      "gab": "$0\\,\\text{J}$",
      "res": "Desnível vertical $h = 0$ ($\\vec{P}\\perp\\vec{d}$) $\\implies W_P = 0$."
    },
    {
      "id": "m2b7",
      "nivel": "basico",
      "q": "Uma mola com $k = 200\\,\\text{N/m}$ é esticada em $0{,}20\\,\\text{m}$. Qual força ela exerce (em módulo)?",
      "alternativas": [
        "$4\\,\\text{N}$",
        "$40\\,\\text{N}$",
        "$1.000\\,\\text{N}$",
        "$80\\,\\text{N}$"
      ],
      "correta": 1,
      "gab": "$40\\,\\text{N}$",
      "res": "$F = kx = 200\\times 0{,}20 = 40\\,\\text{N}$."
    },
    {
      "id": "m2b8",
      "nivel": "basico",
      "q": "Qual é a energia potencial elástica armazenada na mola da questão anterior ($k=200\\,\\text{N/m}$, $x=0{,}20\\,\\text{m}$)?",
      "alternativas": [
        "$8{,}0\\,\\text{J}$",
        "$2{,}0\\,\\text{J}$",
        "$4{,}0\\,\\text{J}$",
        "$40\\,\\text{J}$"
      ],
      "correta": 2,
      "gab": "$4{,}0\\,\\text{J}$",
      "res": "$E_{p,el} = \\frac{1}{2}\\cdot 200\\cdot 0{,}04 = 4{,}0\\,\\text{J}$."
    },
    {
      "id": "m2b9",
      "nivel": "basico",
      "q": "Qual transformação energética principal ocorre em um ventilador elétrico em funcionamento?",
      "gab": "Elétrica $\\to$ Cinética (mecânica)",
      "res": "O motor elétrico converte energia elétrica em rotação das pás (com pequena perda térmica)."
    },
    {
      "id": "m2b10",
      "nivel": "basico",
      "q": "Em um trajeto fechado (o corpo sai de A e retorna a A), o trabalho da força peso vale:",
      "alternativas": [
        "$-mgh$",
        "$+2mgh$",
        "$mgh$",
        "$0\\,\\text{J}$"
      ],
      "correta": 3,
      "gab": "$0\\,\\text{J}$",
      "res": "Força peso é conservativa; como $y_f = y_i$, $W_P = 0$."
    },
    {
      "id": "m2b11",
      "nivel": "basico",
      "q": "Qual forma de energia está armazenada nas ligações moleculares dos combustíveis e alimentos?",
      "gab": "Energia química",
      "res": "Alimentos, gasolina, etanol e baterias armazenam energia potencial química."
    },
    {
      "id": "m2b12",
      "nivel": "intermediario",
      "q": "Um carrinho de $5\\,\\text{kg}$ a $4\\,\\text{m/s}$ recebe trabalho resultante de $+120\\,\\text{J}$. Qual é sua velocidade final?",
      "gab": "$8\\,\\text{m/s}$",
      "res": "$E_{c,0} = 40\\,\\text{J} \\implies E_{c,f} = 160\\,\\text{J} \\implies v_f = \\sqrt{320/5} = \\sqrt{64} = 8\\,\\text{m/s}$."
    },
    {
      "id": "m2b13",
      "nivel": "intermediario",
      "q": "Uma mola ideal de $k = 400\\,\\text{N/m}$ é esticada em $5{,}0\\,\\text{cm}$. Qual é o trabalho realizado pela <em>força elástica</em>?",
      "gab": "$-0{,}50\\,\\text{J}$",
      "res": "$x = 0{,}05\\,\\text{m}$. $W_{el} = -\\frac{1}{2}\\cdot 400\\cdot 0{,}0025 = -0{,}50\\,\\text{J}$."
    },
    {
      "id": "m2b14",
      "nivel": "intermediario",
      "q": "Uma partícula de $2\\,\\text{kg}$ cai de $h = 10\\,\\text{m}$ a partir do repouso em meio sem ar ($g = 10\\,\\text{m/s}^2$). Pelo TEC, qual é sua velocidade ao tocar o solo?",
      "gab": "$\\approx 14{,}1\\,\\text{m/s}$ ($10\\sqrt{2}$)",
      "res": "$W_P = 200\\,\\text{J} = \\frac{1}{2}\\cdot 2\\cdot v^2 \\implies v = \\sqrt{200} = 10\\sqrt{2}\\,\\text{m/s}$."
    },
    {
      "id": "m2b15",
      "nivel": "intermediario",
      "q": "Uma caixa de $8\\,\\text{kg}$ desliza por um plano inclinado de $10\\,\\text{m}$ de comprimento formando $30^\\circ$ com a horizontal ($\\sin 30^\\circ = 0{,}5$, $g=10$). Calcule $W_P$.",
      "gab": "$+400\\,\\text{J}$",
      "res": "Desnível $h = 10\\sin 30^\\circ = 5\\,\\text{m} \\implies W_P = +8\\times 10\\times 5 = +400\\,\\text{J}$."
    },
    {
      "id": "m2b16",
      "nivel": "intermediario",
      "q": "Duas etapas de conversão em série têm rendimentos de $70\\%$ e $60\\%$. Qual é o rendimento global?",
      "gab": "$42\\%$",
      "res": "$\\eta = 0{,}70 \\times 0{,}60 = 0{,}42 = 42\\%$."
    },
    {
      "id": "m2b17",
      "nivel": "intermediario",
      "q": "Uma mola é comprimida de $0$ até $x$ exigindo $3\\,\\text{J}$ de trabalho externo. Quanto trabalho adicional é necessário para comprimi-la até $2x$?",
      "gab": "$9\\,\\text{J}$ (total $12\\,\\text{J}$)",
      "res": "A energia total em $2x$ é $4\\times 3 = 12\\,\\text{J}$; logo o trabalho <em>adicional</em> é $12 - 3 = 9\\,\\text{J}$."
    },
    {
      "id": "m2b18",
      "nivel": "desafiador",
      "q": "Uma mola ($k = 600\\,\\text{N/m}$) é esticada de $x_1 = 0{,}10\\,\\text{m}$ até $x_2 = 0{,}30\\,\\text{m}$. Qual é o trabalho realizado pelo agente externo?",
      "gab": "$+24\\,\\text{J}$",
      "res": "$W = \\frac{1}{2}\\cdot 600\\cdot(0{,}09 - 0{,}01) = 300\\times 0{,}08 = 24\\,\\text{J}$."
    },
    {
      "id": "m2b19",
      "nivel": "desafiador",
      "q": "Um bloco de $3\\,\\text{kg}$ desliza em superfície horizontal com $v_0 = 6\\,\\text{m/s}$ e para após $9\\,\\text{m}$. Determine o coeficiente de atrito cinético $\\mu_c$ ($g=10\\,\\text{m/s}^2$).",
      "gab": "$0{,}20$",
      "res": "$-\\mu_c m g d = -\\frac{1}{2}mv_0^2 \\implies \\mu_c = v_0^2/(2gd) = 36/180 = 0{,}20$."
    },
    {
      "id": "m2b20",
      "nivel": "desafiador",
      "q": "Sobre um corpo de $2\\,\\text{kg}$ inicialmente em repouso atua uma força resultante $F(x) = 10 - 2x$ (SI) de $x = 0$ a $x = 5\\,\\text{m}$. Qual é sua velocidade em $x = 5\\,\\text{m}$?",
      "gab": "$5\\,\\text{m/s}$",
      "res": "Área do triângulo: $W_R = \\frac{5\\times 10}{2} = 25\\,\\text{J}$. TEC: $\\frac{1}{2}\\cdot 2\\cdot v^2 = 25 \\implies v = 5\\,\\text{m/s}$."
    },
    {
      "id": "m2b21",
      "nivel": "desafiador",
      "q": "Um elevador de $500\\,\\text{kg}$ desce $20\\,\\text{m}$ partindo do repouso e chega em baixo a $4\\,\\text{m/s}$ ($g=10$). Calcule o trabalho realizado pela tração no cabo.",
      "gab": "$-96.000\\,\\text{J}$ ($-96\\,\\text{kJ}$)",
      "res": "$W_P + W_T = \\Delta E_c \\implies 100.000 + W_T = \\frac{1}{2}\\cdot 500\\cdot 16 = 4.000 \\implies W_T = -96.000\\,\\text{J}$."
    },
    {
      "id": "m2n1",
      "nivel": "basico",
      "q": "Qual a energia cinética de $4\\,\\text{kg}$ a $5\\,\\text{m/s}$?",
      "alternativas": [
        "$20\\,\\text{J}$",
        "$10\\,\\text{J}$",
        "$50\\,\\text{J}$",
        "$100\\,\\text{J}$"
      ],
      "correta": 2,
      "gab": "$50\\,\\text{J}$",
      "res": "$\\frac{1}{2}(4)(25)=50\\,\\text{J}$."
    },
    {
      "id": "m2n2",
      "nivel": "basico",
      "q": "Se a velocidade dobra, a energia cinética:",
      "alternativas": [
        "Dobra ($2\\times$)",
        "Quadruplica ($4\\times$)",
        "Não muda",
        "Cai pela metade"
      ],
      "correta": 1,
      "gab": "Quadruplica ($4\\times$)",
      "res": "$K \\propto v^2$."
    },
    {
      "id": "m2n3",
      "nivel": "basico",
      "q": "Qual a energia potencial gravitacional de $5\\,\\text{kg}$ a $8\\,\\text{m}$ ($g=10$)?",
      "alternativas": [
        "$800\\,\\text{J}$",
        "$200\\,\\text{J}$",
        "$40\\,\\text{J}$",
        "$400\\,\\text{J}$"
      ],
      "correta": 3,
      "gab": "$400\\,\\text{J}$",
      "res": "$U_g=mgh=400\\,\\text{J}$."
    },
    {
      "id": "m2n4",
      "nivel": "basico",
      "q": "Uma mola de $k=400\\,\\text{N/m}$ esticada em $0{,}1\\,\\text{m}$ armazena:",
      "alternativas": [
        "$4\\,\\text{J}$",
        "$2\\,\\text{J}$",
        "$20\\,\\text{J}$",
        "$40\\,\\text{J}$"
      ],
      "correta": 1,
      "gab": "$2\\,\\text{J}$",
      "res": "$\\frac{1}{2}(400)(0{,}01)=2\\,\\text{J}$."
    },
    {
      "id": "m2n5",
      "nivel": "basico",
      "q": "Qual é o enunciado do Teorema da Energia Cinética (TEC)?",
      "alternativas": [
        "$W_{\\text{res}} = \\Delta K$",
        "$W = mgh$",
        "$W_{\\text{peso}} = \\Delta K$",
        "$K = U$"
      ],
      "correta": 0,
      "gab": "$W_{\\text{res}} = \\Delta K$",
      "res": "O trabalho resultante iguala a variação de $K$."
    },
    {
      "id": "m2n6",
      "nivel": "basico",
      "q": "Se o trabalho resultante sobre um corpo é zero, sua velocidade (módulo):",
      "alternativas": [
        "Permanece constante",
        "Dobra",
        "Zera",
        "Diminui"
      ],
      "correta": 0,
      "gab": "Permanece constante",
      "res": "$\\Delta K = 0$."
    },
    {
      "id": "m2n7",
      "nivel": "basico",
      "q": "A força peso realiza qual trabalho quando um corpo de $2\\,\\text{kg}$ sobe $5\\,\\text{m}$ ($g=10$)?",
      "alternativas": [
        "$-50\\,\\text{J}$",
        "$-100\\,\\text{J}$",
        "$0\\,\\text{J}$",
        "$+100\\,\\text{J}$"
      ],
      "correta": 1,
      "gab": "$-100\\,\\text{J}$",
      "res": "Peso aponta para baixo, deslocamento para cima."
    },
    {
      "id": "m2n8",
      "nivel": "basico",
      "q": "O trabalho da força peso depende da trajetória?",
      "alternativas": [
        "Não, só do desnível $\\Delta h$",
        "Depende da cor",
        "Só em planos inclinados",
        "Sim, sempre"
      ],
      "correta": 0,
      "gab": "Não, só do desnível $\\Delta h$",
      "res": "Força conservativa."
    },
    {
      "id": "m2n9",
      "nivel": "basico",
      "q": "Uma massa de $2\\,\\text{kg}$ com $K = 25\\,\\text{J}$ tem velocidade:",
      "alternativas": [
        "$25\\,\\text{m/s}$",
        "$12{,}5\\,\\text{m/s}$",
        "$5\\,\\text{m/s}$",
        "$3{,}5\\,\\text{m/s}$"
      ],
      "correta": 2,
      "gab": "$5\\,\\text{m/s}$",
      "res": "$v=\\sqrt{2K/m}=\\sqrt{25}=5\\,\\text{m/s}$."
    },
    {
      "id": "m2n10",
      "nivel": "basico",
      "q": "Se a deformação $x$ de uma mola dobra, a energia elástica:",
      "alternativas": [
        "Não muda",
        "Dobra ($2\\times$)",
        "Quadruplica ($4\\times$)",
        "Triplica"
      ],
      "correta": 2,
      "gab": "Quadruplica ($4\\times$)",
      "res": "$E_{el} \\propto x^2$."
    },
    {
      "id": "m2n11",
      "nivel": "basico",
      "q": "Em uma usina hidrelétrica, a conversão inicial é:",
      "alternativas": [
        "Elétrica $\\to$ Térmica",
        "Nuclear $\\to$ Mecânica",
        "Potencial grav. $\\to$ Cinética",
        "Química $\\to$ Solar"
      ],
      "correta": 2,
      "gab": "Potencial grav. $\\to$ Cinética",
      "res": "Queda de água acelera a turbina."
    },
    {
      "id": "m2n12",
      "nivel": "basico",
      "q": "A unidade de energia no SI é:",
      "alternativas": [
        "kelvin ($\\text{K}$)",
        "joule ($\\text{J}$)",
        "watt ($\\text{W}$)",
        "newton ($\\text{N}$)"
      ],
      "correta": 1,
      "gab": "joule ($\\text{J}$)",
      "res": "Unidade padrão de energia."
    },
    {
      "id": "m2n13",
      "nivel": "basico",
      "q": "O trabalho da força normal sobre um bloco em mesa plana é:",
      "alternativas": [
        "$0\\,\\text{J}$",
        "$mgd$",
        "$\\mu mgd$",
        "$mgh$"
      ],
      "correta": 0,
      "gab": "$0\\,\\text{J}$",
      "res": "Normal é perpendicular ao deslocamento."
    },
    {
      "id": "m2n14",
      "nivel": "intermediario",
      "q": "Um bloco de $2\\,\\text{kg}$ passa de $2\\,\\text{m/s}$ para $6\\,\\text{m/s}$. Qual $W_{\\text{res}}$?",
      "alternativas": [
        "$16\\,\\text{J}$",
        "$4\\,\\text{J}$",
        "$32\\,\\text{J}$",
        "$36\\,\\text{J}$"
      ],
      "correta": 2,
      "gab": "$32\\,\\text{J}$",
      "res": "$\\frac{1}{2}(2)(36-4)=32\\,\\text{J}$."
    },
    {
      "id": "m2n15",
      "nivel": "intermediario",
      "q": "Um carro de $1.000\\,\\text{kg}$ a $20\\,\\text{m/s}$ precisa de quanto trabalho de frenagem para parar?",
      "alternativas": [
        "$-200\\,\\text{kJ}$",
        "$-20\\,\\text{kJ}$",
        "$-400\\,\\text{kJ}$",
        "$-100\\,\\text{kJ}$"
      ],
      "correta": 0,
      "gab": "$-200\\,\\text{kJ}$",
      "res": "$0-\\frac{1}{2}(1000)(400)=-200\\,\\text{kJ}$."
    },
    {
      "id": "m2n16",
      "nivel": "intermediario",
      "q": "Na questão anterior, se a força de freio é $-4.000\\,\\text{N}$, qual a distância de parada?",
      "alternativas": [
        "$25\\,\\text{m}$",
        "$100\\,\\text{m}$",
        "$50\\,\\text{m}$",
        "$40\\,\\text{m}$"
      ],
      "correta": 2,
      "gab": "$50\\,\\text{m}$",
      "res": "$d=-200000/(-4000)=50\\,\\text{m}$."
    },
    {
      "id": "m2n17",
      "nivel": "intermediario",
      "q": "Uma mola de $k=800\\,\\text{N/m}$ lança um bloco de $2\\,\\text{kg}$ após compressão de $0{,}2\\,\\text{m}$. Qual $v$?",
      "alternativas": [
        "$2\\,\\text{m/s}$",
        "$8\\,\\text{m/s}$",
        "$4\\,\\text{m/s}$",
        "$16\\,\\text{m/s}$"
      ],
      "correta": 2,
      "gab": "$4\\,\\text{m/s}$",
      "res": "$\\frac{1}{2}(800)(0{,}04)=16=\\frac{1}{2}(2)v^2 \\implies v=4\\,\\text{m/s}$."
    },
    {
      "id": "m2n18",
      "nivel": "intermediario",
      "q": "Um bloco de $4\\,\\text{kg}$ desce $5\\,\\text{m}$ e recebe trabalho de atrito de $-50\\,\\text{J}$ ($g=10$). Qual $K_f$ partindo do repouso?",
      "alternativas": [
        "$150\\,\\text{J}$",
        "$200\\,\\text{J}$",
        "$250\\,\\text{J}$",
        "$50\\,\\text{J}$"
      ],
      "correta": 0,
      "gab": "$150\\,\\text{J}$",
      "res": "$W_{\\text{peso}}+W_{\\text{at}}=200-50=150\\,\\text{J}$."
    },
    {
      "id": "m2n19",
      "nivel": "intermediario",
      "q": "Quanto vale $E_{el}$ armazenada quando uma mola tem $k=100\\,\\text{N/m}$ e recebe força de $40\\,\\text{N}$?",
      "alternativas": [
        "$20\\,\\text{J}$",
        "$16\\,\\text{J}$",
        "$8\\,\\text{J}$",
        "$4\\,\\text{J}$"
      ],
      "correta": 2,
      "gab": "$8\\,\\text{J}$",
      "res": "$x=0{,}4\\,\\text{m}$; $E=\\frac{1}{2}(100)(0{,}16)=8\\,\\text{J}$."
    },
    {
      "id": "m2n20",
      "nivel": "intermediario",
      "q": "Qual o trabalho para dobrar a velocidade de um corpo de $3\\,\\text{kg}$ que já estava a $4\\,\\text{m/s}$?",
      "alternativas": [
        "$96\\,\\text{J}$",
        "$72\\,\\text{J}$",
        "$24\\,\\text{J}$",
        "$48\\,\\text{J}$"
      ],
      "correta": 1,
      "gab": "$72\\,\\text{J}$",
      "res": "$\\frac{1}{2}(3)(64-16)=1{,}5(48)=72\\,\\text{J}$."
    },
    {
      "id": "m2n21",
      "nivel": "desafiador",
      "q": "Um carrinho de $5\\,\\text{kg}$ a $10\\,\\text{m/s}$ sobe rampa lisa até $h=3\\,\\text{m}$ ($g=10$). Qual sua velocidade nesse ponto?",
      "alternativas": [
        "$5{,}0\\,\\text{m/s}$",
        "$4{,}0\\,\\text{m/s}$",
        "$6{,}32\\,\\text{m/s}$",
        "$7{,}75\\,\\text{m/s}$"
      ],
      "correta": 2,
      "gab": "$6{,}32\\,\\text{m/s}$",
      "res": "$\\frac{1}{2}v^2=50-30=20 \\implies v=\\sqrt{40}\\approx 6{,}32\\,\\text{m/s}$."
    }
  ]
};
})();
