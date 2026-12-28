/* =========================================================================
   CFIS II — Guru (Tutor de Física II / FFT integrado ao módulo e à seção)
   Modo Híbrido: Proxy Google Apps Script (Gemini) + Tutor Local de FFT
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var historico = [];
  var interactionId = '';
  var aberto = false;
  var enviando = false;
  var ultimaChaveCtx = '';
  var usuarioJaInteragiu = false;
  var ultimaRespostaChip = {};

  var ROTULOS_SECAO = {
    conceito: 'Conceitos & Síntese',
    lab: 'Laboratório Interativo',
    bancada: 'Bancada & Experimentos',
    pratica: 'Exercícios & Prática'
  };

  /* =======================================================================
     BASE DE CONHECIMENTO DO GURU — CFIS II / FFT (M0–M11 × 4 SEÇÕES)
     ======================================================================= */
  var BANCO_MODULOS = {
    m0: {
      saudacoes: {
        conceito: 'Em <strong>M0</strong>, fazemos a ponte com Física I para destravar FFT: MRU/MUV, Torricelli, áreas em $v\\times t$, vetores e plano inclinado com DCL. Qual revisão você precisa agora?',
        lab: 'No <strong>Laboratório de M0</strong>, teste <em>Gráfico $v\\times t$ &amp; Área</em>, <em>Plano Inclinado &amp; DCL</em> e <em>Vetores &amp; Conversor SI</em>. Alterne os parâmetros e pergunte sobre qualquer sinal ou unidade!',
        bancada: 'Na <strong>Bancada de M0</strong>, investigamos <strong>Plano Inclinado, Ângulo Limite ($\\mu_e = \\tan\\theta_{\\lim}$) e Ponte de Torricelli</strong>. Quer ajuda para montar o DCL ou calcular a incerteza?',
        pratica: 'Hora de consolidar a base! Converta sempre para o SI antes de substituir nas equações e me chame se travar em sinais ou decomposição vetorial.'
      },
      chips: {
        conceito: [
          {
            rotulo: 'MRU vs MUV & Torricelli',
            pergunta: 'Quando usar MRU, MUV ou Torricelli na revisão de Física I?',
            resposta: '• **MRU ($a = 0$):** $s = s_0 + vt$.\n• **MUV ($a$ cte):** $v = v_0 + at$ e $s = s_0 + v_0 t + \\frac{1}{2}at^2$.\n• **Sem o tempo $t$:** use **Torricelli** → $v^2 = v_0^2 + 2a\\Delta s$.\n\nDica: liste as variáveis dadas e escolha a equação em que **não aparece** a variável desconhecida!'
          },
          {
            rotulo: 'Decompor peso (rampa)',
            pergunta: 'Como nunca confundir sen θ e cos θ no plano inclinado?',
            resposta: 'Teste o limite $\\theta \\to 0^\\circ$ (plano horizontal):\n• $P_x$ puxa ao longo do plano: no chão reto vale $0$ → **$P_x = mg\\sin\\theta$**.\n• $P_y$ aperta contra o plano: no chão reto vale $mg$ → **$P_y = mg\\cos\\theta$**.\n\nDepois aplique $\\sum F_x = ma$ e $N = mg\\cos\\theta$.'
          },
          {
            rotulo: 'Área em v × t',
            pergunta: 'O que representa a área e a inclinação em um gráfico v × t?',
            resposta: '• **Inclinação** da reta = aceleração ($a = \\Delta v / \\Delta t$).\n• **Área** sob a curva = deslocamento ($\\Delta s$).\n\nÁreas abaixo do eixo $t$ entram **negativas** no deslocamento e **positivas (em módulo)** na distância total percorrida!'
          },
          {
            rotulo: 'Conversor SI rápido',
            pergunta: 'Quais conversões para o SI são indispensáveis em CFIS II / FFT?',
            resposta: '• $\\text{km/h} \\xrightarrow{\\div 3{,}6} \\text{m/s}$\n• $\\text{cm} \\to 10^{-2}\\,\\text{m}$ | $\\text{cm}^2 \\to 10^{-4}\\,\\text{m}^2$ | $\\text{cm}^3 \\to 10^{-6}\\,\\text{m}^3$\n• $\\text{L} \\to 10^{-3}\\,\\text{m}^3$ | $\\text{g/cm}^3 \\xrightarrow{\\times 1000} \\text{kg/m}^3$\n• $1\\,\\text{atm} \\approx 1{,}013\\times 10^5\\,\\text{Pa}$.'
          }
        ],
        lab: [
          {
            rotulo: 'Ler área v × t',
            pergunta: 'Na bancada Gráfico v × t, por que a área de um trapézio dá o deslocamento?',
            resposta: 'Porque a área integra a velocidade no tempo ($\\Delta s = \\int v\\,dt$). Em um trecho de MUV de $v_0$ a $v_f$, a área é $\\frac{(v_0 + v_f)}{2}\\Delta t$ — exatamente o deslocamento médio!'
          },
          {
            rotulo: 'Ângulo limite μₑ',
            pergunta: 'No simulador Plano Inclinado, por que a massa não muda o ângulo limite?',
            resposta: 'Na iminência de escorregar: $mg\\sin\\theta_{\\lim} = \\mu_e mg\\cos\\theta_{\\lim}$. A massa **$m$** e **$g$** se cancelam, sobrando:\n$$\\mu_e = \\tan\\theta_{\\lim}$$\nExperimente variar a massa no simulador e confirme!'
          },
          {
            rotulo: 'Vetores e projeção',
            pergunta: 'Na bancada Vetores, como somar duas forças que fazem ângulo entre si?',
            resposta: 'Decomponha cada vetor em $x$ e $y$ ($F_x = F\\cos\\theta$, $F_y = F\\sin\\theta$), some as componentes separadamente ($R_x = \\sum F_x$, $R_y = \\sum F_y$) e feche com Pitágoras: $R = \\sqrt{R_x^2 + R_y^2}$!'
          },
          {
            rotulo: 'Ponte p/ M1 (W)',
            pergunta: 'Como a decomposição vetorial daqui reaparece em Trabalho (M1)?',
            resposta: 'No **M1**, o trabalho $W = Fd\\cos\\theta$ usa exatamente a **componente paralela** ao deslocamento ($F\\cos\\theta$)! Dominar projeção de vetores agora evita 90% dos erros de sinal depois.'
          }
        ],
        bancada: [
          {
            rotulo: 'Medir μₑ = tan θ',
            pergunta: 'Como determinar μₑ com boa precisão na bancada de plano inclinado?',
            resposta: 'Eleve a rampa **devagar e sem trancos** até o exato ângulo em que o bloco inicia o movimento. Repita **5 medidas** de $\\theta_{\\lim}$, calcule a média e use $\\mu_e = \\tan\\bar{\\theta}_{\\lim}$ (conferindo se a calculadora está em **DEG**!).'
          },
          {
            rotulo: 'Ponte de Torricelli',
            pergunta: 'Como ligar a aceleração medida na rampa à equação de Torricelli?',
            resposta: 'Soltando o bloco do repouso ($v_0 = 0$) ao longo de uma distância $d$:\n$$v^2 = 2ad \\implies a = \\frac{v^2}{2d}$$\nCompare esse $a$ experimental com $g(\\sin\\theta - \\mu_c\\cos\\theta)$!'
          },
          {
            rotulo: 'Fontes de erro',
            pergunta: 'Por que o valor experimental de μₑ costuma variar entre tentativas?',
            resposta: 'As principais fontes são: pequenas variações de **rugosidade** ao longo da pista, poeira/umidade, **vibração** ao elevar a rampa e erro de paralaxe na leitura do transferidor.'
          },
          {
            rotulo: 'DCL obrigatório',
            pergunta: 'Quais forças precisam aparecer no DCL do relatório da bancada?',
            resposta: 'Sempre desenhe: **Peso $\\vec{P}$** (vertical p/ baixo), **Normal $\\vec{N}$** (perpendicular à rampa) e **Atrito $\\vec{f}_e$** (subindo a rampa, contra a tendência de escorregar). Mostre também os eixos $x$ e $y$ inclinados!'
          }
        ],
        pratica: [
          {
            rotulo: 'Erros comuns em M0',
            pergunta: 'Quais os erros mais frequentes em exercícios de revisão?',
            resposta: 'Top 4:\n1. Esquecer de dividir $\\text{km/h}$ por $3{,}6$;\n2. Assumir $N = mg$ em rampas (o certo é $mg\\cos\\theta$);\n3. Errar o sinal da aceleração na frenagem;\n4. Somar vetores em ângulo como se fossem escalares.'
          },
          {
            rotulo: 'Checklist pré-conta',
            pergunta: 'O que conferir antes de fazer as contas de qualquer exercício?',
            resposta: '1. Todos os dados no **SI** ($\\text{m}, \\text{s}, \\text{kg}, \\text{N}$)?\n2. Eixos e sentido positivo desenhados?\n3. Equação escolhida sem variável sobrando?\n4. Resultado final com unidade e ordem de grandeza realista?'
          },
          {
            rotulo: 'Normal ≠ Peso',
            pergunta: 'Quando a força normal deixa de ser igual ao peso mg?',
            resposta: 'Sempre que houver **inclinação** ($N = mg\\cos\\theta$), **força externa inclinada** ($N = mg \\mp F\\sin\\theta$) ou **aceleração vertical** (elevador: $N = m(g \\pm a)$)!'
          },
          {
            rotulo: 'Estratégia p/ SPs',
            pergunta: 'Como organizar uma Situação-Problema de Física II / FFT?',
            resposta: 'Estruture em 4 blocos: **(1)** Dados no SI + hipóteses; **(2)** Esquema/DCL; **(3)** Desenvolvimento literal antes dos números; **(4)** Resultado no SI com interpretação física/técnica!'
          }
        ]
      },
      dicaGeral: 'Converta tudo para o SI, desenhe os eixos e o DCL e verifique qual variável está ausente para escolher a equação certa.'
    },

    m1: {
      saudacoes: {
        conceito: 'Em <strong>M1</strong>, estudamos <strong>Trabalho ($W = Fd\\cos\\theta$), Força Variável (área $F\\times d$), Potência ($P = W/\\Delta t = Fv$) e Rendimento ($\\eta$)</strong>. Qual conceito ou unidade quer destravar?',
        lab: 'No <strong>Laboratório de M1</strong>, explore <em>$W = F\\cdot d\\cdot\\cos\\theta$</em>, <em>Força Variável</em> e <em>Potência &amp; $\\eta$</em>. Varie $\\theta$ entre $0^\\circ$, $90^\\circ$ e $180^\\circ$ para ver o sinal do trabalho!',
        bancada: 'Na <strong>Bancada de M1</strong>, medimos <strong>Tração Oblíqua com Dinamômetro &amp; Potência Mecânica</strong>. Quer ajuda para tratar o gráfico $F\\cos\\theta \\times d$ ou o rendimento?',
        pratica: 'Nos exercícios de <strong>Trabalho &amp; Potência</strong>, confira sempre o ângulo $\\theta$ entre $\\vec{F}$ e $\\vec{d}$ — e cuidado com $\\text{cv}$, $\\text{hp}$ e $\\text{kWh}$!'
      },
      chips: {
        conceito: [
          {
            rotulo: 'Sinal do Trabalho',
            pergunta: 'Quando o trabalho é motor (+), resistente (−) ou nulo (0)?',
            resposta: 'Observe o ângulo $\\theta$ entre $\\vec{F}$ e o **deslocamento $\\vec{d}$**:\n• **$0^\\circ \\le \\theta < 90^\\circ$:** $W > 0$ (**motor**, fornece energia).\n• **$\\theta = 90^\\circ$:** $W = 0$ (**nulo** — ex.: normal e força centrípeta!).\n• **$90^\\circ < \\theta \\le 180^\\circ$:** $W < 0$ (**resistente**, ex.: atrito).'
          },
          {
            rotulo: 'Área F × d',
            pergunta: 'Como calcular o trabalho quando a força varia com a posição?',
            resposta: 'Calcule a **área sob o gráfico $F \\times d$** ($W = \\int F(x)\\,dx$):\n• Retângulo: $b\\cdot h$ | Triângulo: $\\frac{b\\cdot h}{2}$ | Trapézio: $\\frac{(B+b)h}{2}$.\n• Área **acima** do eixo é positiva; **abaixo** do eixo é negativa!'
          },
          {
            rotulo: 'Potência & Rendimento',
            pergunta: 'Como relacionar P_útil, P_total e rendimento η sem errar?',
            resposta: '$$P = \\frac{W}{\\Delta t} = F\\cdot v \\qquad \\eta = \\frac{P_{\\text{útil}}}{P_{\\text{total}}} = \\frac{P_{\\text{útil}}}{P_{\\text{útil}} + P_{\\text{dissipada}}}$$\nComo sempre há perdas, **$0 < \\eta < 1$** (ou $<100\\%$): a potência de entrada ($P_{\\text{total}}$) é sempre **maior** que a útil!'
          },
          {
            rotulo: 'cv, hp, kW e kWh',
            pergunta: 'Como converter cv, hp, kW e kWh para o SI?',
            resposta: '• **Potência:** $1\\,\\text{kW} = 1000\\,\\text{W}$ | $1\\,\\text{cv} \\approx 735{,}5\\,\\text{W}$ | $1\\,\\text{hp} \\approx 745{,}7\\,\\text{W}$.\n• **Energia:** **$1\\,\\text{kWh} = 3{,}6\\times 10^6\\,\\text{J}$** (kWh é **energia**, não potência!).'
          }
        ],
        lab: [
          {
            rotulo: 'Ângulo θ = 90°',
            pergunta: 'No simulador W = Fd cos θ, por que o trabalho zera exatamente em 90°?',
            resposta: 'Porque em $90^\\circ$ toda a força atua **perpendicularmente** ao movimento (só aperta ou puxa para cima), sem nenhuma componente paralela ao deslocamento ($\\cos 90^\\circ = 0$).'
          },
          {
            rotulo: 'Força variável',
            pergunta: 'Na bancada Força Variável, por que multiplicar F_max · d dá errado?',
            resposta: 'Porque $F$ não atuou com valor máximo o tempo todo! Se o gráfico for triangular, por exemplo, $W = \\frac{F_{\\max}\\cdot d}{2}$ (metade do retângulo!).'
          },
          {
            rotulo: 'Bomba & η',
            pergunta: 'Na bancada Potência & η, o que muda quando o rendimento cai de 80% para 50%?',
            resposta: 'Para entregar a mesma potência útil $P_{\\text{útil}}$, a potência consumida $P_{\\text{total}} = P_{\\text{útil}}/\\eta$ **salta drasticamente**, e o restante vira calor/ruído ($P_{\\text{diss}} = P_{\\text{total}} - P_{\\text{útil}}$)!'
          },
          {
            rotulo: 'Caso P = F · v',
            pergunta: 'Quando posso usar P = F · v em vez de W / Δt?',
            resposta: 'Quando a força é constante e o corpo se move com velocidade constante (ou para potência **instantânea** usando $v$ naquele instante). Converta sempre $v$ para **m/s**!'
          }
        ],
        bancada: [
          {
            rotulo: 'Tração oblíqua',
            pergunta: 'Como medir o trabalho real na bancada com dinamômetro inclinado?',
            resposta: 'Meça o módulo $F$ no dinamômetro, o ângulo $\\theta$ com o eixo da pista e a distância $d$. Apenas a projeção horizontal realiza trabalho: $W = (F\\cos\\theta)\\cdot d$.'
          },
          {
            rotulo: 'Cuidado com g',
            pergunta: 'Preciso multiplicar a leitura do dinamômetro por g?',
            resposta: 'Depende da escala! Se o dinamômetro já marca em **Newtons (N)**, use direto. Se marcar em **kgf**, multiplique por $9{,}81$ para converter para **N**!'
          },
          {
            rotulo: 'Calcular P média',
            pergunta: 'Como achar a potência mecânica média da puxada na bancada?',
            resposta: 'Divida o trabalho calculado $W$ (em J) pelo tempo cronometrado $\\Delta t$ (em s): $P_m = W / \\Delta t$ (em Watts). Repita 3 vezes para reduzir erro de cronometragem.'
          },
          {
            rotulo: 'Atrito no bloco',
            pergunta: 'Se o bloco anda em MRU sob tração oblíqua, qual é o trabalho do atrito?',
            resposta: 'Em MRU ($\\Delta v = 0$), o trabalho resultante é nulo — logo $W_{\\text{atrito}} = -W_{\\text{tração}} = -Fd\\cos\\theta$.'
          }
        ],
        pratica: [
          {
            rotulo: 'Erros comuns em M1',
            pergunta: 'Quais as maiores armadilhas em exercícios de Trabalho e Potência?',
            resposta: 'Top 4:\n1. Esquecer o **$\\cos\\theta$** ou usar o ângulo errado;\n2. Confundir **kWh** (energia) com **kW** (potência);\n3. Multiplicar $P_{\\text{útil}}$ por $\\eta$ em vez de **dividir** ($P_{\\text{total}} = P_{\\text{útil}}/\\eta$);\n4. Não converter $\\text{cv}/\\text{hp}$ para **W** ou tempo de min/h para **s**.'
          },
          {
            rotulo: 'Bomba d\'água',
            pergunta: 'Como calcular a potência útil de uma bomba elevando água?',
            resposta: 'Use $P_{\\text{útil}} = \\frac{mgh}{\\Delta t} = \\rho Q g h$ (onde $Q = V/\\Delta t$ é a vazão em **m³/s**!). Depois divida pelo rendimento $\\eta$ para achar a potência elétrica do motor.'
          },
          {
            rotulo: 'Trabalho da normal',
            pergunta: 'Por que a normal geralmente não realiza trabalho?',
            resposta: 'Porque ela é perpendicular à superfície de apoio — logo faz **$90^\\circ$** com o deslocamento (exceção: quando a própria superfície se move na direção da normal, como um **elevador**!).'
          },
          {
            rotulo: 'Custo em reais',
            pergunta: 'Como calcular o gasto de energia elétrica em R$?',
            resposta: 'Multiplique potência em **kW** pelo tempo em **horas** para achar energia em **kWh**, e multiplique pela tarifa (R$/kWh)!'
          }
        ]
      },
      dicaGeral: 'Identifique o ângulo $\\theta$ entre $\\vec{F}$ e $\\vec{d}$, verifique se $F$ é constante ou variável (área) e converta $\\text{cv/hp}$, $\\text{km/h}$ e $\\text{min/h}$ para o SI.'
    },

    m2: {
      saudacoes: {
        conceito: 'Em <strong>M2</strong>, conectamos trabalho às formas de energia: <strong>Teorema da Energia Cinética ($W_R = \\Delta E_c$), Força Peso ($W_P = \\pm mgh$) e Força Elástica (Hooke, $E_{\\text{pel}} = \\frac{1}{2}kx^2$)</strong>.',
        lab: 'No <strong>Laboratório de M2</strong>, explore <em>Bancada TEC</em>, <em>Força Peso</em> e <em>Mola (Hooke)</em>. Compare a área $F\\times x$ com $\\frac{1}{2}kx^2$!',
        bancada: 'Na <strong>Bancada de M2</strong>, determinamos a <strong>Constante Elástica ($k$), Área $F\\times x$ &amp; Verificação do TEC</strong> com dados experimentais.',
        pratica: 'Nos exercícios de <strong>M2</strong>, atenção ao sinal de $W_P = \\pm mgh$ e lembre de converter a deformação $x$ da mola de **cm → m**!'
      },
      chips: {
        conceito: [
          {
            rotulo: 'TEC: W_R = ΔE_c',
            pergunta: 'Como aplicar o Teorema da Energia Cinética sem errar sinais?',
            resposta: '$$W_{\\text{resultante}} = \\Delta E_c = \\frac{1}{2}mv_f^2 - \\frac{1}{2}mv_i^2$$\nSome o trabalho de **todas** as forças (motor, atrito, peso, mola) com seus respectivos sinais! Se o corpo para, $v_f = 0 \\implies W_R = -\\frac{1}{2}mv_i^2$.'
          },
          {
            rotulo: 'Trabalho do Peso',
            pergunta: 'Por que o trabalho da força peso não depende da trajetória?',
            resposta: 'Porque o peso é uma força **conservativa**: só importa o desnível vertical $h$!\n• **Descendo:** $W_P = +mgh$.\n• **Subindo:** $W_P = -mgh$.\nEm rampa, curva ou queda livre com mesmo $h$, o valor de $W_P$ é idêntico!'
          },
          {
            rotulo: 'Lei de Hooke & E_pel',
            pergunta: 'Como calcular o trabalho e a energia da mola?',
            resposta: 'Pela Lei de Hooke ($F = kx$), o gráfico $F \\times x$ é um **triângulo** de base $x$ e altura $kx$:\n$$E_{\\text{pel}} = \\frac{1}{2}kx^2$$\n*Cuidado:* para ir de $x_1$ a $x_2$, o trabalho da mola é $W_{\\text{mola}} = -\\frac{1}{2}k(x_2^2 - x_1^2)$ (não é $\\frac{1}{2}k(x_2-x_1)^2$!).'
          },
          {
            rotulo: 'Dobrar v quadruplica E_c',
            pergunta: 'Por que dobrar a velocidade de um carro multiplica a distância de frenagem por 4?',
            resposta: 'Como $E_c = \\frac{1}{2}mv^2$, dobrar $v$ **quadruplica $E_c$**! Com força de frenagem constante ($W_{\\text{atrito}} = -f_a d = -E_c$), a distância $d$ precisa ser **4× maior**.'
          }
        ],
        lab: [
          {
            rotulo: 'Bancada TEC',
            pergunta: 'No simulador TEC, o que acontece quando W_motor e W_atrito se igualam?',
            resposta: 'A resultante é $W_R = 0 \\implies \\Delta E_c = 0$: o corpo se move em **velocidade constante (MRU)** — toda a energia entregue é dissipada pelo atrito!'
          },
          {
            rotulo: 'Trajetória no Peso',
            pergunta: 'Na bancada Força Peso, o trabalho muda se eu inclinar mais a rampa mantendo h?',
            resposta: '**Não!** A rampa mais comprida tem componente $mg\\sin\\theta$ menor, mas percorre uma distância $d = h/\\sin\\theta$ maior — e $\\sin\\theta$ se cancela sempre dando $\\pm mgh$!'
          },
          {
            rotulo: 'Gráfico da Mola',
            pergunta: 'Na bancada Mola (Hooke), o que representa a inclinação da reta F × x?',
            resposta: 'É exatamente a **constante elástica $k = F/x$** (em N/m)! Quanto mais rígida a mola, mais íngreme a reta e maior a área triangular $\\frac{1}{2}kx^2$ para o mesmo $x$.'
          },
          {
            rotulo: 'Unidade de k',
            pergunta: 'A mola deu k = 2 N/cm. Como converto para N/m?',
            resposta: 'Multiplique por **100** (pois $1\\,\\text{m} = 100\\,\\text{cm}$): $2\\,\\text{N/cm} = 200\\,\\text{N/m}$. Se esticar $10\\,\\text{cm}$ ($0{,}1\\,\\text{m}$), $E_{\\text{pel}} = \\frac{1}{2}(200)(0{,}1)^2 = 1\\,\\text{J}$!'
          }
        ],
        bancada: [
          {
            rotulo: 'Achar k pelo MMQ',
            pergunta: 'Como obter a constante elástica k na bancada usando o ajuste linear?',
            resposta: 'Plote a força peso aplicada $F = mg$ (em N) contra a deformação $\\Delta x$ (em m). O coeficiente angular da reta $F = k\\Delta x$ é a constante $k$ — e o $R^2$ mede a linearidade elástica!'
          },
          {
            rotulo: 'Validar TEC',
            pergunta: 'Como comparar o trabalho líquido W_R com ΔE_c na bancada?',
            resposta: 'Calcule a área sob $F\\times x$ (ou $F_R d$) para achar $W_R$, meça $v_f$ para achar $\\Delta E_c = \\frac{1}{2}mv_f^2$, e reporte o erro percentual $\\frac{|W_R - \\Delta E_c|}{\\Delta E_c}\\times 100\\%$.'
          },
          {
            rotulo: 'Limite de Hooke',
            pergunta: 'O que acontece se passarmos do limite elástico da mola na bancada?',
            resposta: 'Ela sofre **deformação plástica permanente** — a curva $F\\times x$ deixa de ser uma reta e a fórmula $\\frac{1}{2}kx^2$ deixa de valer!'
          },
          {
            rotulo: 'Zero da mola',
            pergunta: 'Na bancada, devo usar o comprimento total L ou apenas a elongação Δx = L − L₀?',
            resposta: 'Use **sempre apenas a deformação $\\Delta x = L - L_0$** (em relação ao comprimento natural relaxado $L_0$)!'
          }
        ],
        pratica: [
          {
            rotulo: 'Erros comuns em M2',
            pergunta: 'Quais os erros mais comuns em exercícios de TEC, Peso e Hooke?',
            resposta: 'Top 4:\n1. Não converter $x$ da mola de **cm → m** antes de elevar ao quadrado;\n2. Usar $\\frac{1}{2}k(x_2 - x_1)^2$ em vez de $\\frac{1}{2}k(x_2^2 - x_1^2)$;\n3. Errar o sinal de $W_{\\text{atrito}}$ (é sempre **negativo**!) ou de $W_P$ na subida;\n4. Esquecer o termo $\\frac{1}{2}mv_i^2$ quando o corpo não parte do repouso.'
          },
          {
            rotulo: 'Frenagem via TEC',
            pergunta: 'Como achar a distância de parada de um bloco com atrito pelo TEC?',
            resposta: 'Sem precisar de aceleração nem tempo: $-\\mu mg d = 0 - \\frac{1}{2}mv_0^2 \\implies d = \\frac{v_0^2}{2\\mu g}$!'
          },
          {
            rotulo: 'Mola esticada + solta',
            pergunta: 'Um bloco cai e comprime uma mola vertical. Qual a altura total h?',
            resposta: 'Se ele cai uma altura $H$ antes de tocar a mola e ainda afunda $x$, o peso percorre **$h = H + x$**! Logo $mg(H + x) = \\frac{1}{2}kx^2$ (cai numa equação de 2º grau).'
          },
          {
            rotulo: 'Velocidade em km/h',
            pergunta: 'Achei E_c usando v em km/h. Deu muito alto!',
            resposta: 'Sim! Por causa do quadrado ($v^2$), esquecer de dividir por $3{,}6$ multiplica $E_c$ por **$3{,}6^2 = 12{,}96\\times$**! Converta para $\\text{m/s}$ na primeira linha.'
          }
        ]
      },
      dicaGeral: 'Liste todas as forças que atuam, converta $v$ para $\\text{m/s}$ e $x$ da mola para $\\text{m}$, e aplique $W_R = \\Delta E_c$ respeitando o sinal de cada trabalho.'
    },

    m3: {
      saudacoes: {
        conceito: 'Em <strong>M3</strong>, aplicamos a <strong>Conservação da Energia Mecânica ($E_m = E_c + E_{pg} + E_{\\text{pel}}$)</strong>, sistemas dissipativos ($E_{m,f} = E_{m,i} - |W_{\\text{atrito}}|$) e eficiência energética.',
        lab: 'No <strong>Laboratório de M3</strong>, teste <em>Pista Conservativa</em>, <em>Mola + Rampa</em> e <em>Pêndulo Simples</em>. Acompanhe as barras de energia se trocando em tempo real!',
        bancada: 'Na <strong>Bancada de M3</strong>, fazemos o <strong>Balanço de Energia Mecânica em Rampa &amp; Pêndulo Simples</strong> quantificando eventuais perdas por atrito.',
        pratica: 'Nos exercícios de <strong>Conservação de Energia</strong>, escolha sempre o **nível $h = 0$** no ponto mais baixo e pergunte logo no início: *há atrito ou força dissipativa?*'
      },
      chips: {
        conceito: [
          {
            rotulo: 'Conservativo vs Dissip.',
            pergunta: 'Quando E_m se conserva e quando preciso descontar o atrito?',
            resposta: '• **Sem atrito / arrasto:** $E_{m,i} = E_{m,f}$.\n• **Com atrito ($f_a$):** $E_{m,f} = E_{m,i} - |W_{\\text{atrito}}|$ (ou $E_{m,i} + W_{\\text{nc}} = E_{m,f}$, lembrando que $W_{\\text{atrito}} < 0$!).'
          },
          {
            rotulo: 'Referencial h = 0',
            pergunta: 'Onde escolher o nível de referência h = 0 para facilitar as contas?',
            resposta: 'Escolha $h = 0$ no **ponto mais baixo** do trajeto! Assim nenhuma altura fica negativa e uma das energias potenciais já zera automaticamente.'
          },
          {
            rotulo: 'Altura no pêndulo',
            pergunta: 'Como calcular a altura h de um pêndulo de comprimento L inclinado de θ?',
            resposta: 'Por trigonometria direta:\n$$h = L(1 - \\cos\\theta)$$\nNo ponto mais baixo ($\\theta = 0^\\circ$): $v = \\sqrt{2gL(1 - \\cos\\theta)}$!'
          },
          {
            rotulo: 'Energia perdida → calor',
            pergunta: 'Para onde vai a diferença E_m,i − E_m,f em um sistema dissipativo?',
            resposta: 'A energia **total** continua conservada! A parcela perdida da energia mecânica vira **energia térmica (calor)** e som — exatamente a ponte para a parte térmica do curso (**M9–M10**).'
          }
        ],
        lab: [
          {
            rotulo: 'Pista Conservativa',
            pergunta: 'Na bancada Pista Conservativa, por que a energia total E_m não muda sem atrito?',
            resposta: 'Porque $E_c$ e $E_{pg}$ se convertem uma na outra com soma constante! Quando o atrito é ligado, observe a barra de **energia térmica** crescer exatamente na mesma taxa em que $E_m$ cai.'
          },
          {
            rotulo: 'Mola + Rampa',
            pergunta: 'Na bancada Mola + Rampa, como achar a altura máxima alcançada pelo bloco?',
            resposta: 'Iguale a energia inicial da mola à potencial final (descontando o atrito na rampa, se houver):\n$$\\frac{1}{2}kx^2 = mgh + \\mu mg\\cos\\theta\\cdot\\frac{h}{\\sin\\theta}$$'
          },
          {
            rotulo: 'Pêndulo Simples',
            pergunta: 'Na bancada Pêndulo, qual o ponto de maior velocidade e maior tração?',
            resposta: 'O **ponto mais baixo** ($\\theta = 0^\\circ$)! Ali toda $E_{pg}$ virou $E_c$ (maior $v$), e a tração precisa vencer o peso **mais** a centrípeta: $T = mg + mv^2/L$.'
          },
          {
            rotulo: 'Loop vertical',
            pergunta: 'Qual a altura mínima para um carrinho completar um looping de raio R sem cair?',
            resposta: 'No topo, a condição limite é $N = 0 \\implies v_{\\text{topo}} = \\sqrt{gR}$. Conservando energia: $mg h_{\\min} = mg(2R) + \\frac{1}{2}m(gR) \\implies \\mathbf{h_{\\min} = \\frac{5}{2}R}$!'
          }
        ],
        bancada: [
          {
            rotulo: 'Balanço na rampa',
            pergunta: 'Como quantificar a eficiência mecânica na descida da rampa?',
            resposta: 'Meça $E_{m,i} = mgh$ no topo e $E_{m,f} = \\frac{1}{2}mv_f^2$ na base. A perda é $E_{\\text{diss}} = E_{m,i} - E_{m,f}$ e o rendimento vale $\\eta = \\frac{E_{m,f}}{E_{m,i}}\\times 100\\%$.'
          },
          {
            rotulo: 'Medir v na base',
            pergunta: 'Como validar se o pêndulo conserva energia no experimento?',
            resposta: 'Compare $v_{\\text{teór}} = \\sqrt{2gL(1-\\cos\\theta)}$ com a velocidade medida pelo sensor no ponto mais baixo. A diferença indica a fração dissipada pelo arrasto do ar e atrito no pino.'
          },
          {
            rotulo: 'Limites do modelo',
            pergunta: 'Quais perdas reais ignoramos no balanço ideal de energia?',
            resposta: 'Resistência do ar, atrito de rolamento, vibração da pista e, em esferas/cilindros que rolam, a **energia cinética de rotação** ($\\frac{1}{2}I\\omega^2$)!'
          },
          {
            rotulo: 'Crise energética',
            pergunta: 'Como o conceito de perdas mecânicas se conecta à eficiência de máquinas reais?',
            resposta: 'Cada etapa de conversão (térmica → mecânica → elétrica) tem $\\eta_i < 1$. A eficiência global é o **produto** $\\eta_{\\text{total}} = \\eta_1\\cdot\\eta_2\\cdots$, sempre menor que o pior estágio!'
          }
        ],
        pratica: [
          {
            rotulo: 'Erros comuns em M3',
            pergunta: 'Quais erros derrubam questões de conservação de energia?',
            resposta: 'Top 4:\n1. Usar $E_{m,i} = E_{m,f}$ ignorando o **atrito** citado no enunciado;\n2. Somar $W_{\\text{atrito}}$ com sinal **$+$** no lado final;\n3. Errar $h = L(1 - \\cos\\theta)$ no pêndulo (usando $L\\cos\\theta$!);\n4. Esquecer a energia da mola ou a velocidade inicial.'
          },
          {
            rotulo: 'Achar perda %',
            pergunta: 'Como calcular o percentual de energia dissipada?',
            resposta: '$$\\text{\\% dissipada} = \\frac{E_{m,i} - E_{m,f}}{E_{m,i}}\\times 100\\%$$'
          },
          {
            rotulo: 'Atenção ao sinal no loop',
            pergunta: 'Por que a altura mínima no loop é 2,5R e não 2R?',
            resposta: 'Se saísse de $2R$, o carrinho chegaria ao topo com **$v = 0$** e cairia antes! Ele precisa sobrar energia equivalente a $0{,}5R$ para manter a aceleração centrípeta $v^2/R = g$ no topo.'
          },
          {
            rotulo: 'Passos rápidos',
            pergunta: 'Qual é o roteiro de 3 passos para qualquer questão de M3?',
            resposta: '1. Marque os pontos $i$ e $f$ e defina $h = 0$;\n2. Liste quais energias existem em $i$ e em $f$ ($E_c, E_{pg}, E_{\\text{pel}}$);\n3. Iguale $E_{m,i} + W_{\\text{nc}} = E_{m,f}$ e isole a incógnita!'
          }
        ]
      },
      dicaGeral: 'Escolha os pontos inicial e final, fixe $h = 0$ no ponto mais baixo e aplique $E_{m,i} - |W_{\\text{atrito}}| = E_{m,f}$ (lembrando $E_c, E_{pg}, E_{\\text{pel}}$).'
    },

    m4: {
      saudacoes: {
        conceito: 'Em <strong>M4</strong>, exploramos as <strong>3 Leis de Kepler, a Gravitação Universal ($F = GMm/r^2$) e Órbitas Circulares</strong>. Quer revisar a 3ª Lei ou o cálculo do raio orbital?',
        lab: 'No <strong>Laboratório de M4</strong>, simule a <em>Órbita de Kepler</em> e o <em>Satélite Orbital</em>. Repare como a velocidade cresce no periélio e diminui no afélio!',
        bancada: 'Na <strong>Bancada de M4</strong>, verificamos a <strong>3ª Lei de Kepler com Dados Planetários &amp; Pêndulo para $g_0$</strong>.',
        pratica: 'Nos exercícios de <strong>Gravitação</strong>, o erro nº 1 é usar a **altitude $h$** no lugar do **raio orbital $r = R + h$** — fique ligado!'
      },
      chips: {
        conceito: [
          {
            rotulo: '3 Leis de Kepler',
            pergunta: 'Pode resumir as 3 Leis de Kepler de forma direta?',
            resposta: '• **1ª Lei (Órbitas):** elipses com o Sol em um dos **focos**.\n• **2ª Lei (Áreas):** $A_1/\\Delta t = A_2/\\Delta t$ (planeta anda **mais rápido no periélio** e mais devagar no afélio).\n• **3ª Lei (Harmônica):** $T^2 / r^3 = k$ (mesmo $k$ para corpos orbitando o **mesmo astro central**!).'
          },
          {
            rotulo: 'r = R + h (cuidado!)',
            pergunta: 'Qual a diferença entre altitude h e raio orbital r?',
            resposta: 'A distância na Gravitação é medida **centro a centro**:\n$$r = R_{\\text{planeta}} + h$$\nSe você colocar só $h$ (em km!) em $F = GMm/r^2$, o resultado sai completamente errado!'
          },
          {
            rotulo: 'Velocidade orbital',
            pergunta: 'Como deduzir a velocidade de um satélite em órbita circular?',
            resposta: 'Iguale a gravitação à força centrípeta: $\\frac{GMm}{r^2} = \\frac{mv^2}{r}$:\n$$v_{\\text{orb}} = \\sqrt{\\frac{GM}{r}}$$\nRepare: **não depende da massa $m$ do satélite**!'
          },
          {
            rotulo: 'Campo g(h)',
            pergunta: 'Por que a gravidade g cai tão rápido com o aumento da distância r?',
            resposta: 'Porque $g(r) = \\frac{GM}{r^2}$ segue a lei do **inverso do quadrado**! Dobrar a distância do centro da Terra reduz $g$ para **$1/4$** ($g_0/4$).'
          }
        ],
        lab: [
          {
            rotulo: 'Órbita de Kepler',
            pergunta: 'No simulador Órbita de Kepler, por que as áreas varridas ficam iguais mesmo com velocidades diferentes?',
            resposta: 'Porque perto do Sol ($r$ menor), a velocidade é maior — o arco varrido é mais largo e curto; longe ($r$ maior), o arco é mais estreito e comprido. As duas áreas ficam exatamente iguais (conservação de momento angular!).'
          },
          {
            rotulo: 'Satélite Orbital',
            pergunta: 'Na bancada Satélite Orbital, qual altitude corresponde à órbita geoestacionária?',
            resposta: 'A órbita em que **$T = 24\\,\\text{h}$** (sincronizada com a rotação da Terra): $r \\approx 42\\,164\\,\\text{km}$ do centro, ou seja, **$h \\approx 35\\,786\\,\\text{km}$** de altitude!'
          },
          {
            rotulo: 'Imponderabilidade',
            pergunta: 'Astronautas flutuam na ISS porque lá não existe gravidade?',
            resposta: '**Mito!** A $400\\,\\text{km}$ de altitude, $g$ ainda vale cerca de **$88\\%$** do valor na superfície! Eles flutuam porque a estação e eles estão em **queda livre contínua** ao redor da Terra.'
          },
          {
            rotulo: 'Subir de órbita',
            pergunta: 'Para um satélite ir para uma órbita mais alta, sua velocidade orbital aumenta ou diminui?',
            resposta: '**Diminui!** Pois $v_{\\text{orb}} = \\sqrt{GM/r}$ cai com $r$ (apesar de a energia total aumentar!).'
          }
        ],
        bancada: [
          {
            rotulo: 'Log-log Kepler',
            pergunta: 'Como comprovar a 3ª Lei de Kepler com o ajuste linear dos planetas?',
            resposta: 'Plote $\\log T$ contra $\\log r$ (ou $T^2$ contra $r^3$). Em $\\log\\text{–}\\log$, o coeficiente angular deve dar exatamente **$1{,}5$** ($T \\propto r^{3/2}$)! Compare no Lab de Dados.'
          },
          {
            rotulo: 'Pêndulo para g₀',
            pergunta: 'Como medir a gravidade local g₀ usando um pêndulo simples?',
            resposta: 'De $T = 2\\pi\\sqrt{L/g_0}$:\n$$g_0 = \\frac{4\\pi^2 L}{T^2}$$\nMeça o tempo de **10 oscilações** e divida por 10 para reduzir o erro de reação!'
          },
          {
            rotulo: 'Unidades na 3ª Lei',
            pergunta: 'Na razão T₁²/r₁³ = T₂²/r₂³, preciso converter anos e UA para SI?',
            resposta: 'Quando estiver apenas **comparando dois astros do mesmo sistema**, pode manter anos e UA (ou horas e km), desde que **ambos estejam na mesma unidade**. Só use SI se aplicar $G$!'
          },
          {
            rotulo: 'Ordem de grandeza',
            pergunta: 'Como conferir se meu cálculo de F ou v orbital não falhou nas potências de 10?',
            resposta: 'Some e subtraia os expoentes **separadamente** das mantissas! Para referência: a ISS orbita a $\\sim 7{,}7\\,\\text{km/s}$ ($T \\approx 92\\,\\text{min}$).'
          }
        ],
        pratica: [
          {
            rotulo: 'Erros comuns em M4',
            pergunta: 'Quais as maiores armadilhas em exercícios de Kepler e Gravitação?',
            resposta: 'Top 4:\n1. Usar altitude $h$ em vez de **$r = R + h$**;\n2. Esquecer de converter **km → m** ao usar $G = 6{,}67\\times 10^{-11}$;\n3. Comparar corpos que orbitam **astros diferentes** na mesma razão $T^2/r^3$;\n4. Esquecer de tirar a **raiz quadrada** de $v^2$ ou elevar $T$ ao quadrado.'
          },
          {
            rotulo: 'Achar g sem M',
            pergunta: 'Como relacionar GM diretamente com g₀ e o raio R do planeta?',
            resposta: 'Truque de ouro que evita erros de potência: como $g_0 = GM/R^2$, então **$GM = g_0 R^2$**! Substitua direto em $v_{\\text{orb}}$ ou $g(h)$.'
          },
          {
            rotulo: 'Relação de períodos',
            pergunta: 'Um satélite tem raio 4× maior que outro. Quantas vezes maior é seu período T?',
            resposta: 'Da 3ª Lei: $\\frac{T_2}{T_1} = \\left(\\frac{r_2}{r_1}\\right)^{3/2} = 4^{3/2} = (\\sqrt{4})^3 = \\mathbf{8\\times}$!'
          },
          {
            rotulo: 'Força em dobro de r',
            pergunta: 'Se a distância entre duas massas triplica, o que acontece com F?',
            resposta: 'Cai por $3^2 = 9$ vezes ($F\' = F/9$)! Se uma massa também dobra, fica $\\frac{2}{9}F$.'
          }
        ]
      },
      dicaGeral: 'Use sempre $r = R + h$ em **metros** ao aplicar $G$, ou $GM = g_0 R^2$ para simplificar contas. Na 3ª Lei de Kepler, verifique se os corpos orbitam o mesmo astro.'
    },

    m5: {
      saudacoes: {
        conceito: 'Em <strong>M5</strong>, generalizamos a energia potencial gravitacional: <strong>$U = -GMm/r$</strong> (zero no infinito!), ponte $U(r) \\to mgh$ e <strong>velocidade de escape $v_{\\text{esc}} = \\sqrt{2GM/R}$</strong>.',
        lab: 'No <strong>Laboratório de M5</strong>, explore o <em>Poço de Potencial</em> e o <em>Canhão de Newton &amp; Escape</em>. Veja a transição entre trajetória elíptica, circular e escape!',
        bancada: 'Na <strong>Bancada de M5</strong>, analisamos o <strong>Poço Gravitacional, Limite $mgh$ &amp; Retenção de Atmosferas</strong> comparando $v_{\\text{rms}}$ dos gases com $v_{\\text{esc}}$.',
        pratica: 'Nos exercícios de <strong>M5</strong>, o sinal **negativo** em $U = -GMm/r$ é crucial — principalmente em $\\Delta U = U_f - U_i$!'
      },
      chips: {
        conceito: [
          {
            rotulo: 'Por que U é negativa?',
            pergunta: 'Por que a energia potencial gravitacional U = −GMm/r é negativa?',
            resposta: 'Porque escolhemos a referência **$U = 0$ no infinito ($r \\to \\infty$)**! Como a gravidade é atrativa, para escapar do planeta você precisa **fornecer energia** — logo dentro do "poço" a energia é negativa ($U < 0$).'
          },
          {
            rotulo: 'Velocidade de escape',
            pergunta: 'Como deduzir a velocidade de escape e quanto vale na Terra?',
            resposta: 'Para chegar ao infinito com $v_f = 0$ ($E_{m,f} = 0$):\n$$\\frac{1}{2}mv_{\\text{esc}}^2 - \\frac{GMm}{R} = 0 \\implies v_{\\text{esc}} = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2g_0 R}$$\nNa Terra: $v_{\\text{esc}} \\approx \\mathbf{11{,}2\\,\\text{km/s}}$ (e note: $v_{\\text{esc}} = \\sqrt{2}\\,v_{\\text{orb}}$!).'
          },
          {
            rotulo: 'Quando vale mgh?',
            pergunta: 'Quando posso usar ΔU = mgh em vez de −GMm(1/r_f − 1/r_i)?',
            resposta: 'Apenas quando **$h \\ll R$** (perto da superfície, onde $g$ varia pouco)! Para grandes altitudes (foguetes, satélites, Lua), use sempre a forma exata com $1/r$.'
          },
          {
            rotulo: 'Energia total orbital',
            pergunta: 'Qual é o sinal da energia mecânica total E_m para órbita presa vs escape?',
            resposta: '• **$E_m < 0$:** órbita **ligada** (elipse ou círculo, com $E_m = -\\frac{GMm}{2r}$).\n• **$E_m = 0$:** trajetória **parabólica** (escape limite, $v = v_{\\text{esc}}$).\n• **$E_m > 0$:** trajetória **hiperbólica** (escapa com sobra de velocidade!).'
          }
        ],
        lab: [
          {
            rotulo: 'Poço de Potencial',
            pergunta: 'No simulador Poço de Potencial, o que acontece quando a linha de E_m fica abaixo de zero?',
            resposta: 'O corpo fica **aprisionado** dentro do poço entre uma distância mínima e máxima! Só quando $E_m \\ge 0$ ele sai do poço e escapa para o infinito.'
          },
          {
            rotulo: 'Canhão de Newton',
            pergunta: 'No Canhão de Newton, por que aumentar v passa de queda → círculo → elipse → escape?',
            resposta: '• $v < v_{\\text{orb}}$: bate no chão;\n• $v = v_{\\text{orb}} \\approx 7{,}9\\,\\text{km/s}$: **órbita circular**;\n• $v_{\\text{orb}} < v < v_{\\text{esc}}$: **elipse**;\n• $v \\ge v_{\\text{esc}} \\approx 11{,}2\\,\\text{km/s}$: **escapa** da Terra!'
          },
          {
            rotulo: 'v_esc × v_orb',
            pergunta: 'Por que a velocidade de escape é exatamente √2 vezes a orbital?',
            resposta: 'Compare as fórmulas no mesmo raio $R$: $v_{\\text{orb}} = \\sqrt{GM/R}$ e $v_{\\text{esc}} = \\sqrt{2GM/R}$. A razão é sempre $\\sqrt{2} \\approx 1{,}414$ (o dobro de energia cinética!).'
          },
          {
            rotulo: 'Efeito da massa m',
            pergunta: 'Um foguete precisa de v_esc maior que uma sonda leve?',
            resposta: 'Não! A massa $m$ se cancela em $v_{\\text{esc}} = \\sqrt{2GM/R}$. O que muda é a **energia (combustível)** necessária ($\\propto m$) para atingir essa mesma velocidade.'
          }
        ],
        bancada: [
          {
            rotulo: 'Erro de mgh em h grande',
            pergunta: 'Como calcular o erro relativo de usar mgh em vez de −GMm/r em grandes altitudes?',
            resposta: 'Compare $\\Delta U_{\\text{exato}} = GMm(\\frac{1}{R} - \\frac{1}{R+h}) = \\frac{mgh}{1 + h/R}$ com $mgh$! O fator $\\frac{1}{1+h/R}$ mostra direto quando a aproximação falha (ex.: em $h = R$, $mgh$ erra por **100%**!).'
          },
          {
            rotulo: 'Retenção de atmosferas',
            pergunta: 'Por que a Lua não retém atmosfera e a Terra perde hidrogênio?',
            resposta: 'Moléculas leves (como $\\text{H}_2$ e $\\text{He}$) têm alta velocidade térmica $v_{\\text{rms}} = \\sqrt{3k_B T/m}$. Se $v_{\\text{rms}} \\gtrsim \\frac{1}{6}v_{\\text{esc}}$, o gás escapa lentamente ao longo de milhões de anos!'
          },
          {
            rotulo: 'Energia p/ escapar',
            pergunta: 'Quanto de energia extra um satélite em órbita já precisa para escapar?',
            resposta: 'Como na órbita $E_m = -\\frac{GMm}{2r}$ e para escapar basta $E_m = 0$, a energia mínima a fornecer é **$+\\frac{GMm}{2r} = +E_c$** (basta dobrar sua energia cinética!).'
          },
          {
            rotulo: 'Sinal de ΔU',
            pergunta: 'Quando um satélite sobe de r₁ para r₂, ΔU é positivo ou negativo?',
            resposta: '**Positivo!** Mesmo sendo $U < 0$, ele vai de um valor *mais negativo* para um *menos negativo* ($-5 - (-10) = +5$).'
          }
        ],
        pratica: [
          {
            rotulo: 'Erros comuns em M5',
            pergunta: 'Quais as maiores armadilhas em exercícios de energia gravitacional e escape?',
            resposta: 'Top 4:\n1. Esquecer o **sinal negativo** em $U = -GMm/r$;\n2. Usar $mgh$ quando $h$ é comparável a $R$;\n3. Confundir $v_{\\text{orb}}$ ($\\sqrt{GM/R}$) com $v_{\\text{esc}}$ ($\\sqrt{2GM/R}$);\n4. Esquecer de somar $R + h$ para achar $r_f$.'
          },
          {
            rotulo: 'Atalho ΔU exato',
            pergunta: 'Existe uma forma rápida de escrever ΔU entre R e R + h?',
            resposta: 'Sim! Substituindo $GM = g_0 R^2$:\n$$\\Delta U = \\frac{m g_0 h}{1 + h/R}$$\nÉ **100% exata** e mostra imediatamente a correção em relação a $mgh$!'
          },
          {
            rotulo: 'Lançamento com v > v_esc',
            pergunta: 'Se uma sonda sai com velocidade v₀ > v_esc, qual sua velocidade lá no infinito?',
            resposta: 'Conserve energia: $\\frac{1}{2}mv_0^2 - \\frac{1}{2}mv_{\\text{esc}}^2 = \\frac{1}{2}mv_\\infty^2 \\implies v_\\infty = \\sqrt{v_0^2 - v_{\\text{esc}}^2}$ (*não* é $v_0 - v_{\\text{esc}}$!).'
          },
          {
            rotulo: 'Outro planeta',
            pergunta: 'Como achar v_esc em um planeta com massa e raio múltiplos dos da Terra?',
            resposta: 'Faça a razão direta: $\\frac{v_{\\text{esc},P}}{v_{\\text{esc},T}} = \\sqrt{\\frac{M_P/M_T}{R_P/R_T}}$, e multiplique por $11{,}2\\,\\text{km/s}$!'
          }
        ]
      },
      dicaGeral: 'Guarde o sinal **menos** em $U = -GMm/r$, use $r = R + h$, e lembre: $v_{\\text{esc}} = \\sqrt{2}\\,v_{\\text{orb}} = \\sqrt{2g_0 R}$.'
    },

    m6: {
      saudacoes: {
        conceito: 'Em <strong>M6</strong>, entramos na <strong>Hidrostática</strong>: massa específica ($\\rho = m/V$), pressão ($p = F/A$), <strong>Lei de Stevin ($p = p_0 + \\rho gh$)</strong> e <strong>Princípio de Pascal ($F_1/A_1 = F_2/A_2$)</strong>.',
        lab: 'No <strong>Laboratório de M6</strong>, teste <em>Tanque de Stevin</em>, <em>Prensa de Pascal</em> e <em>Tubo em U</em>. Compare pressão manométrica e absoluta!',
        bancada: 'Na <strong>Bancada de M6</strong>, validamos a <strong>Lei de Stevin &amp; Manômetro em U</strong> determinando pressão manométrica e densidade de líquidos desconhecidos.',
        pratica: 'Nos exercícios de <strong>Hidrostática</strong>, a campeã de erros é a unidade: converta $\\text{g/cm}^3 \\to \\text{kg/m}^3$, $\\text{cm}^2 \\to \\text{m}^2$ e fique atento a $p_{\\text{abs}}$ vs. $p_{\\text{man}}$!'
      },
      chips: {
        conceito: [
          {
            rotulo: 'Stevin: p_abs vs p_man',
            pergunta: 'Qual a diferença entre pressão absoluta e pressão manométrica?',
            resposta: '$$p_{\\text{abs}} = p_0 + \\rho g h \\qquad p_{\\text{man}} = \\rho g h$$\n• **Manométrica (efetiva):** excesso acima da atmosférica $p_0$ (é o que o calibrador de pneu mede!).\n• **Absoluta (total):** soma $p_0 \\approx 1{,}013\\times 10^5\\,\\text{Pa}$.'
          },
          {
            rotulo: 'Prensa de Pascal',
            pergunta: 'Na prensa hidráulica, como a força se multiplica sem violar energia?',
            resposta: 'A pressão se transmite igual: $\\frac{F_1}{A_1} = \\frac{F_2}{A_2} \\implies F_2 = F_1\\frac{A_2}{A_1}$.\nComo o volume deslocado é igual ($A_1 d_1 = A_2 d_2$), o êmbolo maior sobe **menos** — conservando $W = F_1 d_1 = F_2 d_2$!'
          },
          {
            rotulo: 'Tubo em U',
            pergunta: 'Qual o segredo para resolver qualquer questão de Tubo em U?',
            resposta: 'Trace a linha horizontal **na interface mais baixa** entre os dois líquidos imiscíveis! Como é o mesmo líquido em equilíbrio abaixo dela, as pressões são iguais:\n$$\\rho_1 h_1 = \\rho_2 h_2$$\n(Quando os dois ramos estão abertos para o ar, $p_0$ se cancela!).'
          },
          {
            rotulo: 'Unidades de pressão',
            pergunta: 'Quais as equivalências entre Pa, atm, bar, mmHg e mca?',
            resposta: '$1\\,\\text{atm} \\approx 1{,}013\\times 10^5\\,\\text{Pa} \\approx 1{,}013\\,\\text{bar} \\approx 760\\,\\text{mmHg} \\approx 10{,}3\\,\\text{mca}$.\nE para densidade: **$1\\,\\text{g/cm}^3 = 1000\\,\\text{kg/m}^3$**!'
          }
        ],
        lab: [
          {
            rotulo: 'Tanque de Stevin',
            pergunta: 'No simulador Tanque de Stevin, a largura do tanque muda a pressão no fundo?',
            resposta: '**Não!** É o paradoxo hidrostático: $p = p_0 + \\rho g h$ depende **apenas** de $\\rho$, $g$ e da profundidade vertical **$h$** — nunca do formato ou volume total do tanque!'
          },
          {
            rotulo: 'Prensa: r² no lugar de A',
            pergunta: 'Na bancada Prensa de Pascal, por que dobrar o diâmetro multiplica a força por 4?',
            resposta: 'Porque a área do êmbolo circular é $A = \\frac{\\pi D^2}{4}$! Logo $\\frac{F_2}{F_1} = \\frac{A_2}{A_1} = \\left(\\frac{D_2}{D_1}\\right)^2$: dobrar o diâmetro **quadruplica** a força!'
          },
          {
            rotulo: 'Equilíbrio no Tubo em U',
            pergunta: 'No Tubo em U, qual líquido fica com a coluna mais alta?',
            resposta: 'Como $\\rho_1 h_1 = \\rho_2 h_2$, o líquido **menos denso** (ex.: óleo) sempre forma a coluna **mais alta**!'
          },
          {
            rotulo: 'Mergulho (atm/10 m)',
            pergunta: 'Por que a pressão sobe cerca de 1 atm a cada 10 m de profundidade na água?',
            resposta: 'Substituindo $\\rho = 1000\\,\\text{kg/m}^3$, $g \\approx 10\\,\\text{m/s}^2$ e $h = 10\\,\\text{m}$: $\\Delta p = \\rho g h \\approx 10^5\\,\\text{Pa} \\approx 1\\,\\text{atm}$!'
          }
        ],
        bancada: [
          {
            rotulo: 'Densidade pelo Tubo U',
            pergunta: 'Como medir a densidade de um líquido desconhecido usando o manômetro em U?',
            resposta: 'Adicione o líquido no ramo com água já estabilizada, meça $h_{\\text{água}}$ e $h_{\\text{x}}$ **acima da interface comum**, e calcule $\\rho_x = \\rho_{\\text{água}}\\frac{h_{\\text{água}}}{h_x}$!'
          },
          {
            rotulo: 'Pressão manométrica',
            pergunta: 'Se um ramo do Tubo em U está ligado a um reservatório, como achar p_man?',
            resposta: 'Iguale as pressões no mesmo nível do fluido manométrico: $p_{\\text{res}} = p_0 + \\rho_{\\text{man}} g \\Delta h \\implies p_{\\text{man}} = \\rho_{\\text{man}} g \\Delta h$!'
          },
          {
            rotulo: 'Menisco e paralaxe',
            pergunta: 'Como reduzir erro ao ler alturas no manômetro em U?',
            resposta: 'Alinhe os olhos horizontalmente ao **fundo do menisco** (em líquidos que molham o vidro, como a água) ou ao topo (no mercúrio), e mantenha a régua perfeitamente vertical.'
          },
          {
            rotulo: 'Reta p × h',
            pergunta: 'O que significam inclinação e intercepto no gráfico p_abs × h?',
            resposta: 'De $p = p_0 + (\\rho g)h$: a **inclinação** vale **$\\rho g$** (peso específico $\\gamma$, em $\\text{N/m}^3$) e o **intercepto** ($h=0$) vale **$p_0$** (pressão atmosférica local)!'
          }
        ],
        pratica: [
          {
            rotulo: 'Erros comuns em M6',
            pergunta: 'Quais as maiores armadilhas em exercícios de Hidrostática?',
            resposta: 'Top 4:\n1. Não converter **$\\text{g/cm}^3 \\to \\text{kg/m}^3$** (fator $1000$!) ou **$\\text{cm}^2 \\to \\text{m}^2$** (fator $10^{-4}$!);\n2. Esquecer de somar **$p_0$** quando pede pressão **absoluta**;\n3. Na prensa hidráulica, usar razão de diâmetros $D_2/D_1$ sem **elevar ao quadrado**;\n4. Traçar a linha do Tubo em U *acima* da interface dos dois líquidos.'
          },
          {
            rotulo: 'Água salgada',
            pergunta: 'Em problemas de mergulho no mar, devo usar ρ = 1000 ou 1025 kg/m³?',
            resposta: 'Use sempre o valor dado no enunciado! Se não especificar, água doce = $1000\\,\\text{kg/m}^3$ e água do mar típica $\\approx 1025\\text{–}1030\\,\\text{kg/m}^3$.'
          },
          {
            rotulo: 'Líquidos em série',
            pergunta: 'E se o tanque tiver óleo em cima de água?',
            resposta: 'Basta somar cada camada: $p_{\\text{fundo}} = p_0 + \\rho_{\\text{óleo}} g h_{\\text{óleo}} + \\rho_{\\text{água}} g h_{\\text{água}}$!'
          },
          {
            rotulo: 'Força no fundo',
            pergunta: 'Como achar a força total no fundo horizontal de um tanque?',
            resposta: 'Calcule a pressão no fundo ($p$) e multiplique pela área do fundo ($F = p\\cdot A$). *Atenção:* em paredes verticais, a pressão varia linearmente — usa-se a pressão no **centroide** ($p_m = \\frac{1}{2}\\rho g h$)!'
          }
        ]
      },
      dicaGeral: 'Converta tudo para o SI ($\\rho$ em $\\text{kg/m}^3$, $A$ em $\\text{m}^2$, $h$ em $\\text{m}$), defina se o problema pede $p_{\\text{man}}$ ou $p_{\\text{abs}}$ e trace horizontais no mesmo fluido em equilíbrio.'
    },

    m7: {
      saudacoes: {
        conceito: 'Em <strong>M7</strong>, dominamos o <strong>Princípio de Arquimedes (Empuxo: $E = \\rho_f V_{\\text{sub}} g$)</strong>, peso aparente ($P_{\\text{ap}} = P - E$) e a fração submersa na flutuação.',
        lab: 'No <strong>Laboratório de M7</strong>, explore <em>Tanque de Empuxo</em>, <em>Iceberg / Navio / Sub</em> e <em>Balança de Arquimedes</em>. Compare $\\rho_{\\text{corpo}}$ e $\\rho_{\\text{fluido}}$ em tempo real!',
        bancada: 'Na <strong>Bancada de M7</strong>, usamos a <strong>Balança Hidrostática</strong> para medir o empuxo e identificar a densidade de sólidos desconhecidos.',
        pratica: 'Nos exercícios de <strong>Empuxo</strong>, lembre sempre: $E$ usa a densidade do **FLUIDO** ($\\rho_f$) e apenas o volume **SUBMERSO** ($V_{\\text{sub}}$)!'
      },
      chips: {
        conceito: [
          {
            rotulo: 'Fórmula do Empuxo',
            pergunta: 'Qual é o erro clássico na fórmula E = ρ_f · V_sub · g?',
            resposta: 'Confundir a densidade ou o volume!\n• **$\\rho_f$** = massa específica do **FLUIDO** (não do corpo!).\n• **$V_{\\text{sub}}$** = volume apenas da parte **MERGULHADA** (não do corpo inteiro, se ele flutuar!).'
          },
          {
            rotulo: 'Afundar, boiar ou neutro',
            pergunta: 'Como saber na hora se um corpo afunda, flutua ou fica em equilíbrio submerso?',
            resposta: 'Compare as densidades médias:\n• **$\\rho_c > \\rho_f$:** afunda ($P > E$).\n• **$\\rho_c = \\rho_f$:** equilíbrio indiferente submerso ($P = E$).\n• **$\\rho_c < \\rho_f$:** flutua parcialmente ($E = P$ com $V_{\\text{sub}}/V = \\rho_c/\\rho_f$!).'
          },
          {
            rotulo: 'Peso aparente',
            pergunta: 'Como calcular o peso aparente e usar isso para achar a densidade do sólido?',
            resposta: '$$P_{\\text{ap}} = P - E \\implies E = P - P_{\\text{ap}}$$\nDividindo $P = \\rho_c V g$ por $E = \\rho_f V g$ (quando totalmente submerso):\n$$\\rho_c = \\rho_f\\cdot\\frac{P}{P - P_{\\text{ap}}}$$'
          },
          {
            rotulo: 'Ponta do iceberg',
            pergunta: 'Por que cerca de 90% de um iceberg fica debaixo d\'água?',
            resposta: 'Na flutuação: $\\frac{V_{\\text{sub}}}{V_{\\text{total}}} = \\frac{\\rho_{\\text{gelo}}}{\\rho_{\\text{mar}}} \\approx \\frac{917}{1025} \\approx \\mathbf{89{,}5\\%}$! Apenas $\\sim 10\\%$ fica visível acima da água.'
          }
        ],
        lab: [
          {
            rotulo: 'Navio de aço flutua?',
            pergunta: 'Por que um navio de aço flutua se o aço é quase 8× mais denso que a água?',
            resposta: 'Porque o que importa é a **densidade média** (aço + ar no casco oco)! O casco desloca um volume enorme de água, tornando $\\rho_{\\text{média}} < \\rho_{\\text{água}}$.'
          },
          {
            rotulo: 'Submarino',
            pergunta: 'Como um submarino controla se desce, flutua ou fica parado numa profundidade?',
            resposta: 'Enchendo ou esvaziando seus **tanques de lastro** com água (via ar comprimido), ele ajusta sua **massa total** (logo $\\rho_{\\text{média}}$) sem mudar o volume externo!'
          },
          {
            rotulo: 'Balança de Arquimedes',
            pergunta: 'Como o problema da coroa de Arquimedes funciona no simulador?',
            resposta: 'Duas coroas de mesmo peso no ar têm **volumes diferentes** se uma tiver prata/metal menos denso misturado — logo sofrem **empuxos diferentes** e marcam pesos aparentes distintos na água!'
          },
          {
            rotulo: 'Boiar em 2 líquidos',
            pergunta: 'Um cubo está entre óleo (em cima) e água (embaixo). Como calcular o empuxo?',
            resposta: 'Some os dois empuxos parciais: $E_{\\text{total}} = (\\rho_{\\text{óleo}} V_{\\text{sub,óleo}} + \\rho_{\\text{água}} V_{\\text{sub,água}})\\,g = P$!'
          }
        ],
        bancada: [
          {
            rotulo: 'Identificar o metal',
            pergunta: 'Como identificar o material de um corpo usando a balança hidrostática?',
            resposta: '1. Meça a massa real $m_{\\text{ar}}$ no ar;\n2. Meça a massa aparente $m_{\\text{ap}}$ totalmente submerso em água ($\\rho_f = 1000\\,\\text{kg/m}^3$);\n3. Calcule $\\rho_c = \\rho_f\\frac{m_{\\text{ar}}}{m_{\\text{ar}} - m_{\\text{ap}}}$ e compare com a tabela (Al $\\approx 2700$, Fe $\\approx 7870$, Cu $\\approx 8960$, Pb $\\approx 11340\\,\\text{kg/m}^3$)!'
          },
          {
            rotulo: 'Corpo não toca o fundo',
            pergunta: 'Por que o corpo não pode encostar no fundo nem na parede durante a medida?',
            resposta: 'Se tocar o fundo, aparece uma **força normal $N$** suportando parte do peso — falsificando $P_{\\text{ap}}$ para menos e superestimando o empuxo!'
          },
          {
            rotulo: 'Bolhas no sólido',
            pergunta: 'Como bolhas de ar presas no corpo afetam a densidade medida?',
            resposta: 'Elas aumentam $V_{\\text{sub}}$ artificialmente, elevando o empuxo $E$ e fazendo a densidade calculada $\\rho_c$ ficar **menor que a real**!'
          },
          {
            rotulo: 'Água na balança de baixo',
            pergunta: 'Quando mergulho um bloco suspenso por fio em um copo sobre a balança, a leitura aumenta?',
            resposta: '**Sim!** Pela 3ª Lei de Newton, o fluido empurra o bloco para cima com $+E$ e o bloco empurra o copo/fluido para baixo com $-E$. A balança aumenta exatamente **$E/g$**!'
          }
        ],
        pratica: [
          {
            rotulo: 'Erros comuns em M7',
            pergunta: 'Quais erros derrubam a maioria das questões de Empuxo?',
            resposta: 'Top 4:\n1. Usar $\\rho_{\\text{corpo}}$ em vez de **$\\rho_{\\text{fluido}}$** em $E = \\rho_f V_{\\text{sub}} g$;\n2. Usar $V_{\\text{total}}$ para um corpo que está **flutuando**;\n3. Esquecer de converter litros/cm³ para **m³** ($1\\,\\text{L} = 10^{-3}\\,\\text{m}^3$);\n4. Esquecer de incluir a **carga** extra ao calcular quanto peso afunda uma balsa.'
          },
          {
            rotulo: 'Carga máxima na balsa',
            pergunta: 'Como calcular a massa máxima que uma balsa suporta antes de afundar?',
            resposta: 'No limite, a balsa inteira está submersa ($V_{\\text{sub}} = V_{\\text{total}}$): $\\rho_f V_{\\text{total}} = m_{\\text{balsa}} + m_{\\text{carga}}$. Note que **$g$ cancela**!'
          },
          {
            rotulo: 'Bloco submerso no fundo',
            pergunta: 'Um bloco de metal está parado no fundo do tanque. O empuxo é igual ao peso?',
            resposta: '**Não!** Como ele é mais denso que a água, $E < P$, e a diferença é equilibrada pela **normal** do fundo: $E + N = P$!'
          },
          {
            rotulo: 'Volume em L → m³',
            pergunta: 'Como converter rapidamente cm³ e L para m³ no SI?',
            resposta: '• $1\\,\\text{L} = 10^{-3}\\,\\text{m}^3$ (divida por $1000$)\n• $1\\,\\text{cm}^3 = 1\\,\\text{mL} = 10^{-6}\\,\\text{m}^3$ (divida por $10^6$).'
          }
        ]
      },
      dicaGeral: 'Separe sempre as grandezas do **fluido** ($\\rho_f$) e do **corpo** ($\\rho_c$). Se flutua, $E = P$ e $V_{\\text{sub}}/V = \\rho_c/\\rho_f$; se submerso e suspenso, $P_{\\text{ap}} = P - E$.'
    },

    m8: {
      saudacoes: {
        conceito: 'Em <strong>M8</strong>, estudamos <strong>Hidrodinâmica &amp; Usinas</strong>: vazão ($Q = Av$), Continuidade ($A_1 v_1 = A_2 v_2$), <strong>Bernoulli ($p + \\frac{1}{2}\\rho v^2 + \\rho gh = \\text{cte}$)</strong>, Venturi e Torricelli ($v = \\sqrt{2gh}$).',
        lab: 'No <strong>Laboratório de M8</strong>, teste <em>Tubo de Venturi</em>, <em>Torricelli &amp; Jato</em> e <em>Usina Hidrelétrica</em>. Observe a pressão cair exatamente onde o tubo estreita!',
        bancada: 'Na <strong>Bancada de M8</strong>, verificamos experimentalmente <strong>Torricelli ($v = \\sqrt{2gh}$) &amp; Vazão Experimental</strong>.',
        pratica: 'Nos exercícios de <strong>Hidrodinâmica</strong>, lembre que dobrar o diâmetro multiplica a área por **4** — e confira sempre as unidades de vazão ($\\text{L/s} \\to \\text{m}^3/\\text{s}$)!'
      },
      chips: {
        conceito: [
          {
            rotulo: 'Continuidade: A₁v₁ = A₂v₂',
            pergunta: 'O que acontece com a velocidade quando o tubo se estreita pela metade no diâmetro?',
            resposta: 'Como $A \\propto D^2$, reduzir o diâmetro pela metade divide a área por **$4$**! Pela Continuidade ($A_1 v_1 = A_2 v_2$), a velocidade **$v$ multiplica por 4**!'
          },
          {
            rotulo: 'Bernoulli & Venturi',
            pergunta: 'Por que a pressão DIMINUI quando o fluido acelera no estreitamento de Venturi?',
            resposta: 'Na mesma altura ($h_1 = h_2$), Bernoulli diz:\n$$p_1 + \\frac{1}{2}\\rho v_1^2 = p_2 + \\frac{1}{2}\\rho v_2^2$$\nSe $v_2 > v_1$, o termo cinético $\\frac{1}{2}\\rho v^2$ aumenta — logo a pressão **$p_2$ precisa cair** (é o mesmo princípio que sustenta asas de avião e pulverizadores!).'
          },
          {
            rotulo: 'Torricelli: v = √(2gh)',
            pergunta: 'Como a equação de Torricelli sai direto de Bernoulli?',
            resposta: 'Em um furo de tanque aberto ($p_1 = p_2 = p_0$) e área do tanque bem maior que a do furo ($v_1 \\approx 0$): $\\rho g h = \\frac{1}{2}\\rho v^2 \\implies \\mathbf{v = \\sqrt{2gh}}$!'
          },
          {
            rotulo: 'Potência da usina',
            pergunta: 'Como calcular a potência gerada por uma usina hidrelétrica?',
            resposta: '$$P = \\eta\\,\\rho\\,Q\\,g\\,H$$\nUse $\\rho = 1000\\,\\text{kg/m}^3$, vazão **$Q$ em $\\text{m}^3/\\text{s}$**, queda $H$ em $\\text{m}$ e rendimento $\\eta$ (decimal, ex.: $0{,}85$)! Resultado sai direto em **Watts**.'
          }
        ],
        lab: [
          {
            rotulo: 'Tubo de Venturi',
            pergunta: 'No simulador Venturi, por que a coluna manométrica fica mais baixa na garganta?',
            resposta: 'Porque a velocidade é máxima na garganta, reduzindo a pressão estática ($p_2 < p_1$). A diferença de altura $\\Delta h$ permite **medir a própria vazão $Q$**!'
          },
          {
            rotulo: 'Alcance do Jato',
            pergunta: 'Na bancada Torricelli & Jato, qual posição de furo dá o maior alcance horizontal?',
            resposta: 'O furo exatamente na **metade da altura** ($h = H/2$)! Pelo alcance parabólico $x = 2\\sqrt{h(H-h)}$, o máximo ocorre em $h = H/2$ com $x_{\\max} = H$.'
          },
          {
            rotulo: 'Usina Hidrelétrica',
            pergunta: 'Na bancada Usina, dobrar a queda H ou dobrar a vazão Q dá o mesmo efeito em P?',
            resposta: 'Sim! Em $P = \\eta \\rho Q g H$, ambas entram com expoente 1 — dobrar $Q$ ou dobrar $H$ **dobra a potência** elétrica!'
          },
          {
            rotulo: 'Limites de Bernoulli',
            pergunta: 'Quando a equação de Bernoulli ideal deixa de ser válida?',
            resposta: 'Quando o fluido é **viscoso** (há perda de carga/atrito nos canos!), **compressível** (gases em alta velocidade), ou em escoamento turbulento com bombas/turbinas (aí entram termos extras na equação da energia).'
          }
        ],
        bancada: [
          {
            rotulo: 'Vazão experimental',
            pergunta: 'Como medir a vazão Q experimental do furo e comparar com Torricelli?',
            resposta: 'Colete um volume $V$ (em $\\text{m}^3$) em um tempo $\\Delta t$ (em s) → $Q_{\\text{exp}} = V/\\Delta t$. Compare com $Q_{\\text{teór}} = A_{\\text{furo}}\\sqrt{2gh}$; a razão $C_d = Q_{\\text{exp}}/Q_{\\text{teór}}$ é o **coeficiente de descarga** (tipicamente $0{,}6$ a $0{,}98$!).'
          },
          {
            rotulo: 'Achar v pelo alcance',
            pergunta: 'Como medir a velocidade de saída do jato usando só régua?',
            resposta: 'Com o jato horizontal caindo uma altura vertical $y$ até a bandeja e alcance $x$: $t = \\sqrt{2y/g}$ e $v_{\\text{exp}} = x/t$! Compare com $\\sqrt{2gh}$.'
          },
          {
            rotulo: 'Por que v_exp < √(2gh)?',
            pergunta: 'Por que a vazão medida na prática é sempre um pouco menor que a teórica?',
            resposta: 'Por causa da **viscosidade** (atrito no orifício) e da **contração da veia líquida** (a área útil do jato fica menor que o furo real!).'
          },
          {
            rotulo: 'Checar unidades',
            pergunta: 'A vazão está em L/min. Como converto para m³/s?',
            resposta: 'Divida por $1000$ (L → m³) **e** por $60$ (min → s) — ou seja, divida por **$60\\,000$**!'
          }
        ],
        pratica: [
          {
            rotulo: 'Erros comuns em M8',
            pergunta: 'Quais as maiores armadilhas em exercícios de Hidrodinâmica?',
            resposta: 'Top 4:\n1. Achar que pressão **sobe** onde o tubo afina (ela **cai**!);\n2. Usar razão de diâmetros em vez de **$D^2$** na Continuidade;\n3. Esquecer de converter **L/s ou L/min → m³/s**;\n4. Esquecer o rendimento $\\eta$ ou confundir $\\text{MW}$ com $\\text{W}$.'
          },
          {
            rotulo: 'Encher o tanque',
            pergunta: 'Como calcular o tempo para encher uma caixa d\'água de volume V?',
            resposta: '$\\Delta t = V / Q$ (ambos em m³ e m³/s, ou ambos em L e L/s!).'
          },
          {
            rotulo: 'Δp no Venturi',
            pergunta: 'Como achar Δp = p₁ − p₂ em um tubo de Venturi horizontal?',
            resposta: '1. Ache $v_1 = Q/A_1$ e $v_2 = Q/A_2$;\n2. Aplique $\\Delta p = \\frac{1}{2}\\rho(v_2^2 - v_1^2)$ (note: **não** é $\\frac{1}{2}\\rho(v_2 - v_1)^2$!).'
          },
          {
            rotulo: 'Unidade MW',
            pergunta: 'Em problemas de usinas, quanto vale 1 MW e 1 GW?',
            resposta: '$1\\,\\text{kW} = 10^3\\,\\text{W}$ | **$1\\,\\text{MW} = 10^6\\,\\text{W}$** | $1\\,\\text{GW} = 10^9\\,\\text{W}$.'
          }
        ]
      },
      dicaGeral: 'Converta área para $\\text{m}^2$ ($A = \\pi D^2/4$) e vazão para $\\text{m}^3/\\text{s}$. Primeiro use **Continuidade** ($A_1 v_1 = A_2 v_2$), depois **Bernoulli**.'
    },

    m9: {
      saudacoes: {
        conceito: 'Em <strong>M9</strong>, iniciamos a Física Térmica &amp; Transferência de Calor: <strong>Escalas Termométricas ($^\\circ\\text{C}, ^\\circ\\text{F}, \\text{K}$), Equilíbrio Térmico e Condução (Lei de Fourier)</strong>.',
        lab: 'No <strong>Laboratório de M9</strong>, teste <em>Termômetros Sincronizados</em> e <em>Condução (Lei de Fourier)</em>. Diferencie **temperatura** ($T$) de **variação** ($\\Delta T$)!',
        bancada: 'Na <strong>Bancada de M9</strong>, fazemos <strong>Calibração de Termômetro &amp; Comparação de Condutividade Térmica</strong>.',
        pratica: 'Nos exercícios de <strong>Termometria &amp; Fourier</strong>, cuidado máximo: converter **leitura** ($^\\circ\\text{C} \\leftrightarrow ^\\circ\\text{F}$) é diferente de converter **variação** ($\\Delta T_C / 5 = \\Delta T_F / 9$)!'
      },
      chips: {
        conceito: [
          {
            rotulo: 'Leitura vs ΔT',
            pergunta: 'Qual a diferença entre converter uma temperatura e uma variação ΔT?',
            resposta: '• **Leitura pontual:** $\\frac{T_C}{5} = \\frac{T_F - 32}{9} = \\frac{T_K - 273{,}15}{5}$.\n• **Variação $\\Delta T$ (o "$-32$" e "$273$" somem!):**\n$$\\frac{\\Delta T_C}{5} = \\frac{\\Delta T_F}{9} \\qquad \\Delta T_K = \\Delta T_C$$'
          },
          {
            rotulo: 'Lei de Fourier',
            pergunta: 'Como calcular o fluxo de calor por condução em uma parede?',
            resposta: '$$\\Phi = \\frac{Q}{\\Delta t} = \\frac{k\\cdot A\\cdot \\Delta T}{L} \\;(\\text{W})$$\n• **$k$:** condutividade térmica ($\\text{W/(m}\\cdot\\text{K)}$)\n• **$A$:** área perpendicular ao fluxo ($\\text{m}^2$)\n• **$L$:** espessura atravessada ($\\text{m}$).'
          },
          {
            rotulo: 'Resistência térmica',
            pergunta: 'Como calcular o fluxo através de uma parede composta por várias camadas?',
            resposta: 'Em série, as resistências térmicas $R_{\\text{th}} = \\frac{L}{kA}$ **se somam**:\n$$\\Phi = \\frac{T_{\\text{quente}} - T_{\\text{frio}}}{\\sum L_i / (k_i A)}$$'
          },
          {
            rotulo: 'Condução, conv. e irr.',
            pergunta: 'Como diferenciar condução, convecção e irradiação?',
            resposta: '• **Condução:** transferência via vibração/elétrons sem deslocamento macroscópico (sólidos).\n• **Convecção:** movimento de fluido quente/frio (líquidos e gases).\n• **Irradiação:** ondas eletromagnéticas — funciona até no **vácuo**!'
          }
        ],
        lab: [
          {
            rotulo: 'Termômetros Sincronizados',
            pergunta: 'No simulador Termômetros, em qual temperatura Celsius e Fahrenheit marcam o mesmo número?',
            resposta: 'Em **$-40^\\circ$**! Resolvendo $x/5 = (x-32)/9 \\implies 9x = 5x - 160 \\implies x = -40^\\circ\\text{C} = -40^\\circ\\text{F}$.'
          },
          {
            rotulo: 'Zero absoluto',
            pergunta: 'Por que não existe temperatura negativa em Kelvin?',
            resposta: 'Porque $0\\,\\text{K}$ ($-273{,}15^\\circ\\text{C}$) é o limite inferior teórico da agitação térmica molecular. Em fórmulas multiplicativas ($\\text{W}$, gases, Stefan-Boltzmann), use sempre **K**!'
          },
          {
            rotulo: 'Condução (Fourier)',
            pergunta: 'Na bancada Fourier, por que dobrar a espessura L do isolante corta o fluxo pela metade?',
            resposta: 'Porque $L$ está no **denominador** ($\\Phi = kA\\Delta T/L$)! Já usar um isolante com $k$ pequeno (isopor, lã de vidro) derruba muito mais as perdas.'
          },
          {
            rotulo: 'Por que metal parece frio?',
            pergunta: 'Metal e madeira estão à mesma temperatura ambiente. Por que o metal parece mais frio?',
            resposta: 'Porque o metal tem **condutividade $k$ altíssima** e conduz calor da sua mão muito mais rápido que a madeira — o tato sente *taxa de perda de calor*, não temperatura!'
          }
        ],
        bancada: [
          {
            rotulo: 'Calibrar escala X',
            pergunta: 'Como encontrar a fórmula de um termômetro arbitrário X?',
            resposta: 'Use interpolação linear (regra dos pontos fixos): $\\frac{T_X - X_{\\text{fusão}}}{X_{\\text{ebul}} - X_{\\text{fusão}}} = \\frac{T_C - 0}{100 - 0}$!'
          },
          {
            rotulo: 'Espessura em m',
            pergunta: 'Na Lei de Fourier, recebi espessura em cm ou mm. Como proceder?',
            resposta: 'Converta **L → m** ($1\\,\\text{cm} = 0{,}01\\,\\text{m}$; $1\\,\\text{mm} = 0{,}001\\,\\text{m}$) antes de dividir, já que $k$ costuma vir em $\\text{W/(m}\\cdot\\text{K)}$!'
          },
          {
            rotulo: 'Fluxo em kcal/h → W',
            pergunta: 'Como converter fluxo de calor entre cal/s e Watts?',
            resposta: '$1\\,\\text{cal/s} = 4{,}184\\,\\text{W}$ (e $1\\,\\text{kcal/h} \\approx 1{,}163\\,\\text{W}$).'
          },
          {
            rotulo: 'Regime permanente',
            pergunta: 'O que significa "regime permanente" na condução de calor?',
            resposta: 'As temperaturas em cada ponto já não mudam no tempo, e o fluxo de calor **$\\Phi$ é o mesmo** atravessando todas as camadas em série!'
          }
        ],
        pratica: [
          {
            rotulo: 'Erros comuns em M9',
            pergunta: 'Quais as maiores armadilhas em exercícios de Termometria e Fourier?',
            resposta: 'Top 4:\n1. Somar $+32$ ou $+273$ ao converter uma **variação $\\Delta T$**;\n2. Usar $L$ em **cm** ou $A$ em **cm²** em $\\Phi = kA\\Delta T/L$;\n3. Confundir **fluxo** ($\\text{W}$) com **quantidade de calor** ($\\text{J}$);\n4. Inverter numerador/denominador na escala arbitrária.'
          },
          {
            rotulo: 'Escala de 2 camadas',
            pergunta: 'Como achar a temperatura na interface entre dois materiais em série?',
            resposta: 'Primeiro calcule o fluxo total $\\Phi$ pela resistência total. Depois aplique $\\Phi = k_1 A (T_1 - T_{\\text{int}})/L_1$ só na primeira camada para isolar $T_{\\text{int}}$!'
          },
          {
            rotulo: 'Inverter ΔT_F → ΔT_C',
            pergunta: 'Uma temperatura subiu 18 °F. Quantos graus Celsius ela subiu?',
            resposta: '$\\Delta T_C = \\frac{5}{9}\\Delta T_F = \\frac{5}{9}(18) = \\mathbf{10^\\circ\\text{C}}$ (e $+10\\,\\text{K}$ — **sem** tirar 32!).'
          },
          {
            rotulo: 'Conversão W → J',
            pergunta: 'Como achar o calor total perdido por uma parede em 1 hora?',
            resposta: 'Calcule o fluxo $\\Phi$ em **W (J/s)** e multiplique pelo tempo em **segundos** ($1\\,\\text{h} = 3600\\,\\text{s}$): $Q = \\Phi\\cdot\\Delta t$!'
          }
        ]
      },
      dicaGeral: 'Separe **leitura** ($T$) de **variação** ($\\Delta T$), converta $A$ e $L$ para **m² e m** na Lei de Fourier e lembre que $1\\,\\text{cal} = 4{,}184\\,\\text{J}$.'
    },

    m10: {
      saudacoes: {
        conceito: 'Em <strong>M10</strong>, estudamos <strong>Calorimetria &amp; Trocas de Calor</strong>: calor sensível ($Q = mc\\Delta T$), capacidade térmica ($C = mc$), calor latente ($Q = mL$) e a curva de aquecimento em 5 trechos.',
        lab: 'No <strong>Laboratório de M10</strong>, simule a <em>Curva de Aquecimento</em> (gelo → vapor) e o <em>Calorímetro Virtual</em>. Veja os patamares isotérmicos na fusão e ebulição!',
        bancada: 'Na <strong>Bancada de M10</strong>, determinamos a <strong>Capacidade Térmica do Calorímetro &amp; Calor Específico de Metais</strong> por equilíbrio térmico ($\\sum Q_i = 0$).',
        pratica: 'Nos exercícios de <strong>Calorimetria</strong>, monte sempre $\\sum Q_i = 0$ mantendo o sinal de $\\Delta T = T_f - T_i$ — e **não esqueça** a capacidade térmica do calorímetro!'
      },
      chips: {
        conceito: [
          {
            rotulo: 'Sensível vs Latente',
            pergunta: 'Quando usar Q = mcΔT e quando usar Q = mL?',
            resposta: '• **Mudou a temperatura** (mesma fase): **calor sensível** → $Q = mc\\Delta T$.\n• **Mudou a fase** (temperatura **constante**!): **calor latente** → $Q = \\pm mL$ ($+$ fusão/ebulição; $-$ solidificação/condensação).'
          },
          {
            rotulo: 'Trocas de calor (ΣQ = 0)',
            pergunta: 'Qual é o jeito mais seguro de resolver problemas de mistura térmica?',
            resposta: 'Para um sistema isolado, **soma de todos os calores = zero**:\n$$Q_1 + Q_2 + Q_{\\text{cal}} = 0$$\nEscreva sempre **$\\Delta T = T_{\\text{eq}} - T_i$**! Quem esfria fica com $Q < 0$ e quem esquenta fica com $Q > 0$, automaticamente!'
          },
          {
            rotulo: 'Curva em 5 trechos',
            pergunta: 'Quais são os 5 trechos da curva de aquecimento do gelo até vapor?',
            resposta: '1. Gelo aquecendo ($mc_{\\text{gelo}}\\Delta T$)\n2. **Fusão a $0^\\circ\\text{C}$** ($mL_f$ — patamar!)\n3. Água líquida ($mc_{\\text{água}}\\Delta T$)\n4. **Ebulição a $100^\\circ\\text{C}$** ($mL_v$ — patamar longo!)\n5. Vapor superaquecido ($mc_{\\text{vapor}}\\Delta T$).'
          },
          {
            rotulo: 'C = m·c vs c',
            pergunta: 'Qual a diferença entre capacidade térmica C e calor específico c?',
            resposta: '• **$c$ (calor específico):** propriedade do **material** ($\\text{J/(kg}\\cdot\\text{K)}$ ou $\\text{cal/(g}\\cdot^\\circ\\text{C)}$).\n• **$C = mc$ (capacidade térmica):** propriedade do **corpo/calorímetro inteiro** ($\\text{J/K}$ ou $\\text{cal/}^\\circ\\text{C}$).'
          }
        ],
        lab: [
          {
            rotulo: 'Patamar da ebulição',
            pergunta: 'Na Curva de Aquecimento, por que o patamar de 100 °C é muito mais longo que o de 0 °C?',
            resposta: 'Porque na água **$L_v \\approx 540\\,\\text{cal/g}$**, quase **$7\\times$ maior** que **$L_f \\approx 80\\,\\text{cal/g}$**! Quebrar totalmente as ligações para vaporizar exige muito mais energia.'
          },
          {
            rotulo: 'Calorímetro Virtual',
            pergunta: 'No Calorímetro Virtual, o que acontece quando a água tem pouco calor para derreter todo o gelo?',
            resposta: 'A mistura estaciona em **$T_{\\text{eq}} = 0^\\circ\\text{C}$** com **gelo e água coexistindo**! Sempre teste antes se $Q_{\\text{disponível}}$ basta para derreter toda a massa de gelo.'
          },
          {
            rotulo: 'Unidades coerentes',
            pergunta: 'Posso misturar cal/g com massa em kg?',
            resposta: '**Não!** Combine sempre os pares:\n• **CGS/térmico:** $\\text{g}$, $\\text{cal}$, $^\\circ\\text{C}$, $\\text{cal/(g}\\cdot^\\circ\\text{C)}$.\n• **SI:** $\\text{kg}$, $\\text{J}$, $\\text{K}$ (ou $^\\circ\\text{C}$), $\\text{J/(kg}\\cdot\\text{K)}$.'
          },
          {
            rotulo: 'Potência × tempo',
            pergunta: 'Como ligar uma resistência elétrica (em W) à calorimetria?',
            resposta: 'A energia fornecida é $Q = P\\cdot\\Delta t$ (com $P$ em W e $\\Delta t$ em s → $Q$ em **Joules**)! Multiplique por $\\eta$ se houver rendimento $< 100\\%$.'
          }
        ],
        bancada: [
          {
            rotulo: 'Achar C do calorímetro',
            pergunta: 'Como determinar a capacidade térmica C do calorímetro no laboratório?',
            resposta: 'Misture água quente ($m_q, T_q$) com água fria já dentro do calorímetro ($m_f, T_f$). Em equilíbrio: $C(T_{\\text{eq}}-T_f) + m_f c(T_{\\text{eq}}-T_f) + m_q c(T_{\\text{eq}}-T_q) = 0$ — isole $C$!'
          },
          {
            rotulo: 'Calor específico de metal',
            pergunta: 'Como medir o calor específico c_metal de uma peça aquecida?',
            resposta: 'Aqueça o metal até $T_m$, transfira rápido para o calorímetro com água a $T_f$ e meça $T_{\\text{eq}}$:\n$$m_{\\text{met}} c_{\\text{met}}(T_{\\text{eq}} - T_m) + (m_a c_a + C)(T_{\\text{eq}} - T_f) = 0$$'
          },
          {
            rotulo: 'Água evaporada / perda',
            pergunta: 'Por que precisamos transferir o metal rapidamente para a água?',
            resposta: 'Para minimizar a perda de calor para o ar no trajeto e evitar respingos ou evaporação instantânea — que subestimariam o $c_{\\text{met}}$ calculado.'
          },
          {
            rotulo: 'Equivalente em água',
            pergunta: 'O que significa "equivalente em água" de um calorímetro?',
            resposta: 'É a massa fictícia de água $E = C/c_{\\text{água}}$ que absorve a mesma quantidade de calor que o calorímetro (ex.: $C = 20\\,\\text{cal/}^\\circ\\text{C} \\implies 20\\,\\text{g}$ de água equivalente!).'
          }
        ],
        pratica: [
          {
            rotulo: 'Erros comuns em M10',
            pergunta: 'Quais erros derrubam a maioria das questões de Calorimetria?',
            resposta: 'Top 4:\n1. Esquecer de checar se há **mudança de fase** antes de aplicar $mc\\Delta T$;\n2. Ignorar o termo **$C\\Delta T$** do calorímetro;\n3. Misturar **g** com **J/(kg·K)** ou **cal** com **J** ($1\\,\\text{cal} = 4{,}184\\,\\text{J}$);\n4. Assumir $T_{\\text{eq}} < 0^\\circ\\text{C}$ com água ou $> 100^\\circ\\text{C}$ sem vaporizar.'
          },
          {
            rotulo: 'Gelo + água quente',
            pergunta: 'Como saber se todo o gelo derrete em uma mistura?',
            resposta: 'Compare o calor máximo que a água cede até $0^\\circ\\text{C}$ ($Q_{\\text{ced}} = m_a c_a T_a$) com o calor necessário para derreter todo o gelo ($Q_{\\text{fus}} = m_g L_f$). Se $Q_{\\text{ced}} < Q_{\\text{fus}}$, sobra gelo e **$T_{\\text{eq}} = 0^\\circ\\text{C}$**!'
          },
          {
            rotulo: 'Tempo no chuveiro',
            pergunta: 'Como calcular a variação de temperatura da água num chuveiro elétrico?',
            resposta: 'Use $P = \\frac{mc\\Delta T}{\\Delta t} = \\rho Q c \\Delta T$, lembrando $Q$ em **m³/s** (ou **kg/s** se usar $c = 4184\\,\\text{J/(kg}\\cdot\\text{K)}$)!'
          },
          {
            rotulo: 'Conferir T_eq',
            pergunta: 'Qual teste rápido valida meu resultado de temperatura de equilíbrio?',
            resposta: '$T_{\\text{eq}}$ **tem que ficar estritamente entre** a menor e a maior temperatura inicial — e mais próxima do corpo de maior capacidade térmica ($m\\cdot c$)!'
          }
        ]
      },
      dicaGeral: 'Cheque primeiro se há **mudança de fase**, mantenha todas as unidades no mesmo sistema ($\\text{g/cal}$ ou $\\text{kg/J}$) e monte $\\sum Q_i = 0$ com $\\Delta T = T_{\\text{eq}} - T_i$.'
    },

    m11: {
      saudacoes: {
        conceito: 'Em <strong>M11</strong>, encerramos CFIS II estudando <strong>Dilatação Térmica</strong>: linear ($\\Delta L = L_0\\alpha\\Delta T$), superficial ($\\beta = 2\\alpha$), volumétrica ($\\gamma = 3\\alpha$), furos, lâminas bimetálicas e líquidos ($\\gamma_{\\text{ap}} = \\gamma_{\\text{líq}} - \\gamma_{\\text{rec}}$).',
        lab: 'No <strong>Laboratório de M11</strong>, explore <em>Barra &amp; Lâmina Bimetálica</em> e <em>Recipiente &amp; Líquidos</em>. Veja para qual lado a lâmina enverga ao aquecer!',
        bancada: 'Na <strong>Bancada de M11</strong>, medimos o coeficiente linear $\\alpha = \\Delta L / (L_0\\Delta T)$ usando o <strong>Dilatômetro Linear</strong>.',
        pratica: 'Nos exercícios de <strong>Dilatação</strong>, atenção às duas pegadinhas clássicas: o **furo SEMPRE aumenta** quando a chapa esquenta, e no líquido o transbordamento usa **$\\gamma_{\\text{ap}} = \\gamma_{\\text{líq}} - \\gamma_{\\text{rec}}$**!'
      },
      chips: {
        conceito: [
          {
            rotulo: 'α, β = 2α e γ = 3α',
            pergunta: 'Qual a relação entre os coeficientes linear, superficial e volumétrico?',
            resposta: 'Para sólidos isotrópicos:\n• **Linear:** $\\Delta L = L_0\\alpha\\Delta T$\n• **Superficial:** $\\Delta A = A_0\\beta\\Delta T$ com **$\\beta = 2\\alpha$**\n• **Volumétrica:** $\\Delta V = V_0\\gamma\\Delta T$ com **$\\gamma = 3\\alpha$**.\n\nNão esqueça de multiplicar $\\alpha$ por $2$ ou $3$ quando o enunciado der $\\alpha$ mas pedir área ou volume!'
          },
          {
            rotulo: 'O furo aumenta?',
            pergunta: 'Quando uma chapa metálica com um furo é aquecida, o furo aumenta ou diminui?',
            resposta: '**O furo AUMENTA!** Imagine que o furo fosse preenchido pelo mesmo metal — ao aquecer, tudo se expande igualmente, inclusive a borda do furo! Ele dilata exatamente com $\\beta = 2\\alpha$ da chapa.'
          },
          {
            rotulo: 'Líquido + recipiente',
            pergunta: 'Como calcular o volume de líquido que transborda quando os dois aquecem juntos?',
            resposta: 'Os **dois** dilatam! O transbordamento é a **dilatação aparente**:\n$$\\Delta V_{\\text{ap}} = \\Delta V_{\\text{líq}} - \\Delta V_{\\text{rec}} = V_0(\\gamma_{\\text{líq}} - \\gamma_{\\text{rec}})\\Delta T$$\nLembre: se for dado $\\alpha$ do recipiente, use **$\\gamma_{\\text{rec}} = 3\\alpha$**!'
          },
          {
            rotulo: 'Lâmina bimetálica',
            pergunta: 'Para qual lado curva uma lâmina bimetálica quando é aquecida?',
            resposta: '• **Aquecendo:** o metal de **maior $\\alpha$** cresce mais e fica pelo **lado externo** da curva (curva em direção ao menor $\\alpha$!).\n• **Resfriando:** o metal de **maior $\\alpha$** encolhe mais e fica pelo **lado interno**!'
          }
        ],
        lab: [
          {
            rotulo: 'Barra & Bimetálica',
            pergunta: 'Na bancada Barra & Lâmina Bimetálica, o que muda quando escolho um material com α maior?',
            resposta: 'O alongamento $\\Delta L = L_0\\alpha\\Delta T$ cresce proporcionalmente a $\\alpha$. Na lâmina, quanto maior a diferença $|\\alpha_1 - \\alpha_2|$, **mais acentuada é a curvatura** (base de termostatos!).'
          },
          {
            rotulo: 'Recipiente & Líquidos',
            pergunta: 'Na bancada Recipiente & Líquidos, por que o nível às vezes cai logo no começo?',
            resposta: 'Quando o **recipiente aquece primeiro**, ele expande antes do líquido (efeito transitório). Em equilíbrio térmico, como quase sempre $\\gamma_{\\text{líq}} > \\gamma_{\\text{rec}}$, o líquido sobe e pode transbordar!'
          },
          {
            rotulo: 'Água entre 0°C e 4°C',
            pergunta: 'O que é a dilatação anômala da água?',
            resposta: 'Entre $0^\\circ\\text{C}$ e $4^\\circ\\text{C}$, a água **contrai ao aquecer** (máxima densidade em $4^\\circ\\text{C}$!). É por isso que lagos congelam apenas na superfície, preservando a vida aquática.'
          },
          {
            rotulo: 'Juntas de dilatação',
            pergunta: 'Por que pontes e trilhos deixam folgas entre segmentos?',
            resposta: 'Para acomodar o $\\Delta L$ do verão sem flambar! Sem folga, surgem tensões térmicas enormes: $\\sigma = E\\,\\alpha\\,\\Delta T$ (pode passar de $100\\,\\text{MPa}$ em aço!).'
          }
        ],
        bancada: [
          {
            rotulo: 'Achar α no dilatômetro',
            pergunta: 'Como calcular α experimental e sua unidade na bancada?',
            resposta: '$$\\alpha = \\frac{\\Delta L}{L_0\\cdot\\Delta T} \\;\\left(^\\circ\\text{C}^{-1}\\text{ ou K}^{-1}\\right)$$\nAtenção às unidades: $\\Delta L$ e $L_0$ têm que estar na **mesma unidade** (ambos em **mm** ou ambos em **m**!) — aí a unidade de comprimento se cancela.'
          },
          {
            rotulo: 'Inclinação ΔL × ΔT',
            pergunta: 'O que vale o coeficiente angular da reta ΔL × ΔT?',
            resposta: 'De $\\Delta L = (L_0\\alpha)\\Delta T$, a inclinação vale $m = L_0\\alpha \\implies \\mathbf{\\alpha = m / L_0}$!'
          },
          {
            rotulo: 'Identificar o metal',
            pergunta: 'Quais valores típicos de α para comparar com minha medida?',
            resposta: '• Aço: $\\approx 1{,}1\\text{–}1{,}2\\times 10^{-5}\\,^\\circ\\text{C}^{-1}$\n• Cobre: $\\approx 1{,}7\\times 10^{-5}\\,^\\circ\\text{C}^{-1}$\n• Alumínio: $\\approx 2{,}3\\times 10^{-5}\\,^\\circ\\text{C}^{-1}$\n• Vidro comum: $\\approx 0{,}9\\times 10^{-5}\\,^\\circ\\text{C}^{-1}$'
          },
          {
            rotulo: 'Por que relógio comparador?',
            pergunta: 'Por que o dilatômetro precisa de relógio comparador/micrômetro?',
            resposta: 'Porque para $1\\,\\text{m}$ de aço aquecido em $50^\\circ\\text{C}$, $\\Delta L$ é apenas **$0{,}6\\,\\text{mm}$** — pequeno demais para uma régua comum!'
          }
        ],
        pratica: [
          {
            rotulo: 'Erros comuns em M11',
            pergunta: 'Quais os erros mais frequentes em exercícios de Dilatação Térmica?',
            resposta: 'Top 4:\n1. Dizer que o **furo diminui** ao aquecer (ele **aumenta**!);\n2. Usar $\\alpha$ direto em área/volume (esquece $2\\alpha$ e $3\\alpha$!);\n3. No recipiente com líquido, esquecer de **subtrair $\\gamma_{\\text{rec}} = 3\\alpha$**;\n4. Misturar **mm** de $\\Delta L$ com **m** de $L_0$.'
          },
          {
            rotulo: 'Comprimento final L',
            pergunta: 'A questão pediu ΔL ou o comprimento final L?',
            resposta: 'Muita atenção ao texto! $\\Delta L = L_0\\alpha\\Delta T$ é apenas o **aumento**. O comprimento final é $L = L_0 + \\Delta L = L_0(1 + \\alpha\\Delta T)$!'
          },
          {
            rotulo: 'Encaixe a quente',
            pergunta: 'Como resolver um pino que precisa entrar em um anel de diâmetro menor?',
            resposta: 'Você pode **aquecer o anel** (o furo expande!) ou **resfriar o pino** (o pino contrai!). Imponha $D_{\\text{anel},f} = D_{\\text{pino},f}$ para achar o $\\Delta T$ necessário.'
          },
          {
            rotulo: 'Mesma unidade L₀ e ΔL',
            pergunta: 'Posso usar L₀ em cm e ΔL em mm?',
            resposta: '**Não!** Converta os dois para a mesma unidade (por ex., ambos em mm ou ambos em m) antes de calcular $\\alpha = \\Delta L / (L_0\\Delta T)$.'
          }
        ]
      },
      dicaGeral: 'Converta $L_0$ e $\\Delta L$ para a mesma unidade, multiplique $\\alpha$ por $2$ (área) ou $3$ (volume) e lembre: **furos expandem** e $\\gamma_{\\text{ap}} = \\gamma_{\\text{líq}} - \\gamma_{\\text{rec}}$.'
    }
  };

  /* =======================================================================
     PÁGINAS FORA DOS MÓDULOS
     ======================================================================= */
  var BANCO_PAGINAS = {
    'index.html': {
      titulo: 'Início — CFIS II / FFT',
      saudacao: 'Olá! Sou o <strong>Guru</strong>, seu tutor de <strong>CFIS II — Central de Física II / FFT</strong>.<br>O curso reúne <strong>3 trilhas</strong>: (1) Trabalho, Energia &amp; Gravitação (M0–M5), (2) Fluidos &amp; Hidrodinâmica (M6–M8) e (3) Termometria, Calorimetria &amp; Dilatação (M9–M11). Por onde quer começar?',
      chips: [
        {
          rotulo: 'Rota das 3 Unidades',
          pergunta: 'Como os módulos M0 a M11 se conectam em CFIS II / FFT?',
          resposta: '• **U1 (M0–M5) — Energia & Gravitação:** Revisão → Trabalho/Potência → TEC/Mola → Conservação → Kepler/Órbitas → Escape.\n• **U2 (M6–M8) — Fluidos:** Stevin/Pascal/Tubo U → Empuxo/Arquimedes → Continuidade/Bernoulli/Usinas.\n• **U3 (M9–M11) — Térmica:** Termometria/Fourier → Calorimetria/Trocas → Dilatação.'
        },
        {
          rotulo: 'Checklist do SI',
          pergunta: 'Quais conversões de unidade nunca posso errar em Física II / FFT?',
          resposta: '• $\\text{km/h} \\div 3{,}6 = \\text{m/s}$ | $1\\,\\text{kWh} = 3{,}6\\times 10^6\\,\\text{J}$\n• $1\\,\\text{g/cm}^3 = 1000\\,\\text{kg/m}^3$ | $1\\,\\text{L} = 10^{-3}\\,\\text{m}^3$\n• $1\\,\\text{atm} \\approx 1{,}013\\times 10^5\\,\\text{Pa}$ | $1\\,\\text{cal} = 4{,}184\\,\\text{J}$\n• $1\\,\\text{cv} \\approx 735{,}5\\,\\text{W}$ | $1\\,\\text{hp} \\approx 745{,}7\\,\\text{W}$.'
        },
        {
          rotulo: 'Por onde revisar?',
          pergunta: 'Estou revisando para a prova de FFT. Quais temas priorizar?',
          resposta: 'Os 4 pilares mais cobrados:\n1. **M1–M3:** $W = Fd\\cos\\theta$, $P = \\tau\\omega$ / $\\eta$, mola e conservação com atrito;\n2. **M4–M5:** $r = R+h$, 3ª Lei de Kepler e $v_{\\text{esc}}$;\n3. **M6–M8:** Stevin, Tubo em U, Empuxo e Bernoulli/Venturi;\n4. **M9–M11:** Fourier, $\\sum Q = 0$ e $\\gamma_{\\text{ap}} = \\gamma_{\\text{líq}} - \\gamma_{\\text{rec}}$.'
        },
        {
          rotulo: 'Como usar as abas',
          pergunta: 'Qual a melhor forma de estudar em cada módulo da CFIS II?',
          resposta: '1. **Conceitos & Síntese:** entenda os 4 slides e animações;\n2. **Laboratório Interativo:** varie os parâmetros para ganhar intuição;\n3. **Bancada & Experimentos:** conecte teoria e medida;\n4. **Exercícios & Prática:** consolide do básico ao desafiador!'
        }
      ]
    },
    'simulado.html': {
      titulo: 'Simulado Cronometrado',
      saudacao: 'Você está no <strong>Simulado Cronometrado</strong> de <strong>CFIS II / FFT</strong>! Se travar em alguma questão, clique no botão do Guru no próprio card ou use as dicas abaixo.',
      chips: [
        { rotulo: 'Estratégia de tempo', pergunta: 'Como gerenciar melhor o tempo no simulado?', resposta: 'Leia em 20 s, converta unidades para o SI logo de início, identifique a lei física e faça uma estimativa de ordem de grandeza. Travou por 2 min? Marque para revisar e siga!' },
        { rotulo: 'Checklist pré-resposta', pergunta: 'O que conferir antes de clicar em Revelar & Comparar?', resposta: 'Confira: (1) $\\text{m/s}$, $\\text{kg/m}^3$, $\\text{m}^2$, $\\text{m}^3$ no SI; (2) sinal ($W_{\\text{atrito}}$, $U$, $\\Delta T$); (3) $p_{\\text{abs}}$ vs $p_{\\text{man}}$; (4) $r = R+h$!' },
        { rotulo: 'Equações-chave', pergunta: 'Quais fórmulas mais salvam em simulados mistos de FFT?', resposta: '• $W = Fd\\cos\\theta$, $W_R = \\Delta E_c$, $E_{\\text{pel}} = \\frac{1}{2}kx^2$\n• $p = p_0 + \\rho gh$, $E = \\rho_f V_{\\text{sub}} g$, $p + \\frac{1}{2}\\rho v^2 + \\rho gh = \\text{cte}$\n• $\\Phi = kA\\Delta T/L$, $Q = mc\\Delta T$, $\\Delta V_{\\text{ap}} = V_0(\\gamma_l - \\gamma_r)\\Delta T$.' },
        { rotulo: 'Revisar resolução', pergunta: 'Como aproveitar a resolução comentada em 5 etapas?', resposta: 'Identifique exatamente **em qual etapa** sua solução divergiu (modelo, unidade, sinal ou álgebra) e marque os erros recorrentes como *Preciso revisar*!' }
      ]
    },
    'formulas.html': {
      titulo: 'Folha de Fórmulas',
      saudacao: 'Na <strong>Folha de Fórmulas</strong> da CFIS II, mais importante que decorar é checar a <strong>condição de validade</strong> de cada equação (ex.: $h \\ll R$, sem atrito, mesma fase, unidades coerentes).',
      chips: [
        { rotulo: 'Limites de validade', pergunta: 'Quando mgh, MRUV e Bernoulli falham?', resposta: '• **MRUV:** falha se $a$ varia.\n• **$mgh$:** falha se $h$ não for $\\ll R$ (use $U = -GMm/r$!).\n• **Bernoulli ideal:** falha com viscosidade/atrito forte ou bombas no trecho.' },
        { rotulo: 'Conversões térmicas', pergunta: 'Resumo rápido das conversões de energia e calor?', resposta: '$1\\,\\text{cal} = 4{,}184\\,\\text{J}$ • $1\\,\\text{kcal} = 4184\\,\\text{J}$ • $1\\,\\text{kWh} = 3{,}6\\times 10^6\\,\\text{J}$ • $1\\,\\text{cv} \\approx 735{,}5\\,\\text{W}$ • $1\\,\\text{hp} \\approx 745{,}7\\,\\text{W}$.' },
        { rotulo: 'Densidade & Pressão', pergunta: 'Quais conversões de fluidos devo ter na ponta da língua?', resposta: '$1\\,\\text{g/cm}^3 = 1000\\,\\text{kg/m}^3$ • $1\\,\\text{L} = 10^{-3}\\,\\text{m}^3$ • $1\\,\\text{atm} \\approx 1{,}013\\times 10^5\\,\\text{Pa} \\approx 760\\,\\text{mmHg} \\approx 10{,}3\\,\\text{mca}$.' },
        { rotulo: 'α, β e γ', pergunta: 'Como não esquecer a relação entre α, β e γ?', resposta: 'Pense no número de dimensões: **1D (linear)** = $1\\alpha$, **2D (área)** = $\\beta = 2\\alpha$, **3D (volume)** = $\\gamma = 3\\alpha$!' }
      ]
    },
    'lab-dados.html': {
      titulo: 'Laboratório de Dados (MMQ)',
      saudacao: 'No <strong>Lab de Dados</strong>, ligamos suas medidas experimentais às equações de <strong>CFIS II / FFT</strong> por regressão linear (MMQ). Quer interpretar a inclinação, o intercepto ou o $R^2$?',
      chips: [
        { rotulo: 'Ler inclinação (slope)', pergunta: 'O que a inclinação da reta representa nos experimentos de CFIS II?', resposta: '• **$F \\times x$ (mola):** $k$ (N/m)\n• **$p \\times h$ (Stevin):** $\\rho g$ (N/m³)\n• **$\\log T \\times \\log r$ (Kepler):** $1{,}5$\n• **$\\Delta L \\times \\Delta T$ (dilatômetro):** $L_0\\alpha$.' },
        { rotulo: 'O que é R²?', pergunta: 'Como interpretar o valor de R² no ajuste?', resposta: 'Próximo de $0{,}99$–$1{,}00$ mostra excelente aderência linear; valores baixos indicam ruído, ponto fora da curva (*outlier*) ou escolha errada de modelo.' },
        { rotulo: 'Intercepto físico', pergunta: 'O que o coeficiente linear b indica no gráfico p × h?', resposta: 'Em $p_{\\text{abs}} = p_0 + (\\rho g)h$, o intercepto ($h = 0$) é exatamente a **pressão atmosférica local $p_0$**!' },
        { rotulo: 'Unidades antes do MMQ', pergunta: 'Devo converter as colunas para SI antes de ajustar?', resposta: 'Sim! Converta $\\text{cm}\\to\\text{m}$, $\\text{g}\\to\\text{kg}$ ou $\\text{L}\\to\\text{m}^3$ antes para obter inclinação e intercepto já no SI.' }
      ]
    },
    'listas.html': {
      titulo: 'Gerador de Listas (PDF)',
      saudacao: 'Aqui você gera as <strong>Listas de Exercícios</strong> da <strong>CFIS II / FFT</strong>. Quer ajuda para montar uma trilha de estudo ou revisar erros comuns antes de imprimir?',
      chips: [
        { rotulo: 'Ordem recomendada', pergunta: 'Qual a melhor sequência para resolver uma lista de FFT?', resposta: 'Faça **2 básicos** (fixar unidades/sinais), **2 intermediários** (combinar equações) e **1 desafiador ou SP** (análise crítica de engenharia).' },
        { rotulo: 'Validar antes do gab.', pergunta: 'Como conferir minha resolução antes de olhar o gabarito?', resposta: 'Verifique: (1) unidades coerentes; (2) sinal físico; (3) ordem de grandeza realista para o fenômeno.' },
        { rotulo: 'Erros campeões', pergunta: 'Quais descuidos mais custam pontos nas listas de Física II?', resposta: '$\\text{g/cm}^3 \\to \\text{kg/m}^3$, $\\text{cm}^2 \\to \\text{m}^2$, $h$ vs $r = R+h$, $p_{\\text{abs}}$ vs $p_{\\text{man}}$, $C\\Delta T$ do calorímetro e $2\\alpha$/$3\\alpha$ na dilatação.' },
        { rotulo: 'Estrutura de SP', pergunta: 'O que não pode faltar na entrega de uma Situação-Problema?', resposta: 'Hipóteses + diagrama/DCL, desenvolvimento simbólico, números no SI, validação no simulador e conclusão técnica.' }
      ]
    },
    'como-usar.html': {
      titulo: 'Como Usar a CFIS II',
      saudacao: 'Olá! Aqui você conhece todas as seções da <strong>CFIS II</strong>: Conceitos &amp; Síntese, Laboratório Interativo, Bancada &amp; Experimentos e Exercícios &amp; Prática — comigo adaptado à aba em que você abrir o Guru!',
      chips: [
        { rotulo: 'Fluxo de estudo', pergunta: 'Qual a ordem ideal para estudar nas 4 abas de cada módulo?', resposta: '1. **Conceitos** (slides + animações) → 2. **Laboratório** (intuição pelos sliders) → 3. **Bancada** (experimento) → 4. **Exercícios** (consolidação).' },
        { rotulo: 'Guru contextual', pergunta: 'O que muda quando abro o Guru em cada seção?', resposta: 'As **sugestões na parte inferior**, o banner e o contexto enviado ao Gemini mudam automaticamente conforme o módulo, a aba e até a bancada aberta!' },
        { rotulo: 'Saiba Mais', pergunta: 'Para que serve o guia Saiba Mais?', resposta: 'Aprofunda cada slide com dedução completa, exemplo comentado, erros comuns e aplicações reais de engenharia.' },
        { rotulo: 'Atalhos úteis', pergunta: 'Quais atalhos agilizam o uso da CFIS II?', resposta: '**Ctrl+K** abre a busca rápida; o botão **Projetor** ativa os slides em tela cheia; e o ícone de lua/sol alterna tema claro/escuro.' }
      ]
    }
  };

  /* =======================================================================
     HELPERS DE CONTEXTO (MÓDULO + ABA + SUBCONTEXTO)
     ======================================================================= */
  function getWebAppUrl() {
    var cfg = window.CFIS_CONFIG || {};
    return String(cfg.guruWebAppUrl || '').trim();
  }

  function normalizarTexto(s) {
    var txt = String(s || '').toLowerCase();
    try {
      txt = txt.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    } catch (e) {}
    return txt;
  }

  function limparTextoDom(el) {
    if (!el) return '';
    return String(el.textContent || '')
      .replace(/\$+/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function detectarModKey(ctx, pagina) {
    var cod = String((ctx && ctx.codigo) || '').toLowerCase();
    if (/^m\d+$/.test(cod) && BANCO_MODULOS[cod]) return cod;
    var mPag = /modulos\/(m\d+)-/.exec(String(pagina || ''));
    if (mPag && BANCO_MODULOS[mPag[1]]) return mPag[1];
    try {
      var qp = new URLSearchParams(window.location.search || '').get('mod');
      if (qp && BANCO_MODULOS[qp.toLowerCase()]) return qp.toLowerCase();
    } catch (e) {}
    return '';
  }

  function detectarSecaoAtiva(pagina) {
    var tabBtn = document.querySelector('.tab-btn.ativo[data-tab]');
    if (tabBtn) {
      var aba = String(tabBtn.getAttribute('data-tab') || '').trim();
      if (ROTULOS_SECAO[aba]) return aba;
    }
    if (pagina === 'saiba-mais.html') return 'saiba-mais';
    return '';
  }

  function detectarSubcontexto(secao, ctx) {
    if (secao === 'lab') {
      var btnLab = document.querySelector('.tab-panel[data-panel="lab"] .lab-sel-btn.ativo');
      if (btnLab) {
        var tit = btnLab.querySelector('.lab-sel-tit');
        var txt = limparTextoDom(tit || btnLab);
        var modelBtn = document.querySelector('.tab-panel[data-panel="lab"] .lab-hero-stage:not([style*="display:none"]):not([style*="display: none"]) .lab-model-btn.ativo');
        var modelTxt = modelBtn ? limparTextoDom(modelBtn) : '';
        if (txt && modelTxt) return txt + ' · ' + modelTxt;
        if (txt) return txt;
      }
    }
    if (secao === 'pratica') {
      var btnEx = document.querySelector('.tab-panel[data-panel="pratica"] .ex-subtab.ativo');
      if (btnEx) {
        var tEx = limparTextoDom(btnEx);
        if (tEx) return tEx;
      }
    }
    if (secao === 'conceito') {
      var panelC = document.querySelector('.tab-panel[data-panel="conceito"]');
      var slideAt = panelC && panelC.querySelector('.conceito-slide.slide-atual h2');
      if (slideAt) return limparTextoDom(slideAt);
    }
    if (secao === 'saiba-mais' && ctx && ctx.topicoAtual) {
      return limparTextoDom({ textContent: ctx.topicoAtual });
    }
    return '';
  }

  function getContexto() {
    var base = window.CFIS_MODULO_CONTEXTO ? Object.assign({}, window.CFIS_MODULO_CONTEXTO) : null;
    var pagina = (document.body && document.body.getAttribute('data-pagina')) || '';
    var ehInicio = pagina === 'index.html';
    var h1 = document.querySelector('h1');

    if (!base) {
      var infoPag = BANCO_PAGINAS[pagina];
      base = {
        codigo: 'CFIS II',
        titulo: (infoPag && infoPag.titulo) || (h1 && limparTextoDom(h1)) || document.title || 'Central de Física II',
        resumo: 'Fundamentos de Fenômenos de Transportes (FFT) / Física II — 2º semestre das Engenharias (2027).',
        equacoes: ['W = F·d·cosθ', 'P = W/Δt = F·v', 'p = p₀ + ρgh', 'E = ρ_f·V_sub·g', 'Q = mcΔT'],
        topicos: ['Trabalho & Energia', 'Gravitação & Órbitas', 'Fluidos & Hidrodinâmica', 'Física Térmica & Calorimetria'],
        ehInicio: ehInicio
      };
    }

    var modKey = detectarModKey(base, pagina);
    var secao = detectarSecaoAtiva(pagina);
    var secaoRotulo = ROTULOS_SECAO[secao] || (secao === 'saiba-mais' ? 'Saiba Mais' : '');
    var subcontexto = detectarSubcontexto(secao, base);

    base.pagina = pagina;
    base.ehInicio = ehInicio;
    base.modKey = modKey;
    base.secao = secao;
    base.secaoRotulo = secaoRotulo;
    base.subcontexto = subcontexto;
    base.chaveCtx = [modKey || pagina || 'cfis2', secao || 'geral', subcontexto || ''].join('|');

    return base;
  }

  function formatarTituloCtx(ctx) {
    var t = String(ctx.titulo || '');
    if (ctx.codigo && t.indexOf(ctx.codigo + ' — ') === 0) return t;
    return (ctx.codigo ? ctx.codigo + ' — ' : '') + t;
  }

  function obterChipsAtuais(ctx) {
    var modData = ctx.modKey && BANCO_MODULOS[ctx.modKey];
    if (modData) {
      var sec = (ctx.secao && modData.chips[ctx.secao]) ? ctx.secao : 'conceito';
      return modData.chips[sec].slice(0, 4);
    }

    var pagData = BANCO_PAGINAS[ctx.pagina];
    if (pagData && Array.isArray(pagData.chips)) {
      return pagData.chips.slice(0, 4);
    }

    var topicos = Array.isArray(ctx.topicos) ? ctx.topicos.filter(Boolean).slice(0, 4) : [];
    if (topicos.length) {
      return topicos.map(function (t) {
        var limpo = String(t).trim();
        return { rotulo: limpo, pergunta: 'Me explique passo a passo: ' + limpo, resposta: '' };
      });
    }

    return BANCO_PAGINAS['index.html'].chips.slice(0, 4);
  }

  function construirSaudacaoHtml(ctx) {
    var modData = ctx.modKey && BANCO_MODULOS[ctx.modKey];
    if (modData) {
      var sec = (ctx.secao && modData.saudacoes[ctx.secao]) ? ctx.secao : 'conceito';
      var html = modData.saudacoes[sec];
      if (ctx.subcontexto) {
        if (ctx.secao === 'lab') {
          html += '<br><span class="guru-saudacao-sub">Bancada ativa: <strong>' + escaparHtml(ctx.subcontexto) + '</strong></span>';
        } else if (ctx.secao === 'pratica') {
          html += '<br><span class="guru-saudacao-sub">Aba ativa: <strong>' + escaparHtml(ctx.subcontexto) + '</strong></span>';
        } else if (ctx.secao === 'conceito') {
          html += '<br><span class="guru-saudacao-sub">Slide em foco: <strong>' + escaparHtml(ctx.subcontexto) + '</strong></span>';
        }
      }
      return html;
    }

    var pagData = BANCO_PAGINAS[ctx.pagina];
    if (pagData && pagData.saudacao) {
      return pagData.saudacao;
    }

    if (ctx.secao === 'saiba-mais') {
      var foco = ctx.topicoAtual ? ' no tópico <strong>' + escaparHtml(ctx.topicoAtual) + '</strong>' : '';
      return 'Você está no guia expandido <strong>' + escaparHtml(formatarTituloCtx(ctx)) + '</strong>' + foco + '.<br>Quer aprofundar a dedução, testar um exemplo numérico ou checar os erros comuns desse tópico?';
    }

    return 'Olá! Sou o <strong>Guru</strong>, seu tutor em <strong>' + escaparHtml(formatarTituloCtx(ctx)) + '</strong>.<br>' +
      'Posso ajudar com conceitos de Física II / FFT, unidades no SI, interpretação de gráficos ou destravar qualquer exercício passo a passo.';
  }

  function construirPromptExterno(pergunta) {
    var ctx = getContexto();
    return [
      'Atue como o Guru, tutor de Física II / Fundamentos de Fenômenos de Transportes (FFT) para Engenharia (2º semestre) que orienta o raciocínio passo a passo.',
      'Módulo/Página atual: ' + formatarTituloCtx(ctx),
      ctx.secaoRotulo ? ('Seção ativa: ' + ctx.secaoRotulo + (ctx.subcontexto ? ' — ' + ctx.subcontexto : '')) : '',
      'Resumo: ' + (ctx.resumo || ''),
      'Equações-chave: ' + (ctx.equacoes || []).join(' ; '),
      'Dúvida do estudante: ' + (pergunta || 'Quero revisar este conteúdo passo a passo.'),
      'Responda de forma clara, didática, em português do Brasil, com equações em LaTeX, cobrando unidades no SI e guiando o raciocínio antes de entregar a resposta final.',
      ctx.ehInicio ? 'Como o estudante está na página inicial da CFIS II, estimule-o a escolher um módulo (M0–M11) ou o assunto de FFT em que tem dúvidas.' : '',
      'Evite assuntos pessoais sobre o aluno, o professor, colegas ou terceiros. Responda dúvidas técnicas e curiosidades sobre o uso da CFIS II, mas não explique como a plataforma foi construída, por quem, quando, nem forneça códigos-fonte ou detalhes internos.'
    ].filter(Boolean).join('\n');
  }

  /* =======================================================================
     RESPOSTA LOCAL INTELIGENTE (FALLBACK OFFLINE DE CFIS II / FFT)
     ======================================================================= */
  function respostaOffline(pergunta) {
    var ctx = getContexto();
    var pTrim = String(pergunta || '').trim();
    var q = pTrim.toLowerCase();
    var qn = normalizarTexto(pTrim);

    if (ultimaRespostaChip[pTrim]) return ultimaRespostaChip[pTrim];
    var chipsAtuais = obterChipsAtuais(ctx);
    for (var i = 0; i < chipsAtuais.length; i++) {
      if (chipsAtuais[i].resposta && chipsAtuais[i].pergunta.toLowerCase() === q) {
        return chipsAtuais[i].resposta;
      }
    }

    var modData = ctx.modKey && BANCO_MODULOS[ctx.modKey];

    if (/dilata|bimet|furo|coeficiente\s*linear|aparente/.test(qn)) {
      return 'Na **Dilatação Térmica (M11)**: $\\Delta L = L_0\\alpha\\Delta T$, $\\beta = 2\\alpha$ e $\\gamma = 3\\alpha$.\n' +
        '• **Furos sempre aumentam** ao aquecer (com $\\beta = 2\\alpha$).\n' +
        '• Em líquidos + recipiente: $\\Delta V_{\\text{ap}} = V_0(\\gamma_{\\text{líq}} - \\gamma_{\\text{rec}})\\Delta T$.';
    }
    if (/calorimet|latente|sensivel|calorimetro|fusao|ebulicao|mistura/.test(qn)) {
      return 'Na **Calorimetria (M10)**:\n• Mesma fase: $Q = mc\\Delta T$ | Mudança de fase: $Q = \\pm mL$.\n• Mistura isolada: $\\sum Q_i = 0$ com $\\Delta T = T_{\\text{eq}} - T_i$ (não esqueça $C\\Delta T$ do calorímetro!).';
    }
    if (/fourier|conducao|conveccao|irradiacao|celsius|fahrenheit|kelvin|termometr/.test(qn)) {
      return 'Em **Termometria & Condução (M9)**:\n• Leitura: $\\frac{T_C}{5} = \\frac{T_F - 32}{9} = \\frac{T_K - 273{,}15}{5}$ | Variação: $\\frac{\\Delta T_C}{5} = \\frac{\\Delta T_F}{9}$.\n• Lei de Fourier: $\\Phi = \\frac{kA\\Delta T}{L}$ (em W, com $A$ em $\\text{m}^2$ e $L$ em $\\text{m}$).';
    }
    if (/bernoulli|venturi|continuidade|vazao|torricelli|usina|hidreletr/.test(qn)) {
      return 'Na **Hidrodinâmica (M8)**:\n• Continuidade: $Q = A_1 v_1 = A_2 v_2$.\n• Bernoulli: $p + \\frac{1}{2}\\rho v^2 + \\rho gh = \\text{cte}$ (onde $v$ sobe, **$p$ cai**!).\n• Torricelli: $v = \\sqrt{2gh}$ | Usina: $P = \\eta\\rho Q g H$.';
    }
    if (/empuxo|arquimedes|flutua|submarino|iceberg|peso\s*aparente/.test(qn)) {
      return 'No **Empuxo (M7)**: $E = \\rho_f V_{\\text{sub}} g$ (sempre densidade do **fluido** e volume **submerso**!).\n• Peso aparente: $P_{\\text{ap}} = P - E$.\n• Flutuação: $V_{\\text{sub}}/V = \\rho_c/\\rho_f$.';
    }
    if (/stevin|pascal|tubo\s*em\s*u|manometr|hidrostat|pressao/.test(qn)) {
      return 'Na **Hidrostática (M6)**:\n• Stevin: $p_{\\text{abs}} = p_0 + \\rho gh$ ($\\rho$ em $\\text{kg/m}^3$!).\n• Pascal: $F_1/A_1 = F_2/A_2$.\n• Tubo em U: iguale na interface mais baixa ($\\rho_1 h_1 = \\rho_2 h_2$).';
    }
    if (/escape|poco\s*de\s*potencial|atmosfera|mgh/.test(qn)) {
      return 'Na **Energia Gravitacional & Escape (M5)**:\n$$U = -\\frac{GMm}{r}, \\qquad v_{\\text{esc}} = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2g_0 R}$$\nPara $h \\ll R$, recupere $\\Delta U \\approx mgh$; para grandes altitudes, use sempre $1/r$!';
    }
    if (/kepler|gravit|orbita|satelite|periélio|perielio|afelio/.test(qn)) {
      return 'Em **Kepler & Gravitação (M4)**:\n• Use sempre **$r = R + h$** (centro a centro!).\n• $v_{\\text{orb}} = \\sqrt{GM/r}$ e $T^2/r^3 = \\text{cte}$ para astros orbitando o mesmo corpo central.';
    }
    if (/conserva.*energ|dissip|pendulo|loop/.test(qn)) {
      return 'Na **Conservação da Energia Mecânica (M3)**: $E_{m,i} - |W_{\\text{atrito}}| = E_{m,f}$, com $E_m = E_c + E_{pg} + E_{\\text{pel}}$. No pêndulo, $h = L(1 - \\cos\\theta)$.';
    }
    if (/trabalho|potencia|\bcv\b|\bhp\b|rendimento|hooke|mola|tec|cinetica/.test(qn)) {
      return 'Em **Trabalho, Potência & Energia (M1–M2)**:\n• $W = Fd\\cos\\theta$ (ou área $F\\times d$); $W_R = \\Delta E_c$.\n• $E_{\\text{pel}} = \\frac{1}{2}kx^2$ (com $x$ em **m**!).\n• $P = W/\\Delta t = Fv$ e $\\eta = P_{\\text{útil}}/P_{\\text{total}}$.';
    }
    if (/km\/h|m\/s|g\/cm|unidade|\bsi\b|convert|kwh|cal/.test(qn)) {
      return 'Conversões-chave de **CFIS II / FFT**:\n• $\\text{km/h} \\div 3{,}6 = \\text{m/s}$ | $1\\,\\text{g/cm}^3 = 1000\\,\\text{kg/m}^3$\n• $1\\,\\text{L} = 10^{-3}\\,\\text{m}^3$ | $1\\,\\text{cal} = 4{,}184\\,\\text{J}$ | $1\\,\\text{kWh} = 3{,}6\\times 10^6\\,\\text{J}$.';
    }
    if (/erro|armadilha|cuidado|dica|trav/.test(qn) && modData) {
      var chipErro = (modData.chips.pratica && modData.chips.pratica[0]);
      if (chipErro && chipErro.resposta) return chipErro.resposta;
    }

    var eqs = Array.isArray(ctx.equacoes) && ctx.equacoes.length
      ? '\n\n**Equações-chave aqui:** ' + ctx.equacoes.slice(0, 4).map(function (e) { return '`' + e + '`'; }).join(' · ')
      : '';
    var dica = (modData && modData.dicaGeral)
      ? '\n\n**Por onde começar:** ' + modData.dicaGeral
      : '\n\nMe conte: **(1)** os dados já convertidos para o SI, **(2)** a equação escolhida e **(3)** onde travou.';

    return 'Estou no **Tutor Local** de **' + formatarTituloCtx(ctx) + '**' +
      (ctx.secaoRotulo ? (' • *' + ctx.secaoRotulo + '*') : '') + '.' + eqs + dica +
      '\n*(Quando conectado à internet, o Gemini responde livremente em tempo real!)*';
  }

  /* =======================================================================
     FORMATAÇÃO MARKDOWN + LATEX (SAFE)
     ======================================================================= */
  function escaparHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function formatarTexto(txt) {
    var blocos = [];
    function guardar(trecho) {
      var id = blocos.length;
      blocos.push(trecho);
      return '\u0000MATH' + id + '\u0000';
    }

    var s = String(txt || '').replace(/\r\n/g, '\n');
    s = s.replace(/\$\$[\s\S]*?\$\$/g, function (m) { return guardar(m); });
    s = s.replace(/(^|[^\\$])\$(?!\s)((?:\\.|[^$\\])+?)(?<!\s)\$(?!\d)/g, function (m, pre, corpo) {
      return pre + guardar('$' + corpo + '$');
    });

    s = escaparHtml(s);
    s = s.replace(/`([^`\n]+)`/g, '<code>$1</code>');
    s = s.replace(/\*\*([\s\S]+?)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/(^|[^\*])\*([^*\n]+?)\*(?!\*)/g, '$1<em>$2</em>');
    s = s.replace(/(^|\n)[ \t]*[-•][ \t]+/g, '$1• ');
    s = s.replace(/\n/g, '<br>');

    s = s.replace(/\u0000MATH(\d+)\u0000/g, function (_, idx) {
      return escaparHtml(blocos[Number(idx)] || '');
    });

    return s;
  }

  /* =======================================================================
     UI: BANNER, SAUDAÇÃO, CHIPS CONTEXTUAIS E SINCRONIZAÇÃO AO VIVO
     ======================================================================= */
  function adicionarMensagem(autor, html) {
    var box = document.getElementById('guru-msgs');
    if (!box) return;
    var div = document.createElement('div');
    div.className = 'guru-msg ' + autor;
    div.innerHTML = html;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
    if (window.CFIS && typeof window.CFIS.renderizarMath === 'function') {
      window.CFIS.renderizarMath(div);
    }
  }

  function saudacaoInicial() {
    var ctx = getContexto();
    adicionarMensagem('bot', construirSaudacaoHtml(ctx));
  }

  function gerarBannerHtml(ctx) {
    var codBadge = ctx.codigo ? '<span class="guru-ctx-pill">' + escaparHtml(ctx.codigo) + '</span>' : '';
    var tit = String(ctx.titulo || '');
    if (ctx.codigo && tit.indexOf(ctx.codigo + ' — ') === 0) {
      tit = tit.slice((ctx.codigo + ' — ').length);
    }
    var secPart = '';
    if (ctx.secaoRotulo) {
      secPart = '<span class="guru-ctx-sec">' + escaparHtml(ctx.secaoRotulo) +
        (ctx.subcontexto ? ' · <em>' + escaparHtml(ctx.subcontexto) + '</em>' : '') + '</span>';
    }
    return '<div class="guru-ctx-main">' +
      '<div class="guru-ctx-top">' + codBadge + '<strong>' + escaparHtml(tit || 'Central de Física II') + '</strong></div>' +
      secPart +
    '</div>';
  }

  function gerarChipsInnerHtml(ctx) {
    var chips = obterChipsAtuais(ctx);
    var lblSec = ctx.secaoRotulo
      ? ((ctx.codigo ? ctx.codigo + ' · ' : '') + ctx.secaoRotulo)
      : (ctx.ehInicio ? 'Primeiros passos' : (ctx.codigo || 'CFIS II'));

    ultimaRespostaChip = {};
    var btnsHtml = chips.map(function (c) {
      if (c.resposta) ultimaRespostaChip[String(c.pergunta).trim()] = c.resposta;
      var lbl = escaparHtml(c.rotulo).replace(/([A-Za-zÀ-ÿΔθμσωρλτ])_([A-Za-zÀ-ÿ0-9⊥∥,]+)/g, '$1<sub>$2</sub>');
      return '<button type="button" class="guru-chip" data-guru-q="' +
        escaparHtml(c.pergunta).replace(/"/g, '&quot;') + '">' +
        lbl + '</button>';
    }).join('');

    return '<div class="guru-chips-hdr">' +
      '<span>Sugestões</span>' +
      '<span class="guru-chips-scope">' + escaparHtml(lblSec) + '</span>' +
    '</div>' +
    '<div class="guru-chips-row">' + btnsHtml + '</div>';
  }

  function bindChipsEvents(container) {
    if (!container) return;
    container.querySelectorAll('[data-guru-q]').forEach(function (chip) {
      chip.addEventListener('click', function () {
        enviarPergunta(chip.getAttribute('data-guru-q'));
      });
    });
  }

  function atualizarContexto(forcar) {
    var drawer = document.getElementById('cfis-guru-drawer');
    if (!drawer) return;

    var ctx = getContexto();
    if (!forcar && ctx.chaveCtx === ultimaChaveCtx) return;
    var mudouAba = ultimaChaveCtx && ctx.chaveCtx.split('|')[1] !== ultimaChaveCtx.split('|')[1];
    ultimaChaveCtx = ctx.chaveCtx;

    var banner = drawer.querySelector('.guru-ctx-banner');
    if (banner) banner.innerHTML = gerarBannerHtml(ctx);

    var chipsWrap = drawer.querySelector('.guru-chips');
    if (chipsWrap) {
      chipsWrap.innerHTML = gerarChipsInnerHtml(ctx);
      bindChipsEvents(chipsWrap);
    }

    var inp = document.getElementById('guru-input');
    if (inp) {
      if (ctx.secao === 'lab') inp.placeholder = 'Dúvida sobre o simulador ou gráficos...';
      else if (ctx.secao === 'bancada') inp.placeholder = 'Dúvida sobre o experimento ou relatório...';
      else if (ctx.secao === 'pratica') inp.placeholder = 'Qual exercício ou etapa travou?';
      else inp.placeholder = 'Pergunte sobre ' + (ctx.codigo || 'Física II') + '...';
    }

    if (!usuarioJaInteragiu) {
      var box = document.getElementById('guru-msgs');
      if (box) {
        box.innerHTML = '';
        saudacaoInicial();
      }
    } else if (aberto && mudouAba && ctx.secaoRotulo) {
      adicionarMensagem(
        'bot',
        '<span class="guru-ctx-notice">Contexto atualizado para <strong>' + escaparHtml(ctx.secaoRotulo) + '</strong> — as sugestões abaixo foram ajustadas para esta seção.</span>'
      );
    }
  }

  function setEnviando(estado) {
    enviando = estado;
    var btn = document.getElementById('guru-btn-enviar');
    var inp = document.getElementById('guru-input');
    if (btn) {
      btn.disabled = estado;
      btn.textContent = estado ? '...' : 'Enviar';
    }
    if (inp) inp.disabled = estado;
  }

  function limparConversa() {
    historico = [];
    interactionId = '';
    usuarioJaInteragiu = false;
    var box = document.getElementById('guru-msgs');
    if (box) box.innerHTML = '';
    setEnviando(false);
    atualizarContexto(true);
  }

  function enviarPergunta(textoRaw) {
    var texto = String(textoRaw || '').trim();
    if (!texto || enviando) return;

    usuarioJaInteragiu = true;
    var inp = document.getElementById('guru-input');
    if (inp) inp.value = '';

    var histEnvio = historico.slice(-6);
    var prevId = interactionId;

    adicionarMensagem('user', formatarTexto(texto));
    historico.push({ role: 'user', text: texto });

    var url = getWebAppUrl();
    if (!url) {
      var respLocal = respostaOffline(texto);
      setTimeout(function () {
        adicionarMensagem('bot', formatarTexto(respLocal));
        historico.push({ role: 'model', text: respLocal });
      }, 220);
      return;
    }

    var box = document.getElementById('guru-msgs');
    var loadEl = document.createElement('div');
    loadEl.className = 'guru-msg bot';
    loadEl.textContent = 'Pensando com base no conteúdo desta seção...';
    box.appendChild(loadEl);
    box.scrollTop = box.scrollHeight;
    setEnviando(true);

    var ctxEnvio = getContexto();
    var secEnvio = ctxEnvio.secaoRotulo
      ? ('Seção ativa: ' + ctxEnvio.secaoRotulo + (ctxEnvio.subcontexto ? ' · ' + ctxEnvio.subcontexto : ''))
      : '';
    ctxEnvio.resumo = [
      'Disciplina: CFIS II — Central de Física II / Fundamentos de Fenômenos de Transportes (FFT).',
      secEnvio,
      String(ctxEnvio.resumo || '')
    ].filter(Boolean).join(' | ');

    fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        contexto: ctxEnvio,
        previousInteractionId: prevId,
        historico: histEnvio,
        pergunta: texto
      })
    })
      .then(function (r) { return r.json(); })
      .then(function (resp) {
        if (loadEl.parentNode) loadEl.parentNode.removeChild(loadEl);
        if (!resp || !resp.ok) throw new Error((resp && resp.erro) || 'Falha no Guru.');
        if (resp.interactionId) interactionId = String(resp.interactionId);
        adicionarMensagem('bot', formatarTexto(resp.resposta));
        historico.push({ role: 'model', text: resp.resposta });
      })
      .catch(function (err) {
        if (loadEl.parentNode) loadEl.parentNode.removeChild(loadEl);
        var msgErro = escaparHtml(err && err.message ? err.message : 'erro desconhecido');
        adicionarMensagem('bot', 'Não consegui conectar ao Gemini agora (' + msgErro + '). Usando orientação local:<br><br>' + formatarTexto(respostaOffline(texto)));
      })
      .then(function () {
        setEnviando(false);
        var campo = document.getElementById('guru-input');
        if (campo && aberto) campo.focus();
      });
  }

  function construirUI() {
    var topbarRight = document.querySelector('.topbar-right');
    var btnProj = document.getElementById('btn-projetor');
    if (topbarRight && !document.getElementById('btn-guru-topo')) {
      var btn = document.createElement('button');
      btn.id = 'btn-guru-topo';
      btn.type = 'button';
      btn.className = 'btn-guru-topo';
      btn.title = 'Guru — Tutor de Física II / FFT integrado ao módulo e à seção atual';
      btn.setAttribute('aria-label', 'Abrir Guru — Tutor de Física II');
      btn.innerHTML =
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"></path>' +
          '<path d="M19 15l.7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7L19 15z"></path>' +
        '</svg>' +
        '<span class="btn-guru-lbl">Guru</span>';
      btn.addEventListener('click', alternar);
      if (btnProj) topbarRight.insertBefore(btn, btnProj);
      else topbarRight.appendChild(btn);
    }

    if (document.getElementById('cfis-guru-drawer')) return;
    var drawer = document.createElement('aside');
    drawer.id = 'cfis-guru-drawer';
    drawer.className = 'guru-drawer';
    drawer.setAttribute('aria-label', 'Guru — Tutor de Física II');
    drawer.innerHTML =
      '<div class="guru-header">' +
        '<div>' +
          '<strong style="font-size:0.98rem;display:block;">Guru • Tutor de Física II</strong>' +
          '<span style="font-size:0.74rem;opacity:0.9;">' + (getWebAppUrl() ? 'Conectado ao Gemini' : 'Tutor Local • CFIS II / FFT') + '</span>' +
        '</div>' +
        '<div style="display:flex;gap:0.35rem;align-items:center;">' +
          '<button id="guru-btn-limpar" type="button" class="btn btn-sm" style="background:rgba(255,255,255,0.18);color:#fff;border:1px solid rgba(255,255,255,0.35);" title="Iniciar nova conversa">Limpar</button>' +
          '<button id="guru-btn-copiar" type="button" class="btn btn-sm" style="background:rgba(255,255,255,0.18);color:#fff;border:1px solid rgba(255,255,255,0.35);" title="Copiar prompt completo com contexto da seção">Copiar</button>' +
          '<button id="guru-btn-fechar" type="button" class="btn-fechar" style="width:32px;height:32px;background:rgba(255,255,255,0.18);color:#fff;border-color:rgba(255,255,255,0.35);" aria-label="Fechar Guru">✕</button>' +
        '</div>' +
      '</div>' +
      '<div class="guru-ctx-banner"></div>' +
      '<div id="guru-msgs" class="guru-msgs"></div>' +
      '<div class="guru-chips"></div>' +
      '<form id="guru-form" class="guru-form">' +
        '<input id="guru-input" class="input-cfis" type="text" placeholder="Pergunte sobre Física II / FFT..." autocomplete="off" />' +
        '<button id="guru-btn-enviar" type="submit" class="btn btn-amber btn-sm">Enviar</button>' +
      '</form>';

    document.body.appendChild(drawer);
    atualizarContexto(true);

    document.getElementById('guru-btn-fechar').addEventListener('click', fechar);
    document.getElementById('guru-btn-limpar').addEventListener('click', limparConversa);
    document.getElementById('guru-btn-copiar').addEventListener('click', function () {
      var ultima = historico.length ? historico[historico.length - 1].text : '';
      var prompt = construirPromptExterno(ultima);
      if (window.CFIS) window.CFIS.copiarTexto(prompt, 'Prompt com contexto da seção copiado!');
    });
    document.getElementById('guru-form').addEventListener('submit', function (ev) {
      ev.preventDefault();
      enviarPergunta(document.getElementById('guru-input').value);
    });
  }

  function abrir() {
    construirUI();
    atualizarContexto(false);
    aberto = true;
    document.getElementById('cfis-guru-drawer').classList.add('aberto');
    var btn = document.getElementById('btn-guru-topo');
    if (btn) btn.classList.add('ativo');
    setTimeout(function () {
      var inp = document.getElementById('guru-input');
      if (inp) inp.focus();
    }, 120);
  }

  function fechar() {
    aberto = false;
    var d = document.getElementById('cfis-guru-drawer');
    if (d) d.classList.remove('aberto');
    var btn = document.getElementById('btn-guru-topo');
    if (btn) btn.classList.remove('ativo');
  }

  function alternar() {
    if (aberto) fechar();
    else abrir();
  }

  function perguntarSobre(enunciado) {
    abrir();
    enviarPergunta('Pode me orientar passo a passo neste exercício (sem dar a resposta pronta logo de cara)?\n\n' + enunciado);
  }

  window.CFIS_GURU = {
    abrir: abrir,
    fechar: fechar,
    alternar: alternar,
    perguntarSobre: perguntarSobre,
    limpar: limparConversa,
    atualizarContexto: atualizarContexto,
    banco: BANCO_MODULOS
  };

  document.addEventListener('DOMContentLoaded', function () {
    construirUI();
    setTimeout(function () { atualizarContexto(false); }, 60);
  });

  document.addEventListener('cfis:tabchange', function () {
    setTimeout(function () { atualizarContexto(false); }, 20);
  });

  document.addEventListener('click', function (ev) {
    var alvo = ev.target;
    if (!alvo || typeof alvo.closest !== 'function') return;
    if (alvo.closest('.lab-sel-btn, .lab-model-btn, .ex-subtab, .slide-nav-btn, #btn-projetor')) {
      setTimeout(function () { atualizarContexto(false); }, 30);
    }
  });

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && aberto) fechar();
    if (aberto && (ev.key === 'ArrowLeft' || ev.key === 'ArrowRight')) {
      setTimeout(function () { atualizarContexto(false); }, 40);
    }
  });
})();
