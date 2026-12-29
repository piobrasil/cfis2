/* =========================================================================
   CFIS II — Banco Enxuto de Resgate de Pré-Requisitos (Check-in/Revisão)
   Foco: micro-questões cirúrgicas de cálculo, unidades, sinais e pegadinhas
   clássicas alinhadas a REVISAO_POR_MODULO (estrutura-fisica.js).
   Cobertura completa: M0–M11 (74 micro-questões).
   ========================================================================= */
(function () {
  'use strict';

  window.CDIN_RESGATE_QUESTOES = {
    m0: [
      {
        id: 'f2m0r1', nivel: 'basico', tema: 'Conversão km/h → m/s',
        q: 'Qual é o valor de $72\\,\\text{km/h}$ em $\\text{m/s}$?',
        alternativas: ['$15\\,\\text{m/s}$', '$20\\,\\text{m/s}$', '$25\\,\\text{m/s}$', '$259\\,\\text{m/s}$'],
        correta: 1, gab: '$20\\,\\text{m/s}$',
        res: '$72 \\div 3{,}6 = 20\\,\\text{m/s}$.'
      },
      {
        id: 'f2m0r2', nivel: 'basico', tema: 'Densidade da água pura',
        q: 'No Sistema Internacional (SI), a densidade aproximada da água pura é:',
        alternativas: ['$1\\,\\text{kg/m}^3$', '$100\\,\\text{kg/m}^3$', '$1.000\\,\\text{kg/m}^3$', '$10.000\\,\\text{kg/m}^3$'],
        correta: 2, gab: '$1.000\\,\\text{kg/m}^3$',
        res: '$1\\,\\text{g/cm}^3 = 1.000\\,\\text{kg/m}^3$.'
      },
      {
        id: 'f2m0r3', nivel: 'basico', tema: 'Conversão L → m³',
        q: 'Um tanque de $500\\,\\text{L}$ possui volume igual a:',
        alternativas: ['$0{,}5\\,\\text{m}^3$', '$5\\,\\text{m}^3$', '$0{,}05\\,\\text{m}^3$', '$50\\,\\text{m}^3$'],
        correta: 0, gab: '$0{,}5\\,\\text{m}^3$',
        res: '$1\\,\\text{m}^3 = 1.000\\,\\text{L} \\implies 500\\,\\text{L} = 0{,}5\\,\\text{m}^3$.'
      },
      {
        id: 'f2m0r4', nivel: 'basico', tema: '2ª Lei de Newton',
        q: 'Se $F_R = 45\\,\\text{N}$ age em um corpo de $m = 9\\,\\text{kg}$, qual é a aceleração?',
        alternativas: ['$0{,}2\\,\\text{m/s}^2$', '$5\\,\\text{m/s}^2$', '$36\\,\\text{m/s}^2$', '$405\\,\\text{m/s}^2$'],
        correta: 1, gab: '$5\\,\\text{m/s}^2$',
        res: '$a = F_R / m = 45 / 9 = 5\\,\\text{m/s}^2$.'
      },
      {
        id: 'f2m0r5', nivel: 'basico', tema: 'Peso ($P = mg$)',
        q: 'Um equipamento de $10\\,\\text{kg}$ possui peso aproximado ($g \\approx 9{,}81\\,\\text{m/s}^2$) de:',
        alternativas: ['$10\\,\\text{N}$', '$98{,}1\\,\\text{N}$', '$981\\,\\text{N}$', '$0{,}98\\,\\text{N}$'],
        correta: 1, gab: '$98{,}1\\,\\text{N}$',
        res: '$P = mg = 10 \\times 9{,}81 = 98{,}1\\,\\text{N}$.'
      },
      {
        id: 'f2m0r6', nivel: 'basico', tema: 'Conversão kPa → Pa',
        q: 'A pressão de $100\\,\\text{kPa}$ corresponde a:',
        alternativas: ['$10^3\\,\\text{Pa}$', '$10^4\\,\\text{Pa}$', '$10^5\\,\\text{Pa}$', '$10^6\\,\\text{Pa}$'],
        correta: 2, gab: '$10^5\\,\\text{Pa}$',
        res: '$1\\,\\text{kPa} = 10^3\\,\\text{Pa} \\implies 100\\,\\text{kPa} = 10^5\\,\\text{Pa}$.'
      },
      {
        id: 'f2m0r7', nivel: 'basico', tema: 'Conversão cm² → m²',
        q: 'Uma área de $200\\,\\text{cm}^2$ equivale a:',
        alternativas: ['$2\\,\\text{m}^2$', '$0{,}2\\,\\text{m}^2$', '$0{,}02\\,\\text{m}^2$', '$0{,}002\\,\\text{m}^2$'],
        correta: 2, gab: '$0{,}02\\,\\text{m}^2$',
        res: '$1\\,\\text{m}^2 = 10^4\\,\\text{cm}^2 \\implies 200 / 10^4 = 0{,}02\\,\\text{m}^2$.'
      },
      {
        id: 'f2m0r8', nivel: 'basico', tema: 'Unidade de energia',
        q: 'No SI, a unidade de trabalho e energia (joule, $\\text{J}$) equivale a:',
        alternativas: ['$\\text{N/m}$', '$\\text{N}\\cdot\\text{m}$', '$\\text{N}\\cdot\\text{s}$', '$\\text{W}\\cdot\\text{m}$'],
        correta: 1, gab: '$\\text{N}\\cdot\\text{m}$',
        res: '$W = F\\cdot d \\implies 1\\,\\text{J} = 1\\,\\text{N}\\cdot\\text{m}$.'
      }
    ],
    m1: [
      {
        id: 'f2m1r1', nivel: 'basico', tema: 'Conversão kWh → J',
        q: 'No SI, $1\\,\\text{kWh}$ de energia elétrica equivale a:',
        alternativas: ['$3{,}6 \\times 10^3\\,\\text{J}$', '$3{,}6 \\times 10^6\\,\\text{J}$', '$10^3\\,\\text{J}$', '$60 \\times 10^3\\,\\text{J}$'],
        correta: 1, gab: '$3{,}6 \\times 10^6\\,\\text{J}$',
        res: '$1\\,\\text{kWh} = 1.000\\,\\text{W} \\times 3.600\\,\\text{s} = 3{,}6 \\times 10^6\\,\\text{J}$.'
      },
      {
        id: 'f2m1r2', nivel: 'basico', tema: 'Força perpendicular',
        q: 'Uma força constante perpendicular ao deslocamento ($\\theta = 90^\\circ$) realiza trabalho:',
        alternativas: ['Positivo máximo', 'Negativo máximo', 'Sempre nulo ($W = 0$)', 'Igual a $F\\cdot d$'],
        correta: 2, gab: '$W = 0$',
        res: '$W = F d \\cos 90^\\circ = 0$ (ex.: força normal em plano liso).'
      },
      {
        id: 'f2m1r3', nivel: 'basico', tema: 'Conversão cv → W',
        q: 'Aproximadamente, $1\\,\\text{cv}$ equivale a:',
        alternativas: ['$100\\,\\text{W}$', '$735{,}5\\,\\text{W}$', '$1.000\\,\\text{W}$', '$4{,}18\\,\\text{W}$'],
        correta: 1, gab: '$735{,}5\\,\\text{W}$',
        res: 'Em engenharia, $1\\,\\text{cv} \\approx 735{,}5\\,\\text{W}$ (e $1\\,\\text{hp} \\approx 745{,}7\\,\\text{W}$).'
      },
      {
        id: 'f2m1r4', nivel: 'basico', tema: 'Trabalho motor vs. resistente',
        q: 'O trabalho da força de atrito cinético sobre um bloco deslizando em piso horizontal fixo é:',
        alternativas: ['Positivo', 'Negativo (resistente)', 'Nulo', 'Sempre igual a $mgd$'],
        correta: 1, gab: 'Negativo',
        res: 'A força aponta oposta ao deslocamento ($\\theta = 180^\\circ \\implies \\cos\\theta = -1$).'
      },
      {
        id: 'f2m1r5', nivel: 'basico', tema: 'Potência mecânica',
        q: 'Uma máquina realiza $600\\,\\text{J}$ de trabalho em $3\\,\\text{s}$. Sua potência média é:',
        alternativas: ['$1.800\\,\\text{W}$', '$200\\,\\text{W}$', '$603\\,\\text{W}$', '$50\\,\\text{W}$'],
        correta: 1, gab: '$200\\,\\text{W}$',
        res: '$P = W / \\Delta t = 600 / 3 = 200\\,\\text{W}$.'
      },
      {
        id: 'f2m1r6', nivel: 'basico', tema: 'Potência com velocidade',
        q: 'Quando uma força constante $F$ age no mesmo sentido da velocidade constante $v$, a potência instantânea é:',
        alternativas: ['$P = F/v$', '$P = F\\cdot v$', '$P = \\frac{1}{2}Fv^2$', '$P = F\\cdot v^2$'],
        correta: 1, gab: '$P = F\\cdot v$',
        res: '$P = \\frac{F\\Delta s}{\\Delta t} = F\\cdot v$.'
      }
    ],
    m2: [
      {
        id: 'f2m2r1', nivel: 'basico', tema: 'Escala quadrática de $K$',
        q: 'Se a velocidade de um veículo <em>dobrar</em>, sua energia cinética $K = \\frac{1}{2}mv^2$:',
        alternativas: ['Dobra', 'Triplica', 'Quadruplica', 'Cai pela metade'],
        correta: 2, gab: 'Quadruplica',
        res: '$(2v)^2 = 4v^2 \\implies K$ fica $4$ vezes maior.'
      },
      {
        id: 'f2m2r2', nivel: 'basico', tema: 'Escala quadrática da mola',
        q: 'Ao dobrar a compressão $x$ de uma mola ideal, a energia potencial elástica $E_{\\text{el}} = \\frac{1}{2}kx^2$:',
        alternativas: ['Dobra', 'Quadruplica', 'Cresce $8\\times$', 'Permanece igual'],
        correta: 1, gab: 'Quadruplica',
        res: 'A energia elástica também cresce com o quadrado da deformação ($x^2$).'
      },
      {
        id: 'f2m2r3', nivel: 'basico', tema: 'Trajeto fechado',
        q: 'O trabalho realizado pela força peso ao longo de qualquer trajeto fechado (que volta à altura inicial) é:',
        alternativas: ['$mgh$', '$-mgh$', '$0$', 'Depende do caminho'],
        correta: 2, gab: '$0$',
        res: 'Forças conservativas (peso, mola) sempre realizam trabalho nulo em ciclo fechado.'
      },
      {
        id: 'f2m2r4', nivel: 'basico', tema: 'Teorema da Energia Cinética',
        q: 'Pelo TEC, o trabalho líquido $W_{\\text{total}}$ sobre uma partícula é igual a:',
        alternativas: ['$\\Delta K = K_f - K_i$', '$K_f + K_i$', '$mgh$', '$\\Delta p$'],
        correta: 0, gab: '$\\Delta K$',
        res: '$W_{\\text{total}} = K_f - K_i$.'
      },
      {
        id: 'f2m2r5', nivel: 'basico', tema: 'Unidade da constante elástica',
        q: 'Na Lei de Hooke ($F = kx$), a unidade de $k$ no SI é:',
        alternativas: ['$\\text{N}\\cdot\\text{m}$', '$\\text{N/m}$', '$\\text{J/m}$', '$\\text{kg/s}$'],
        correta: 1, gab: '$\\text{N/m}$',
        res: '$k = F/x \\implies [k] = \\text{N/m}$.'
      },
      {
        id: 'f2m2r6', nivel: 'intermediario', tema: 'Área sob $F\\text{–}x$',
        q: 'Para uma força variável $F(x)$ em uma dimensão, a área sob o gráfico $F \\times x$ equivale:',
        alternativas: ['Ao impulso $J$', 'Ao trabalho $W$', 'À potência $P$', 'À aceleração $a$'],
        correta: 1, gab: 'Ao trabalho $W$',
        res: '$W = \\int F(x)\\,dx$ (área líquida sob $F\\text{–}x$).'
      }
    ],
    m3: [
      {
        id: 'f2m3r1', nivel: 'basico', tema: 'Independência de massa',
        q: 'Sem atrito, um corpo solto do repouso a uma altura $h$ chega à base com $v = \\sqrt{2gh}$, que:',
        alternativas: ['Depende da massa $m$', 'Independe da massa $m$', 'Cresce com $m^2$', 'Depende do ângulo da rampa'],
        correta: 1, gab: 'Independe da massa $m$',
        res: '$mgh = \\frac{1}{2}mv^2 \\implies$ a massa se cancela!'
      },
      {
        id: 'f2m3r2', nivel: 'basico', tema: 'Rendimento real',
        q: 'Qual sistema apresenta maior rendimento típico na prática?',
        alternativas: ['Motor a combustão interna (~30%)', 'Motor elétrico (~85–90%)', 'Lâmpada incandescente (~5%)', 'Todos têm 100%'],
        correta: 1, gab: 'Motor elétrico (~85–90%)',
        res: 'Motores elétricos típicos operam com $85\\%$–$90\\%$ de eficiência, bem acima da combustão.'
      },
      {
        id: 'f2m3r3', nivel: 'basico', tema: 'Definição de rendimento',
        q: 'Se uma máquina consome $1.000\\,\\text{J}$ e entrega $750\\,\\text{J}$ úteis, seu rendimento $\\eta$ é:',
        alternativas: ['$25\\%$', '$75\\%$', '$133\\%$', '$50\\%$'],
        correta: 1, gab: '$75\\%$',
        res: '$\\eta = E_{\\text{útil}} / E_{\\text{total}} = 750 / 1.000 = 0{,}75 = 75\\%$.'
      },
      {
        id: 'f2m3r4', nivel: 'basico', tema: 'Energia mecânica conservada',
        q: 'A energia mecânica total $E_m = K + U$ se conserva quando:',
        alternativas: ['Há atrito intenso', 'Apenas forças conservativas realizam trabalho', 'A velocidade é constante', 'O corpo está parado'],
        correta: 1, gab: 'Apenas forças conservativas realizam trabalho',
        res: 'Com forças dissipativas (atrito, arrasto), $E_{mf} = E_{mi} - |W_{\\text{diss}}|$.'
      },
      {
        id: 'f2m3r5', nivel: 'basico', tema: 'Trabalho dissipado',
        q: 'Se um corpo parte com $E_m = 100\\,\\text{J}$ e chega com $E_m = 70\\,\\text{J}$, a energia dissipada em calor/atrito foi:',
        alternativas: ['$170\\,\\text{J}$', '$30\\,\\text{J}$', '$70\\,\\text{J}$', '$0\\,\\text{J}$'],
        correta: 1, gab: '$30\\,\\text{J}$',
        res: '$E_{\\text{diss}} = 100 - 70 = 30\\,\\text{J}$.'
      },
      {
        id: 'f2m3r6', nivel: 'intermediario', tema: 'Altura vs. velocidade',
        q: 'Sem atrito, para dobrar a velocidade de chegada $v = \\sqrt{2gh}$ na base de um escorregador, a altura $h$ precisa:',
        alternativas: ['Dobrar', 'Triplicar', 'Quadruplicar', 'Ser dividida por 2'],
        correta: 2, gab: 'Quadruplicar',
        res: '$h = \\frac{v^2}{2g}$: dobrar $v$ exige $4\\times$ mais altura!'
      }
    ],
    m4: [
      {
        id: 'f2m4r1', nivel: 'basico', tema: 'Lei do inverso do quadrado',
        q: 'Se a distância $r$ entre duas massas <em>dobrar</em>, a força gravitacional $F = GMm/r^2$:',
        alternativas: ['Cai pela metade', 'Cai para $1/4$', 'Dobra', 'Cai para $1/9$'],
        correta: 1, gab: 'Cai para $1/4$',
        res: '$1/(2)^2 = 1/4$. Triplicar a distância reduz a força para $1/9$.'
      },
      {
        id: 'f2m4r2', nivel: 'basico', tema: 'Satélite geoestacionário',
        q: 'Um satélite geoestacionário mantém-se fixo sobre o mesmo ponto da Terra porque tem:',
        alternativas: ['Órbita polar e $T = 12\\,\\text{h}$', 'Órbita equatorial e $T \\approx 24\\,\\text{h}$', 'Velocidade nula', 'Órbita dentro da atmosfera'],
        correta: 1, gab: 'Órbita equatorial e $T \\approx 24\\,\\text{h}$',
        res: 'Ele acompanha a rotação terrestre: plano equatorial e $T = 23\\,\\text{h}\\,56\\,\\text{min} \\approx 24\\,\\text{h}$.'
      },
      {
        id: 'f2m4r3', nivel: 'basico', tema: '1ª Lei de Kepler',
        q: 'Segundo a 1ª Lei de Kepler, as órbitas dos planetas ao redor do Sol são:',
        alternativas: ['Círculos com o Sol no centro', 'Elipses com o Sol em um dos focos', 'Parábolas', 'Espirais'],
        correta: 1, gab: 'Elipses com o Sol em um foco',
        res: 'A 1ª Lei estabelece trajetórias elípticas com o astro central em um foco.'
      },
      {
        id: 'f2m4r4', nivel: 'basico', tema: '2ª Lei de Kepler',
        q: 'Um planeta em órbita elíptica move-se <em>mais rapidamente</em> quando está:',
        alternativas: ['No afélio (mais longe)', 'No periélio (mais perto)', 'Com velocidade sempre igual', 'A meia distância'],
        correta: 1, gab: 'No periélio (mais perto)',
        res: 'Para varrer áreas iguais em tempos iguais, a velocidade é máxima no ponto mais próximo (periélio).'
      },
      {
        id: 'f2m4r5', nivel: 'basico', tema: '3ª Lei de Kepler',
        q: 'Na 3ª Lei de Kepler, a grandeza constante para todos os planetas do mesmo sistema solar é:',
        alternativas: ['$T/R$', '$T^2/R^3$', '$T^3/R^2$', '$T\\cdot R$'],
        correta: 1, gab: '$T^2/R^3$',
        res: '$T^2 \\propto R^3 \\implies T^2/R^3 = \\text{cte}$.'
      },
      {
        id: 'f2m4r6', nivel: 'intermediario', tema: 'Gravidade a $2R_T$',
        q: 'A uma altitude igual ao raio da Terra (ou seja, distância $r = 2R_T$ do centro), a gravidade vale:',
        alternativas: ['$g$', '$g/2$', '$g/4$', '$0$'],
        correta: 2, gab: '$g/4$',
        res: '$g\' = GM/(2R_T)^2 = g/4$. (A gravidade nunca é zero na altitude de satélites!)'
      }
    ],
    m5: [
      {
        id: 'f2m5r1', nivel: 'basico', tema: 'Energia mecânica orbital',
        q: 'Uma órbita é considerada <em>ligada</em> (circular ou elíptica) quando a energia mecânica total $E$ é:',
        alternativas: ['$E > 0$', '$E = 0$', '$E < 0$', '$E = \\infty$'],
        correta: 2, gab: '$E < 0$',
        res: '$E < 0$ ligada; $E = 0$ parabólica (escape mínimo); $E > 0$ hiperbólica.'
      },
      {
        id: 'f2m5r2', nivel: 'basico', tema: 'Independência de $m$',
        q: 'Ao dobrar a massa de uma nave espacial, sua velocidade de escape $v_{\\text{esc}} = \\sqrt{2GM/R}$:',
        alternativas: ['Dobra', 'Cresce $\\sqrt{2}\\times$', 'Não muda', 'Cai pela metade'],
        correta: 2, gab: 'Não muda',
        res: 'A massa $m$ da nave se cancela; $v_{\\text{esc}}$ depende apenas do planeta ($M, R$).'
      },
      {
        id: 'f2m5r3', nivel: 'basico', tema: 'Relação $v_{\\text{esc}}$ vs. $v_{\\text{orb}}$',
        q: 'Comparando a velocidade de escape e a velocidade orbital circular no mesmo raio $R$:',
        alternativas: ['$v_{\\text{esc}} = v_{\\text{orb}}$', '$v_{\\text{esc}} = \\sqrt{2}\\,v_{\\text{orb}}$', '$v_{\\text{esc}} = 2\\,v_{\\text{orb}}$', '$v_{\\text{esc}} = v_{\\text{orb}}/2$'],
        correta: 1, gab: '$\\sqrt{2}\\,v_{\\text{orb}}$',
        res: '$v_{\\text{esc}} = \\sqrt{2GM/R} = \\sqrt{2}\\sqrt{GM/R} = \\sqrt{2}\\,v_{\\text{orb}}$.'
      },
      {
        id: 'f2m5r4', nivel: 'basico', tema: 'Sinal de $U_g$',
        q: 'Com referência $U_g = 0$ no infinito, a energia potencial gravitacional $U_g = -GMm/r$ é:',
        alternativas: ['Sempre positiva', 'Sempre negativa', 'Nula na superfície', 'Positiva em órbita'],
        correta: 1, gab: 'Sempre negativa',
        res: 'Como precisamos fornecer energia para afastar até o infinito ($U=0$), $U_g < 0$ para qualquer $r$ finito.'
      },
      {
        id: 'f2m5r5', nivel: 'basico', tema: 'Trajetória parabólica',
        q: 'Um projétil lançado exatamente com $v_{\\text{esc}}$ possui energia total $E$ igual a:',
        alternativas: ['$E < 0$', '$E = 0$', '$E > 0$', '$E = -GMm/R$'],
        correta: 1, gab: '$E = 0$',
        res: 'Chega ao infinito com velocidade tendendo a zero: $E = K + U = 0$ (parábola).'
      },
      {
        id: 'f2m5r6', nivel: 'basico', tema: 'Satélite mais distante',
        q: 'Quanto maior o raio $r$ da órbita circular, a velocidade orbital $v_{\\text{orb}} = \\sqrt{GM/r}$:',
        alternativas: ['Aumenta', 'Diminui', 'Permanece igual', 'Cresce com $r^2$'],
        correta: 1, gab: 'Diminui',
        res: 'Órbitas mais altas têm menor velocidade e maior período.'
      }
    ],
    m6: [
      {
        id: 'f2m6r1', nivel: 'basico', tema: 'Prensa hidráulica (raio)',
        q: 'Numa prensa hidráulica (Pascal), se o raio do êmbolo maior <em>dobrar</em>, a força obtida:',
        alternativas: ['Dobra', 'Quadruplica', 'Cai pela metade', 'Não muda'],
        correta: 1, gab: 'Quadruplica',
        res: '$A_2/A_1 = (r_2/r_1)^2 = 2^2 = 4 \\implies F_2 = 4F_1$!'
      },
      {
        id: 'f2m6r2', nivel: 'basico', tema: 'Pressão atmosférica',
        q: 'O valor padrão de $1\\,\\text{atm}$ equivale aproximadamente a:',
        alternativas: ['$10{,}1\\,\\text{kPa}$', '$101{,}3\\,\\text{kPa}$', '$760\\,\\text{Pa}$', '$1\\,\\text{Pa}$'],
        correta: 1, gab: '$101{,}3\\,\\text{kPa}$',
        res: '$1\\,\\text{atm} \\approx 101{,}3\\,\\text{kPa} = 760\\,\\text{mmHg}$.'
      },
      {
        id: 'f2m6r3', nivel: 'basico', tema: 'Pressão absoluta vs. manométrica',
        q: 'Num pneu onde o manômetro indica $p_{\\text{man}} = 200\\,\\text{kPa}$, a pressão absoluta vale aproximadamente:',
        alternativas: ['$98{,}7\\,\\text{kPa}$', '$200\\,\\text{kPa}$', '$301{,}3\\,\\text{kPa}$', '$101{,}3\\,\\text{kPa}$'],
        correta: 2, gab: '$301{,}3\\,\\text{kPa}$',
        res: '$p_{\\text{abs}} = p_{\\text{atm}} + p_{\\text{man}} \\approx 101{,}3 + 200 = 301{,}3\\,\\text{kPa}$.'
      },
      {
        id: 'f2m6r4', nivel: 'basico', tema: 'Lei de Stevin',
        q: 'A pressão hidrostática adicional $\\Delta p = \\rho g h$ numa piscina depende:',
        alternativas: ['Do formato da piscina', 'Apenas de $\\rho$, $g$ e profundidade $h$', 'Do volume total de água', 'Da área do fundo'],
        correta: 1, gab: 'Apenas de $\\rho$, $g$ e $h$',
        res: 'Paradoxo hidrostático: independe do formato ou volume do recipiente.'
      },
      {
        id: 'f2m6r5', nivel: 'basico', tema: 'Unidade de pressão',
        q: 'No SI, $1\\,\\text{Pa}$ (pascal) equivale a:',
        alternativas: ['$1\\,\\text{N}\\cdot\\text{m}$', '$1\\,\\text{N/m}^2$', '$1\\,\\text{kg/m}^3$', '$1\\,\\text{J/s}$'],
        correta: 1, gab: '$1\\,\\text{N/m}^2$',
        res: '$p = F/A \\implies [p] = \\text{N/m}^2 = \\text{Pa}$.'
      },
      {
        id: 'f2m6r6', nivel: 'intermediario', tema: 'Coluna de água (~1 atm)',
        q: 'Aproximadamente, qual profundidade de água gera uma pressão adicional de $1\\,\\text{atm}$?',
        alternativas: ['$1\\,\\text{m}$', '$10\\,\\text{m}$', '$100\\,\\text{m}$', '$76\\,\\text{cm}$'],
        correta: 1, gab: '$10\\,\\text{m}$',
        res: '$h = \\frac{101.300}{1.000 \\times 9{,}81} \\approx 10{,}3\\,\\text{m}$ (em mercúrio é $76\\,\\text{cm}$).'
      }
    ],
    m7: [
      {
        id: 'f2m7r1', nivel: 'basico', tema: 'Densidade no empuxo',
        q: 'Na fórmula do empuxo $E = \\rho\\,V_{\\text{sub}}\\,g$, a densidade $\\rho$ usada é obrigatoriamente:',
        alternativas: ['A do corpo ($\\rho_c$)', 'A do fluido deslocado ($\\rho_f$)', 'A média das duas', 'Sempre $1.000\\,\\text{kg/m}^3$'],
        correta: 1, gab: 'A do fluido ($\\rho_f$)',
        res: 'O empuxo é igual ao peso do <em>fluido</em> deslocado: $E = \\rho_f V_{\\text{sub}} g$.'
      },
      {
        id: 'f2m7r2', nivel: 'basico', tema: 'Gelo derretendo no copo',
        q: 'Um cubo de gelo flutua livre num copo com água pura. Quando derrete totalmente, o nível da água:',
        alternativas: ['Sobe', 'Desce', 'Permanece igual', 'Transborda sempre'],
        correta: 2, gab: 'Permanece igual',
        res: 'A água formada pelo gelo derretido ocupa exatamente o mesmo volume que ele já deslocava!'
      },
      {
        id: 'f2m7r3', nivel: 'basico', tema: 'Condição de flutuação',
        q: 'Um corpo homogêneo maciço totalmente solto num líquido <em>afunda</em> até o fundo quando:',
        alternativas: ['$\\rho_c < \\rho_f$', '$\\rho_c = \\rho_f$', '$\\rho_c > \\rho_f$', '$V_c$ é grande'],
        correta: 2, gab: '$\\rho_c > \\rho_f$',
        res: 'Se $\\rho_c > \\rho_f$, o peso supera o empuxo máximo ($P > E_{\\max}$).'
      },
      {
        id: 'f2m7r4', nivel: 'basico', tema: 'Corpo flutuando',
        q: 'Quando um navio flutua em equilíbrio na superfície do mar, vale:',
        alternativas: ['$E > P$', '$E = P$', '$E < P$', '$E = 0$'],
        correta: 1, gab: '$E = P$',
        res: 'Equilíbrio vertical: a resultante é nula, portanto empuxo $=$ peso.'
      },
      {
        id: 'f2m7r5', nivel: 'basico', tema: 'Peso aparente',
        q: 'Submerso na água, o peso aparente de uma pedra de peso real $P$ sob empuxo $E$ é:',
        alternativas: ['$P + E$', '$P - E$', '$E - P$', '$P / E$'],
        correta: 1, gab: '$P - E$',
        res: 'O empuxo ajuda a sustentar o corpo: $P_{\\text{ap}} = P - E$.'
      },
      {
        id: 'f2m7r6', nivel: 'intermediario', tema: 'Fração submersa',
        q: 'Se um bloco tem $\\rho_c = 700\\,\\text{kg/m}^3$ flutuando na água ($1.000\\,\\text{kg/m}^3$), que fração fica submersa?',
        alternativas: ['$30\\%$', '$70\\%$', '$100\\%$', '$50\\%$'],
        correta: 1, gab: '$70\\%$',
        res: '$V_{\\text{sub}}/V_c = \\rho_c / \\rho_f = 700/1.000 = 0{,}70 = 70\\%$.'
      }
    ],
    m8: [
      {
        id: 'f2m8r1', nivel: 'basico', tema: 'Efeito Venturi',
        q: 'Num tubo horizontal (Bernoulli), onde a seção transversal fica mais <em>estreita</em>, a velocidade e a pressão são:',
        alternativas: ['$v$ maior e $p$ maior', '$v$ maior e $p$ menor', '$v$ menor e $p$ maior', 'Ambas constantes'],
        correta: 1, gab: '$v$ maior e $p$ menor',
        res: 'Continuidade ($A_1v_1=A_2v_2$) aumenta $v$; Bernoulli reduz a pressão estática $p$.'
      },
      {
        id: 'f2m8r2', nivel: 'basico', tema: 'Conversão m³/s → L/s',
        q: 'Uma vazão de $0{,}05\\,\\text{m}^3/\\text{s}$ equivale a:',
        alternativas: ['$5\\,\\text{L/s}$', '$50\\,\\text{L/s}$', '$500\\,\\text{L/s}$', '$0{,}5\\,\\text{L/s}$'],
        correta: 1, gab: '$50\\,\\text{L/s}$',
        res: '$1\\,\\text{m}^3/\\text{s} = 1.000\\,\\text{L/s} \\implies 0{,}05 \\times 1.000 = 50\\,\\text{L/s}$.'
      },
      {
        id: 'f2m8r3', nivel: 'basico', tema: 'Continuidade com diâmetro',
        q: 'Se o diâmetro de um cano cai pela <em>metade</em>, a velocidade do fluido incompressível:',
        alternativas: ['Dobra', 'Quadruplica', 'Cai pela metade', 'Não muda'],
        correta: 1, gab: 'Quadruplica',
        res: 'A área varia com $D^2$: área cai para $1/4 \\implies$ velocidade aumenta $4\\times$.'
      },
      {
        id: 'f2m8r4', nivel: 'basico', tema: 'Definição de vazão',
        q: 'A vazão volumétrica $Q$ de um fluido de velocidade $v$ numa seção de área $A$ é:',
        alternativas: ['$Q = A/v$', '$Q = A\\cdot v$', '$Q = v/A$', '$Q = \\rho A v^2$'],
        correta: 1, gab: '$Q = A\\cdot v$',
        res: '$Q = \\Delta V/\\Delta t = A\\cdot v$ ($\\text{m}^3/\\text{s}$).'
      },
      {
        id: 'f2m8r5', nivel: 'basico', tema: 'Teorema de Torricelli (tanque)',
        q: 'A velocidade de saída de água por um pequeno furo a uma profundidade $h$ abaixo da superfície livre aberta é:',
        alternativas: ['$gh$', '$\\sqrt{gh}$', '$\\sqrt{2gh}$', '$2gh$'],
        correta: 2, gab: '$\\sqrt{2gh}$',
        res: 'De Bernoulli entre a superfície e o furo: $v = \\sqrt{2gh}$.'
      },
      {
        id: 'f2m8r6', nivel: 'intermediario', tema: 'Usina hidrelétrica',
        q: 'A potência hidráulica disponível numa queda de altura $H$ com vazão $Q$ é:',
        alternativas: ['$P = \\rho g Q H$', '$P = Q H / g$', '$P = \\frac{1}{2}\\rho Q H$', '$P = \\rho Q H$'],
        correta: 0, gab: '$P = \\rho g Q H$',
        res: '$P = \\frac{dm}{dt} g H = (\\rho Q) g H$ (multiplicado por $\\eta$ para a potência útil).'
      }
    ],
    m9: [
      {
        id: 'f2m9r1', nivel: 'basico', tema: 'Propagação no vácuo',
        q: 'Qual mecanismo de transferência de calor <em>dispensa</em> meio material (atravessa o vácuo)?',
        alternativas: ['Condução', 'Convecção', 'Irradiação (radiação)', 'Todos'],
        correta: 2, gab: 'Irradiação',
        res: 'Condução e convecção exigem matéria; apenas a radiação eletromagnética propaga-se no vácuo.'
      },
      {
        id: 'f2m9r2', nivel: 'basico', tema: 'Lei de Stefan-Boltzmann',
        q: 'Na lei de Stefan-Boltzmann ($P = e\\sigma A T^4$), a temperatura $T$ deve estar obrigatoriamente em:',
        alternativas: ['Celsius (°C)', 'Fahrenheit (°F)', 'Kelvin (K)', 'Qualquer escala'],
        correta: 2, gab: 'Kelvin (K)',
        res: 'Como depende de $T^4$, usar °C gera erro gigantesco! Converta sempre: $T_K = T_C + 273{,}15$.'
      },
      {
        id: 'f2m9r3', nivel: 'basico', tema: 'Conversão °C → K',
        q: 'A temperatura de $27\\,\\text{°C}$ em Kelvin vale aproximadamente:',
        alternativas: ['$246\\,\\text{K}$', '$273\\,\\text{K}$', '$300\\,\\text{K}$', '$327\\,\\text{K}$'],
        correta: 2, gab: '$300\\,\\text{K}$',
        res: '$27 + 273{,}15 \\approx 300\\,\\text{K}$.'
      },
      {
        id: 'f2m9r4', nivel: 'basico', tema: 'Escala de $T^4$',
        q: 'Se a temperatura absoluta (em Kelvin) de um corpo negro <em>dobrar</em>, a potência irradiada:',
        alternativas: ['Dobra', 'Quadruplica', 'Cresce $8\\times$', 'Cresce $16\\times$'],
        correta: 3, gab: 'Cresce $16\\times$',
        res: '$(2T)^4 = 16\\,T^4$.'
      },
      {
        id: 'f2m9r5', nivel: 'basico', tema: 'Variação de temperatura',
        q: 'Uma variação de temperatura $\\Delta T = 10\\,\\text{°C}$ equivale a quantos Kelvin?',
        alternativas: ['$283\\,\\text{K}$', '$10\\,\\text{K}$', '$18\\,\\text{K}$', '$5{,}6\\,\\text{K}$'],
        correta: 1, gab: '$10\\,\\text{K}$',
        res: 'O tamanho do grau é idêntico: $\\Delta T_K = \\Delta T_C$.'
      },
      {
        id: 'f2m9r6', nivel: 'basico', tema: 'Condução (Fourier)',
        q: 'Na condução térmica estacionária, dobrar a espessura $L$ de uma parede isolante faz o fluxo de calor:',
        alternativas: ['Dobrar', 'Cair pela metade', 'Quadruplicar', 'Não mudar'],
        correta: 1, gab: 'Cair pela metade',
        res: '$\\Phi = kA\\Delta T / L$: inversamente proporcional à espessura $L$.'
      }
    ],
    m10: [
      {
        id: 'f2m10r1', nivel: 'basico', tema: 'Curva $T \\times Q$',
        q: 'Na curva de aquecimento ($T \\times Q$) de uma substância pura, os <em>patamares horizontais</em> representam:',
        alternativas: ['Calor sensível', 'Mudança de fase (calor latente)', 'Perda de massa', 'Erro de leitura'],
        correta: 1, gab: 'Mudança de fase',
        res: 'Rampas inclinadas = calor sensível ($mc\\Delta T$); patamares = mudança de fase ($mL$) com $T = \\text{cte}$.'
      },
      {
        id: 'f2m10r2', nivel: 'basico', tema: 'Conversão cal → J',
        q: 'Aproximadamente, $1\\,\\text{cal}$ equivale a:',
        alternativas: ['$0{,}24\\,\\text{J}$', '$4{,}184\\,\\text{J}$', '$10\\,\\text{J}$', '$418{,}4\\,\\text{J}$'],
        correta: 1, gab: '$4{,}184\\,\\text{J}$',
        res: '$1\\,\\text{cal} \\approx 4{,}184\\,\\text{J}$ (e $1\\,\\text{kcal} \\approx 4{,}184\\,\\text{kJ}$).'
      },
      {
        id: 'f2m10r3', nivel: 'basico', tema: 'Troca térmica isolada',
        q: 'Num calorímetro ideal isolado, a soma de todo o calor trocado pelos corpos vale:',
        alternativas: ['$\\sum Q = 0$', '$\\sum Q > 0$', '$\\sum Q = mc$', '$\\sum Q = 1$'],
        correta: 0, gab: '$\\sum Q = 0$',
        res: 'Conservação de energia: o calor cedido ($Q<0$) equilibra o recebido ($Q>0$).'
      },
      {
        id: 'f2m10r4', nivel: 'basico', tema: 'Calor específico',
        q: 'Dois corpos de mesma massa recebem o mesmo calor $Q$. O de <em>maior</em> calor específico $c$ sofre:',
        alternativas: ['Maior variação de $T$', 'Menor variação de $T$', 'Mesma variação de $T$', 'Mudança de fase imediata'],
        correta: 1, gab: 'Menor variação de $T$',
        res: '$\\Delta T = Q/(mc)$: maior inércia térmica (como a água) aquece menos!'
      },
      {
        id: 'f2m10r5', nivel: 'basico', tema: 'Sinal do calor',
        q: 'Quando um corpo <em>cede</em> calor (esfria ou condensa), o sinal de $Q$ é:',
        alternativas: ['Positivo ($+$)', 'Negativo ($-$)', 'Nulo ($0$)', 'Indefinido'],
        correta: 1, gab: 'Negativo ($-$)',
        res: 'Convenção termodinâmica: recebido ($+$), cedido ($-$).'
      },
      {
        id: 'f2m10r6', nivel: 'basico', tema: 'Calor sensível vs. latente',
        q: 'Para calcular o calor necessário apenas para <em>derreter</em> gelo já a $0\\,\\text{°C}$, usamos:',
        alternativas: ['$Q = mc\\Delta T$', '$Q = mL$', '$Q = kA\\Delta T/L$', '$Q = P\\cdot t$ apenas'],
        correta: 1, gab: '$Q = mL$',
        res: 'Durante a fusão a temperatura não varia ($\\Delta T=0$); usa-se o calor latente $L$.'
      }
    ],
    m11: [
      {
        id: 'f2m11r1', nivel: 'basico', tema: 'Chapa com furo',
        q: 'Ao aquecer uma chapa metálica plana contendo um furo circular central, a área do furo:',
        alternativas: ['Diminui', 'Permanece igual', 'Aumenta', 'Desaparece'],
        correta: 2, gab: 'Aumenta',
        res: 'O furo expande exatamente como se estivesse preenchido pelo mesmo material!'
      },
      {
        id: 'f2m11r2', nivel: 'basico', tema: 'Água anômala',
        q: 'Entre $0\\,\\text{°C}$ e $4\\,\\text{°C}$, ao aquecer a água pura, ela:',
        alternativas: ['Expande normalmente', 'Contrai (densidade máxima em $4\\,\\text{°C}$)', 'Congela', 'Mantém volume fixo'],
        correta: 1, gab: 'Contrai (máx. densidade em $4\\,\\text{°C}$)',
        res: 'Comportamento anômalo da água: contrai entre $0$ e $4\\,\\text{°C}$ e atinge densidade máxima em $4\\,\\text{°C}$.'
      },
      {
        id: 'f2m11r3', nivel: 'basico', tema: 'Relação $\\alpha, \\beta, \\gamma$',
        q: 'Para sólidos isotrópicos, as relações entre os coeficientes de dilatação linear ($\\alpha$), superficial ($\\beta$) e volumétrica ($\\gamma$) são:',
        alternativas: ['$\\beta = \\alpha,\\;\\gamma = \\alpha$', '$\\beta = 2\\alpha,\\;\\gamma = 3\\alpha$', '$\\beta = \\alpha^2,\\;\\gamma = \\alpha^3$', '$\\beta = 3\\alpha,\\;\\gamma = 2\\alpha$'],
        correta: 1, gab: '$\\beta = 2\\alpha,\\;\\gamma = 3\\alpha$',
        res: 'Área tem 2 dimensões ($\\beta = 2\\alpha$) e volume tem 3 dimensões ($\\gamma = 3\\alpha$).'
      },
      {
        id: 'f2m11r4', nivel: 'basico', tema: 'Unidade de $\\alpha$',
        q: 'No SI, o coeficiente de dilatação térmica $\\alpha$ possui unidade:',
        alternativas: ['$\\text{m/K}$', '$\\text{K}^{-1}$ (ou $\\text{°C}^{-1}$)', '$\\text{K}$', 'Adimensional'],
        correta: 1, gab: '$\\text{K}^{-1}$',
        res: 'De $\\Delta L / L_0 = \\alpha\\Delta T$: como $\\Delta L/L_0$ é adimensional, $[\\alpha] = \\text{K}^{-1}$ (ou $\\text{°C}^{-1}$).'
      },
      {
        id: 'f2m11r5', nivel: 'basico', tema: 'Lâmina bimetálica',
        q: 'Ao aquecer uma lâmina bimetálica colada ($\\alpha_A > \\alpha_B$), ela se encurva:',
        alternativas: ['Em direção ao metal $A$', 'Em direção ao metal $B$ (lado menor)', 'Permanece reta', 'Se separa automaticamente'],
        correta: 1, gab: 'Para o lado de $B$',
        res: 'O metal $A$ cresce mais e fica na parte externa (arco maior) da curva.'
      },
      {
        id: 'f2m11r6', nivel: 'basico', tema: 'Dilatação linear',
        q: 'Uma barra de comprimento $L_0$ e coeficiente $\\alpha$ aquecida de $\\Delta T$ sofre variação $\\Delta L$ igual a:',
        alternativas: ['$L_0 \\alpha \\Delta T$', '$L_0 + \\alpha\\Delta T$', '$\\alpha\\Delta T / L_0$', '$2L_0\\alpha\\Delta T$'],
        correta: 0, gab: '$L_0\\alpha\\Delta T$',
        res: 'Dilatação linear: $\\Delta L = L_0 \\cdot \\alpha \\cdot \\Delta T$.'
      }
    ]
  };
})();
