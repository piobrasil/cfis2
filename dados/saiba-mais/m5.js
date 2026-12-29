/* =========================================================================
   CFIS II — Saiba Mais • Módulo M5: Energia Potencial Gravitacional & Escape
   Guia expandido com Ponte Matemática, deduções passo a passo e SVGs autorais
   Baseado em SAGGIORO (Física Geral II, Cap. 5)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.CFIS_SAIBA_MAIS = window.CFIS_SAIBA_MAIS || {};

  window.CFIS_SAIBA_MAIS.m5 = {
    codigo: 'M5',
    unidade: 'Unidade 2',
    titulo: 'Energia Potencial Gravitacional & Velocidade de Escape',
    subtitulo: 'Do poço de potencial U(r) = −GMm/r à ponte com mgh, energia mecânica de satélites, estados ligados vs. livres e o cálculo exato da velocidade de escape planetária.',
    arquivoModulo: 'modulos/m5-energia-escape.html',

    topicos: [
      {
        id: 't1',
        kicker: 'Tópico 1 de 4 • Campo Conservativo',
        tituloCurto: 'Potencial U = −GMm/r',
        titulo: 'Energia Potencial Gravitacional Geral & Referência no Infinito',
        resumoExpandido:
          'A força gravitacional é <strong>conservativa</strong>: seu trabalho entre dois pontos depende apenas das distâncias radial inicial e final. Adotando a convenção universal $U(\\infty) = 0$, obtemos a energia potencial gravitacional geral $U(r) = -\\dfrac{GMm}{r}$ — sempre negativa porque a gravidade forma um <strong>poço de potencial atrativo</strong>.',
        introducao:
          '<p>Quando um foguete se afasta de um planeta, a força gravitacional deixa de ser constante (ela cai com $1/r^2$). Portanto, não podemos mais usar a fórmula local $U = mgh$ para altitudes astronômicas.</p>' +
          '<p>O sinal negativo em $U(r) = -GMm/r$ costuma surpreender no início, mas faz total sentido físico: significa que é preciso <em>fornecer</em> energia para retirar um corpo da vizinhança de um planeta e levá-lo até o infinito ($U = 0$).</p>',
        ponteMatematica: [
          '<strong>Por que $U$ aumenta ao subir?</strong> Se $U$ passa de $-60\\,\\text{MJ/kg}$ para $-30\\,\\text{MJ/kg}$, a variação é $\\Delta U = (-30) - (-60) = +30\\,\\text{MJ/kg} > 0$!',
          '<strong>Relação força–potencial:</strong> $F(r) = -\\dfrac{dU}{dr} = -\\dfrac{d}{dr}\\left(-\\dfrac{GMm}{r}\\right) = -\\dfrac{GMm}{r^2}$ (força radial para dentro, atrativa).'
        ],
        svg:
          '<svg viewBox="0 0 660 226" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gráfico do poço de potencial gravitacional U(r) = -GMm/r">' +
            '<rect x="6" y="6" width="648" height="214" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<!-- Eixo r (nível U = 0) -->' +
            '<line x1="76" y1="68" x2="612" y2="68" stroke="#334155" stroke-width="2.2"/>' +
            '<text x="616" y="68" font-size="11" font-weight="800" fill="#334155" dominant-baseline="middle">r</text>' +
            '<text x="66" y="68" text-anchor="end" font-size="10.5" font-weight="800" fill="#334155" dominant-baseline="middle">0</text>' +
            '<!-- Eixo U -->' +
            '<line x1="76" y1="24" x2="76" y2="196" stroke="#334155" stroke-width="2.2"/>' +
            '<text x="66" y="34" text-anchor="end" font-size="11" font-weight="800" fill="#334155">U(r)</text>' +
            '<!-- Linha do infinito -->' +
            '<text x="518" y="54" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803D">Referência: U(∞) = 0</text>' +
            '<!-- Região proibida r < R -->' +
            '<rect x="76" y="28" width="90" height="166" fill="rgba(148,163,184,0.18)"/>' +
            '<text x="121" y="138" text-anchor="middle" font-size="9.5" font-weight="700" fill="#64748B">Interior</text>' +
            '<text x="121" y="152" text-anchor="middle" font-size="9.5" font-weight="700" fill="#64748B">r &lt; R</text>' +
            '<!-- Curva U(r) = -k/r para r >= R (x=166 é R, U(R) em y=184 => dy=116) -->' +
            '<path d="M 166 184 Q 214 134 256 126 Q 346 102 456 91 Q 530 84 604 80" fill="none" stroke="#243E6E" stroke-width="3.4"/>' +
            '<text x="412" y="128" font-size="12" font-weight="800" fill="#243E6E">U(r) = −GMm / r</text>' +
            '<!-- Pontos R, 2R, 3R -->' +
            '<line x1="166" y1="68" x2="166" y2="184" stroke="#D97706" stroke-width="1.6" stroke-dasharray="4,3"/>' +
            '<circle cx="166" cy="184" r="5" fill="#B91C1C"/>' +
            '<text x="166" y="201" text-anchor="middle" font-size="10" font-weight="800" fill="#334155">R</text>' +
            '<text x="190" y="191" font-size="9.5" font-weight="800" fill="#B91C1C">U₀ = −GMm/R</text>' +
            '<circle cx="256" cy="126" r="4.5" fill="#D97706"/>' +
            '<text x="256" y="56" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">2R</text>' +
            '<text x="272" y="140" font-size="9.5" font-weight="800" fill="#B45309">U₀/2</text>' +
            '<circle cx="346" cy="107" r="4.5" fill="#15803D"/>' +
            '<text x="346" y="56" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">3R</text>' +
            '<text x="362" y="119" font-size="9.5" font-weight="800" fill="#15803D">U₀/3</text>' +
            '<!-- Seta de subida -->' +
            '<line x1="138" y1="176" x2="138" y2="82" stroke="#15803D" stroke-width="2.4"/><polygon points="138,76 132,86 144,86" fill="#15803D"/>' +
            '<text x="108" y="102" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803D">+ΔU</text>' +
          '</svg>',
        legendaSvg: 'A curva U(r) = −GMm/r forma um poço gravitacional: sair de R para 2R já consome metade de toda a energia necessária para escapar ao infinito!',
        deducao: {
          titulo: 'Dedução de U(r) pela integral do trabalho gravitacional',
          condicao: 'Deslocamento radial de $r_1$ até $r_2$ em um campo esférico central.',
          passos: [
            { titulo: 'Calcular o trabalho da força gravitacional', eq: 'W_g = \\int_{r_1}^{r_2} \\left(-\\frac{GMm}{r^2}\\right)dr = GMm\\left(\\frac{1}{r_2} - \\frac{1}{r_1}\\right)', explicacao: 'A integral de $-1/r^2$ é exatamente $+1/r$.' },
            { titulo: 'Relacionar com a energia potencial (W_g = −ΔU)', eq: 'U(r_2) - U(r_1) = -GMm\\left(\\frac{1}{r_2} - \\frac{1}{r_1}\\right)', explicacao: 'O trabalho realizado pela gravidade independe da forma da trajetória.' },
            { titulo: 'Fixar o zero no infinito (U(∞) = 0)', eq: 'U(r) = -\\frac{GMm}{r}', explicacao: 'Tomando $r_1 \\to \\infty$ e $r_2 = r$, obtemos a fórmula universal do poço gravitacional.' }
          ]
        },
        simbolos: [
          { simbolo: '$U(r)$', nome: 'Energia potencial gravitacional', detalhe: 'Sempre $\\le 0$ • unidade: $\\text{J}$' },
          { simbolo: '$G$', nome: 'Constante gravitacional', detalhe: '$6{,}674\\times 10^{-11}$ SI' },
          { simbolo: '$M, m$', nome: 'Massas do planeta e do corpo', detalhe: 'Unidade: $\\text{kg}$' },
          { simbolo: '$r$', nome: 'Distância centro a centro', detalhe: '$r \\ge R$ • unidade: $\\text{m}$' }
        ],
        historia:
          'Embora Newton tenha formulado a lei da gravitação em 1687, o conceito moderno de <em>energia potencial</em> e <em>poço gravitacional</em> só foi consolidado no século XIX com <strong>Lagrange</strong>, <strong>Gauss</strong> e <strong>Rankine</strong> — permitindo resolver missões espaciais sem integrar forças vetoriais ponto a ponto.',
        errosComuns: [
          'Esquecer o <strong>sinal negativo</strong> em $U(r) = -GMm/r$.',
          'Confundir $F \\propto 1/r^2$ (força) com $U \\propto 1/r$ (energia potencial) — não eleve $r$ ao quadrado em $U$!'
        ]
      },
      {
        id: 't2',
        kicker: 'Tópico 2 de 4 • Aproximação Local',
        tituloCurto: 'Ponte U(r) → mgh',
        titulo: 'A Ponte Matemática: Como U(r) = −GMm/r Vira mgh Perto do Solo',
        resumoExpandido:
          'Em Engenharia Civil e Mecânica cotidiana ($h \\ll R$), a gravidade varia pouquíssimo. A variação exata $\\Delta U = GMm\\left(\\dfrac{1}{R} - \\dfrac{1}{R+h}\\right)$ simplifica-se diretamente para $\\Delta U \\approx <strong>mgh</strong>$, validando toda a Física I como caso limite da Gravitação Universal!',
        introducao:
          '<p>Muitos alunos se perguntam: “se a fórmula verdadeira é $-GMm/r$, a fórmula $mgh$ que aprendi está errada?” Não! Na Física, um modelo mais simples é excelente quando sabemos seu <strong>domínio de validade</strong>.</p>' +
          '<p>Como o raio da Terra mede $6.371\\,\\text{km}$, elevar um prédio de $100\\,\\text{m}$ significa $h/R \\approx 0{,}000016$ — o erro ao usar $mgh$ é menor que dois milésimos por cento!</p>',
        ponteMatematica: [
          '<strong>Erro relativo exato:</strong> $\\dfrac{mgh}{\\Delta U_{\\text{exato}}} = 1 + \\dfrac{h}{R}$. A $h = 64\\,\\text{km}$, $mgh$ já superestima a energia real em $1\\%$.',
          '<strong>Série de Taylor:</strong> $U(R+h) = -\\dfrac{GMm}{R}\\left(1 + \\dfrac{h}{R}\\right)^{-1} \\approx U(R) + \\dfrac{GMm}{R^2}h = U(R) + mgh$.'
        ],
        svg:
          '<svg viewBox="0 0 660 218" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Zoom da curva U(r) perto da superfície R mostrando a reta tangente mgh">' +
            '<rect x="6" y="6" width="648" height="206" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<!-- Painel Esquerdo: Visão Global -->' +
            '<rect x="24" y="24" width="294" height="170" rx="10" fill="#F8FAFC" stroke="#E2E8F0"/>' +
            '<text x="171" y="46" text-anchor="middle" font-size="11.5" font-weight="800" fill="#243E6E">Visão Global (h comparável a R)</text>' +
            '<line x1="60" y1="68" x2="294" y2="68" stroke="#334155" stroke-width="1.8"/>' +
            '<line x1="60" y1="58" x2="60" y2="178" stroke="#334155" stroke-width="1.8"/>' +
            '<path d="M 78 174 Q 112 114 176 92 T 288 76" fill="none" stroke="#243E6E" stroke-width="3"/>' +
            '<line x1="78" y1="174" x2="176" y2="58" stroke="#D97706" stroke-width="2" stroke-dasharray="5,3"/>' +
            '<rect x="68" y="148" width="32" height="34" fill="none" stroke="#15803D" stroke-width="2" rx="4"/>' +
            '<text x="206" y="152" text-anchor="middle" font-size="9.5" font-weight="800" fill="#B45309">mgh superestima</text>' +
            '<text x="206" y="166" text-anchor="middle" font-size="9.5" font-weight="800" fill="#B45309">quando h é grande</text>' +
            '<!-- Seta de zoom -->' +
            '<line x1="322" y1="110" x2="342" y2="110" stroke="#15803D" stroke-width="3"/><polygon points="348,110 338,104 338,116" fill="#15803D"/>' +
            '<!-- Painel Direito: Zoom perto de R -->' +
            '<rect x="352" y="24" width="284" height="170" rx="10" fill="#F0FDF4" stroke="#BBF7D0"/>' +
            '<text x="494" y="46" text-anchor="middle" font-size="11.5" font-weight="800" fill="#15803D">Zoom Local (h ≪ R)</text>' +
            '<line x1="392" y1="168" x2="612" y2="168" stroke="#334155" stroke-width="1.8"/>' +
            '<line x1="392" y1="62" x2="392" y2="168" stroke="#334155" stroke-width="1.8"/>' +
            '<line x1="392" y1="168" x2="588" y2="76" stroke="#D97706" stroke-width="3.2" stroke-dasharray="6,3"/>' +
            '<path d="M 392 168 Q 490 123 588 81" fill="none" stroke="#243E6E" stroke-width="2.8"/>' +
            '<text x="496" y="150" text-anchor="middle" font-size="10.5" font-weight="800" fill="#243E6E">curva ≈ reta tangente!</text>' +
            '<text x="530" y="72" text-anchor="middle" font-size="10" font-weight="800" fill="#B45309">ΔU ≈ m·g₀·h</text>' +
            '<text x="610" y="182" text-anchor="end" font-size="9.5" font-weight="700" fill="#334155">h</text>' +
          '</svg>',
        legendaSvg: 'Aproximando o gráfico de U(r) perto de r = R, a hipérbole confunde-se com sua reta tangente de inclinação mg₀.',
        deducao: {
          titulo: 'Passagem algébrica exata de ΔU para mgh',
          condicao: 'Válida quando $h \\ll R$ (ex.: edifícios, montanhas, aviões comerciais).',
          passos: [
            { titulo: 'Escrever a variação entre R e R+h', eq: '\\Delta U = -\\frac{GMm}{R+h} - \\left(-\\frac{GMm}{R}\\right) = GMm\\left(\\frac{1}{R} - \\frac{1}{R+h}\\right)', explicacao: 'Reduzimos as duas frações ao mesmo denominador.' },
            { titulo: 'Simplificar o numerador', eq: '\\Delta U = GMm\\frac{(R+h) - R}{R(R+h)} = \\frac{GMmh}{R(R+h)}', explicacao: 'O termo $R$ cancela no numerador.' },
            { titulo: 'Aplicar o limite h ≪ R', eq: '\\Delta U \\approx \\left(\\frac{GM}{R^2}\\right)mh = m\\,g_0\\,h', explicacao: 'O erro relativo é exatamente $h/R$ — menor que $0{,}2\\%$ até $10\\,\\text{km}$ de altitude!' }
          ]
        },
        aplicacoes: [
          { titulo: 'Hidrelétricas & Engenharia Civil', texto: 'Quedas d’água de $100\\,\\text{m}$ têm $h/R \\approx 1{,}6\\times 10^{-5}$, tornando $mgh$ exato na prática.' },
          { titulo: 'Lançamento de Foguetes', texto: 'Para altitudes de milhares de km ($h \\sim R$), usar $mgh$ falha gravemente e exige $U = -GMm/r$.' }
        ],
        errosComuns: [
          'Usar $mgh$ para calcular a energia necessária para enviar um satélite a $h = R_T$ — isso superestima o valor real em $100\\%$!'
        ]
      },
      {
        id: 't3',
        kicker: 'Tópico 3 de 4 • Energia Orbital',
        tituloCurto: 'Energia de Satélites',
        titulo: 'Energia Mecânica de Satélites: Estados Ligados, Livres & o Paradoxo do Arrasto',
        resumoExpandido:
          'A energia mecânica total é $E = K + U = \\frac{1}{2}mv^2 - \\frac{GMm}{r}$. Em toda <strong>órbita circular</strong>, obtemos relações extraordinariamente simples: $K = +\\dfrac{GMm}{2r}$, $U = -\\dfrac{GMm}{r}$ e $E = -\\dfrac{GMm}{2r} = -K = \\dfrac{U}{2}$. O sinal de $E$ classifica o destino do corpo!',
        introducao:
          '<p>Quando a energia total é <strong>negativa ($E < 0$)</strong>, a linha horizontal de energia corta a curva $U(r)$ em pontos de retorno — o corpo fica preso em órbita circular ou elíptica.</p>' +
          '<p>Quando $E = 0$, o corpo mal consegue alcançar o infinito (trajetória parabólica limite). Quando $E > 0$, ele escapa em uma hipérbole com velocidade residual $v_\\infty = \\sqrt{2E/m}$.</p>',
        ponteMatematica: [
          '<strong>Teorema do Virial (órbita circular):</strong> $K = -E$ e $U = 2E$. Para escapar da órbita, basta <em>dobrar</em> a energia cinética!',
          '<strong>Energia em órbita elíptica:</strong> $E = -\\dfrac{GMm}{2a}$, onde $a$ é o semieixo maior — independe da excentricidade $e$!'
        ],
        svg:
          '<svg viewBox="0 0 660 226" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Três regimes de energia no poço gravitacional: E<0 ligado, E=0 parabólico e E>0 hiperbólico">' +
            '<rect x="6" y="6" width="648" height="214" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<line x1="78" y1="88" x2="604" y2="88" stroke="#334155" stroke-width="2"/>' +
            '<line x1="78" y1="24" x2="78" y2="196" stroke="#334155" stroke-width="2"/>' +
            '<!-- Curva U(r) -->' +
            '<path d="M 122 192 Q 164 134 228 118 Q 346 98 592 92" fill="none" stroke="#243E6E" stroke-width="3.2"/>' +
            '<!-- E > 0 (hiperbólico) -->' +
            '<line x1="122" y1="48" x2="588" y2="48" stroke="#B91C1C" stroke-width="2.6" stroke-dasharray="7,4"/>' +
            '<text x="580" y="40" text-anchor="end" font-size="11" font-weight="800" fill="#B91C1C">E &gt; 0 • Escape Hiperbólico (livre)</text>' +
            '<!-- E = 0 (parabólico) -->' +
            '<line x1="122" y1="88" x2="588" y2="88" stroke="#D97706" stroke-width="2.6"/>' +
            '<text x="580" y="80" text-anchor="end" font-size="11" font-weight="800" fill="#B45309">E = 0 • Limite Parabólico (v = v<tspan dy="2.4" font-size="74%">esc</tspan><tspan dy="-2.4">)</tspan></text>' +
            '<!-- E < 0 (ligado / elíptico) -->' +
            '<line x1="142" y1="146" x2="430" y2="146" stroke="#15803D" stroke-width="2.6"/>' +
            '<circle cx="148" cy="146" r="4.5" fill="#15803D"/><circle cx="312" cy="110" r="0" fill="none"/>' +
            '<line x1="210" y1="122" x2="210" y2="146" stroke="#15803D" stroke-width="1.5" stroke-dasharray="3,2"/>' +
            '<text x="438" y="150" font-size="11" font-weight="800" fill="#15803D">E &lt; 0 • Órbita Ligada</text>' +
            '<!-- Rótulo do eixo -->' +
            '<text x="66" y="34" text-anchor="end" font-size="10.5" font-weight="800" fill="#334155">E, U</text>' +
            '<text x="606" y="102" text-anchor="end" font-size="10.5" font-weight="800" fill="#334155">r</text>' +
            '<!-- Caixa de resumo -->' +
            '<rect x="190" y="168" width="400" height="32" rx="8" fill="#EEF2F9" stroke="#C2CFE6"/>' +
            '<text x="390" y="188" text-anchor="middle" font-size="11" font-weight="800" fill="#243E6E">Órbita circular: K = +GMm/(2r)  •  U = −GMm/r  •  E = −GMm/(2r)</text>' +
          '</svg>',
        legendaSvg: 'A distância vertical entre a linha horizontal de energia total E e a curva U(r) corresponde exatamente à energia cinética K(r) = E − U(r).',
        deducao: {
          titulo: 'Dedução da energia mecânica total E em órbita circular',
          condicao: 'Satélite em órbita circular de raio $r$ com $v^2 = GM/r$.',
          passos: [
            { titulo: 'Substituir v² na energia cinética', eq: 'K = \\frac{1}{2}mv^2 = \\frac{1}{2}m\\left(\\frac{GM}{r}\\right) = +\\frac{GMm}{2r}', explicacao: 'A energia cinética é sempre positiva.' },
            { titulo: 'Somar com a energia potencial U = −GMm/r', eq: 'E = K + U = \\frac{GMm}{2r} - \\frac{GMm}{r} = -\\frac{GMm}{2r}', explicacao: 'A energia total vale exatamente metade de $U$ e tem o sinal oposto de $K$.' }
          ]
        },
        historia:
          'O <strong>paradoxo do arrasto orbital</strong> desafia a intuição: quando um satélite rasante roça a alta atmosfera, o atrito retira energia mecânica ($E$ cai, ficando mais negativo). Isso faz o satélite cair para um raio $r$ menor — onde sua velocidade orbital $v = \\sqrt{GM/r}$ acaba <em>aumentando</em>!',
        aplicacoes: [
          { titulo: 'Transferência de Hohmann', texto: 'É a manobra de dois impulsos de menor consumo energético para transferir sondas entre órbitas circulares (ex.: Terra→Marte).' }
        ],
        errosComuns: [
          'Dizer que um satélite que perde altitude por atrito fica “mais lento” — em órbita quase circular ele fica <strong>mais rápido</strong>!'
        ]
      },
      {
        id: 't4',
        kicker: 'Tópico 4 de 4 • Velocidade de Escape',
        tituloCurto: 'Velocidade de Escape',
        titulo: 'Velocidade de Escape (v_esc): Do Canhão de Newton às Sondas Espaciais',
        resumoExpandido:
          'A <strong>velocidade de escape</strong> é a rapidez mínima inicial (sem propulsão adicional e sem atrito atmosférico) para que um corpo escape definitivamente da atração de um planeta e chegue ao infinito com $v_\\infty = 0$: $v_{\\text{esc}} = \\sqrt{\\dfrac{2GM}{R}} = \\sqrt{2g_0 R} = \\sqrt{2}\\,v_1$.',
        introducao:
          '<p>No famoso experimento mental do <em>Canhão de Newton</em> (publicado em 1728), uma bala é disparada horizontalmente do topo de uma montanha muito alta. Quanto maior a velocidade inicial $v_0$, mais longe ela cai — até que, em $v_0 = v_1$, a curvatura da queda iguala a curvatura da Terra e ela entra em órbita!</p>' +
          '<p>Aumentando ainda mais a velocidade até $v_0 = \\sqrt{2}\\,v_1 \\approx 11{,}19\\,\\text{km/s}$, a órbita se abre em uma parábola e o projétil nunca mais retorna.</p>',
        ponteMatematica: [
          '<strong>Velocidade residual no infinito:</strong> se $v_0 > v_{\\text{esc}}$, a conservação de energia dá $v_\\infty = \\sqrt{v_0^2 - v_{\\text{esc}}^2}$.',
          '<strong>Fator universal $\\sqrt{2}$:</strong> em qualquer astro esférico, $v_{\\text{esc}} = \\sqrt{2}\\,v_1 \\approx 1{,}414\\,v_1$.',
          '<strong>Independência da direção:</strong> sem atmosfera, a energia escalar garante que $v_{\\text{esc}}$ é a mesma para lançamento vertical ou inclinado (desde que não colida com o planeta).'
        ],
        svg:
          '<svg viewBox="0 0 660 226" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Canhão de Newton mostrando queda suborbital, órbita circular, elipse e escape parabólico">' +
            '<rect x="6" y="6" width="648" height="214" rx="12" fill="#0F172A" stroke="#334155" stroke-width="1.6"/>' +
            '<!-- Planeta centrado em (210,118), R=50 -->' +
            '<circle cx="210" cy="118" r="50" fill="#1D4ED8" stroke="#93C5FD" stroke-width="2"/>' +
            '<text x="210" y="122" text-anchor="middle" font-size="11" font-weight="800" fill="#FFFFFF">Terra</text>' +
            '<!-- Torre no topo (210,68 -> 210,58) -->' +
            '<line x1="210" y1="68" x2="210" y2="56" stroke="#F8FAFC" stroke-width="3"/>' +
            '<circle cx="210" cy="56" r="3.5" fill="#FBBF24"/>' +
            '<!-- Suborbital (cai de volta) -->' +
            '<path d="M 210 56 Q 272 56 260 112" fill="none" stroke="#94A3B8" stroke-width="2.2" stroke-dasharray="4,3"/>' +
            '<!-- Órbita circular (v = v1) -->' +
            '<circle cx="210" cy="118" r="62" fill="none" stroke="#4ADE80" stroke-width="2.4"/>' +
            '<!-- Órbita elíptica (v1 < v < v_esc) -->' +
            '<ellipse cx="210" cy="138" rx="92" ry="82" fill="none" stroke="#FBBF24" stroke-width="2.2" stroke-dasharray="6,3"/>' +
            '<!-- Trajetória de escape (v >= v_esc) -->' +
            '<path d="M 210 56 Q 355 56 410 198" fill="none" stroke="#F87171" stroke-width="3"/>' +
            '<!-- Legenda à direita -->' +
            '<rect x="392" y="28" width="246" height="170" rx="10" fill="rgba(30,41,59,0.92)" stroke="#475569"/>' +
            '<text x="515" y="50" text-anchor="middle" font-size="11.5" font-weight="800" fill="#F8FAFC">Canhão de Newton (Terra)</text>' +
            '<text x="410" y="76" font-size="10.5" font-weight="700" fill="#CBD5E1">— v₀ &lt; 7,9 km/s: cai de volta</text>' +
            '<text x="410" y="102" font-size="10.5" font-weight="700" fill="#86EFAC">— v₀ = 7,9 km/s: órbita circular</text>' +
            '<text x="410" y="128" font-size="10.5" font-weight="700" fill="#FDE68A">— 7,9 &lt; v₀ &lt; 11,2: elipse ligada</text>' +
            '<text x="410" y="154" font-size="10.5" font-weight="800" fill="#FCA5A5">— v₀ ≥ 11,2 km/s: ESCAPE!</text>' +
            '<text x="515" y="182" text-anchor="middle" font-size="10" font-weight="700" fill="#93C5FD">v<tspan dy="2.4" font-size="74%">esc</tspan><tspan dy="-2.4"> = √2 · v₁ = √(2g₀R)</tspan></text>' +
          '</svg>',
        legendaSvg: 'Aumentando a velocidade horizontal de disparo, a trajetória evolui de balística para circular, elíptica e finalmente aberta (parábola/hipérbole).',
        deducao: {
          titulo: 'Dedução da velocidade de escape pela conservação da energia',
          condicao: 'Lançamento a partir do raio $R$ sem atrito atmosférico nem propulsão posterior.',
          passos: [
            { titulo: 'Igualar energia inicial e final no infinito', eq: 'K_i + U_i = K_\\infty + U_\\infty \\implies \\frac{1}{2}mv_{\\text{esc}}^2 - \\frac{GMm}{R} = 0 + 0', explicacao: 'Na velocidade mínima de escape, o corpo chega a $r \\to \\infty$ com velocidade tendendo a zero.' },
            { titulo: 'Cancelar a massa m e isolar v_esc', eq: 'v_{\\text{esc}} = \\sqrt{\\frac{2GM}{R}}', explicacao: 'Independe completamente da massa do foguete ou da sonda.' },
            { titulo: 'Escrever em termos de g₀ = GM/R²', eq: 'v_{\\text{esc}} = \\sqrt{2g_0 R} = \\sqrt{2}\\,v_1', explicacao: 'Para a Terra: $v_{\\text{esc}} \\approx 11{,}19\\,\\text{km/s}$; para a Lua: $2{,}38\\,\\text{km/s}$; para Júpiter: $59{,}5\\,\\text{km/s}$.' }
          ]
        },
        historia:
          'A velocidade de escape também explica por que a <strong>Terra</strong> retém oxigênio e nitrogênio, mas perdeu quase todo o hidrogênio livre: na alta atmosfera, moléculas leves movem-se rápido o suficiente (distribuição de Maxwell–Boltzmann) para alcançar $v_{\\text{esc}}$ e escapar ao espaço!',
        aplicacoes: [
          { titulo: 'Retenção de Atmosferas', texto: 'Planetas massivos como Júpiter ($v_{\\text{esc}} \\approx 60\\,\\text{km/s}$) retêm hidrogênio e hélio facilmente; a Lua ($2{,}4\\,\\text{km/s}$) não retém atmosfera.' },
          { titulo: 'Horizonte de Eventos', texto: 'Igualando $v_{\\text{esc}} = c$, obtemos o Raio de Schwarzschild $R_S = 2GM/c^2$ de um buraco negro.' }
        ],
        errosComuns: [
          'Esquecer o fator $\\mathbf{2}$ dentro da raiz: $\\sqrt{GM/R}$ é velocidade <em>orbital</em>, $\\sqrt{2GM/R}$ é velocidade de <em>escape</em>!',
          'Achar que um foguete com propulsão contínua precisa atingir $11{,}2\\,\\text{km/s}$ perto do solo — essa é a velocidade mínima para um lançamento <em>balístico</em> sem motores ligados.'
        ]
      }
    ],
    paraIrAlem: {
      "titulo": "Para ir Além — Transferência de Hohmann & Efeito Oberth",
      "subtitulo": "Por que ir de uma órbita baixa até Marte não é uma linha reta — e como queimar combustível no ponto mais rápido rende mais.",
      "ondeQuebra": {
        "resumo": "A velocidade de escape $v_e = \\sqrt{2GM/R}$ assume um único empurrão instantâneo no vácuo, sem arrasto nem rotação do planeta. Em missões reais, usamos <strong>queimas graduais e órbitas de transferência</strong>:",
        "eq": "$$\\Delta v = v_{\\text{ex}}\\ln\\!\\left(\\frac{m_0}{m_f}\\right) \\qquad E_{\\text{orb}} = -\\frac{GMm}{2a}$$",
        "pontos": [
          "<strong>Lançar para leste economiza $\\Delta v$:</strong> no equador, a rotação da Terra já entrega $\\sim 465\\,\\mathrm{m/s}$ grátis (por isso Alcântara é tão valiosa!).",
          "<strong>Efeito Oberth:</strong> queimar propelente quando o foguete está <em>mais rápido</em> (perto do periastro) produz muito mais ganho de energia cinética ($\\Delta K \\approx v\\,\\Delta p$)!",
          "<strong>Poço gravitacional e escape:</strong> a equação de Tsiolkovsky cresce em logaritmo — atingir $v_e$ exige descartar estágios vazios para não carregar peso morto."
        ]
      },
      "conexoes": [
        {
          "disciplina": "Astrodinâmica",
          "texto": "Orçamentos de $\\Delta v$, elipses de Hohmann e janelas sinódicas Terra–Marte (a cada ~26 meses)."
        },
        {
          "disciplina": "Termodinâmica & Propulsão",
          "texto": "Impulso específico ($I_{\\text{sp}}$), bocal de Laval (escoamento supersônico) e motores iônicos de altíssimo $I_{\\text{sp}}$."
        },
        {
          "disciplina": "Astronomia & Física Moderna",
          "texto": "Raio de Schwarzschild ($R_s = 2GM/c^2$) — curioso que a fórmula clássica de $v_e = c$ reproduz exatamente o raio do buraco negro!"
        }
      ],
      "desafio": {
        "titulo": "Por que uma sonda que vai a Marte primeiro precisa \"escapar\" da Terra em órbita?",
        "enunciado": "Comparando dois cenários para uma missão interplanetária: (A) acelerar tudo de uma vez e desligar o motor; (B) estacionar em órbita baixa ($200\\,\\mathrm{km}$), esperar a janela certa e ligar o motor no perigeu. <strong>Por que a opção (B) gasta menos combustível</strong> — e qual papel cumpre o efeito Oberth?",
        "criterios": [
          "Explicar a vantagem operacional de corrigir inclinação/janela de lançamento antes de sair do poço terrestre.",
          "Usar $\\Delta K = m(v + \\Delta v)^2/2 - mv^2/2 = mv\\,\\Delta v + m\\Delta v^2/2$ para mostrar o ganho de energia extra proporcional à velocidade $v$ já presente.",
          "Mencionar a redução de perdas gravitacionais (<em>gravity drag</em>) durante a subida vertical inicial."
        ],
        "promptGuru": "Estou no desafio aberto 'Para ir Além' de Energia e Velocidade de Escape (M5 - CFIS II): entender por que queimar combustível em alta velocidade (efeito Oberth) em uma órbita baixa rende mais energia rumo a Marte. Conduza com perguntas socráticas!"
      },
      "leiturasEProjetos": [
        {
          "tipo": "Leitura",
          "titulo": "Bate, Mueller & White — Fundamentals of Astrodynamics",
          "texto": "Clássico acessível de Hohmann, vis-viva e planejamento real de órbitas."
        },
        {
          "tipo": "Leitura",
          "titulo": "Halliday Vol. 2 — Cap. 13",
          "texto": "Energia potencial gravitacional com referência no infinito e demonstração de $v_e$."
        },
        {
          "tipo": "Projeto",
          "titulo": "Orçamento de escape dos planetas",
          "texto": "Monte $v_e$ vs. $\\sqrt{M/R}$ para planetas e luas no Lab de Dados e veja como a atmosfera de cada astro depende de $v_e$ vs. velocidade térmica.",
          "href": "lab-dados.html",
          "linkLabel": "Abrir Lab de Dados →"
        }
      ]
    },


    referencias: [
      { autor: 'SAGGIORO, B. Z.', obra: 'Física Geral II. 1. ed. Araras: FHO/CEMAD, 2019.', onde: 'Capítulo 5 — Gravitação Universal (Energia potencial gravitacional e velocidade de escape).' },
      { autor: 'HALLIDAY, D.; RESNICK, R.; WALKER, J.', obra: 'Fundamentos de Física: Gravitação, Ondas e Termodinâmica. Vol. 2. LTC.', onde: 'Capítulo 13 — Energia Potencial Gravitacional e Órbitas.' },
      { autor: 'NUSSENZVEIG, H. M.', obra: 'Curso de Física Básica: Mecânica. Vol. 1. Blucher.', onde: 'Capítulo 12 — Energia no Campo Gravitacional.' },
      { autor: 'TIPLER, P. A.; MOSCA, G.', obra: 'Física para Cientistas e Engenheiros. Vol. 1. LTC.', onde: 'Capítulo 11 — Gravidade.' }
    ]
  };
})();
