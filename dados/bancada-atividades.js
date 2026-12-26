/* =========================================================================
   CFIS II — Central de Física II • Atividades da Bancada Experimental (M0–M11)
   Aquecimento interativo + Situações-Problema em tela cheia
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.CFIS_BANCADA_ATIVIDADES = {
  "m0": {
    "tituloDeck": "Revisão de Física I — Diagnóstico, Vetores & Dinâmica em Bancada",
    "fonte": "Saggioro (Cap. 1) • Ponte CFIS I → CFIS II",
    "aquecimento": [
      {
        "id": "m0-aq-1",
        "tag": "Diagnóstico • Velocidade",
        "enunciado": "Um carro percorre uma rodovia a $72\\,\\text{km/h}$. No Sistema Internacional (SI), sua velocidade vale:",
        "opcoes": [
          "$10\\,\\text{m/s}$",
          "$20\\,\\text{m/s}$",
          "$25\\,\\text{m/s}$",
          "$36\\,\\text{m/s}$"
        ],
        "correta": 1,
        "explicacao": "Dividimos por $3{,}6$: $72 \\div 3{,}6 = 20\\,\\text{m/s}$."
      },
      {
        "id": "m0-aq-2",
        "tag": "Diagnóstico • Gráficos v×t",
        "enunciado": "Em um gráfico de velocidade em função do tempo ($v \\times t$), a <strong>área</strong> sob a curva entre $t_1$ e $t_2$ representa:",
        "opcoes": [
          "A aceleração média",
          "A força resultante",
          "O deslocamento escalar $\\Delta s$",
          "A velocidade instantânea"
        ],
        "correta": 2,
        "explicacao": "Como $v = ds/dt$, a área acumulada de $v \\times t$ corresponde diretamente ao deslocamento $\\Delta s$."
      },
      {
        "id": "m0-aq-3",
        "tag": "Diagnóstico • Leis de Newton",
        "enunciado": "Um bloco de $5\\,\\text{kg}$ desliza em <strong>MRU</strong> sobre uma mesa horizontal sob uma força horizontal de $12\\,\\text{N}$. O módulo da força de atrito cinético é:",
        "opcoes": [
          "$0\\,\\text{N}$",
          "$5\\,\\text{N}$",
          "$12\\,\\text{N}$",
          "$50\\,\\text{N}$"
        ],
        "correta": 2,
        "explicacao": "Em MRU, $\\vec{a} = 0 \\implies \\vec{F}_R = 0$. Logo, o atrito equilibra exatamente a força motriz: $f_{at} = 12\\,\\text{N}$."
      },
      {
        "id": "m0-aq-4",
        "tag": "Diagnóstico • Plano Inclinado",
        "enunciado": "Em um plano inclinado de ângulo $\\theta$ sem outras forças verticais além do peso, a força normal $N$ vale:",
        "opcoes": [
          "$mg$",
          "$mg\\sin\\theta$",
          "$mg\\cos\\theta$",
          "$mg\\tan\\theta$"
        ],
        "correta": 2,
        "explicacao": "A componente perpendicular ao plano é $P_y = mg\\cos\\theta$, equilibrada pela normal $N$."
      },
      {
        "id": "m0-aq-5",
        "tag": "Diagnóstico • Volume & SI",
        "enunciado": "Um tanque industrial comporta $2{,}5\\,\\text{m}^3$ de água. Em litros, essa capacidade equivale a:",
        "opcoes": [
          "$25\\,\\text{L}$",
          "$250\\,\\text{L}$",
          "$2.500\\,\\text{L}$",
          "$25.000\\,\\text{L}$"
        ],
        "correta": 2,
        "explicacao": "Como $1\\,\\text{m}^3 = 1.000\\,\\text{L}$, temos $2{,}5 \\times 1.000 = 2.500\\,\\text{L}$."
      },
      {
        "id": "m0-aq-6",
        "tag": "Diagnóstico • Densidade",
        "enunciado": "A massa específica de um óleo é $0{,}85\\,\\text{g/cm}^3$. No Sistema Internacional (SI), ela vale:",
        "opcoes": [
          "$0{,}85\\,\\text{kg/m}^3$",
          "$8{,}5\\,\\text{kg/m}^3$",
          "$85\\,\\text{kg/m}^3$",
          "$850\\,\\text{kg/m}^3$"
        ],
        "correta": 3,
        "explicacao": "Multiplicamos por $1.000$: $1\\,\\text{g/cm}^3 = 1.000\\,\\text{kg/m}^3 \\implies 850\\,\\text{kg/m}^3$."
      },
      {
        "id": "m0-aq-7",
        "tag": "Diagnóstico • Vetores Perpendiculares",
        "enunciado": "Duas forças perpendiculares de $6\\,\\text{N}$ e $8\\,\\text{N}$ atuam sobre uma peça. O módulo da força resultante é:",
        "opcoes": [
          "$2\\,\\text{N}$",
          "$10\\,\\text{N}$",
          "$14\\,\\text{N}$",
          "$48\\,\\text{N}$"
        ],
        "correta": 1,
        "explicacao": "Pelo teorema de Pitágoras: $F_R = \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10\\,\\text{N}$."
      },
      {
        "id": "m0-aq-8",
        "tag": "Diagnóstico • Unidade Joule",
        "enunciado": "Combinando as unidades fundamentais do SI, $1\\,\\text{N}\\cdot\\text{m}$ (joule) equivale a:",
        "opcoes": [
          "$\\text{kg}\\cdot\\text{m/s}$",
          "$\\text{kg}\\cdot\\text{m/s}^2$",
          "$\\text{kg}\\cdot\\text{m}^2/\\text{s}^2$",
          "$\\text{kg}\\cdot\\text{m}^2/\\text{s}^3$"
        ],
        "correta": 2,
        "explicacao": "Como $1\\,\\text{N} = 1\\,\\text{kg}\\cdot\\text{m/s}^2$, multiplicando por $\\text{m}$ obtemos $\\text{kg}\\cdot\\text{m}^2/\\text{s}^2$."
      }
    ],
    "aprofundamento": [
      {
        "id": "m0-sp-1",
        "tipo": "situacao",
        "tag": "Bancada 0.1 • Revisão Experimental",
        "titulo": "Aferindo o Atrito e a Força Normal no Plano Inclinado",
        "enunciado": "Um grupo apoia um bloco de madeira sobre uma rampa articulada e inclina devagar até $\\theta_{\\lim} = 30^\\circ$, instante em que o bloco inicia o deslizamento.",
        "pergunta": "Monte o DCL do bloco e determine o coeficiente de atrito estático $\\mu_e$.",
        "dica": "No eixo paralelo: $P_x = mg\\sin\\theta$ e $f_{at,e,\\max} = \\mu_e N$. No perpendicular: $N = mg\\cos\\theta$. Logo, $\\mu_e = \\tan 30^\\circ \\approx 0{,}58$."
      },
      {
        "id": "m0-sp-2",
        "tipo": "situacao",
        "tag": "Bancada 0.2 • Ponte para Energia",
        "titulo": "Por que Revisar Torricelli Antes de Trabalho & Energia?",
        "enunciado": "Em um trilho de ar inclinado, um carrinho parte do repouso ($v_0 = 0$) com $a = 2{,}0\\,\\text{m/s}^2$ e percorre $4{,}0\\,\\text{m}$.",
        "pergunta": "Determine $v$ sem usar o tempo e reflita: o que acontece ao multiplicar a equação de Torricelli por $m/2$?",
        "dica": "$v^2 = 2a\\Delta s = 16 \\implies v = 4{,}0\\,\\text{m/s}$. Multiplicando por $m/2$: $\\tfrac{1}{2}mv^2 - \\tfrac{1}{2}mv_0^2 = (ma)\\Delta s = F_R\\Delta s$ (o Teorema da Energia Cinética!)."
      },
      {
        "id": "m0-sp-3",
        "tipo": "situacao",
        "tag": "Bancada 0.3 • Independência da Massa",
        "titulo": "Dobrar a Massa Altera o Ângulo Limite?",
        "enunciado": "Após medir $\\bar{\\theta}_{\\lim}$ para o bloco simples, seu grupo dobra a massa total colocando uma anilha de mesmo peso sobre ele.",
        "pergunta": "Na teoria, $\\theta_{\\lim}$ deve dobrar, cair pela metade ou permanecer igual? Justifique com as equações.",
        "dica": "Como $P_x = mg\\sin\\theta$ e $f_{at,e,\\max} = \\mu_e mg\\cos\\theta$, o fator $mg$ cancela dos dois lados — logo $\\theta_{\\lim}$ permanece constante!"
      },
      {
        "id": "m0-sp-4",
        "tipo": "situacao",
        "tag": "Bancada 0.4 • Erros de Conversão em Projetos",
        "titulo": "Auditoria Rápida de Unidades em Tubulações (Ponte U3)",
        "enunciado": "Um técnico anotou: área da seção $A = 20\\,\\text{cm}^2$, vazão $Q = 120\\,\\text{L/min}$ e pressão $p = 2{,}0\\,\\text{bar}$.",
        "pergunta": "Converta todas as grandezas para o SI e calcule a velocidade média de escoamento $v = Q/A$.",
        "dica": "$A = 2{,}0\\times 10^{-3}\\,\\text{m}^2$, $Q = 2{,}0\\times 10^{-3}\\,\\text{m}^3/\\text{s}$, $p = 2{,}0\\times 10^5\\,\\text{Pa}$. Logo $v = Q/A = 1{,}0\\,\\text{m/s}$!"
      },
      {
        "id": "m0-sp-5",
        "tipo": "situacao",
        "tag": "Bancada 0.5 • Leitura de Áreas Negativas",
        "titulo": "Deslocamento vs. Distância Percorrida na Frenagem",
        "enunciado": "Um móvel sai com $v_0 = +12\\,\\text{m/s}$ e freia com $a = -4\\,\\text{m/s}^2$ durante $6\\,\\text{s}$.",
        "pergunta": "Esboce $v\\times t$, encontre quando $v = 0$ e compare o deslocamento $\\Delta s$ com a distância total percorrida $d$.",
        "dica": "Cruza zero em $t = 3\\,\\text{s}$: área positiva $= +18\\,\\text{m}$ e área negativa $= -18\\,\\text{m}$. Logo $\\Delta s = 0\\,\\text{m}$, mas $d = 36\\,\\text{m}$!"
      }
    ]
  },
  "m1": {
    "tituloDeck": "Trabalho de uma Força, Área F×d & Potência Mecânica",
    "fonte": "Maceti (Aula 1) & Saggioro (Cap. 2)",
    "aquecimento": [
      {
        "id": "m1-aq-1",
        "tag": "Aquecimento • Sinal do Trabalho",
        "enunciado": "Um carro freia em linha reta horizontal até parar. O trabalho realizado pela força de atrito dos pneus durante a frenagem é:",
        "opcoes": [
          "Positivo (motor)",
          "Negativo (resistente)",
          "Nulo",
          "Infinito"
        ],
        "correta": 1,
        "explicacao": "A força de atrito aponta em sentido oposto ao deslocamento ($\\theta = 180^\\circ$, $\\cos 180^\\circ = -1$), retirando energia cinética do carro."
      },
      {
        "id": "m1-aq-2",
        "tag": "Aquecimento • Ângulo de 90°",
        "enunciado": "A força centrípeta mantém um satélite em órbita circular uniforme (MCU). Qual é o trabalho realizado por ela em meia volta?",
        "opcoes": [
          "Positivo e máximo",
          "Negativo e máximo",
          "Zero (nulo)",
          "Igual a $mv^2$"
        ],
        "correta": 2,
        "explicacao": "A força centrípeta é sempre perpendicular ao deslocamento tangencial ($\\theta = 90^\\circ$, $\\cos 90^\\circ = 0$)."
      },
      {
        "id": "m1-aq-3",
        "tag": "Aquecimento • Experimento de Joule",
        "enunciado": "No clássico experimento de pás de Joule (1845), comprovou-se que $1\\,\\text{cal}$ equivale aproximadamente a:",
        "opcoes": [
          "$1{,}00\\,\\text{J}$",
          "$3{,}60\\,\\text{J}$",
          "$4{,}184\\,\\text{J}$",
          "$9{,}81\\,\\text{J}$"
        ],
        "correta": 2,
        "explicacao": "Joule mediu a equivalência mecânica do calor: aproximadamente $4{,}184\\,\\text{J}$ por caloria."
      },
      {
        "id": "m1-aq-4",
        "tag": "Aquecimento • Potência",
        "enunciado": "Um motor de $2{,}0\\,\\text{kW}$ opera continuamente durante $10\\,\\text{s}$ com rendimento de $100\\%$. O trabalho realizado vale:",
        "opcoes": [
          "$200\\,\\text{J}$",
          "$2.000\\,\\text{J}$",
          "$20.000\\,\\text{J}$",
          "$0{,}2\\,\\text{J}$"
        ],
        "correta": 2,
        "explicacao": "$W = P \\cdot \\Delta t = 2.000\\,\\text{W} \\times 10\\,\\text{s} = 20.000\\,\\text{J} = 20\\,\\text{kJ}$."
      }
    ],
    "aprofundamento": [
      {
        "id": "m1-sp-1",
        "tipo": "situacao",
        "tag": "Bancada 1.1 • Dinamômetro & Rampa",
        "titulo": "Medindo Trabalho em Tração Oblíqua com Dinamômetro",
        "enunciado": "Puxe um bloco de madeira ao longo de uma bancada horizontal por $d = 1{,}50\\,\\text{m}$ em velocidade constante usando um dinamômetro em três ângulos: $0^\\circ$, $30^\\circ$ e $60^\\circ$.",
        "pergunta": "Compare a força lida no dinamômetro e o trabalho útil $W = F d \\cos\\theta$. Por que a força vertical ajuda a diminuir o atrito?",
        "dica": "A componente vertical $F\\sin\\theta$ reduz a normal: $N = P - F\\sin\\theta$, reduzindo $f_{at} = \\mu_c N$. No Lab de Dados, plote $W \\times d$ para $\\theta = 0^\\circ$ e compare a inclinação com $F$."
      },
      {
        "id": "m1-sp-2",
        "tipo": "situacao",
        "tag": "Bancada 1.2 • Potência & Rendimento",
        "titulo": "Teste de Margaria na Escada & Potência de Motores",
        "enunciado": "Cronometre 3 vezes o tempo $\\Delta t$ para vencer uma altura vertical $h$ (ou içar uma massa $m$ conhecida por uma polia).",
        "pergunta": "Calcule a potência mecânica útil média $P = mgh/\\overline{\\Delta t}$ em watts e converta para $\\text{cv}$ e $\\text{hp}$.",
        "dica": "Use $m$ em $\\text{kg}$, $h$ em $\\text{m}$, $\\overline{\\Delta t}$ em $\\text{s}$. Depois divida por $735{,}5$ para obter $\\text{cv}$ e por $745{,}7$ para obter $\\text{hp}$."
      },
      {
        "id": "m1-sp-3",
        "tipo": "situacao",
        "tag": "Bancada 1.3 • Rendimento & Conta de Energia",
        "titulo": "Avaliando Perdas em Bombas Hidráulicas Reais",
        "enunciado": "Uma bomba consome $10\\,\\text{hp}$ ($7.500\\,\\text{W}$) para elevar água com potência útil medida de $1.500\\,\\text{W}$ durante $20\\,\\text{min}$.",
        "pergunta": "Determine o rendimento $\\eta$ e o consumo elétrico total em $\\text{kWh}$.",
        "dica": "$\\eta = 1500/7500 = 20\\%$. Consumo: $7{,}5\\,\\text{kW} \\times (20/60)\\,\\text{h} = 2{,}5\\,\\text{kWh}$."
      }
    ]
  },
  "m2": {
    "tituloDeck": "Energia Cinética, TEC, Peso & Força Elástica (Hooke)",
    "fonte": "Saggioro (Cap. 3) & Maceti (Aula 2)",
    "aquecimento": [
      {
        "id": "m2-aq-1",
        "tag": "Aquecimento • TEC & Frenagem",
        "enunciado": "Se a velocidade de um automóvel dobra (mantendo a mesma massa), sua energia cinética fica multiplicada por:",
        "opcoes": [
          "$2$",
          "$4$",
          "$6$",
          "$8$"
        ],
        "correta": 1,
        "explicacao": "Como $E_c = \\frac{1}{2}mv^2$, dobrar $v$ multiplica $E_c$ por $2^2 = 4$."
      },
      {
        "id": "m2-aq-2",
        "tag": "Aquecimento • Força Peso",
        "enunciado": "Três esferas idênticas descem entre os mesmos níveis verticais A e B: uma em queda livre, uma por rampa e outra por curva em S. O trabalho da força peso é:",
        "opcoes": [
          "Maior na queda vertical",
          "Maior na rampa",
          "Maior na curva",
          "Exatamente igual nas três"
        ],
        "correta": 3,
        "explicacao": "A força peso é conservativa: $W_P = +mgh$ depende apenas do desnível vertical $h$."
      },
      {
        "id": "m2-aq-3",
        "tag": "Aquecimento • Lei de Hooke",
        "enunciado": "Uma mola com $k = 200\\,\\text{N/m}$ é esticada em $0{,}20\\,\\text{m}$. A energia potencial elástica armazenada vale:",
        "opcoes": [
          "$2{,}0\\,\\text{J}$",
          "$4{,}0\\,\\text{J}$",
          "$20\\,\\text{J}$",
          "$40\\,\\text{J}$"
        ],
        "correta": 1,
        "explicacao": "$E_{p,el} = \\frac{1}{2}kx^2 = \\frac{1}{2}\\cdot 200\\cdot (0{,}20)^2 = 4{,}0\\,\\text{J}$."
      },
      {
        "id": "m2-aq-4",
        "tag": "Aquecimento • Rendimento em Série",
        "enunciado": "Um sistema possui duas etapas em série com rendimentos $\\eta_1 = 80\\%$ e $\\eta_2 = 50\\%$. O rendimento global vale:",
        "opcoes": [
          "$30\\%$",
          "$40\\%$",
          "$65\\%$",
          "$130\\%$"
        ],
        "correta": 1,
        "explicacao": "Em série, multiplicamos os rendimentos: $\\eta_{\\text{total}} = 0{,}80 \\times 0{,}50 = 0{,}40 = 40\\%$."
      }
    ],
    "aprofundamento": [
      {
        "id": "m2-sp-1",
        "tipo": "situacao",
        "tag": "Bancada 2.1 • Lei de Hooke",
        "titulo": "Aferindo a Constante Elástica k e a Área F×x",
        "enunciado": "Pendure massas crescentes de $50\\,\\text{g}$ a $500\\,\\text{g}$ em uma mola helicoidal e meça a deformação $x = y - y_0$ em metros.",
        "pergunta": "Trace o gráfico $F \\times x$ no Preset Hooke do Lab de Dados. Como obter $k$ e a energia armazenada $E_{p,el}$ diretamente do gráfico?",
        "dica": "O coeficiente angular da reta é $k = F/x$ (N/m), e a área triangular sob a reta entre $0$ e $x$ vale exatamente $\\frac{1}{2}kx^2$."
      },
      {
        "id": "m2-sp-2",
        "tipo": "situacao",
        "tag": "Bancada 2.2 • Erro de Unidade",
        "titulo": "Por que Converter cm para m é Crítico na Força Elástica?",
        "enunciado": "Um estudante substituiu $x = 10\\,\\text{cm}$ diretamente em $E_{p,el} = \\frac{1}{2}\\cdot 200\\cdot x^2$ em vez de $0{,}10\\,\\text{m}$.",
        "pergunta": "Quantas vezes o valor obtido ficou maior que o resultado correto em joules?",
        "dica": "Como $1\\,\\text{m} = 100\\,\\text{cm}$, elevar ao quadrado amplifica o erro por $100^2 = 10.000$ vezes! (Deu $10.000\\,\\text{J}$ em vez de $1{,}0\\,\\text{J}$.)"
      },
      {
        "id": "m2-sp-3",
        "tipo": "situacao",
        "tag": "Bancada 2.3 • Cadeia de Energia",
        "titulo": "Mapeando Perdas em Motores Elétricos e a Combustão",
        "enunciado": "Compare a cadeia energética de um carro elétrico e de um carro a gasolina saindo do repouso até $72\\,\\text{km/h}$.",
        "pergunta": "Qual etapa responde pela maior perda térmica no motor a combustão e por que o motor elétrico reduz o consumo de energia primária?",
        "dica": "A conversão química → térmica → mecânica em ciclos térmicos tem baixo rendimento (~30%), enquanto a conversão elétrica → mecânica alcança ~85%–90%."
      }
    ]
  },
  "m3": {
    "tituloDeck": "Sistemas Conservativos, Dissipativos & Crise Energética",
    "fonte": "Saggioro (Cap. 4) & Maceti (Aula 3)",
    "aquecimento": [
      {
        "id": "m3-aq-1",
        "tag": "Aquecimento • Conservação",
        "enunciado": "Uma esfera solta do repouso a $h = 5{,}0\\,\\text{m}$ sem atrito nem resistência do ar ($g = 10\\,\\text{m/s}^2$) chega à base com velocidade de:",
        "opcoes": [
          "$5{,}0\\,\\text{m/s}$",
          "$10\\,\\text{m/s}$",
          "$15\\,\\text{m/s}$",
          "$50\\,\\text{m/s}$"
        ],
        "correta": 1,
        "explicacao": "Pela conservação da energia mecânica: $v = \\sqrt{2gh} = \\sqrt{2\\cdot 10\\cdot 5} = 10\\,\\text{m/s}$."
      },
      {
        "id": "m3-aq-2",
        "tag": "Aquecimento • Dissipação",
        "enunciado": "Um bloco perde $30\\,\\text{J}$ de energia mecânica ao deslizar sobre uma mesa áspera. Essa energia:",
        "opcoes": [
          "Foi destruída para sempre",
          "Transformou-se em energia térmica (calor)",
          "Virou energia potencial elástica",
          "Virou massa extra"
        ],
        "correta": 1,
        "explicacao": "A energia total sempre se conserva: forças dissipativas convertem $E_m$ em energia térmica."
      },
      {
        "id": "m3-aq-3",
        "tag": "Aquecimento • Looping",
        "enunciado": "Desprezando o atrito, a altura mínima de partida $h_{\\min}$ para um carrinho completar um looping vertical de raio $R$ é:",
        "opcoes": [
          "$1{,}5\\,R$",
          "$2{,}0\\,R$",
          "$2{,}5\\,R$",
          "$3{,}0\\,R$"
        ],
        "correta": 2,
        "explicacao": "No topo ($2R$), $v_{\\min}^2 = gR$. Pela conservação: $h_{\\min} = 2R + \\frac{1}{2}R = 2{,}5R$."
      },
      {
        "id": "m3-aq-4",
        "tag": "Aquecimento • Matriz Brasileira",
        "enunciado": "A participação aproximada de fontes renováveis na matriz <em>elétrica</em> brasileira é de:",
        "opcoes": [
          "$15\\%$–$20\\%$",
          "$30\\%$–$35\\%$",
          "$50\\%$–$55\\%$",
          "$85\\%$–$89\\%$"
        ],
        "correta": 3,
        "explicacao": "O Brasil possui uma das matrizes elétricas mais limpas do mundo, liderada por hidro, eólica, solar e biomassa."
      }
    ],
    "aprofundamento": [
      {
        "id": "m3-sp-1",
        "tipo": "situacao",
        "tag": "Bancada 3.1 • Rampa Real",
        "titulo": "Quantificando Perdas Mecânicas em Plano Inclinado",
        "enunciado": "Solte uma esfera de massa $m$ de três alturas $h_0$ em um trilho inclinado e meça a velocidade real $v_{\\text{exp}}$ na base com cronômetro ou vídeo.",
        "pergunta": "Compare $v_{\\text{exp}}$ com $v_{\\text{teór}} = \\sqrt{2gh_0}$. Quais fatores explicam a diferença observada?",
        "dica": "Além do atrito e do arrasto do ar, corpos que rolam desviam parte de $mgh_0$ para energia cinética de rotação — reduzindo a velocidade de translação!"
      },
      {
        "id": "m3-sp-2",
        "tipo": "situacao",
        "tag": "Bancada 3.2 • Bateria Gravitacional",
        "titulo": "Armazenamento de Energia com Usina Reversível",
        "enunciado": "Uma usina reversível bombeia água ($\\eta_1 = 80\\%$) usando excedente solar diurno e gera eletricidade à noite ($\\eta_2 = 85\\%$).",
        "pergunta": "Qual é o rendimento total do ciclo e por que mesmo perdendo 32% essa tecnologia é estratégica para a rede elétrica?",
        "dica": "$\\eta_{\\text{ciclo}} = 0{,}80 \\times 0{,}85 = 68\\%$. Sem armazenamento, o excesso solar seria simplesmente desperdiçado (curtailment)."
      },
      {
        "id": "m3-sp-3",
        "tipo": "situacao",
        "tag": "Bancada 3.3 • Auditoria de Eficiência",
        "titulo": "Trocando Fontes Dissipativas por Alta Eficiência (ODS 7)",
        "enunciado": "Uma sala de aula usa 12 lâmpadas de $60\\,\\text{W}$ durante $8\\,\\text{h/dia}$, $20$ dias/mês.",
        "pergunta": "Calcule a economia mensal (kWh) ao trocar por lâmpadas LED de $10\\,\\text{W}$ e relacione ao conceito de perdas térmicas.",
        "dica": "Redução de $12\\times 50 = 600\\,\\text{W} = 0{,}60\\,\\text{kW}$. Em $160\\,\\text{h/mês}$: $96\\,\\text{kWh}$ economizados (além de menor carga térmica no ar-condicionado!)."
      }
    ]
  },
  "m4": {
    "tituloDeck": "Leis de Kepler, Gravitação Universal & Órbitas de Satélites",
    "fonte": "Saggioro (Cap. 5) • Unidade 2",
    "aquecimento": [
      {
        "id": "m4-aq-1",
        "tag": "Aquecimento • 2ª Lei de Kepler",
        "enunciado": "Um planeta em órbita elíptica ao redor do Sol atinge sua <strong>maior velocidade escalar</strong> quando está:",
        "opcoes": [
          "No afélio (mais distante)",
          "No periélio (mais próximo)",
          "No foco vazio",
          "A velocidade é constante em toda a órbita"
        ],
        "correta": 1,
        "explicacao": "Pela 2ª Lei de Kepler (áreas iguais em tempos iguais), quanto menor a distância ao Sol (periélio), maior a velocidade ($r_p v_p = r_a v_a$)."
      },
      {
        "id": "m4-aq-2",
        "tag": "Aquecimento • 3ª Lei de Kepler",
        "enunciado": "Um planeta hipotético orbita o Sol a um raio médio $a = 4\\,\\text{UA}$. Qual é o seu período orbital em anos terrestres?",
        "opcoes": [
          "$2\\,\\text{anos}$",
          "$4\\,\\text{anos}$",
          "$8\\,\\text{anos}$",
          "$16\\,\\text{anos}$"
        ],
        "correta": 2,
        "explicacao": "Como $T^2 = a^3$, temos $T^2 = 4^3 = 64 \\implies T = 8\\,\\text{anos}$."
      },
      {
        "id": "m4-aq-3",
        "tag": "Aquecimento • Inverso do Quadrado",
        "enunciado": "Se a distância entre dois planetas dobrar ($r \\to 2r$), o módulo da força gravitacional entre eles fica multiplicado por:",
        "opcoes": [
          "$2$",
          "$1/2$",
          "$1/4$",
          "$1/8$"
        ],
        "correta": 2,
        "explicacao": "Pela Lei de Newton, $F \\propto 1/r^2$. Logo, $(1/2)^2 = 1/4$."
      },
      {
        "id": "m4-aq-4",
        "tag": "Aquecimento • Gravidade na ISS",
        "enunciado": "Na altitude da Estação Espacial Internacional ($h = 408\\,\\text{km}$), a aceleração da gravidade terrestre $g(h)$ vale aproximadamente:",
        "opcoes": [
          "Zero ($0\\%$ de $g_0$)",
          "$10\\%$ de $g_0$",
          "$50\\%$ de $g_0$",
          "$88\\%$ de $g_0$"
        ],
        "correta": 3,
        "explicacao": "$g(h)/g_0 = (6371/6779)^2 \\approx 0{,}883$ ($88{,}3\\%$). Astronautas flutuam por estarem em queda livre contínua!"
      }
    ],
    "aprofundamento": [
      {
        "id": "m4-sp-1",
        "tipo": "situacao",
        "tag": "Bancada 4.1 • 3ª Lei de Kepler",
        "titulo": "Verificando $T^2/a^3 = 1$ com Dados do Sistema Solar",
        "enunciado": "Compare Mercúrio ($a = 0{,}387\\,\\text{UA}$, $T = 0{,}241\\,\\text{a}$), Terra ($1{,}000$; $1{,}000$), Marte ($1{,}524$; $1{,}881$) e Júpiter ($5{,}203$; $11{,}86$).",
        "pergunta": "Calcule $T^2/a^3$ para cada planeta e explique por que esse mesmo valor não serve para as luas de Júpiter.",
        "dica": "Todos os planetas solares dão $T^2/a^3 \\approx 1{,}00\\,\\text{ano}^2/\\text{UA}^3$ porque $k = 4\\pi^2/(GM)$ depende da massa $M$ do corpo central (o Sol vs. Júpiter)."
      },
      {
        "id": "m4-sp-2",
        "tipo": "situacao",
        "tag": "Bancada 4.2 • Projeto de Constelações",
        "titulo": "LEO vs. GEO: Velocidade Orbital e Latência de Sinal",
        "enunciado": "Um engenheiro compara um satélite em órbita baixa ($h = 550\\,\\text{km}$) com um geoestacionário ($h = 35.786\\,\\text{km}$).",
        "pergunta": "Determine $v_{\\text{orb}}$, $T$ e a latência de ida e volta RTT $= 2h/c$ em cada caso. Qual você escolheria para internet em tempo real?",
        "dica": "LEO: $v \\approx 7{,}59\\,\\text{km/s}$, $T \\approx 95{,}6\\,\\text{min}$, RTT $\\approx 3{,}7\\,\\text{ms}$ (ideal para tempo real). GEO: $v \\approx 3{,}07\\,\\text{km/s}$, $T \\approx 23\\text{ h }56\\text{ min}$, RTT $\\approx 239\\,\\text{ms}$."
      },
      {
        "id": "m4-sp-3",
        "tipo": "situacao",
        "tag": "Bancada 4.3 • Pêndulo & Gravimetria",
        "titulo": "Aferindo $g_0$ Local e Estimando a Velocidade Rasante",
        "enunciado": "Em bancada, um pêndulo de comprimento $L = 0{,}80\\,\\text{m}$ completa $10$ oscilações em $17{,}9\\,\\text{s}$ ($T = 1{,}79\\,\\text{s}$).",
        "pergunta": "Calcule $g_0 = 4\\pi^2 L / T^2$ e estime $v_1 = \\sqrt{g_0 R_T}$ ($R_T = 6.371\\,\\text{km}$).",
        "dica": "$g_0 = 4\\pi^2 (0{,}80)/(1{,}79)^2 \\approx 9{,}86\\,\\text{m/s}^2$. Logo $v_1 = \\sqrt{9{,}86 \\times 6{,}371\\times 10^6} \\approx 7{,}93\\,\\text{km/s}$."
      }
    ]
  },
  "m5": {
    "tituloDeck": "Energia Potencial Gravitacional & Velocidade de Escape",
    "fonte": "Saggioro (Cap. 5) • Unidade 2",
    "aquecimento": [
      {
        "id": "m5-aq-1",
        "tag": "Aquecimento • Referência no Infinito",
        "enunciado": "Na gravitação universal, quando uma sonda se afasta de um planeta ($r$ aumenta), sua energia potencial $U(r) = -GMm/r$:",
        "opcoes": [
          "Diminui continuamente",
          "Aumenta (fica menos negativa)",
          "Permanece constante",
          "Fica positiva logo acima da atmosfera"
        ],
        "correta": 1,
        "explicacao": "Subir de $-60\\,\\text{MJ/kg}$ para $-30\\,\\text{MJ/kg}$ é um aumento de $+30\\,\\text{MJ/kg}$ até o limite $U(\\infty) = 0$."
      },
      {
        "id": "m5-aq-2",
        "tag": "Aquecimento • Estado Orbital",
        "enunciado": "Uma sonda espacial possui energia mecânica total $E = K + U &gt; 0$. Sua trajetória é:",
        "opcoes": [
          "Circular (ligada)",
          "Elíptica (ligada)",
          "Parabólica ($v_\\infty = 0$)",
          "Hiperbólica (escape com $v_\\infty &gt; 0$)"
        ],
        "correta": 3,
        "explicacao": "Sempre que $E &gt; 0$, o corpo escapa definitivamente do campo gravitacional com velocidade residual $v_\\infty = \\sqrt{2E/m}$."
      },
      {
        "id": "m5-aq-3",
        "tag": "Aquecimento • Relação Universal",
        "enunciado": "Qual é a razão entre a velocidade de escape $v_{\\text{esc}}$ e a velocidade orbital circular $v_{\\text{orb}}$ na mesma altitude?",
        "opcoes": [
          "$1/2$",
          "$1$",
          "$\\sqrt{2}$",
          "$2$"
        ],
        "correta": 2,
        "explicacao": "$v_{\\text{esc}} = \\sqrt{2GM/r} = \\sqrt{2}\\sqrt{GM/r} = \\sqrt{2}\\,v_{\\text{orb}} \\approx 1{,}414\\,v_{\\text{orb}}$."
      },
      {
        "id": "m5-aq-4",
        "tag": "Aquecimento • Energia Circular",
        "enunciado": "Um satélite em órbita circular possui energia potencial $U = -10\\,\\text{GJ}$. Sua energia mecânica total $E$ vale:",
        "opcoes": [
          "$-20\\,\\text{GJ}$",
          "$-5\\,\\text{GJ}$",
          "$0\\,\\text{GJ}$",
          "$+5\\,\\text{GJ}$"
        ],
        "correta": 1,
        "explicacao": "Em toda órbita circular, $E = U/2 = -5\\,\\text{GJ}$ e $K = -E = +5\\,\\text{GJ}$."
      }
    ],
    "aprofundamento": [
      {
        "id": "m5-sp-1",
        "tipo": "situacao",
        "tag": "Bancada 5.1 • Limite de mgh",
        "titulo": "Quando a Fórmula $mgh$ Deixa de Funcionar?",
        "enunciado": "Um grupo precisa elevar uma carga de $m = 1\\,\\text{kg}$ até $h = 408\\,\\text{km}$ (ISS) e até $h = 6.371\\,\\text{km}$ ($h = R_T$).",
        "pergunta": "Compare $mgh$ com $\\Delta U = GMm(1/R - 1/(R+h))$ em ambos os casos e calcule o erro relativo.",
        "dica": "A razão exata é $mgh/\\Delta U = 1 + h/R$. Na ISS o erro já é $+6{,}4\\%$; em $h = R_T$ o erro salta para $+100\\%$!"
      },
      {
        "id": "m5-sp-2",
        "tipo": "situacao",
        "tag": "Bancada 5.2 • Atmosferas Planetárias",
        "titulo": "Por que a Lua Não Tem Atmosfera e Júpiter Retém Hidrogênio?",
        "enunciado": "No simulador Canhão de Newton, compare $v_{\\text{esc}}$ da Lua ($2{,}38\\,\\text{km/s}$), Marte ($5{,}03\\,\\text{km/s}$), Terra ($11{,}19\\,\\text{km/s}$) e Júpiter ($59{,}5\\,\\text{km/s}$).",
        "pergunta": "Relacione os valores obtidos com a retenção térmica de gases leves ($\\text{H}_2$, $\\text{He}$) e pesados ($\\text{N}_2$, $\\text{O}_2$, $\\text{CO}_2$).",
        "dica": "Quanto menor $v_{\\text{esc}}$, maior a fração de moléculas na cauda da distribuição térmica que escapa ao espaço ao longo de bilhões de anos."
      },
      {
        "id": "m5-sp-3",
        "tipo": "situacao",
        "tag": "Bancada 5.3 • Paradoxo do Arrasto Orbital",
        "titulo": "Um Satélite em Reentrada Fica Mais Lento ou Mais Rápido?",
        "enunciado": "Um satélite em órbita baixa sofre pequeno atrito na alta atmosfera, fazendo sua energia mecânica total $E$ cair.",
        "pergunta": "Use $E = -GMm/(2r)$ e $v = \\sqrt{GM/r}$ para prever o que ocorre com a altitude $h$ e a velocidade $v$ antes da desintegração.",
        "dica": "Um $E$ mais negativo reduz o raio $r$; ao descer no poço, $v = \\sqrt{GM/r}$ aumenta! A perda de $U$ alimenta calor e energia cinética ao mesmo tempo."
      }
    ]
  },
  "m6": {
    "tituloDeck": "Propriedades dos Fluidos, Stevin, Torricelli & Pascal",
    "fonte": "Saggioro (Cap. 6) & Maceti (BAE165, Aula 4)",
    "aquecimento": [
      {
        "id": "m6-aq-1",
        "tag": "Aquecimento • Massa Específica",
        "enunciado": "Um óleo lubrificante possui massa específica de $0{,}85\\,\\text{g/cm}^3$. No Sistema Internacional (SI), esse valor equivale a:",
        "opcoes": [
          "$8{,}5\\,\\text{kg/m}^3$",
          "$85\\,\\text{kg/m}^3$",
          "$850\\,\\text{kg/m}^3$",
          "$8.500\\,\\text{kg/m}^3$"
        ],
        "correta": 2,
        "explicacao": "Como $1\\,\\text{g/cm}^3 = 10^3\\,\\text{kg/m}^3$, multiplicamos $0{,}85 \\times 1000 = 850\\,\\text{kg/m}^3$."
      },
      {
        "id": "m6-aq-2",
        "tag": "Aquecimento • Teorema de Stevin",
        "enunciado": "Dois tanques abertos com a mesma profundidade $h = 4\\,\\text{m}$ de água — um estreito e outro muito largo — têm, na base, pressões:",
        "opcoes": [
          "Maiores no tanque largo",
          "Maiores no tanque estreito",
          "Iguais nos dois tanques",
          "Nulas no tanque estreito"
        ],
        "correta": 2,
        "explicacao": "Pelo paradoxo hidrostático ($p = p_0 + \\rho g h$), a pressão depende apenas da profundidade vertical $h$, nunca da largura ou forma do recipiente."
      },
      {
        "id": "m6-aq-3",
        "tag": "Aquecimento • Torricelli",
        "enunciado": "Ao nível do mar, a pressão atmosférica padrão ($1\\,\\text{atm} \\approx 101{,}3\\,\\text{kPa}$) equilibra uma coluna vertical de água de aproximadamente:",
        "opcoes": [
          "$0{,}76\\,\\text{m}$",
          "$1{,}0\\,\\text{m}$",
          "$10{,}3\\,\\text{m}$",
          "$13{,}6\\,\\text{m}$"
        ],
        "correta": 2,
        "explicacao": "$h = p_0 / (\\rho_{\\text{água}} g) = 101.325 / (1000 \\times 9{,}807) \\approx 10{,}33\\,\\text{m}$ ($10{,}3\\,\\text{mca}$)."
      },
      {
        "id": "m6-aq-4",
        "tag": "Aquecimento • Prensa de Pascal",
        "enunciado": "Em uma prensa hidráulica, o êmbolo maior tem diâmetro $D_2 = 3 D_1$. Desprezando perdas, a força $F_2$ obtida será:",
        "opcoes": [
          "$3 F_1$",
          "$6 F_1$",
          "$9 F_1$",
          "$27 F_1$"
        ],
        "correta": 2,
        "explicacao": "Como a área circular é $A = \\pi D^2/4$, temos $A_2/A_1 = (D_2/D_1)^2 = 3^2 = 9$, logo $F_2 = 9 F_1$."
      }
    ],
    "aprofundamento": [
      {
        "id": "m6-sp-1",
        "tipo": "situacao",
        "tag": "Bancada 6.1 • Coluna de Stevin",
        "titulo": "Linearizando p(h) = p₀ + ρ·g·h com Sonda de Pressão",
        "enunciado": "Mergulhe a sonda em água em $h = 0{,}10;\\, 0{,}25;\\, 0{,}40;\\, 0{,}60;\\, 0{,}80;\\, 1{,}00\\,\\text{m}$ e registre a pressão absoluta $p$ (kPa).",
        "pergunta": "No Lab de Dados (preset stevin), o que representam fisicamente os coeficientes angular ($a$) e linear ($b$) da reta ajustada?",
        "dica": "O coeficiente angular $a$ corresponde a $\\rho g$ (em kPa/m; para água pura $\\approx 9{,}81\\,\\text{kPa/m}$) e o intercepto $b$ fornece a pressão atmosférica local $p_0$."
      },
      {
        "id": "m6-sp-2",
        "tipo": "situacao",
        "tag": "Bancada 6.2 • Tubo em U",
        "titulo": "Medindo a Densidade de um Óleo sem Balança",
        "enunciado": "Em um tubo em U aberto com água, despeja-se óleo no ramo esquerdo até $h_{\\text{óleo}} = 25\\,\\text{cm}$, enquanto a água sobe $h_{\\text{água}} = 21\\,\\text{cm}$ acima da interface.",
        "pergunta": "Calcule $\\rho_{\\text{óleo}}$ em $\\text{kg/m}^3$ e explique por que não é necessário saber a pressão atmosférica local.",
        "dica": "Como ambos os ramos estão abertos ao ar, $p_0$ cancela dos dois lados: $\\rho_{\\text{óleo}} = 1000 \\times (21/25) = 840\\,\\text{kg/m}^3$."
      },
      {
        "id": "m6-sp-3",
        "tipo": "situacao",
        "tag": "Bancada 6.3 • Prensa Hidráulica & Conservação",
        "titulo": "Por que a Prensa Não Viola a Conservação de Energia?",
        "enunciado": "Uma prensa de oficina tem $D_1 = 6\\,\\text{cm}$ e $D_2 = 30\\,\\text{cm}$ e ergue um carro de $15\\,\\text{kN}$ por $20\\,\\text{cm}$.",
        "pergunta": "Calcule $F_1$, o curso total $d_1$ e compare os trabalhos $W_1 = F_1 d_1$ e $W_2 = F_2 d_2$.",
        "dica": "Razão de áreas $= 5^2 = 25 \\implies F_1 = 600\\,\\text{N}$ e $d_1 = 5{,}0\\,\\text{m}$. Ambos os trabalhos valem exatamente $3.000\\,\\text{J}$."
      }
    ]
  },
  "m7": {
    "tituloDeck": "Empuxo & Flutuação (Princípio de Arquimedes)",
    "fonte": "Saggioro (Cap. 6) & Maceti (BAE165, Aula 4)",
    "aquecimento": [
      {
        "id": "m7-aq-1",
        "tag": "Aquecimento • Princípio de Arquimedes",
        "enunciado": "Duas esferas de mesmo volume ($1\\,\\text{L}$), uma de alumínio e outra de aço, são mantidas totalmente submersas em água. Sobre o empuxo:",
        "opcoes": [
          "É maior no aço (mais pesado)",
          "É maior no alumínio (mais leve)",
          "É igual nas duas esferas",
          "É zero nas duas"
        ],
        "correta": 2,
        "explicacao": "$E = \\rho_f V_{\\text{sub}} g$ depende apenas da densidade do fluido e do volume submerso, não do material do corpo."
      },
      {
        "id": "m7-aq-2",
        "tag": "Aquecimento • Peso Aparente",
        "enunciado": "Um bloco pesa $50\\,\\text{N}$ no ar e $35\\,\\text{N}$ quando totalmente submerso em água. O módulo do empuxo é:",
        "opcoes": [
          "$15\\,\\text{N}$",
          "$35\\,\\text{N}$",
          "$50\\,\\text{N}$",
          "$85\\,\\text{N}$"
        ],
        "correta": 0,
        "explicacao": "Pela relação $P_{\\text{ap}} = P - E$, temos $E = 50 - 35 = 15\\,\\text{N}$."
      },
      {
        "id": "m7-aq-3",
        "tag": "Aquecimento • Equilíbrio de Flutuação",
        "enunciado": "Um navio de $10.000\\,\\text{kN}$ flutua parado em um rio. O módulo do empuxo sobre o casco é:",
        "opcoes": [
          "Maior que $10.000\\,\\text{kN}$",
          "Menor que $10.000\\,\\text{kN}$",
          "Igual a $10.000\\,\\text{kN}$",
          "Zero"
        ],
        "correta": 2,
        "explicacao": "Estando em repouso na superfície, a resultante vertical é nula: $E = P = 10.000\\,\\text{kN}$."
      },
      {
        "id": "m7-aq-4",
        "tag": "Aquecimento • Fração Submersa",
        "enunciado": "Um bloco de gelo ($\\rho \\approx 917\\,\\text{kg/m}^3$) flutua no mar ($\\rho \\approx 1.025\\,\\text{kg/m}^3$). Que fração fica submersa?",
        "opcoes": [
          "Cerca de $10\\%$",
          "Cerca de $50\\%$",
          "Cerca de $89{,}5\\%$",
          "$100\\%$"
        ],
        "correta": 2,
        "explicacao": "$V_{\\text{sub}}/V = \\rho_c/\\rho_f = 917/1025 \\approx 0{,}895 = 89{,}5\\%$."
      }
    ],
    "aprofundamento": [
      {
        "id": "m7-sp-1",
        "tipo": "situacao",
        "tag": "Bancada 7.1 • Balança Hidrostática",
        "titulo": "Identificando uma Peça Metálica sem Medir Seu Volume",
        "enunciado": "Uma amostra pesa $54\\,\\text{N}$ no ar e $34\\,\\text{N}$ submersa em água pura ($\\rho_a = 1.000\\,\\text{kg/m}^3$), sem tocar o fundo do béquer.",
        "pergunta": "Calcule o empuxo $E$ e determine $\\rho_c$ pela razão $P/(P - P_{\\text{ap}})$. Qual é o provável metal?",
        "dica": "$E = 54 - 34 = 20\\,\\text{N}$. $\\rho_c = 1000 \\times (54/20) = 2.700\\,\\text{kg/m}^3$ (alumínio!)."
      },
      {
        "id": "m7-sp-2",
        "tipo": "situacao",
        "tag": "Bancada 7.2 • Fontes de Erro Experimentais",
        "titulo": "Bolhas de Ar e Contato com o Fundo do Béquer",
        "enunciado": "Um grupo mediu uma densidade $15\\%$ abaixo do valor tabelado para uma peça de cobre usando a balança hidrostática.",
        "pergunta": "Como bolhas de ar aderidas à peça ou o toque leve no fundo distorcem a leitura de $P_{\\text{ap}}$ e o valor calculado de $\\rho_c$?",
        "dica": "Ambos reduzem $P_{\\text{ap}}$, inflando artificialmente $E = P - P_{\\text{ap}}$ e fazendo $\\rho_c = \\rho_f P/E$ sair menor que o real."
      },
      {
        "id": "m7-sp-3",
        "tipo": "situacao",
        "tag": "Bancada 7.3 • Engenharia Naval",
        "titulo": "Por que Navios Afundam Mais ao Entrar em um Rio?",
        "enunciado": "Um navio carregado navega do oceano ($\\rho = 1.025\\,\\text{kg/m}^3$) para um rio de água doce ($\\rho = 1.000\\,\\text{kg/m}^3$).",
        "pergunta": "Explique qualitativamente o que ocorre com a linha d'água e com o volume submerso $V_{\\text{sub}}$ para manter $E = P$.",
        "dica": "Como $\\rho_f$ cai cerca de $2{,}4\\%$, o casco precisa deslocar $2{,}4\\%$ a mais de volume ($V_{\\text{sub}} = m/\\rho_f$) para continuar sustentando o mesmo peso."
      }
    ]
  },
  "m8": {
    "tituloDeck": "Hidrodinâmica, Efeito Venturi, Torricelli & Usinas de Energia",
    "fonte": "Saggioro (Cap. 7) & Maceti BAE165 (Aula 5)",
    "aquecimento": [
      {
        "id": "m8-aq-1",
        "tag": "Aquecimento • Continuidade",
        "enunciado": "Ao reduzir o diâmetro de um tubo circular pela metade em regime permanente (fluido incompressível), a velocidade de escoamento:",
        "opcoes": [
          "Cai pela metade",
          "Permanece constante",
          "Dobra",
          "Quadruplica"
        ],
        "correta": 3,
        "explicacao": "Como $A = \\pi d^2/4$, dividir $d$ por $2$ divide a área por $4$. Pela continuidade $A_1 v_1 = A_2 v_2$, a velocidade quadruplica."
      },
      {
        "id": "m8-aq-2",
        "tag": "Aquecimento • Bernoulli / Venturi",
        "enunciado": "Em um tubo de Venturi horizontal ideal, na garganta estreita onde a velocidade do fluido é maior, a pressão estática é:",
        "opcoes": [
          "Maior que na entrada",
          "Menor que na entrada",
          "Igual à da entrada",
          "Sempre negativa"
        ],
        "correta": 1,
        "explicacao": "Pela equação de Bernoulli ($p + \\frac{1}{2}\\rho v^2 = \\text{cte}$), o aumento da energia cinética ocorre às custas da queda de pressão estática."
      },
      {
        "id": "m8-aq-3",
        "tag": "Aquecimento • Torricelli",
        "enunciado": "Em um tanque cilíndrico aberto de altura $H$ apoiado no chão, o jato horizontal de um pequeno furo tem <strong>alcance máximo</strong> quando o furo está a profundidade:",
        "opcoes": [
          "$h = 0{,}25\\,H$",
          "$h = 0{,}50\\,H$",
          "$h = 0{,}75\\,H$",
          "$h = H$"
        ],
        "correta": 1,
        "explicacao": "O alcance $x = 2\\sqrt{h(H-h)}$ é máximo exatamente em $h = H/2$, onde $x_{\\max} = H$."
      },
      {
        "id": "m8-aq-4",
        "tag": "Aquecimento • Usinas",
        "enunciado": "Qual grandeza NÃO entra diretamente na potência elétrica útil de uma usina hidrelétrica ($P = \\eta \\rho g Q H$)?",
        "opcoes": [
          "Vazão volumétrica $Q$",
          "Queda útil $H$",
          "Rendimento global $\\eta$",
          "Temperatura da água $T$"
        ],
        "correta": 3,
        "explicacao": "Hidrelétricas convertem energia potencial gravitacional ($\\rho g Q H$) em elétrica com alto rendimento ($\\approx 85\\%$–$92\\%$)."
      }
    ],
    "aprofundamento": [
      {
        "id": "m8-sp-1",
        "tipo": "situacao",
        "tag": "Bancada 8.1 • Garrafa de Torricelli",
        "titulo": "Validando o Alcance Máximo em h = H/2",
        "enunciado": "Em um tubo ou garrafa cilíndrica com três furos laterais ($0{,}2H$, $0{,}5H$ e $0{,}8H$), abra um furo de cada vez mantendo o topo destampado e meça o alcance horizontal $x$ na bandeja.",
        "pergunta": "Compare $x_{\\text{exp}}$ com $x_{\\text{teo}} = 2\\sqrt{h(H-h)}$. O que acontece se você tampar o topo da garrafa durante o escoamento?",
        "dica": "Os furos em $0{,}2H$ e $0{,}8H$ devem atingir quase o mesmo ponto ($0{,}8H$), enquanto o central alcança mais longe ($\\approx H$). Tampando o topo, a queda de pressão interna reduz e chega a parar o jato!"
      },
      {
        "id": "m8-sp-2",
        "tipo": "situacao",
        "tag": "Bancada 8.2 • Vazão Real vs. Teórica",
        "titulo": "Estimando o Coeficiente de Descarga C_d",
        "enunciado": "Colete $500\\,\\text{mL}$ ($5\\times 10^{-4}\\,\\text{m}^3$) em proveta usando o furo central e cronometre 3 vezes o tempo de enchimento.",
        "pergunta": "Calcule $Q_{\\text{exp}} = V/\\overline{\\Delta t}$ e compare com $Q_{\\text{teo}} = A_{\\text{furo}}\\sqrt{2gh}$. Por que $C_d = Q_{\\text{exp}}/Q_{\\text{teo}} < 1$?",
        "dica": "Em furos circulares de borda viva, a contração da veia fluida e o atrito viscoso na borda fazem $C_d$ situar-se tipicamente entre $0{,}60$ e $0{,}75$."
      },
      {
        "id": "m8-sp-3",
        "tipo": "situacao",
        "tag": "Bancada 8.3 • Engenharia de Usinas",
        "titulo": "Hidrelétrica vs. Termelétrica em Balanço Energético",
        "enunciado": "Uma PCH gera $2{,}4\\,\\text{MW}$ com $\\eta = 80\\%$, enquanto uma termelétrica a gás precisa gerar os mesmos $2{,}4\\,\\text{MW}$ com $\\eta = 35\\%$.",
        "pergunta": "Compare a potência bruta de entrada exigida e a potência perdida como calor em cada usina.",
        "dica": "PCH: $P_{\\text{bruta}} = 3{,}0\\,\\text{MW}$ (perda $0{,}6\\,\\text{MW}$). Termelétrica: $P_{\\text{comb}} \\approx 6{,}86\\,\\text{MW}$ (perda $\\approx 4{,}46\\,\\text{MW}$ lançada no ambiente!)."
      }
    ]
  },
  "m9": {
    "tituloDeck": "Termometria, Escalas Termométricas & Lei de Fourier",
    "fonte": "Saggioro (Cap. 8) & Maceti BAE165 (Aula 6.1–6.3, 6.6)",
    "aquecimento": [
      {
        "id": "m9-aq-1",
        "tag": "Aquecimento • Lei Zero",
        "enunciado": "Dois objetos (um de alumínio e outro de madeira) permanecem durante horas em uma sala a $22\\,\\text{°C}$. Podemos afirmar que:",
        "opcoes": [
          "O alumínio está mais frio",
          "A madeira está mais quente",
          "Ambos estão à mesma temperatura",
          "A madeira não troca calor"
        ],
        "correta": 2,
        "explicacao": "Pela Lei Zero e equilíbrio térmico, ambos estão a $22\\,\\text{°C}$. O alumínio parece mais frio apenas por conduzir calor da mão muito mais depressa."
      },
      {
        "id": "m9-aq-2",
        "tag": "Aquecimento • Variação ΔT",
        "enunciado": "A temperatura de um motor subiu $20\\,\\text{°C}$. Essa elevação corresponde, em Kelvin e em Fahrenheit, a:",
        "opcoes": [
          "$293\\,\\text{K}$ e $68\\,\\text{°F}$",
          "$20\\,\\text{K}$ e $36\\,\\text{°F}$",
          "$20\\,\\text{K}$ e $68\\,\\text{°F}$",
          "$293\\,\\text{K}$ e $36\\,\\text{°F}$"
        ],
        "correta": 1,
        "explicacao": "Para variações ($\\Delta T$): $\\Delta T_K = \\Delta T_C = 20\\,\\text{K}$ e $\\Delta T_F = 1{,}8 \\times 20 = 36\\,\\text{°F}$ (sem somar 32 nem 273!)."
      },
      {
        "id": "m9-aq-3",
        "tag": "Aquecimento • Escalas",
        "enunciado": "A única temperatura na qual um termômetro em Celsius e outro em Fahrenheit indicam o mesmo número é:",
        "opcoes": [
          "$0^\\circ$",
          "$32^\\circ$",
          "$-40^\\circ$",
          "$100^\\circ$"
        ],
        "correta": 2,
        "explicacao": "Resolvendo $x/5 = (x - 32)/9$, obtemos $4x = -160 \\implies x = -40$."
      },
      {
        "id": "m9-aq-4",
        "tag": "Aquecimento • Propagação",
        "enunciado": "Na garrafa térmica (frasco de Dewar), a camada de <strong>vácuo</strong> entre as paredes duplas tem como função principal impedir:",
        "opcoes": [
          "Apenas a irradiação",
          "A condução e a convecção",
          "A dilatação do vidro",
          "A queda de temperatura ambiente"
        ],
        "correta": 1,
        "explicacao": "Sem ar no espaço intermediário, não há meio material para condução nem convecção; já o espelhamento reduz a irradiação."
      }
    ],
    "aprofundamento": [
      {
        "id": "m9-sp-1",
        "tipo": "situacao",
        "tag": "Bancada 9.1 • Calibração Linear",
        "titulo": "Construindo e Validando uma Escala Termométrica Própria",
        "enunciado": "Marque no tubo capilar de um termômetro sem escala as posições $X_1$ (gelo fundente a $0\\,\\text{°C}$) e $X_2$ (água aquecida a $T_2$ medida pelo termômetro digital).",
        "pergunta": "Use a equação linear $\\frac{T_C}{T_2} = \\frac{X - X_1}{X_2 - X_1}$ para prever duas temperaturas intermediárias e compare com a leitura digital.",
        "dica": "Descreva a discrepância percentual e aponte como a espera pelo equilíbrio térmico e o erro de paralaxe afetam a aferição."
      },
      {
        "id": "m9-sp-2",
        "tipo": "situacao",
        "tag": "Bancada 9.2 • Lei de Fourier na Prática",
        "titulo": "Corrida Térmica: Cobre vs. Alumínio vs. Vidro",
        "enunciado": "Três hastes de mesmo comprimento e área com pequenas contas de manteiga presas na extremidade superior têm suas bases mergulhadas simultaneamente em água quente ($\\approx 85\\,\\text{°C}$).",
        "pergunta": "Ordene os materiais pelo tempo de queda da manteiga e explique a diferença usando a razão $k/L$ da Lei de Fourier.",
        "dica": "O cobre ($k \\approx 400$) vence primeiro, seguido do alumínio ($k \\approx 200$), enquanto o vidro ($k \\approx 0{,}8$) demora dezenas de vezes mais!"
      },
      {
        "id": "m9-sp-3",
        "tipo": "situacao",
        "tag": "Bancada 9.3 • Eficiência Térmica Predial",
        "titulo": "Reduzindo Perdas de Calor em Câmaras Frias",
        "enunciado": "Uma janela de vidro simples ($k = 0{,}80$, $L = 4\\,\\text{mm}$, $A = 2\\,\\text{m}^2$) separa um ambiente a $22\\,\\text{°C}$ do exterior a $2\\,\\text{°C}$.",
        "pergunta": "Calcule o fluxo $\\Phi$ pela janela e o fator de redução ao substituí-la por $2\\,\\text{cm}$ de isopor ($k = 0{,}04$).",
        "dica": "Vidro: $8.000\\,\\text{W}$. Isopor: $80\\,\\text{W}$ — uma redução de $100\\times$ nas perdas energéticas!"
      }
    ]
  },
  "m10": {
    "tituloDeck": "Calorimetria, Calor Latente, Curva de Aquecimento & Trocas de Calor",
    "fonte": "Saggioro (Cap. 9) & Maceti (BAE165, Aula 6.4–6.5)",
    "aquecimento": [
      {
        "id": "m10-aq-1",
        "tag": "Aquecimento • Calor Sensível",
        "enunciado": "Duas massas iguais de água ($c = 1{,}00$) e de ferro ($c = 0{,}11$) recebem a mesma quantidade de calor $Q$, sem mudar de fase. Qual delas sofre maior elevação de temperatura $\\Delta T$?",
        "opcoes": [
          "A água, pois tem maior $c$",
          "O ferro, pois tem menor $c$",
          "Ambas sofrem o mesmo $\\Delta T$",
          "Nenhuma aquece"
        ],
        "correta": 1,
        "explicacao": "Como $\\Delta T = Q/(mc)$, menor calor específico $c$ produz maior variação de temperatura."
      },
      {
        "id": "m10-aq-2",
        "tag": "Aquecimento • Calor Latente",
        "enunciado": "Durante a fusão do gelo puro ao nível do mar ($1\\,\\text{atm}$), a temperatura da mistura água + gelo:",
        "opcoes": [
          "Aumenta continuamente",
          "Diminui até $-10\\,\\text{°C}$",
          "Permanece constante em $0\\,\\text{°C}$",
          "Sobe instantaneamente para $100\\,\\text{°C}$"
        ],
        "correta": 2,
        "explicacao": "Na mudança de fase de uma substância pura sob pressão constante, todo calor é latente ($Q = mL$) e $T$ não varia."
      },
      {
        "id": "m10-aq-3",
        "tag": "Aquecimento • Fusão vs. Vaporização",
        "enunciado": "Para a mesma massa de água a $1\\,\\text{atm}$, a razão aproximada entre o calor de vaporização ($L_v = 540$) e o de fusão ($L_f = 80$) é:",
        "opcoes": [
          "$1{,}0$",
          "$2{,}5$",
          "$6{,}75$",
          "$10{,}0$"
        ],
        "correta": 2,
        "explicacao": "$540 / 80 = 6{,}75$: o patamar de ebulição é muito mais largo que o da fusão."
      },
      {
        "id": "m10-aq-4",
        "tag": "Aquecimento • Calorímetro Ideal",
        "enunciado": "Em um sistema termicamente isolado contendo corpos em diferentes temperaturas, a condição de equilíbrio térmico expressa-se por:",
        "opcoes": [
          "$\\sum Q_i &gt; 0$",
          "$\\sum Q_i = 0$",
          "$\\sum Q_i &lt; 0$",
          "$Q_1 = Q_2$ (sempre positivos)"
        ],
        "correta": 1,
        "explicacao": "Pela conservação de energia, o calor cedido (negativo) soma-se exatamente ao recebido (positivo), resultando em $\\sum Q_i = 0$."
      }
    ],
    "aprofundamento": [
      {
        "id": "m10-sp-1",
        "tipo": "situacao",
        "tag": "Bancada 10.1 • Calibração do Calorímetro",
        "titulo": "Medindo a Capacidade Térmica Real (C_cal)",
        "enunciado": "Seu grupo mistura $150\\,\\text{g}$ de água fria ($T_1$) com $150\\,\\text{g}$ de água aquecida ($T_2 \\approx 60\\,\\text{°C}$) em um calorímetro.",
        "pergunta": "Por que $T_{\\text{eq}}$ medida costuma ficar ligeiramente abaixo da média simples $(T_1 + T_2)/2$?",
        "dica": "Porque o próprio copo, o agitador e o termômetro absorvem parte do calor: $C_{\\text{cal}} = \\frac{m_2 c_a (T_2 - T_{\\text{eq}})}{T_{\\text{eq}} - T_1} - m_1 c_a$."
      },
      {
        "id": "m10-sp-2",
        "tipo": "situacao",
        "tag": "Bancada 10.2 • Identificação de Metais",
        "titulo": "Determinando o Calor Específico c_m de um Cilindro Metálico",
        "enunciado": "Um cilindro de massa conhecida aquecido a $90\\,\\text{°C}$ é imerso no calorímetro calibrado.",
        "pergunta": "Qual o impacto prático de transferir o cilindro molhado com água quente do banho-maria?",
        "dica": "Gotas de água a $90\\,\\text{°C}$ possuem $c$ muito maior que metais e transferem calor extra, superestimando o valor experimental de $c_m$!"
      },
      {
        "id": "m10-sp-3",
        "tipo": "situacao",
        "tag": "Bancada 10.3 • Teste de Fusão Parcial",
        "titulo": "Quando o Gelo Não Derrete Completamente",
        "enunciado": "Colocam-se $100\\,\\text{g}$ de gelo a $0\\,\\text{°C}$ em $200\\,\\text{g}$ de água a $20\\,\\text{°C}$ ($L_f = 80\\,\\text{cal/g}$).",
        "pergunta": "Mostre como evitar o erro de obter uma temperatura negativa falsa.",
        "dica": "Compare $Q_{\\text{disp}} = 200\\cdot 20 = 4.000\\,\\text{cal}$ com $Q_{\\text{fus}} = 100\\cdot 80 = 8.000\\,\\text{cal}$. Como $Q_{\\text{disp}} &lt; Q_{\\text{fus}}$, $T_{\\text{eq}} = 0\\,\\text{°C}$ e fundem apenas $50\\,\\text{g}$."
      }
    ]
  },
  "m11": {
    "tituloDeck": "Dilatação Térmica de Sólidos, Líquidos & Anomalia da Água",
    "fonte": "Saggioro (Cap. 10) & Maceti (BAE165, Aula 6.6–6.7)",
    "aquecimento": [
      {
        "id": "m11-aq-1",
        "tag": "Aquecimento • Furos",
        "enunciado": "Ao aquecer uniformemente uma chapa metálica que possui um furo circular no centro, o diâmetro do furo:",
        "opcoes": [
          "Diminui",
          "Permanece igual",
          "Aumenta",
          "Fecha completamente"
        ],
        "correta": 2,
        "explicacao": "A dilatação térmica isotrópica atua como uma ampliação uniforme: o furo cresce junto com a chapa."
      },
      {
        "id": "m11-aq-2",
        "tag": "Aquecimento • Coeficientes",
        "enunciado": "Para um sólido homogêneo e isotrópico com coeficiente linear $\\alpha$, a relação entre $\\alpha$, $\\beta$ e $\\gamma$ é:",
        "opcoes": [
          "$\\alpha = \\beta = \\gamma$",
          "$\\beta = 2\\alpha$ e $\\gamma = 3\\alpha$",
          "$\\beta = \\alpha^2$ e $\\gamma = \\alpha^3$",
          "$\\gamma = 2\\beta$"
        ],
        "correta": 1,
        "explicacao": "Cada dimensão adicional soma um fator $\\alpha$ na aproximação de 1ª ordem: $\\alpha/1 = \\beta/2 = \\gamma/3$."
      },
      {
        "id": "m11-aq-3",
        "tag": "Aquecimento • Lâmina Bimetálica",
        "enunciado": "Uma lâmina bimetálica une aço ($\\alpha = 12\\times 10^{-6}$) e cobre ($\\alpha = 17\\times 10^{-6}$). Ao ser aquecida, ela encurva:",
        "opcoes": [
          "Em direção ao aço",
          "Em direção ao cobre",
          "Permanece reta",
          "Quebra ao meio"
        ],
        "correta": 0,
        "explicacao": "O cobre dilata mais e fica no arco externo (convexo), curvando a lâmina em direção ao aço."
      },
      {
        "id": "m11-aq-4",
        "tag": "Aquecimento • Anomalia da Água",
        "enunciado": "Ao ser aquecida de $0\\,\\text{°C}$ para $4\\,\\text{°C}$, a água líquida pura:",
        "opcoes": [
          "Dilata muito rapidamente",
          "Contrai e atinge densidade máxima em $4\\,\\text{°C}$",
          "Ferve imediatamente",
          "Mantém volume constante"
        ],
        "correta": 1,
        "explicacao": "Entre $0\\,\\text{°C}$ e $4\\,\\text{°C}$ ocorre a contração anômala da água, atingindo $\\rho$ máxima em $\\approx 4\\,\\text{°C}$."
      }
    ],
    "aprofundamento": [
      {
        "id": "m11-sp-1",
        "tipo": "situacao",
        "tag": "Bancada 11.1 • Dilatômetro Linear",
        "titulo": "Obtendo α por Regressão Linear de ΔL × ΔT",
        "enunciado": "Com um tubo metálico de $L_0 = 500\\,\\text{mm}$ e um relógio comparador de $0{,}01\\,\\text{mm}$, registre $(T,\\, \\Delta L)$ durante o aquecimento.",
        "pergunta": "Qual é o significado físico da inclinação da reta $\\Delta L \\times \\Delta T$?",
        "dica": "Como $\\Delta L = (L_0\\alpha)\\Delta T$, a inclinação vale $L_0\\alpha$; basta dividir por $L_0$ (na mesma unidade de $\\Delta L$) para obter $\\alpha$ em $^\\circ\\text{C}^{-1}$."
      },
      {
        "id": "m11-sp-2",
        "tipo": "situacao",
        "tag": "Bancada 11.2 • Juntas Estruturais",
        "titulo": "Segurança Térmica em Tubulações e Pontes",
        "enunciado": "Um engenheiro precisa escolher entre aço ($\\alpha = 12\\times 10^{-6}$) e alumínio ($\\alpha = 24\\times 10^{-6}$) para uma linha rígida sujeita a $\\Delta T = 80\\,\\text{°C}$.",
        "pergunta": "Compare a dilatação de $10\\,\\text{m}$ de cada material.",
        "dica": "Aço: $9{,}6\\,\\text{mm}$. Alumínio: $19{,}2\\,\\text{mm}$ (exatamente o dobro, exigindo juntas maiores ou liras de dilatação!)."
      },
      {
        "id": "m11-sp-3",
        "tipo": "situacao",
        "tag": "Bancada 11.3 • Líquidos & Transbordamento",
        "titulo": "Interpretação de ΔV_aparente em Tanques de Combustível",
        "enunciado": "Um tanque metálico cheio de gasolina aquece $25\\,\\text{°C}$ sob o sol.",
        "pergunta": "Por que $\\Delta V_{\\text{ap}}$ usa $\\gamma_{\\text{ap}} = \\gamma_{\\text{gasolina}} - 3\\alpha_{\\text{aço}}$?",
        "dica": "Porque o volume interno do tanque também cresce com $\\gamma_{\\text{recip}} = 3\\alpha_{\\text{aço}}$, escondendo parte da expansão real da gasolina."
      }
    ]
  }
};
})();
