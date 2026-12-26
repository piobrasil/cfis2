/* =========================================================================
   CFIS II — Módulo M9 • Termometria, Escalas & Propagação de Calor
   Questões baseadas em SAGGIORO (Cap. 8) e MACETI / BAE165 (Aula 6.1–6.3, 6.6)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.M9_QUESTOES = {
    professor: [
      {
        id: 'm9p1',
        origem: 'Professor • Maceti BAE165 Aula 6.6 (Lei Zero)',
        enunciado: 'Explique com rigor físico a diferença entre **temperatura** e **calor** e enuncie a **Lei Zero da Termodinâmica**. Em seguida, justifique por que dois blocos metálicos e de madeira deixados por horas em uma sala a $22\\,\\text{°C}$ estão à mesma temperatura, embora o metal pareça “mais frio” ao toque.',
        gab: 'Temperatura = agitação térmica média; Calor = energia em trânsito; Lei Zero fundamenta o termômetro; sensação = condutividade $k$',
        res: '<strong>Temperatura</strong> é uma grandeza macroscópica associada à energia cinética média de agitação das partículas. <strong>Calor</strong> é energia térmica em trânsito espontâneo do corpo de maior para o de menor temperatura.<br><strong>Lei Zero:</strong> se $A$ está em equilíbrio térmico com $B$, e $B$ com $C$, então $A$ e $C$ estão em equilíbrio térmico entre si — isso permite usar $B$ (um termômetro) para medir temperaturas.<br>Ao toque, nossa pele está a ~34 °C: o metal ($k$ altíssimo) conduz calor da mão muito mais rápido que a madeira (isolante), gerando a sensação de estar “mais frio”.'
      },
      {
        id: 'm9p2',
        origem: 'Professor • Saggioro Cap. 8 (Escalas & Ponto de Coincidência)',
        enunciado: 'Determine: (a) o equivalente a $37\\,\\text{°C}$ (temperatura corporal) nas escalas Fahrenheit e Kelvin; (b) a temperatura na qual um termômetro em Celsius e outro em Fahrenheit indicam **exatamente o mesmo valor numérico**.',
        gab: '(a) $98{,}6\\,\\text{°F}$ e $310{,}15\\,\\text{K}$ • (b) $-40^\\circ$',
        res: '(a) $T_F = 1{,}8 \\times 37 + 32 = 66{,}6 + 32 = 98{,}6\\,\\text{°F}$. Em Kelvin: $T_K = 37 + 273{,}15 = 310{,}15\\,\\text{K}$.<br>(b) Impondo $T_C = T_F = x$: $\\frac{x}{5} = \\frac{x - 32}{9} \\implies 9x = 5x - 160 \\implies 4x = -160 \\implies x = -40$ ($-40\\,\\text{°C} = -40\\,\\text{°F}$).'
      },
      {
        id: 'm9p3',
        origem: 'Professor • Saggioro Cap. 8 (Escala Termométrica Arbitrária)',
        enunciado: 'Um estudante constrói um termômetro de álcool cuja coluna mede $4{,}0\\,\\text{cm}$ no ponto de fusão do gelo ($0\\,\\text{°C}$) e $24{,}0\\,\\text{cm}$ no ponto de ebulição da água ($100\\,\\text{°C}$), sob pressão de $1\\,\\text{atm}$. Qual é a temperatura em $^\\circ\\text{C}$ quando a coluna marca $11{,}0\\,\\text{cm}$?',
        gab: '$35\\,\\text{°C}$',
        res: 'Por semelhança linear (interpolação): $\\frac{T_C - 0}{100 - 0} = \\frac{11{,}0 - 4{,}0}{24{,}0 - 4{,}0} = \\frac{7{,}0}{20{,}0} = 0{,}35 \\implies T_C = 35\\,\\text{°C}$.'
      },
      {
        id: 'm9p4',
        origem: 'Professor • Saggioro Cap. 8 (Variação de Temperatura)',
        enunciado: 'Durante um ciclo industrial, um fluido esfria de $122\\,\\text{°F}$ até $68\\,\\text{°F}$. Calcule o módulo da **variação de temperatura** $\\Delta T$ expressa em: (a) $^\\circ\\text{F}$; (b) $^\\circ\\text{C}$; (c) $\\text{K}$.',
        gab: '(a) $54\\,\\text{°F}$ • (b) $30\\,\\text{°C}$ • (c) $30\\,\\text{K}$',
        res: '(a) $\\Delta T_F = |68 - 122| = 54\\,\\text{°F}$.<br>(b) Atenção: para <em>variações</em>, não se soma $32$! $\\frac{\\Delta T_C}{5} = \\frac{\\Delta T_F}{9} \\implies \\Delta T_C = \\frac{5}{9} \\times 54 = 30\\,\\text{°C}$.<br>(c) Como o grau Celsius e o kelvin têm o mesmo tamanho: $\\Delta T_K = \\Delta T_C = 30\\,\\text{K}$.'
      },
      {
        id: 'm9p5',
        origem: 'Professor • Maceti BAE165 Aula 6.3 (Lei de Fourier)',
        enunciado: 'Uma janela de vidro simples ($k = 0{,}80\\,\\text{W/(m}\\cdot\\text{K)}$) possui área $A = 2{,}0\\,\\text{m}^2$ e espessura $L = 4{,}0\\,\\text{mm}$. Em um dia frio, a face interna está a $22\\,\\text{°C}$ e a externa a $2\\,\\text{°C}$. Calcule o fluxo de calor $\\Phi$ (em $\\text{W}$) através do vidro e compare com o fluxo se a janela fosse substituída por isopor ($k = 0{,}04\\,\\text{W/(m}\\cdot\\text{K)}$) de espessura $L = 2{,}0\\,\\text{cm}$.',
        gab: 'Vidro: $8.000\\,\\text{W}$ • Isopor: $80\\,\\text{W}$ ($100\\times$ menor!)',
        res: '<strong>Vidro:</strong> $L = 0{,}004\\,\\text{m}$, $\\Delta T = 20\\,\\text{K}$. $\\Phi = \\frac{k A \\Delta T}{L} = \\frac{0{,}80 \\times 2{,}0 \\times 20}{0{,}004} = 8.000\\,\\text{W}$ ($8{,}0\\,\\text{kW}$!).<br><strong>Isopor:</strong> $L = 0{,}02\\,\\text{m}$. $\\Phi = \\frac{0{,}04 \\times 2{,}0 \\times 20}{0{,}02} = 80\\,\\text{W}$ — uma redução de $100$ vezes nas perdas térmicas!'
      }
    ],

    aluno: [
      {
        id: 'm9a1',
        origem: 'Aluno • Saggioro Cap. 8 (Conversão C → F)',
        enunciado: 'Converta a temperatura de $25\\,\\text{°C}$ (ambiente agradável) para a escala Fahrenheit.',
        gab: 'R.: $77\\,\\text{°F}$',
        res: '$T_F = 1{,}8 \\times 25 + 32 = 45 + 32 = 77\\,\\text{°F}$.'
      },
      {
        id: 'm9a2',
        origem: 'Aluno • Saggioro Cap. 8 (Conversão F → C e K)',
        enunciado: 'Um forno norte-americano indica $392\\,\\text{°F}$. Determine essa temperatura em $^\\circ\\text{C}$ e em $\\text{K}$ (use $273$).',
        gab: 'R.: $200\\,\\text{°C}$ e $473\\,\\text{K}$',
        res: '$T_C = \\frac{5}{9}(392 - 32) = \\frac{5}{9}(360) = 200\\,\\text{°C}$. Logo $T_K = 200 + 273 = 473\\,\\text{K}$.'
      },
      {
        id: 'm9a3',
        origem: 'Aluno • Saggioro Cap. 8 (Escala Arbitrária)',
        enunciado: 'Uma escala termométrica fictícia $^\\circ\\text{E}$ atribui $20\\,\\text{°}\\text{E}$ à fusão do gelo e $170\\,\\text{°}\\text{E}$ à ebulição da água ($1\\,\\text{atm}$). Quanto marca essa escala a $40\\,\\text{°C}$?',
        gab: 'R.: $80\\,\\text{°}\\text{E}$',
        res: '$\\frac{T_E - 20}{170 - 20} = \\frac{40}{100} \\implies \\frac{T_E - 20}{150} = 0{,}4 \\implies T_E = 60 + 20 = 80\\,\\text{°}\\text{E}$.'
      },
      {
        id: 'm9a4',
        origem: 'Aluno • Saggioro Cap. 8 (Variação ΔT)',
        enunciado: 'Um motor elétrico aquece em $\\Delta T_C = 45\\,\\text{°C}$ após 1 hora de operação. Qual é essa elevação de temperatura em $\\text{K}$ e em $^\\circ\\text{F}$?',
        gab: 'R.: $45\\,\\text{K}$ e $81\\,\\text{°F}$',
        res: '$\\Delta T_K = \\Delta T_C = 45\\,\\text{K}$. $\\Delta T_F = 1{,}8 \\times 45 = 81\\,\\text{°F}$.'
      },
      {
        id: 'm9a5',
        origem: 'Aluno • Maceti Aula 6.3 (Lei de Fourier)',
        enunciado: 'Uma barra de cobre ($k = 400\\,\\text{W/(m}\\cdot\\text{K)}$) tem área transversal $A = 0{,}01\\,\\text{m}^2$ e comprimento $L = 0{,}50\\,\\text{m}$. Com extremidades mantidas a $100\\,\\text{°C}$ e $20\\,\\text{°C}$, qual é o fluxo de calor em regime estacionário?',
        gab: 'R.: $640\\,\\text{W}$',
        res: '$\\Phi = \\frac{k A \\Delta T}{L} = \\frac{400 \\times 0{,}01 \\times (100 - 20)}{0{,}50} = \\frac{320}{0{,}50} = 640\\,\\text{W}$.'
      },
      {
        id: 'm9a6',
        origem: 'Aluno • Maceti Aula 6.3 (Mecanismos de Propagação)',
        enunciado: 'Classifique o principal mecanismo de propagação de calor em cada caso: (a) cabo de panela esquentando; (b) brisa marítima e correntes de ar; (c) calor do Sol chegando à Terra através do vácuo espacial.',
        gab: 'R.: (a) Condução • (b) Convecção • (c) Irradiação',
        res: '(a) Transferência partícula a partícula na rede cristalina (<strong>condução</strong>). (b) Deslocamento de massas fluidas por diferença de densidade (<strong>convecção</strong>). (c) Ondas eletromagnéticas que não precisam de meio material (<strong>irradiação</strong>).'
      }
    ],

    situacoesProblema: [
      {
        id: 'm9sp1',
        tag: 'SP1 • Conforto Térmico & Engenharia Civil',
        titulo: 'Isolamento de Câmara Fria: Tijolo vs. Espuma de Poliestireno',
        bloom: 'Decisão de Materiais & Eficiência',
        texto: 'Uma parede de câmara fria possui área $A = 10\\,\\text{m}^2$ e separa o interior ($-5\\,\\text{°C}$) do ambiente externo ($25\\,\\text{°C}$). Compare o fluxo térmico que entra na câmara por uma parede de **tijolo comum** ($k = 0{,}70\\,\\text{W/(m}\\cdot\\text{K)}$, $L = 20\\,\\text{cm}$) versus uma parede revestida com **isopor/EPS** ($k = 0{,}035\\,\\text{W/(m}\\cdot\\text{K)}$, $L = 10\\,\\text{cm}$). Qual é a economia diária de energia em $\\text{kWh}$ se o compressor tiver rendimento equivalente a COP = 1?',
        parecer: '<strong>Tijolo:</strong> $\\Phi_1 = \\frac{0{,}70 \\times 10 \\times 30}{0{,}20} = \\mathbf{1.050\\,\\text{W}}$.<br><strong>Isopor:</strong> $\\Phi_2 = \\frac{0{,}035 \\times 10 \\times 30}{0{,}10} = \\mathbf{105\\,\\text{W}}$.<br><strong>Economia de potência:</strong> $\\Delta \\Phi = 945\\,\\text{W} = 0{,}945\\,\\text{kW}$. Em $24\\,\\text{h}$: $E = 0{,}945 \\times 24 \\approx \\mathbf{22{,}7\\,\\text{kWh/dia}}$ (~$680\\,\\text{kWh/mês}$ economizados em apenas uma parede!).'
      },
      {
        id: 'm9sp2',
        tag: 'SP2 • Garrafa Térmica (Frasco de Dewar)',
        titulo: 'Barrando os Três Mecanismos de Propagação ao Mesmo Tempo',
        bloom: 'Análise Sistêmica de Projeto',
        texto: 'Um café a $85\\,\\text{°C}$ é armazenado em uma garrafa térmica de alta qualidade em um laboratório a $20\\,\\text{°C}$. Identifique qual recurso estrutural da garrafa térmica combate cada um dos três mecanismos de propagação de calor (condução, convecção e irradiação).',
        parecer: '<strong>1. Condução:</strong> tampa e base em polímero/borracha de baixo $k$ + parede dupla quase sem contato sólido.<br><strong>2. Convecção:</strong> camada de <strong>vácuo</strong> entre as paredes duplas (sem ar, não há correntes convectivas!) e tampa vedada para impedir saída de vapor.<br><strong>3. Irradiação:</strong> paredes internas <strong>espelhadas</strong> (superfície refletora com baixíssima emissividade), refletindo a radiação infravermelha de volta ao café.'
      }
    ],

    banco: [
      /* 11 básicos */
      { id: 'm9b1', nivel: 'basico', q: 'Qual é a unidade de temperatura no Sistema Internacional (SI)?', gab: 'Kelvin ($\\text{K}$)', res: 'Sem o símbolo de grau ($^\\circ$): a unidade oficial do SI é o kelvin ($\\text{K}$).' },
      { id: 'm9b2', nivel: 'basico', q: 'A temperatura de $0\\,\\text{K}$ (zero absoluto) corresponde a aproximadamente quantos graus Celsius?', gab: '$-273{,}15\\,\\text{°C}$ ($\\approx -273\\,\\text{°C}$)', res: '$T_C = T_K - 273{,}15 = -273{,}15\\,\\text{°C}$.' },
      { id: 'm9b3', nivel: 'basico', q: 'Converta $100\\,\\text{°C}$ (ebulição da água a $1\\,\\text{atm}$) para Fahrenheit e Kelvin.', gab: '$212\\,\\text{°F}$ e $373\\,\\text{K}$ ($373{,}15\\,\\text{K}$)', res: '$T_F = 1{,}8(100) + 32 = 212\\,\\text{°F}$ e $T_K = 100 + 273{,}15 = 373{,}15\\,\\text{K}$.' },
      { id: 'm9b4', nivel: 'basico', q: 'Dois corpos atingem o equilíbrio térmico quando passam a ter a mesma:', gab: 'Temperatura', res: 'Pela Lei Zero, o fluxo líquido de calor cessa quando $T_A = T_B$.' },
      { id: 'm9b5', nivel: 'basico', q: 'Qual lei física fundamenta o funcionamento dos termômetros ao garantir transitividade do equilíbrio térmico?', gab: 'Lei Zero da Termodinâmica', res: 'Se $A \\sim B$ e $B \\sim C$, então $A \\sim C$.' },
      { id: 'm9b6', nivel: 'basico', q: 'Se a temperatura de um corpo sobe $10\\,\\text{°C}$, de quanto aumenta sua temperatura em Kelvin?', gab: '$10\\,\\text{K}$', res: 'As divisões Celsius e Kelvin têm o mesmo tamanho: $\\Delta T_K = \\Delta T_C$.' },
      { id: 'm9b7', nivel: 'basico', q: 'Converta $32\\,\\text{°F}$ para a escala Celsius.', gab: '$0\\,\\text{°C}$', res: 'É o ponto fixo inferior (fusão do gelo a $1\\,\\text{atm}$).' },
      { id: 'm9b8', nivel: 'basico', q: 'Qual é o único mecanismo de propagação de calor capaz de ocorrer no vácuo?', gab: 'Irradiação (radiação térmica)', res: 'Ondas eletromagnéticas (especialmente infravermelho) dispensam meio material.' },
      { id: 'm9b9', nivel: 'basico', q: 'Por que o congelador de uma geladeira antiga fica na parte superior e o aparelho de ar-condicionado é instalado perto do teto?', gab: 'Para favorecer as correntes de convecção', res: 'O ar frio (mais denso) desce e o ar quente (menos denso) sobe, circulando e resfriando todo o volume.' },
      { id: 'm9b10', nivel: 'basico', q: 'Entre cobre, vidro, tijolo e isopor, qual apresenta a maior condutividade térmica $k$?', gab: 'Cobre ($k \\approx 400\\,\\text{W/(m}\\cdot\\text{K)}$)', res: 'Metais possuem elétrons livres que transportam energia térmica com altíssima eficiência.' },
      { id: 'm9b11', nivel: 'basico', q: 'Na Lei de Fourier $\\Phi = \\frac{k A \\Delta T}{L}$, qual é a unidade do fluxo de calor $\\Phi$ no SI?', gab: 'Watt ($\\text{W} = \\text{J/s}$)', res: 'Fluxo de calor é potência térmica: energia transferida por unidade de tempo.' },

      /* 6 intermediários */
      { id: 'm9b12', nivel: 'intermediario', q: 'A temperatura cai de $86\\,\\text{°F}$ para $50\\,\\text{°F}$ durante uma frente fria. Qual é essa queda em $^\\circ\\text{C}$?', gab: '$20\\,\\text{°C}$', res: '$\\Delta T_F = 36\\,\\text{°F} \\implies \\Delta T_C = \\frac{5}{9} \\times 36 = 20\\,\\text{°C}$.' },
      { id: 'm9b13', nivel: 'intermediario', q: 'Converta $300\\,\\text{K}$ para $^\\circ\\text{C}$ e $^\\circ\\text{F}$ (use $273$).', gab: '$27\\,\\text{°C}$ e $80{,}6\\,\\text{°F}$', res: '$T_C = 300 - 273 = 27\\,\\text{°C}$. $T_F = 1{,}8(27) + 32 = 80{,}6\\,\\text{°F}$.' },
      { id: 'm9b14', nivel: 'intermediario', q: 'Num termômetro de mercúrio, a coluna mede $2{,}0\\,\\text{cm}$ a $0\\,\\text{°C}$ e $22{,}0\\,\\text{cm}$ a $100\\,\\text{°C}$. Que temperatura corresponde a $15{,}0\\,\\text{cm}$?', gab: '$65\\,\\text{°C}$', res: '$T_C = 100 \\times \\frac{15 - 2}{22 - 2} = 100 \\times \\frac{13}{20} = 65\\,\\text{°C}$.' },
      { id: 'm9b15', nivel: 'intermediario', q: 'Uma placa de alumínio ($k = 200\\,\\text{W/(m}\\cdot\\text{K)}$) tem $A = 0{,}50\\,\\text{m}^2$, espessura $L = 2{,}0\\,\\text{cm}$ e diferença térmica $\\Delta T = 10\\,\\text{K}$. Qual é o fluxo de calor $\\Phi$?', gab: '$50\\,\\text{kW}$ ($50.000\\,\\text{W}$)', res: '$\\Phi = \\frac{200 \\times 0{,}50 \\times 10}{0{,}02} = 50.000\\,\\text{W} = 50\\,\\text{kW}$.' },
      { id: 'm9b16', nivel: 'intermediario', q: 'Se dobrarmos a espessura $L$ de uma parede isolante mantendo $k$, $A$ e $\\Delta T$ constantes, o que ocorre com o fluxo de calor $\\Phi$?', gab: 'Cai pela metade', res: '$\\Phi$ é inversamente proporcional à espessura $L$.' },
      { id: 'm9b17', nivel: 'intermediario', q: 'Em qual valor de temperatura a indicação em Fahrenheit é exatamente o **dobro** da indicação em Celsius?', gab: '$160\\,\\text{°C}$ ($320\\,\\text{°F}$)', res: '$2T_C = 1{,}8 T_C + 32 \\implies 0{,}2 T_C = 32 \\implies T_C = 160\\,\\text{°C}$.' },

      /* 4 desafiadores */
      { id: 'm9b18', nivel: 'desafiador', q: 'Uma escala arbitrária $^\\circ\\text{X}$ marca $-10\\,\\text{°}\\text{X}$ no gelo fundente e $110\\,\\text{°}\\text{X}$ na água fervente ($1\\,\\text{atm}$). Determine a temperatura em que $^\\circ\\text{X}$ e $^\\circ\\text{C}$ indicam o mesmo valor numérico.', gab: '$50^\\circ$', res: '$\\frac{x - (-10)}{120} = \\frac{x}{100} \\implies 100(x + 10) = 120x \\implies 1.000 = 20x \\implies x = 50$.' },
      { id: 'm9b19', nivel: 'desafiador', q: 'Um chuveiro/coletor recebe calor por uma janela de vidro ($k = 0{,}8\\,\\text{W/(m}\\cdot\\text{K)}$, $A = 1{,}5\\,\\text{m}^2$, $L = 6\\,\\text{mm}$) com $\\Delta T = 15\\,\\text{K}$. Quanta energia térmica atravessa a janela em $10\\,\\text{min}$?', gab: '$1{,}8\\,\\text{MJ}$ ($0{,}50\\,\\text{kWh}$)', res: '$\\Phi = \\frac{0{,}8 \\times 1{,}5 \\times 15}{0{,}006} = 3.000\\,\\text{W}$. Em $600\\,\\text{s}$: $Q = 3.000 \\times 600 = 1{,}8\\times 10^6\\,\\text{J} = 0{,}50\\,\\text{kWh}$.' },
      { id: 'm9b20', nivel: 'desafiador', q: 'Duas barras idênticas em área e comprimento, uma de cobre ($k_1 = 400$) e outra de alumínio ($k_2 = 200$), são ligadas em **série** entre $100\\,\\text{°C}$ e $10\\,\\text{°C}$. Qual é a temperatura da junção em regime estacionário?', gab: '$70\\,\\text{°C}$', res: 'Em série o fluxo é igual: $k_1(100 - T_j) = k_2(T_j - 10) \\implies 400(100 - T_j) = 200(T_j - 10) \\implies 200 - 2T_j = T_j - 10 \\implies 3T_j = 210 \\implies T_j = 70\\,\\text{°C}$ (mais perto do lado do cobre!).' },
      { id: 'm9b21', nivel: 'desafiador', q: 'Um físico define uma escala absoluta $T_R$ (Rankine) em que o tamanho do grau é igual ao do grau Fahrenheit, mas $0\\,\\text{R} = 0\\,\\text{K}$. Qual é a relação entre $T_R$ e $T_F$ (use $-459{,}67\\,\\text{°F}$)?', gab: '$T_R = T_F + 459{,}67$', res: 'Como $0\\,\\text{K} = -273{,}15\\,\\text{°C} = 1{,}8(-273{,}15) + 32 = -459{,}67\\,\\text{°F}$, basta somar $459{,}67$ para deslocar o zero até o zero absoluto.' }
    ]
  };
})();
