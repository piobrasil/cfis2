/* =========================================================================
   CFIS II — Saiba Mais • Módulo M1: Trabalho de uma Força & Potência
   Guia expandido com Ponte Matemática, deduções passo a passo e SVGs autorais
   Baseado em MACETI (BAE165, Aula 1) e SAGGIORO (Física Geral II, Cap. 2)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.CFIS_SAIBA_MAIS = window.CFIS_SAIBA_MAIS || {};

  window.CFIS_SAIBA_MAIS.m1 = {
    codigo: 'M1',
    unidade: 'Unidade 1',
    titulo: 'Trabalho de uma Força & Potência',
    subtitulo: 'Entenda como a força transfere energia ao longo de um deslocamento — da projeção vetorial F·d·cosθ até áreas sob curvas, experimento de Joule, potência, rendimento e unidades industriais (kWh, cv e hp).',
    arquivoModulo: 'modulos/m1-trabalho-potencia.html',

    topicos: [
      {
        id: 't1',
        kicker: 'Tópico 1 de 5 • Conceito Central',
        tituloCurto: 'Trabalho de Força Constante',
        titulo: 'Trabalho (W): Transferência de Energia & Projeção F·d·cosθ',
        resumoExpandido:
          'Na Física, <strong>trabalho mecânico</strong> é a medida escalar da energia transferida por uma força ao longo de um deslocamento. Para força constante: $W = \\vec{F}\\cdot\\vec{d} = F\\cdot d\\cdot\\cos\\theta$, medido no SI em <strong>joules</strong> ($1\\,\\text{J} = 1\\,\\text{N}\\cdot\\text{m}$).',
        introducao:
          '<p>No cotidiano, segurar um peso imóvel cansa e parece “trabalho”. Na Física, se não há deslocamento ($d = 0$), a força não transfere energia mecânica ao corpo — logo $W = 0$.</p>' +
          '<p>A grande elegância dessa grandeza é que, embora nasça de dois vetores ($\\vec{F}$ e $\\vec{d}$), o trabalho é <strong>escalar</strong>: com várias forças atuando, basta somar algebricamente $W_R = \\sum W_i$.</p>',
        ponteMatematica: [
          '<strong>Produto escalar:</strong> $\\vec{F}\\cdot\\vec{d} = |\\vec{F}|\\,|\\vec{d}|\\,\\cos\\theta$ extrai apenas a projeção tangencial $F_t = F\\cos\\theta$ paralela ao deslocamento.',
          '<strong>Sinais do cosseno:</strong> $0^\\circ \\le \\theta < 90^\\circ \\implies \\cos\\theta > 0$ (motor); $\\theta = 90^\\circ \\implies 0$ (nulo); $90^\\circ < \\theta \\le 180^\\circ \\implies \\cos\\theta < 0$ (resistente).'
        ],
        svg:
          '<svg viewBox="0 0 660 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Projeção vetorial F cos theta ao longo do deslocamento">' +
            '<rect x="6" y="6" width="648" height="203" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<rect x="40" y="152" width="580" height="12" rx="4" fill="#E2E8F0"/>' +
            '<line x1="40" y1="152" x2="620" y2="152" stroke="#334155" stroke-width="2.2"/>' +
            '<rect x="96" y="102" width="84" height="50" rx="7" fill="none" stroke="#94A3B8" stroke-width="1.6" stroke-dasharray="5,4"/>' +
            '<rect x="290" y="102" width="84" height="50" rx="7" fill="#EEF2F9" stroke="#243E6E" stroke-width="2.6"/>' +
            '<text x="332" y="131" text-anchor="middle" font-size="13" font-weight="800" fill="#243E6E">m</text>' +
            '<line x1="374" y1="127" x2="532" y2="54" stroke="#243E6E" stroke-width="3.4"/><polygon points="540,50 526,51 532,62" fill="#243E6E"/><text x="554" y="54" font-size="13" font-weight="800" fill="#243E6E">F</text>' +
            '<line x1="532" y1="54" x2="532" y2="127" stroke="#94A3B8" stroke-width="1.6" stroke-dasharray="4,3"/>' +
            '<line x1="374" y1="127" x2="524" y2="127" stroke="#15803D" stroke-width="3.2"/><polygon points="532,127 520,121 520,133" fill="#15803D"/><text x="454" y="144" text-anchor="middle" font-size="12" font-weight="800" fill="#15803D">Ft = F · cos θ</text>' +
            '<line x1="374" y1="127" x2="374" y2="62" stroke="#D97706" stroke-width="2.4"/><polygon points="374,54 368,66 380,66" fill="#D97706"/><text x="358" y="64" text-anchor="end" font-size="11.5" font-weight="800" fill="#B45309">Fy</text>' +
            '<path d="M416,127 A42,42 0 0,0 411,109" fill="none" stroke="#D97706" stroke-width="2.2"/><text x="428" y="116" font-size="12" font-weight="800" fill="#D97706">θ</text>' +
            '<line x1="96" y1="182" x2="366" y2="182" stroke="#243E6E" stroke-width="2.4"/><polygon points="374,182 362,176 362,188" fill="#243E6E"/><text x="235" y="198" text-anchor="middle" font-size="12" font-weight="800" fill="#243E6E">deslocamento d</text>' +
          '</svg>',
        legendaSvg: 'Apenas Ft = F·cosθ atua ao longo do deslocamento; Fy não realiza trabalho horizontal, mas alivia a força normal.',
        deducao: {
          titulo: 'Por que W = F·d·cosθ (e não F·d·senθ)?',
          condicao: 'Força constante em módulo e direção sobre trajetória retilínea.',
          passos: [
            { titulo: 'Projetar F no eixo do movimento', eq: 'F_t = F\\cos\\theta,\\qquad F_y = F\\sin\\theta', explicacao: 'A componente perpendicular $F_y$ não produz nem se opõe ao deslocamento horizontal.' },
            { titulo: 'Multiplicar a força tangencial pelo deslocamento', eq: 'W = F_t \\cdot d = (F\\cos\\theta)\\cdot d = F\\,d\\,\\cos\\theta', explicacao: 'Unidade: $\\text{N}\\cdot\\text{m} = \\text{J}$ (joule).' }
          ]
        },
        simbolos: [
          { simbolo: '$W$ (ou $\\tau$)', nome: 'Trabalho mecânico', detalhe: 'Escalar • unidade: $\\text{J}$ (joule)' },
          { simbolo: '$F$', nome: 'Módulo da força', detalhe: 'Unidade: $\\text{N}$ (newton)' },
          { simbolo: '$d$', nome: 'Deslocamento', detalhe: 'Unidade: $\\text{m}$ (metro)' },
          { simbolo: '$\\theta$', nome: 'Ângulo entre $\\vec{F}$ e $\\vec{d}$', detalhe: 'Em graus ou radianos' }
        ],
        historia:
          'O matemático francês <strong>Gaspard-Gustave Coriolis</strong> (1792–1843) introduziu o termo <em>trabalho mecânico</em> na década de 1830 para o produto força × distância — quase dois séculos após Galileu (1638) observar em <em>Discursos</em> que esferas soltas da mesma altura atingem o mesmo grau de velocidade em planos de inclinações diferentes.',
        errosComuns: [
          'Medir $\\theta$ em relação à vertical em vez de medir entre $\\vec{F}$ e $\\vec{d}$.',
          'Esquecer de converter $d$ de $\\text{cm}$ para $\\text{m}$ antes de multiplicar por $\\text{N}$.'
        ]
      },
      {
        id: 't2',
        kicker: 'Tópico 2 de 5 • Sinais & Casos Especiais',
        tituloCurto: 'Casos Especiais & Normal',
        titulo: 'Motor, Resistente, Nulo & o Paradoxo da Força Normal',
        resumoExpandido:
          'Há três situações clássicas em que $W_R = 0$: (1) <strong>repouso</strong> ($d = 0$); (2) <strong>MRU</strong> ($F_R = 0$); e (3) <strong>MCU</strong> ($\\theta = 90^\\circ$ entre $\\vec{F}_{cp}$ e $\\vec{v}$). E atenção: a <strong>força normal realiza trabalho</strong> sempre que houver deslocamento perpendicular ao piso, como em um elevador!',
        svg:
          '<svg viewBox="0 0 660 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparação entre trabalho da normal em piso horizontal e em elevador">' +
            '<rect x="6" y="6" width="648" height="198" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<rect x="28" y="28" width="286" height="154" rx="10" fill="#FFFBEB" stroke="#FDE68A" stroke-width="1.8"/>' +
            '<text x="171" y="52" text-anchor="middle" font-size="12" font-weight="800" fill="#B45309">Piso Horizontal (WN = 0)</text>' +
            '<line x1="60" y1="142" x2="282" y2="142" stroke="#334155" stroke-width="2.2"/>' +
            '<rect x="136" y="102" width="70" height="40" rx="6" fill="#FFFFFF" stroke="#243E6E" stroke-width="2"/>' +
            '<line x1="171" y1="102" x2="171" y2="68" stroke="#243E6E" stroke-width="2.8"/><polygon points="171,62 165,72 177,72" fill="#243E6E"/><text x="186" y="72" font-size="11.5" font-weight="800" fill="#243E6E">N</text>' +
            '<line x1="136" y1="162" x2="246" y2="162" stroke="#15803D" stroke-width="2.6"/><polygon points="252,162 242,156 242,168" fill="#15803D"/><text x="196" y="177" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803D">d ⊥ N → cos 90° = 0</text>' +
            '<rect x="346" y="28" width="286" height="154" rx="10" fill="#F0FDF4" stroke="#BBF7D0" stroke-width="1.8"/>' +
            '<text x="489" y="52" text-anchor="middle" font-size="12" font-weight="800" fill="#15803D">Elevador Subindo (WN = +N·h)</text>' +
            '<rect x="436" y="68" width="106" height="84" rx="8" fill="#FFFFFF" stroke="#243E6E" stroke-width="2.2"/>' +
            '<rect x="466" y="114" width="46" height="38" rx="5" fill="#EEF2F9" stroke="#243E6E" stroke-width="1.8"/>' +
            '<line x1="489" y1="114" x2="489" y2="82" stroke="#243E6E" stroke-width="2.8"/><polygon points="489,76 483,86 495,86" fill="#243E6E"/><text x="504" y="88" font-size="11.5" font-weight="800" fill="#243E6E">N</text>' +
            '<line x1="566" y1="142" x2="566" y2="80" stroke="#15803D" stroke-width="2.8"/><polygon points="566,74 560,84 572,84" fill="#15803D"/><text x="582" y="112" font-size="11.5" font-weight="800" fill="#15803D">h</text>' +
            '<text x="489" y="174" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803D">d ∥ N → cos 0° = +1</text>' +
          '</svg>',
        legendaSvg: 'O ângulo θ é sempre medido entre a força e o deslocamento real — nunca por regra decorada!',
        deducao: {
          titulo: 'Como usar W_R = 0 em MRU para calcular o atrito',
          condicao: 'Veículo em velocidade constante ($a = 0$) sob ação do motor e de forças resistivas.',
          passos: [
            { titulo: 'Aplicar W_R = Σ Wᵢ = 0', eq: 'W_{\\text{motor}} + W_{\\text{atrito}} = 0', explicacao: 'Em MRU a resultante é nula, portanto a soma dos trabalhos é zero.' },
            { titulo: 'Isolar o trabalho resistivo', eq: 'W_{\\text{atrito}} = -W_{\\text{motor}}', explicacao: 'Toda energia entregue pelo motor em MRU serve exatamente para vencer atrito e arrasto aerodinâmico.' }
          ]
        },
        aplicacoes: [
          { titulo: 'Diagnóstico de Arrasto Veicular', texto: 'Conhecendo a potência em cruzeiro e a velocidade, engenheiros determinam diretamente a força resistiva total.' },
          { titulo: 'Órbitas Circulares', texto: 'Satélites em MCU mantêm energia cinética constante porque a gravidade atua sempre a $90^\\circ$ da velocidade.' }
        ],
        errosComuns: [
          'Memorizar “a força normal nunca realiza trabalho” — em elevadores subindo ela realiza $+N\\cdot h$!',
          'Confundir $W_{\\text{resultante}} = 0$ com ausência total de forças.'
        ]
      },
      {
        id: 't3',
        kicker: 'Tópico 3 de 5 • Análise Gráfica',
        tituloCurto: 'Força Variável & Área F×d',
        titulo: 'Trabalho de Força Variável & Integral Acumulada W(x)',
        resumoExpandido:
          'Quando a força muda de módulo ao longo do deslocamento (molas, freios variáveis, colisões), calculamos a <strong>área algébrica</strong> sob o gráfico $F \\times d$ — que no Cálculo equivale à integral $W = \\int_{x_1}^{x_2} F(x)\\,dx$.',
        svg:
          '<svg viewBox="0 0 660 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparação entre área trapezoidal e mola ideal de Hooke">' +
            '<rect x="6" y="6" width="648" height="203" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<line x1="56" y1="148" x2="310" y2="148" stroke="#334155" stroke-width="2"/><line x1="56" y1="30" x2="56" y2="188" stroke="#334155" stroke-width="2"/>' +
            '<polygon points="56,148 112,68 202,68 242,148" fill="rgba(21,128,61,0.22)" stroke="#15803D" stroke-width="1.4"/>' +
            '<polygon points="242,148 280,180 302,148" fill="rgba(185,28,28,0.22)" stroke="#B91C1C" stroke-width="1.4"/>' +
            '<polyline points="56,148 112,68 202,68 242,148 280,180 302,148" fill="none" stroke="#243E6E" stroke-width="3"/>' +
            '<text x="156" y="114" text-anchor="middle" font-size="12" font-weight="800" fill="#15803D">+W</text>' +
            '<text x="276" y="164" text-anchor="middle" font-size="10.5" font-weight="800" fill="#B91C1C">−W</text>' +
            '<text x="180" y="34" text-anchor="middle" font-size="11.5" font-weight="800" fill="#243E6E">Perfil Genérico F(x)</text>' +
            '<line x1="382" y1="164" x2="626" y2="164" stroke="#334155" stroke-width="2"/><line x1="382" y1="30" x2="382" y2="174" stroke="#334155" stroke-width="2"/>' +
            '<polygon points="382,164 596,58 596,164" fill="rgba(36,62,110,0.16)" stroke="#243E6E" stroke-width="1.5"/>' +
            '<line x1="382" y1="164" x2="596" y2="58" stroke="#243E6E" stroke-width="3.2"/>' +
            '<text x="530" y="132" text-anchor="middle" font-size="13" font-weight="800" fill="#243E6E">W = ½ k x²</text>' +
            '<text x="504" y="34" text-anchor="middle" font-size="11.5" font-weight="800" fill="#243E6E">Mola Ideal (F = kx)</text>' +
            '<text x="614" y="178" font-size="10.5" font-weight="800" fill="#334155">x</text><text x="372" y="36" text-anchor="end" font-size="10.5" font-weight="800" fill="#334155">F</text>' +
          '</svg>',
        legendaSvg: 'Esquerda: regiões abaixo do eixo subtraem trabalho. Direita: a mola ideal gera área triangular exata ½kx².',
        deducao: {
          titulo: 'Dedução do trabalho da força elástica (Lei de Hooke)',
          condicao: 'Mola linear ($F(x) = kx$) deformada de $x = 0$ até $x$.',
          passos: [
            { titulo: 'Traçar o gráfico F × x', eq: 'F(0) = 0,\\qquad F(x) = kx', explicacao: 'É uma reta saindo da origem formando um triângulo retângulo.' },
            { titulo: 'Calcular a área do triângulo', eq: 'W = \\frac{\\text{base} \\times \\text{altura}}{2} = \\frac{x \\cdot (kx)}{2} = \\frac{kx^2}{2}', explicacao: 'Em M2, essa mesma expressão torna-se a Energia Potencial Elástica!' }
          ]
        },
        aplicacoes: [
          { titulo: 'Para-choques & Suspensão', texto: 'Materiais elásticos e molas absorvem energia cinética ao longo de uma deformação controlada, reduzindo picos de força.' },
          { titulo: 'Curvas de Impacto', texto: 'Em testes de colisão, a área sob $F \\times x$ mede exatamente a energia dissipada pela estrutura.' }
        ],
        errosComuns: [
          'Esquecer de subtrair regiões <strong>abaixo</strong> do eixo $x$ (trabalho resistente).',
          'Aplicar $W = F_{\\max} \\cdot x$ em molas esquecendo o fator $\\tfrac{1}{2}$ da área do triângulo.'
        ]
      },
      {
        id: 't4',
        kicker: 'Tópico 4 de 5 • História da Física',
        tituloCurto: 'Experimento de Joule',
        titulo: 'James Prescott Joule: da Cervejaria à Equivalência Calor–Trabalho',
        resumoExpandido:
          'Em meados do século XIX, <strong>James Prescott Joule</strong> provou com um aparelho de pás rotativas acionadas pela queda de pesos que o trabalho mecânico se converte quantitativamente em energia térmica: $1\\,\\text{cal} = 4{,}184\\,\\text{J}$.',
        svg:
          '<svg viewBox="0 0 660 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema didático consistente do experimento das pás de Joule">' +
            '<rect x="6" y="6" width="648" height="208" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<line x1="126" y1="22" x2="534" y2="22" stroke="#CBD5E1" stroke-width="2"/>' +
            '<line x1="152" y1="22" x2="152" y2="48" stroke="#64748B" stroke-width="2"/>' +
            '<line x1="508" y1="22" x2="508" y2="48" stroke="#64748B" stroke-width="2"/>' +
            '<rect x="234" y="76" width="192" height="106" rx="10" fill="#E0F2FE" stroke="#243E6E" stroke-width="2.4"/>' +
            '<rect x="237" y="88" width="186" height="91" rx="8" fill="#BAE6FD"/>' +
            '<rect x="228" y="72" width="204" height="9" rx="3" fill="#334155"/>' +
            '<rect x="318" y="34" width="24" height="18" rx="3" fill="#D97706" stroke="#92400E" stroke-width="1.8"/>' +
            '<line x1="152" y1="35" x2="318" y2="35" stroke="#475569" stroke-width="2.2"/>' +
            '<line x1="342" y1="35" x2="508" y2="35" stroke="#475569" stroke-width="2.2"/>' +
            '<circle cx="152" cy="48" r="13" fill="#EEF2F9" stroke="#243E6E" stroke-width="2.2"/><circle cx="152" cy="48" r="3" fill="#243E6E"/>' +
            '<circle cx="508" cy="48" r="13" fill="#EEF2F9" stroke="#243E6E" stroke-width="2.2"/><circle cx="508" cy="48" r="3" fill="#243E6E"/>' +
            '<line x1="330" y1="30" x2="330" y2="170" stroke="#334155" stroke-width="3.6"/>' +
            '<line x1="274" y1="112" x2="386" y2="112" stroke="#243E6E" stroke-width="4.5" stroke-linecap="round"/>' +
            '<line x1="274" y1="146" x2="386" y2="146" stroke="#243E6E" stroke-width="4.5" stroke-linecap="round"/>' +
            '<line x1="139" y1="48" x2="139" y2="132" stroke="#475569" stroke-width="2.2"/>' +
            '<rect x="118" y="132" width="42" height="36" rx="5" fill="#D97706" stroke="#92400E" stroke-width="2"/><text x="139" y="154" text-anchor="middle" font-size="12" font-weight="800" fill="#FFFFFF">m</text>' +
            '<line x1="521" y1="48" x2="521" y2="132" stroke="#475569" stroke-width="2.2"/>' +
            '<rect x="500" y="132" width="42" height="36" rx="5" fill="#D97706" stroke="#92400E" stroke-width="2"/><text x="521" y="154" text-anchor="middle" font-size="12" font-weight="800" fill="#FFFFFF">m</text>' +
            '<line x1="96" y1="76" x2="114" y2="76" stroke="#15803D" stroke-width="1.5" stroke-dasharray="3,2"/><line x1="96" y1="132" x2="114" y2="132" stroke="#15803D" stroke-width="1.5" stroke-dasharray="3,2"/><line x1="100" y1="76" x2="100" y2="132" stroke="#15803D" stroke-width="2.4"/><text x="84" y="108" text-anchor="middle" font-size="12.5" font-weight="800" fill="#15803D">h</text>' +
            '<rect x="394" y="42" width="12" height="88" rx="6" fill="#FFFFFF" stroke="#334155" stroke-width="1.6"/>' +
            '<rect x="397" y="66" width="6" height="60" rx="3" fill="#B91C1C"/><circle cx="400" cy="130" r="8" fill="#B91C1C"/><text x="418" y="96" font-size="11" font-weight="800" fill="#B91C1C">+ΔT</text>' +
            '<text x="330" y="202" text-anchor="middle" font-size="12" font-weight="800" fill="#243E6E">W = 2mgh  →  Q = m<tspan dy="2.4" font-size="74%">água</tspan><tspan dy="-2.4"> · c · ΔT   •   1 cal = 4,184 J</tspan></text>' +
          '</svg>',
        legendaSvg: 'A precisão do experimento permitia detectar variações mínimas de temperatura causadas pelo atrito das pás na água.',
        deducao: {
          titulo: 'Balanço energético simplificado do experimento de Joule',
          condicao: 'Recipiente termicamente isolado e atrito desprezível nas polias.',
          passos: [
            { titulo: 'Trabalho gravitacional das duas massas', eq: 'W = 2 \\cdot (mg) \\cdot h', explicacao: 'Ao descer uma altura $h$, os pesos transferem energia às pás.' },
            { titulo: 'Comparar com o aquecimento da água', eq: 'W = 2mgh \\iff Q = m_{\\text{água}}\\,c\\,\\Delta T', explicacao: 'A razão medida entre $W$ (em joules) e $Q$ (em calorias) deu aproximadamente $4{,}184\\,\\text{J/cal}$.' }
          ]
        },
        historia:
          'Filho de uma família dona da Cervejaria Salford (Inglaterra) e aluno de <strong>John Dalton</strong>, Joule buscava compreender motores a vapor e elétricos com precisão extraordinária (chegando a ler $1/200\\,\\text{°F}$). Seus estudos fundaram a 1ª Lei da Termodinâmica e a unidade SI de energia.',
        aplicacoes: [
          { titulo: 'Misturadores & Bombas', texto: 'Parte da potência mecânica dissipada por viscosidade vira aquecimento direto do fluido.' },
          { titulo: 'Efeito Joule', texto: 'Chuveiros elétricos, estufas e aquecedores convertem trabalho elétrico diretamente em calor.' }
        ],
        errosComuns: [
          'Esquecer de converter $\\text{kcal}$ para $\\text{cal}$ (fator $10^3$) antes de multiplicar por $4{,}184\\,\\text{J}$.'
        ]
      },
      {
        id: 't5',
        kicker: 'Tópico 5 de 5 • Taxa de Energia',
        tituloCurto: 'Potência, Rendimento & cv/hp',
        titulo: 'Potência (P), Rendimento (η), kWh, cv e hp',
        resumoExpandido:
          'Potência mede a rapidez da transferência de energia: $P = \\dfrac{W}{\\Delta t} = \\dfrac{\\Delta E}{\\Delta t} = F\\cdot v_m$ ($1\\,\\text{W} = 1\\,\\text{J/s}$). O rendimento real é $\\eta = \\dfrac{P_{\\text{útil}}}{P_{\\text{total}}}$. Unidades práticas: $1\\,\\text{cv} = 735{,}5\\,\\text{W}$, $1\\,\\text{hp} = 745{,}7\\,\\text{W}$ e $1\\,\\text{kWh} = 3{,}6\\times 10^6\\,\\text{J}$.',
        svg:
          '<svg viewBox="0 0 660 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagrama de fluxo de potência e comparador cv vs hp">' +
            '<rect x="6" y="6" width="648" height="193" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<rect x="190" y="54" width="160" height="90" rx="12" fill="#EEF2F9" stroke="#243E6E" stroke-width="2.6"/>' +
            '<text x="270" y="96" text-anchor="middle" font-size="13" font-weight="800" fill="#243E6E">MOTOR / BOMBA</text>' +
            '<text x="270" y="116" text-anchor="middle" font-size="11" fill="#475569">η = P<tspan dy="2.4" font-size="74%">útil</tspan><tspan dy="-2.4"> / P</tspan><tspan dy="2.4" font-size="74%">total</tspan></text>' +
            '<line x1="42" y1="98" x2="180" y2="98" stroke="#243E6E" stroke-width="6"/><polygon points="188,98 174,89 174,107" fill="#243E6E"/><text x="112" y="80" text-anchor="middle" font-size="12" font-weight="800" fill="#243E6E">P total (100%)</text>' +
            '<line x1="352" y1="84" x2="462" y2="84" stroke="#15803D" stroke-width="5.5"/><polygon points="470,84 456,75 456,93" fill="#15803D"/><text x="410" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="#15803D">P útil</text>' +
            '<line x1="270" y1="144" x2="270" y2="178" stroke="#B91C1C" stroke-width="4.5"/><polygon points="270,186 263,174 277,174" fill="#B91C1C"/><text x="348" y="172" text-anchor="middle" font-size="11.5" font-weight="800" fill="#B91C1C">Perdas (calor/atrito)</text>' +
            '<rect x="490" y="34" width="144" height="134" rx="10" fill="#FFFBEB" stroke="#FDE68A"/>' +
            '<text x="562" y="58" text-anchor="middle" font-size="11.5" font-weight="800" fill="#B45309">Conversões</text>' +
            '<text x="562" y="84" text-anchor="middle" font-size="11" fill="#334155">1 cv = 735,5 W</text>' +
            '<text x="562" y="108" text-anchor="middle" font-size="11" fill="#334155">1 hp = 745,7 W</text>' +
            '<text x="562" y="134" text-anchor="middle" font-size="10.8" font-weight="800" fill="#B45309">1 kWh = 3,6 MJ</text>' +
          '</svg>',
        legendaSvg: 'Potência total consumida sempre se divide em potência útil entregue e perdas térmicas/mecânicas.',
        deducao: {
          titulo: 'Dedução de P = F·v_m e equivalência 1 kWh = 3,6×10⁶ J',
          condicao: 'Força constante paralela ao deslocamento; potência constante no intervalo.',
          passos: [
            { titulo: 'Potência em função da velocidade', eq: 'P = \\frac{W}{\\Delta t} = \\frac{F\\cdot d}{\\Delta t} = F\\cdot\\left(\\frac{d}{\\Delta t}\\right) = F\\cdot v_m', explicacao: 'Excelente para analisar carros, elevadores e bombas em regime estacionário.' },
            { titulo: 'kWh como unidade de energia', eq: '1\\,\\text{kWh} = 1.000\\,\\text{W} \\times 3.600\\,\\text{s} = 3{,}6 \\times 10^6\\,\\text{J}', explicacao: 'A conta de luz cobra <em>energia</em> consumida, não potência instantânea.' }
          ]
        },
        historia:
          '<strong>James Watt</strong> (1736–1819) criou o termo <em>horsepower</em> (hp) comparando suas máquinas a vapor com cavalos retirando carvão de minas ($33.000\\,\\text{lb}\\cdot\\text{ft/min} \\approx 745{,}7\\,\\text{W}$). Já o <em>cavalo-vapor</em> (cv) métrico nasceu na Europa continental ($75\\,\\text{kgf}\\cdot\\text{m/s} \\approx 735{,}5\\,\\text{W}$).',
        aplicacoes: [
          { titulo: 'Seleção de Bombas & Motores', texto: 'Comparar potência nominal (hp/cv) junto ao rendimento ($\\eta$) reduz drasticamente a conta de energia industrial.' }
        ],
        errosComuns: [
          'Confundir a letra $W$ de <strong>trabalho</strong> (grandeza) com $\\text{W}$ de <strong>watt</strong> (unidade).',
          'Achar que <strong>kWh</strong> é unidade de potência — é unidade de <strong>energia</strong>!'
        ]
      }
    ],
    paraIrAlem: {
      "titulo": "Para ir Além — Integral de Linha, Rendimento em Cascata & Motores",
      "subtitulo": "Como calcular trabalho ao longo de caminhos curvos e entender por que o rendimento real nunca é 100%.",
      "ondeQuebra": {
        "resumo": "A fórmula $W = F\\,d\\cos\\theta$ vale apenas para força constante e deslocamento reto. Para forças variáveis em trajetórias curvas no espaço, o trabalho vira uma <strong>integral de linha</strong>:",
        "eq": "$$W_{A\\to B} = \\int_A^B \\vec{F}(\\vec{r}) \\cdot d\\vec{r} \\qquad \\eta_{\\text{global}} = \\eta_1 \\cdot \\eta_2 \\cdots \\eta_k$$",
        "pontos": [
          "<strong>Dependência do caminho:</strong> se o trabalho depender da rota escolhida, a força é não conservativa (ex.: atrito) — o produto escalar importa em cada pedacinho $d\\vec{r}$.",
          "<strong>Rendimento em cadeia:</strong> três estágios de $80\\%$ não dão $80\\%$ — dão $0{,}8^3 = 51{,}2\\%$! Quase metade vira calor.",
          "<strong>Potência instantânea vs. média:</strong> em arranques, motores e sistemas elétricos suportam picos bem maiores que a potência nominal contínua."
        ]
      },
      "conexoes": [
        {
          "disciplina": "Cálculo Vetorial (Cálculo III)",
          "texto": "Integrais de linha, campos conservativos, gradiente ($\\vec{F} = -\\nabla U$) e Teorema de Green/Stokes."
        },
        {
          "disciplina": "Termodinâmica",
          "texto": "O rendimento de máquinas térmicas é limitado fundamentalmente pelo Ciclo de Carnot — nem sem atrito chegaria a 100%!"
        },
        {
          "disciplina": "Conversão Eletromecânica",
          "texto": "Curvas de eficiência (mapas de rendimento) de motores elétricos, inversores e carros híbridos."
        }
      ],
      "desafio": {
        "titulo": "Onde sumiram os outros 70% da gasolina?",
        "enunciado": "Um motor a combustão típico tem eficiência térmica de $30\\%$ e o conjunto câmbio + diferencial + pneus desperdiça mais $15\\%$ do que sai do eixo. <strong>Qual é o rendimento global até as rodas</strong> — e por que um pequeno ganho no motor vale mais em combustível do que reduzir $10\\,\\mathrm{kg}$ no porta-malas?",
        "criterios": [
          "Calcular o produto $\\eta_{\\text{global}} = 0{,}30 \\times 0{,}85 = 25{,}5\\%$ (e explicar para onde vão os outros $74{,}5\\%$!).",
          "Analisar o efeito multiplicativo: cada $1\\,\\mathrm{J}$ poupado na roda economiza quase $4\\,\\mathrm{J}$ de combustível no tanque.",
          "Conectar com frenagem regenerativa e por que o motor elétrico (85–92%) transforma a equação energética."
        ],
        "promptGuru": "Estou no desafio aberto 'Para ir Além' de Trabalho e Potência (M1 - CFIS II): analisar o rendimento em cascata de um carro a combustão (30% térmico, 85% transmissão) e comparar com alternativas elétricas. Me conduza com perguntas socráticas!"
      },
      "leiturasEProjetos": [
        {
          "tipo": "Leitura",
          "titulo": "Halliday Vol. 1 — Cap. 7 (Energia Cinética e Trabalho)",
          "texto": "Seção de trabalho de força variável em 1D e 3D com exemplos gráficos claros."
        },
        {
          "tipo": "Leitura",
          "titulo": "MacKay — Sustainable Energy without the Hot Air",
          "texto": "Livro gratuito clássico que ensina a estimar energia e potência em escala real com números honestos."
        },
        {
          "tipo": "Projeto",
          "titulo": "Auditoria energética doméstica",
          "texto": "Estime a potência média (kWh/mês) de 3 aparelhos da sua casa e compare com a conta de luz real."
        }
      ]
    },


    referencias: [
      { autor: 'MACETI, H.', obra: 'Física Aplicada à Engenharia II (BAE165). 1. ed. Araras: FHO/CEMAD, 2024/2025.', onde: 'Aula 1 — Trabalho e potência: quando o tempo importa, mas a trajetória não! (p. 7–25).' },
      { autor: 'SAGGIORO, B. Z.', obra: 'Física Geral II. 1. ed. Araras: FHO/CEMAD, 2019.', onde: 'Capítulo 2 — Trabalho de uma força (p. 12–22).' },
      { autor: 'FEYNMAN, R. P.', obra: 'Lições de Física. Vol. 1.', onde: 'Capítulos 4, 13 e 14 (Conservação de Energia, Trabalho e Energia Potencial).' },
      { autor: 'HALLIDAY, D.; RESNICK, R.; WALKER, J.', obra: 'Fundamentos de Física: Mecânica. Vol. 1. LTC.', onde: 'Capítulo 7 — Energia Cinética e Trabalho.' }
    ]
  };
})();
