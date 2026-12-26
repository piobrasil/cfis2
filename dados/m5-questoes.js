/* =========================================================================
   CFIS II — Módulo M5 • Energia Potencial Gravitacional & Velocidade de Escape
   Questões baseadas em SAGGIORO (Física Geral II, Cap. 5)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.M5_QUESTOES = {
    professor: [
      {
        id: 'm5p1',
        origem: 'Professor • Saggioro Cap. 5 (Energia Potencial Geral)',
        enunciado: 'Um satélite de massa $m = 500\\,\\text{kg}$ encontra-se em uma órbita a $r = 2R_T$ do centro da Terra. Sabendo que $GM_T = 3{,}986\\times 10^{14}\\,\\text{m}^3/\\text{s}^2$ e $R_T = 6{,}371\\times 10^6\\,\\text{m}$, calcule sua energia potencial gravitacional $U(r)$ adotando o zero no infinito.',
        gab: '$U \\approx -1{,}56\\times 10^{10}\\,\\text{J}$',
        res: '$r = 2 \\times 6{,}371\\times 10^6 = 1{,}274\\times 10^7\\,\\text{m}$.<br>$U(r) = -\\dfrac{GM_T m}{r} = -\\dfrac{3{,}986\\times 10^{14} \\times 500}{1{,}274\\times 10^7} \\approx -1{,}56\\times 10^{10}\\,\\text{J}$. O sinal negativo indica que o satélite está <em>preso</em> (ligado) no poço de potencial da Terra.'
      },
      {
        id: 'm5p2',
        origem: 'Professor • Saggioro Cap. 5 (Ponte U(r) → mgh)',
        enunciado: 'Mostre que a variação de energia potencial gravitacional geral $\\Delta U = U(R+h) - U(R)$ reduz-se a $mgh$ quando a altura $h$ é muito menor que o raio do planeta ($h \\ll R$).',
        gab: '$\\Delta U \\approx mgh$',
        res: '$\\Delta U = -\\dfrac{GMm}{R+h} - \\left(-\\dfrac{GMm}{R}\\right) = GMm\\left(\\dfrac{1}{R} - \\dfrac{1}{R+h}\\right) = GMm\\dfrac{h}{R(R+h)}$.<br>Para $h \\ll R$, temos $R + h \\approx R$, logo $\\Delta U \\approx \\left(\\dfrac{GM}{R^2}\\right)mh = g_0 mh = mgh$.'
      },
      {
        id: 'm5p3',
        origem: 'Professor • Saggioro Cap. 5 (Energia Total em Órbita Circular)',
        enunciado: 'Um satélite de $1.000\\,\\text{kg}$ orbita a Terra em trajetória circular de raio $r = 7{,}0\\times 10^6\\,\\text{m}$. Adote $GM_T = 4{,}0\\times 10^{14}\\,\\text{m}^3/\\text{s}^2$. Calcule: (a) a energia cinética $K$; (b) a energia potencial $U$; (c) a energia mecânica total $E$.',
        gab: '$K = +2{,}86\\times 10^{10}\\,\\text{J}$ • $U = -5{,}71\\times 10^{10}\\,\\text{J}$ • $E = -2{,}86\\times 10^{10}\\,\\text{J}$',
        res: 'Em órbita circular: $K = +\\dfrac{GMm}{2r} = \\dfrac{4{,}0\\times 10^{14}\\times 10^3}{2\\times 7{,}0\\times 10^6} \\approx +2{,}86\\times 10^{10}\\,\\text{J}$.<br>$U = -\\dfrac{GMm}{r} = -2K \\approx -5{,}71\\times 10^{10}\\,\\text{J}$.<br>$E = K + U = -K = -\\dfrac{GMm}{2r} \\approx -2{,}86\\times 10^{10}\\,\\text{J}$ ($E &lt; 0$: órbita ligada!).'
      },
      {
        id: 'm5p4',
        origem: 'Professor • Saggioro Cap. 5 (Velocidade de Escape da Terra)',
        enunciado: 'Desprezando a resistência atmosférica, calcule a velocidade de escape a partir da superfície terrestre ($g_0 = 9{,}82\\,\\text{m/s}^2$, $R_T = 6.371\\,\\text{km}$). Compare-a com a velocidade orbital rasante $v_1 = \\sqrt{g_0 R_T}$.',
        gab: '$v_{\\text{esc}} \\approx 11{,}19\\,\\text{km/s} = \\sqrt{2}\\,v_1$',
        res: 'Pela conservação de energia ($E_{\\text{superf}} = E_\\infty = 0$): $\\frac{1}{2}mv_{\\text{esc}}^2 - \\frac{GMm}{R_T} = 0 \\implies v_{\\text{esc}} = \\sqrt{\\dfrac{2GM}{R_T}} = \\sqrt{2g_0 R_T}$.<br>$v_{\\text{esc}} = \\sqrt{2 \\times 9{,}82 \\times 6{,}371\\times 10^6} \\approx 11.186\\,\\text{m/s} \\approx 11{,}19\\,\\text{km/s} \\approx 40.300\\,\\text{km/h}$, exatamente $\\sqrt{2} \\approx 1{,}414$ vezes maior que $v_1 \\approx 7{,}91\\,\\text{km/s}$.'
      },
      {
        id: 'm5p5',
        origem: 'Professor • Saggioro Cap. 5 (Energia para Mudar de Órbita)',
        enunciado: 'Qual é o trabalho mínimo que os motores devem fornecer para elevar um satélite de massa $m = 200\\,\\text{kg}$ da órbita circular $r_1 = R_T$ para $r_2 = 3R_T$? (Dados: $GM_T = 3{,}986\\times 10^{14}$ SI e $R_T = 6{,}371\\times 10^6\\,\\text{m}$.)',
        gab: '$W \\approx +4{,}17\\times 10^9\\,\\text{J}$',
        res: '$W = E_2 - E_1 = \\left(-\\dfrac{GMm}{2(3R_T)}\\right) - \\left(-\\dfrac{GMm}{2R_T}\\right) = \\dfrac{GMm}{2R_T}\\left(1 - \\dfrac{1}{3}\\right) = \\dfrac{GMm}{3R_T}$.<br>$W = \\dfrac{3{,}986\\times 10^{14}\\times 200}{3\\times 6{,}371\\times 10^6} \\approx +4{,}17\\times 10^9\\,\\text{J}$ ($4{,}17\\,\\text{GJ}$).'
      }
    ],

    aluno: [
      {
        id: 'm5a1',
        origem: 'Aluno • Saggioro Cap. 5 (Velocidade de Escape na Lua)',
        enunciado: 'A Lua possui $g_L \\approx 1{,}62\\,\\text{m/s}^2$ e raio $R_L \\approx 1.737\\,\\text{km}$. Calcule a velocidade de escape na superfície lunar e explique por que a Lua não retém atmosfera significativa.',
        gab: 'R.: $v_{\\text{esc}} \\approx 2{,}37\\,\\text{km/s}$',
        res: '$v_{\\text{esc}} = \\sqrt{2g_L R_L} = \\sqrt{2 \\times 1{,}62 \\times 1{,}737\\times 10^6} \\approx 2.372\\,\\text{m/s} \\approx 2{,}37\\,\\text{km/s}$. Como é muito baixa, moléculas leves aquecidas pelo Sol atingem facilmente essa velocidade e escapam ao espaço.'
      },
      {
        id: 'm5a2',
        origem: 'Aluno • Saggioro Cap. 5 (Energia no Poço)',
        enunciado: 'Uma sonda possui energia mecânica total $E = -2{,}0\\,\\text{GJ}$ em torno de Marte e sua energia potencial em determinado ponto vale $U = -5{,}5\\,\\text{GJ}$. Qual é a sua energia cinética $K$ nesse ponto e qual é o tipo de órbita?',
        gab: 'R.: $K = +3{,}5\\,\\text{GJ}$ • Órbita ligada (fechada)',
        res: '$E = K + U \\implies K = E - U = -2{,}0 - (-5{,}5) = +3{,}5\\,\\text{GJ}$. Como $E &lt; 0$, o sistema é <strong>ligado</strong> (órbita elíptica ou circular).'
      },
      {
        id: 'm5a3',
        origem: 'Aluno • Saggioro Cap. 5 (Lançamento Vertical sem Atmosfera)',
        enunciado: 'Um foguete é disparado verticalmente da superfície da Terra com velocidade inicial $v_0 = \\dfrac{v_{\\text{esc}}}{\\sqrt{2}}$ (sem atrito). Qual é a altura máxima $h_{\\max}$ alcançada acima da superfície em função de $R_T$?',
        gab: 'R.: $h_{\\max} = R_T$ ($r_{\\max} = 2R_T$)',
        res: 'Conservação da energia ($v_f = 0$): $\\frac{1}{2}m\\left(\\frac{v_{\\text{esc}}^2}{2}\\right) - \\frac{GMm}{R_T} = -\\frac{GMm}{r_{\\max}}$. Como $\\frac{1}{2}mv_{\\text{esc}}^2 = \\frac{GMm}{R_T}$, temos $\\frac{1}{2}\\frac{GMm}{R_T} - \\frac{GMm}{R_T} = -\\frac{GMm}{r_{\\max}} \\implies r_{\\max} = 2R_T \\implies h_{\\max} = R_T$.'
      },
      {
        id: 'm5a4',
        origem: 'Aluno • Saggioro Cap. 5 (Energia de Escape em Júpiter)',
        enunciado: 'Júpiter tem $GM_J \\approx 1{,}267\\times 10^{17}\\,\\text{m}^3/\\text{s}^2$ e raio $R_J \\approx 6{,}991\\times 10^7\\,\\text{m}$. Determine sua velocidade de escape aproximada.',
        gab: 'R.: $v_{\\text{esc}} \\approx 60{,}2\\,\\text{km/s}$',
        res: '$v_{\\text{esc}} = \\sqrt{\\dfrac{2\\times 1{,}267\\times 10^{17}}{6{,}991\\times 10^7}} = \\sqrt{3{,}625\\times 10^9} \\approx 60.200\\,\\text{m/s} \\approx 60{,}2\\,\\text{km/s}$ (mais de 5 vezes a da Terra!).'
      },
      {
        id: 'm5a5',
        origem: 'Aluno • Saggioro Cap. 5 (Velocidade no Infinito)',
        enunciado: 'Uma sonda é lançada da superfície terrestre com $v_0 = 15\\,\\text{km/s}$ (acima de $v_{\\text{esc}} = 11{,}2\\,\\text{km/s}$). Qual será sua velocidade residual $v_\\infty$ muito longe da Terra?',
        gab: 'R.: $v_\\infty \\approx 10{,}0\\,\\text{km/s}$',
        res: '$\\frac{1}{2}mv_0^2 - \\frac{GMm}{R_T} = \\frac{1}{2}mv_\\infty^2 \\implies v_\\infty = \\sqrt{v_0^2 - v_{\\text{esc}}^2} = \\sqrt{15^2 - 11{,}2^2} = \\sqrt{225 - 125{,}4} = \\sqrt{99{,}6} \\approx 10{,}0\\,\\text{km/s}$.'
      },
      {
        id: 'm5a6',
        origem: 'Aluno • Saggioro Cap. 5 (Teorema do Virial em Órbita)',
        enunciado: 'Um satélite está em órbita circular com energia mecânica total $E = -4{,}5\\,\\text{GJ}$. Determine imediatamente sua energia cinética $K$ e sua energia potencial $U$.',
        gab: 'R.: $K = +4{,}5\\,\\text{GJ}$ • $U = -9{,}0\\,\\text{GJ}$',
        res: 'Em toda órbita circular gravitacional: $K = -E = +4{,}5\\,\\text{GJ}$ e $U = 2E = -9{,}0\\,\\text{GJ}$. Confira: $K + U = 4{,}5 - 9{,}0 = -4{,}5\\,\\text{GJ} = E$!'
      }
    ],

    situacoesProblema: [
      {
        id: 'm5sp1',
        tag: 'SP1 • Missões Interplanetárias & Janela de Escape',
        titulo: 'Por que Escapar da Terra Exige Tanto Combustível?',
        bloom: 'Análise Energética & Sustentabilidade Espacial',
        texto: 'Para enviar uma cápsula de $5.000\\,\\text{kg}$ até fora do campo gravitacional terrestre ($E = 0$), calcule a energia cinética mínima necessária na superfície ($v_{\\text{esc}} = 11{,}19\\,\\text{km/s}$). Converta esse valor para $\\text{kWh}$ e compare com o consumo médio mensal de uma residência brasileira ($\\approx 150\\,\\text{kWh}$). Em seguida, explique por que usar a órbita da ISS ($r = 6.779\\,\\text{km}$, $v = 7{,}67\\,\\text{km/s}$) como ponto de partida reduz o $\\Delta v$ adicional necessário.',
        parecer: '<strong>Energia mínima de escape:</strong> $K_{\\min} = \\frac{1}{2}mv_{\\text{esc}}^2 = 0{,}5 \\times 5.000 \\times (11.186)^2 \\approx \\mathbf{3{,}13\\times 10^{11}\\,\\text{J}}$ ($313\\,\\text{GJ}$).<br><strong>Em kWh:</strong> $3{,}13\\times 10^{11} / (3{,}6\\times 10^6) \\approx \\mathbf{86.900\\,\\text{kWh}}$ — equivalente ao consumo elétrico de uma residência durante <strong>579 meses (~48 anos!)</strong>, isso <em>sem contar</em> o peso do próprio combustível e do arrasto atmosférico!<br><strong>Partindo da órbita da ISS:</strong> lá a velocidade de escape local cai para $v_{\\text{esc}}(r) = \\sqrt{2}\\,v_{\\text{orb}} = \\sqrt{2}\\times 7{,}67 \\approx 10{,}85\\,\\text{km/s}$. Como a cápsula já viaja a $7{,}67\\,\\text{km/s}$, o impulso extra $\\Delta v$ é de apenas $10{,}85 - 7{,}67 \\approx \\mathbf{3{,}18\\,\\text{km/s}}$!'
      },
      {
        id: 'm5sp2',
        tag: 'SP2 • Astrofísica & Buracos Negros',
        titulo: 'Raio de Schwarzschild: Quando Nem a Luz Escapa!',
        bloom: 'Modelagem & Extrapolação Conceitual',
        texto: 'Se comprimirmos a massa $M$ de um astro em um raio cada vez menor, sua velocidade de escape $v_{\\text{esc}} = \\sqrt{2GM/R}$ cresce até atingir a velocidade da luz $c = 3{,}0\\times 10^8\\,\\text{m/s}$. Mostre a expressão do raio crítico (chamado <strong>Raio de Schwarzschild</strong>, $R_S$) e calcule qual seria o tamanho da Terra ($M_T = 5{,}972\\times 10^{24}\\,\\text{kg}$) e do Sol ($M_\\odot = 1{,}989\\times 10^{30}\\,\\text{kg}$) se fossem comprimidos em buracos negros ($G = 6{,}674\\times 10^{-11}$ SI).',
        parecer: '<strong>Expressão de $R_S$:</strong> igualando $\\sqrt{2GM/R_S} = c \\implies \\mathbf{R_S = \\dfrac{2GM}{c^2}}$. (Curiosamente, a fórmula newtoniana coincide exatamente com o resultado da Relatividade Geral de Einstein!)<br><strong>Terra como buraco negro:</strong> $R_{S,T} = \\dfrac{2\\times 6{,}674\\times 10^{-11}\\times 5{,}972\\times 10^{24}}{(3{,}0\\times 10^8)^2} \\approx \\mathbf{8{,}86\\,\\text{mm}}$ (do tamanho de uma bolinha de gude!).<br><strong>Sol como buraco negro:</strong> $R_{S,\\odot} \\approx \\mathbf{2{,}95\\,\\text{km}}$ (menos que um bairro pequeno!).'
      }
    ],

    banco: [
      // 11 BÁSICOS
      { id: 'm5b1', nivel: 'basico', q: 'Por que a energia potencial gravitacional geral $U(r) = -GMm/r$ é escrita com sinal negativo?', gab: 'Porque o zero é fixado no infinito e a gravidade é atrativa', res: 'Ao trazer uma massa do infinito até $r$, a gravidade realiza trabalho positivo, reduzindo $U$ abaixo de zero.' },
      { id: 'm5b2', nivel: 'basico', q: 'Quanto vale a energia potencial gravitacional $U(r)$ quando duas massas estão infinitamente afastadas ($r \\to \\infty$)?', gab: 'Zero ($0\\,\\text{J}$)', res: 'Por convenção universal na gravitação, $\\lim_{r\\to\\infty}(-GMm/r) = 0$.' },
      { id: 'm5b3', nivel: 'basico', q: 'Quando uma nave se afasta da Terra ($r$ aumenta), sua energia potencial gravitacional $U(r) = -GMm/r$ aumenta ou diminui?', gab: 'Aumenta (torna-se menos negativa)', res: 'Por exemplo, passar de $-10\\,\\text{GJ}$ para $-5\\,\\text{GJ}$ representa um aumento de $+5\\,\\text{GJ}$!' },
      { id: 'm5b4', nivel: 'basico', q: 'Um satélite tem energia mecânica total $E &lt; 0$. Sua órbita é ligada (fechada) ou aberta (escape)?', gab: 'Ligada (elíptica ou circular)', res: 'Energia negativa indica que o corpo não possui energia suficiente para alcançar o infinito ($U_\\infty = 0$).' },
      { id: 'm5b5', nivel: 'basico', q: 'Qual é o valor mínimo de energia mecânica total $E$ para que uma sonda escape definitivamente de um planeta?', gab: '$E = 0$', res: 'Com $E = 0$, a sonda chega ao infinito com velocidade nula (trajetória parabólica limite).' },
      { id: 'm5b6', nivel: 'basico', q: 'A velocidade de escape de um planeta depende da massa $m$ do foguete lançado?', gab: 'Não', res: 'A massa $m$ cancela na equação $\\frac{1}{2}mv_{\\text{esc}}^2 = GMm/R$.' },
      { id: 'm5b7', nivel: 'basico', q: 'Qual é a relação entre a velocidade de escape $v_{\\text{esc}}$ e a velocidade orbital circular $v_{\\text{orb}}$ na mesma altitude?', gab: '$v_{\\text{esc}} = \\sqrt{2}\\,v_{\\text{orb}}$', res: 'Dividindo $\\sqrt{2GM/r}$ por $\\sqrt{GM/r}$, obtém-se exatamente $\\sqrt{2} \\approx 1{,}414$.' },
      { id: 'm5b8', nivel: 'basico', q: 'Qual é a velocidade de escape aproximada a partir da superfície da Terra?', gab: '$\\approx 11{,}2\\,\\text{km/s}$', res: '$v_{\\text{esc}} = \\sqrt{2g_0 R_T} \\approx 11{,}19\\,\\text{km/s} \\approx 40.300\\,\\text{km/h}$.' },
      { id: 'm5b9', nivel: 'basico', q: 'Que tipo de trajetória descreve uma sonda espacial lançada com energia total $E &gt; 0$?', gab: 'Hiperbólica (aberta, com escape)', res: 'A sonda escapa e ainda conserva velocidade residual $v_\\infty = \\sqrt{2E/m} &gt; 0$ no infinito.' },
      { id: 'm5b10', nivel: 'basico', q: 'Aproximando $U(r) = -GMm/r$ para pequenas variações de altura $h \\ll R$ acima da superfície, qual expressão recuperamos?', gab: '$\\Delta U \\approx mgh$', res: 'É a ponte exata entre a gravitação universal e a energia potencial estudada em Física I.' },
      { id: 'm5b11', nivel: 'basico', q: 'O campo gravitacional é uma força conservativa ou dissipativa?', gab: 'Conservativa', res: 'O trabalho da gravidade independe da trajetória, permitindo definir $U(r)$ e conservar $E = K + U$.' },

      // 6 INTERMEDIÁRIOS
      { id: 'm5b12', nivel: 'intermediario', q: 'Em uma órbita circular, $U = -8{,}0\\,\\text{GJ}$. Quanto valem a energia cinética $K$ e a energia total $E$?', gab: '$K = +4{,}0\\,\\text{GJ}$ • $E = -4{,}0\\,\\text{GJ}$', res: 'Em órbitas circulares: $K = -U/2 = +4{,}0\\,\\text{GJ}$ e $E = U/2 = -4{,}0\\,\\text{GJ}$.' },
      { id: 'm5b13', nivel: 'intermediario', q: 'Um planeta tem $4$ vezes a massa da Terra e o mesmo raio $R_T$. Qual é sua velocidade de escape em função de $v_{\\text{esc},T}$?', gab: '$2\\,v_{\\text{esc},T}$ ($\\approx 22{,}4\\,\\text{km/s}$)', res: 'Como $v_{\\text{esc}} \\propto \\sqrt{M/R}$, multiplicar $M$ por $4$ multiplica $v_{\\text{esc}}$ por $\\sqrt{4} = 2$.' },
      { id: 'm5b14', nivel: 'intermediario', q: 'Um satélite sofre um leve arrasto na alta atmosfera e perde energia mecânica total ($E$ fica mais negativo). O raio orbital $r$ e a velocidade $v$ aumentam ou diminuem?', gab: '$r$ diminui e $v$ aumenta', res: 'Como $E = -GMm/(2r)$, um $E$ mais negativo implica menor $r$. E como $v = \\sqrt{GM/r}$, menor $r$ implica maior velocidade (<em>paradoxo do arrasto orbital</em>!).' },
      { id: 'm5b15', nivel: 'intermediario', q: 'Calcule a velocidade de escape em Marte sabendo que $g_M = 3{,}72\\,\\text{m/s}^2$ e $R_M = 3.390\\,\\text{km}$.', gab: '$\\approx 5{,}02\\,\\text{km/s}$', res: '$v_{\\text{esc}} = \\sqrt{2\\times 3{,}72\\times 3{,}39\\times 10^6} \\approx 5.022\\,\\text{m/s} \\approx 5{,}02\\,\\text{km/s}$.' },
      { id: 'm5b16', nivel: 'intermediario', q: 'Qual é a energia mínima (de ligação) necessária para libertar para o infinito um satélite de massa $m$ em órbita circular de raio $r$?', gab: '$W = +\\dfrac{GMm}{2r}$', res: 'Como $E_i = -\\dfrac{GMm}{2r}$ e $E_f = 0$, temos $W = E_f - E_i = +\\dfrac{GMm}{2r} = K$.' },
      { id: 'm5b17', nivel: 'intermediario', q: 'Em uma órbita elíptica de semieixo maior $a$, a velocidade no periélio é maior ou menor que no afélio? E a energia mecânica total $E$ muda?', gab: '$v_p &gt; v_a$ • $E$ permanece constante', res: 'No periélio $U$ é mais negativo (mais fundo no poço), logo $K$ é máximo; porém $E = K + U = -GMm/(2a)$ é constante em toda a órbita.' },

      // 4 DESAFIADORES
      { id: 'm5b18', nivel: 'desafiador', q: 'Um corpo é abandonado do repouso em $r = 3R_T$ (sem atmosfera). Qual será sua velocidade ao atingir a superfície da Terra em função de $v_{\\text{esc}}$?', gab: '$v = \\sqrt{\\dfrac{2}{3}}\\,v_{\\text{esc}} \\approx 9{,}13\\,\\text{km/s}$', res: '$-\\frac{GMm}{3R_T} = \\frac{1}{2}mv^2 - \\frac{GMm}{R_T} \\implies \\frac{1}{2}mv^2 = \\frac{2}{3}\\frac{GMm}{R_T} \\implies v = \\sqrt{\\frac{2}{3}\\cdot\\frac{2GM}{R_T}} = \\sqrt{\\frac{2}{3}}\\,v_{\\text{esc}}$.' },
      { id: 'm5b19', nivel: 'desafiador', q: 'Uma sonda em órbita circular de raio $r$ dispara seus foguetes instantaneamente para aumentar sua velocidade de $v_{\\text{orb}}$ para $v_0 = \\sqrt{3}\\,v_{\\text{orb}}$. Qual será sua velocidade residual $v_\\infty$ no infinito?', gab: '$v_\\infty = v_{\\text{orb}}$', res: 'Energia após o disparo: $E = \\frac{1}{2}m(3v_{\\text{orb}}^2) - \\frac{GMm}{r}$. Como $v_{\\text{orb}}^2 = GM/r$: $E = \\frac{3}{2}mv_{\\text{orb}}^2 - mv_{\\text{orb}}^2 = \\frac{1}{2}mv_{\\text{orb}}^2 = \\frac{1}{2}mv_\\infty^2 \\implies v_\\infty = v_{\\text{orb}}$.' },
      { id: 'm5b20', nivel: 'desafiador', q: 'Mostre a velocidade de escape na superfície de um planeta esférico homogêneo de raio $R$ e densidade média $\\rho$.', gab: '$v_{\\text{esc}} = R\\sqrt{\\dfrac{8\\pi G\\rho}{3}}$', res: 'Substituindo $M = \\frac{4}{3}\\pi R^3 \\rho$ em $v_{\\text{esc}} = \\sqrt{\\frac{2GM}{R}}$: $v_{\\text{esc}} = \\sqrt{\\frac{8}{3}\\pi G\\rho R^2} = R\\sqrt{\\frac{8\\pi G\\rho}{3}}$.' },
      { id: 'm5b21', nivel: 'desafiador', q: 'Calcule o erro percentual ao usar a fórmula aproximada $mgh$ em vez da fórmula exata $\\Delta U = GMm\\left(\\frac{1}{R} - \\frac{1}{R+h}\\right)$ para elevar uma carga a $h = 0{,}25\\,R_T$ ($\\approx 1.593\\,\\text{km}$).', gab: '$+25\\%$ (superestimação)', res: 'Razão: $\\dfrac{mgh}{\\Delta U} = \\dfrac{R+h}{R} = 1 + \\dfrac{h}{R} = 1{,}25$. Logo $mgh$ superestima a energia real necessária em exatamente $25\\%$!' }
    ]
  };
})();
