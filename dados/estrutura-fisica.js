/* =========================================================================
   CFIS II — Central de Física II • Estrutura Curricular (M0–M11)
   Cobertura integral dos dois livros-base:
     • MACETI, H. Física Aplicada à Engenharia II (BAE165), FHO/CEMAD, 2024/2025
     • SAGGIORO, B. Z. Física Geral II, FHO/CEMAD, 2019
   Disciplina (provisório): Fundamentos de Fenômenos de Transportes (FFT)
   Prof. Dr. Pedro Ivo Brasil

   Perfis disponíveis no menu lateral (☰ Índice → Modo):
     • 'completo'  → Grade integral 2027 (U1–U4, M0–M11, 100% visível)
     • 'fft-2026'  → Grade FFT 2026 (sequência do plano de ensino 2026)
     • 'teorica'   → Foco conceitual e matemático (sem destaque de bancada)
   ========================================================================= */
(function () {
  'use strict';

  var PERFIL_PADRAO = 'completo';

  var UNIDADES_BASE = [
    {
      id: 'u1',
      numero: 1,
      titulo: 'Trabalho, Potência & Energia',
      descricao: 'Revisão-ponte de Física I, trabalho de forças constantes e variáveis, experimento de Joule, potência, energia mecânica e sistemas dissipativos.',
      visivel: true,
      liberado: true,
      modulos: [
        {
          id: 'm0',
          codigo: 'M0',
          titulo: 'Revisão de Física I & Formulário-Ponte',
          resumo: 'Cinemática escalar, gráficos v×t, queda livre, Leis de Newton, atrito, plano inclinado, MCU e unidades do SI aplicados à Física II.',
          arquivo: 'modulos/m0-revisao.html',
          status: 'pronto',
          visivel: true,
          liberado: true,
          laboratorioAtivo: true,
          labResumo: 'Diagnóstico Interativo F = ma & Gráficos v×t',
          presetLab: 'mruv',
          ods: ['ODS 4', 'ODS 9'],
          tbl: ''
        },
        {
          id: 'm1',
          codigo: 'M1',
          titulo: 'Trabalho de uma Força & Potência',
          resumo: 'Trabalho motor, resistente e nulo, força constante e variável (área F×d), experimento de Joule, potência mecânica, rendimento, kWh, cv e hp.',
          arquivo: 'modulos/m1-trabalho-potencia.html',
          status: 'pronto',
          visivel: true,
          liberado: true,
          laboratorioAtivo: true,
          labResumo: 'Simulador W = F·d·cosθ & Área F×d',
          presetLab: 'trabalho-const',
          ods: ['ODS 7', 'ODS 9', 'ODS 12'],
          tbl: ''
        },
        {
          id: 'm2',
          codigo: 'M2',
          titulo: 'Energia Cinética, Peso, Elástica & Transformações',
          resumo: 'Teorema da Energia Cinética (TEC), trabalho da força peso e da força elástica (Hooke), formas de energia e transformações energéticas.',
          arquivo: 'modulos/m2-energia-tec.html',
          status: 'pronto',
          visivel: true,
          liberado: true,
          laboratorioAtivo: true,
          labResumo: 'Balanço TEC & Mola (F×x)',
          presetLab: 'hooke',
          ods: ['ODS 7', 'ODS 9'],
          tbl: ''
        },
        {
          id: 'm3',
          codigo: 'M3',
          titulo: 'Sistemas Conservativos, Dissipativos & Crise Energética',
          resumo: 'Conservação da energia mecânica, forças conservativas e dissipativas (atrito/arrasto), perdas térmicas, crise energética e projetos sustentáveis.',
          arquivo: 'modulos/m3-conservacao-energia.html',
          status: 'pronto',
          visivel: true,
          liberado: true,
          laboratorioAtivo: true,
          labResumo: 'Pista de Conservação com Atrito',
          presetLab: '',
          ods: ['ODS 7', 'ODS 9', 'ODS 13'],
          tbl: ''
        }
      ]
    },
    {
      id: 'u2',
      numero: 2,
      titulo: 'Gravitação Universal',
      descricao: 'Leis de Kepler, gravitação newtoniana, órbitas circulares, campo gravitacional g(h), energia potencial gravitacional e velocidade de escape.',
      visivel: true,
      liberado: true,
      modulos: [
        {
          id: 'm4',
          codigo: 'M4',
          titulo: 'Leis de Kepler, Gravitação Universal & Órbitas',
          resumo: 'Órbitas elípticas, lei das áreas, lei harmônica, gravitação de Newton, variação de g com a altitude, velocidade orbital e período de translação.',
          arquivo: 'modulos/m4-gravitacao-kepler.html',
          status: 'pronto',
          visivel: true,
          liberado: true,
          laboratorioAtivo: true,
          labResumo: 'Simulador de Órbitas & Kepler',
          presetLab: '',
          ods: ['ODS 4', 'ODS 9'],
          tbl: ''
        },
        {
          id: 'm5',
          codigo: 'M5',
          titulo: 'Energia Potencial Gravitacional & Velocidade de Escape',
          resumo: 'Campo gravitacional conservativo, energia potencial orbital U = −GMm/r, energia total de satélites e cálculo da velocidade de escape.',
          arquivo: 'modulos/m5-energia-escape.html',
          status: 'pronto',
          visivel: true,
          liberado: true,
          laboratorioAtivo: true,
          labResumo: 'Poço Gravitacional & Escape',
          presetLab: '',
          ods: ['ODS 4', 'ODS 9'],
          tbl: ''
        }
      ]
    },
    {
      id: 'u3',
      numero: 3,
      titulo: 'Mecânica dos Fluidos & Energia Hidráulica',
      descricao: 'Grandezas fundamentais dos fluidos, hidrostática (Stevin, Torricelli, Pascal e Arquimedes), hidrodinâmica (Continuidade e Bernoulli) e usinas de energia.',
      visivel: true,
      liberado: true,
      modulos: [
        {
          id: 'm6',
          codigo: 'M6',
          titulo: 'Propriedades dos Fluidos, Stevin, Torricelli & Pascal',
          resumo: 'Fluidez, massa específica e densidade, unidades de pressão, pressão atmosférica (Torricelli), Teorema de Stevin, vasos comunicantes e prensa hidráulica.',
          arquivo: 'modulos/m6-hidrostatica.html',
          status: 'pronto',
          visivel: true,
          liberado: true,
          laboratorioAtivo: true,
          labResumo: 'Coluna de Stevin & Prensa de Pascal',
          presetLab: 'stevin',
          ods: ['ODS 6', 'ODS 9'],
          tbl: ''
        },
        {
          id: 'm7',
          codigo: 'M7',
          titulo: 'Empuxo & Flutuação (Princípio de Arquimedes)',
          resumo: 'Força de empuxo, peso aparente, fração submersa, estabilidade e condições de flutuação, imersão e afundamento na engenharia naval e industrial.',
          arquivo: 'modulos/m7-empuxo.html',
          status: 'pronto',
          visivel: true,
          liberado: true,
          laboratorioAtivo: true,
          labResumo: 'Tanque de Empuxo & Densidade',
          presetLab: '',
          ods: ['ODS 9', 'ODS 14'],
          tbl: ''
        },
        {
          id: 'm8',
          codigo: 'M8',
          titulo: 'Hidrodinâmica & Usinas de Energia',
          resumo: 'Vazão, Equação da Continuidade, Equação de Bernoulli, Equação de Torricelli e conversão de energia dos fluidos em usinas hidrelétricas e termelétricas.',
          arquivo: 'modulos/m8-hidrodinamica-usinas.html',
          status: 'pronto',
          visivel: true,
          liberado: true,
          laboratorioAtivo: true,
          labResumo: 'Tubo de Venturi / Bernoulli',
          presetLab: '',
          ods: ['ODS 6', 'ODS 7', 'ODS 9'],
          tbl: ''
        }
      ]
    },
    {
      id: 'u4',
      numero: 4,
      titulo: 'Física Térmica & Calorimetria',
      descricao: 'Lei Zero, termometria, propagação de calor, calorimetria (sensível, latente e trocas de calor) e dilatação térmica de sólidos e líquidos.',
      visivel: true,
      liberado: true,
      modulos: [
        {
          id: 'm9',
          codigo: 'M9',
          titulo: 'Termometria, Escalas & Propagação de Calor',
          resumo: 'Temperatura e calor, Lei Zero e equilíbrio térmico, termômetros, escalas Celsius/Fahrenheit/Kelvin e condução, convecção e irradiação.',
          arquivo: 'modulos/m9-termometria-calor.html',
          status: 'pronto',
          visivel: true,
          liberado: true,
          laboratorioAtivo: true,
          labResumo: 'Conversor de Escalas & Fluxo Térmico',
          presetLab: '',
          ods: ['ODS 7', 'ODS 13'],
          tbl: ''
        },
        {
          id: 'm10',
          codigo: 'M10',
          titulo: 'Calorimetria & Trocas de Calor',
          resumo: 'Capacidade térmica, calor específico, calor sensível e latente, curvas de aquecimento, calorímetros e balanço térmico em sistemas isolados.',
          arquivo: 'modulos/m10-calorimetria.html',
          status: 'pronto',
          visivel: true,
          liberado: true,
          laboratorioAtivo: true,
          labResumo: 'Curva de Aquecimento & Misturas',
          presetLab: 'calorimetria',
          ods: ['ODS 7', 'ODS 12'],
          tbl: ''
        },
        {
          id: 'm11',
          codigo: 'M11',
          titulo: 'Dilatação Térmica de Sólidos e Líquidos',
          resumo: 'Dilatação linear, superficial e volumétrica, lâminas bimetálicas, folgas estruturais, dilatação aparente de líquidos e anomalia da água.',
          arquivo: 'modulos/m11-dilatacao.html',
          status: 'pronto',
          visivel: true,
          liberado: true,
          laboratorioAtivo: true,
          labResumo: 'Dilatômetro & Lâmina Bimetálica',
          presetLab: 'dilatacao',
          ods: ['ODS 9', 'ODS 11'],
          tbl: ''
        }
      ]
    }
  ];

  var PERFIS = {
    'completo': {
      nome: 'CFIS II — Grade Completa (2027)',
      ano: '2027',
      descricao: '100% dos temas dos livros Física Aplicada à Engenharia II (Maceti) e Física Geral II (Saggioro): U1–U4, M0–M11.',
      ordemUnidades: null
    },
    'fft-2026': {
      nome: 'FFT — Grade 2026 (Plano de Ensino 2026)',
      ano: '2026',
      descricao: 'Trilha exata do cronograma de 2026 (Trabalho, Energia, Hidrostática, Termometria e Calorimetria), sem Gravitação e Hidrodinâmica.',
      ordemUnidades: [
        {
          id: 'fft26-u1',
          numero: 1,
          titulo: 'Trabalho, Energia & Sistemas',
          descricao: 'Revisão, Trabalho e Potência, formas e transformações de energia, sistemas conservativos e não conservativos.',
          visivel: true,
          liberado: true,
          modulos: ['m0', 'm1', 'm2', 'm3']
        },
        {
          id: 'fft26-u2',
          numero: 2,
          titulo: 'Hidrostática',
          descricao: 'Grandezas fundamentais dos fluidos, Stevin, Torricelli, Pascal e Arquimedes.',
          visivel: true,
          liberado: true,
          modulos: ['m6', 'm7']
        },
        {
          id: 'fft26-u3',
          numero: 3,
          titulo: 'Termometria & Calorimetria',
          descricao: 'Escalas termométricas, calor, equilíbrio térmico e mudanças de estado.',
          visivel: true,
          liberado: true,
          modulos: ['m9', 'm10']
        }
      ]
    },
    'teorica': {
      nome: 'Física II — Foco Conceitual',
      ano: '2027',
      descricao: 'Todos os módulos M0–M11 sem destaque de roteiros de bancada experimental.',
      ocultarLabResumo: true,
      ordemUnidades: null
    }
  };

  var REVISAO_POR_MODULO = {
    m0: {
      sintese: [
        '<strong>Ponte Física I:</strong> $\\vec{F}_R = m\\vec{a}$, $\\;P = mg$, $\\;\\rho = m/V$ ($\\text{kg/m}^3$), MRUV ($v^2=v_0^2+2a\\Delta s$).',
        '<strong>Vetores & plano inclinado:</strong> $P_x = mg\\sin\\theta$, $\\;N = mg\\cos\\theta$, $\\;f_c = \\mu_c N$.'
      ],
      resgate: [
        '<strong>Conversões SI:</strong> $\\text{km/h} \\xrightarrow{\\div 3{,}6} \\text{m/s}$; $\\;1\\,\\text{m}^3 = 1.000\\,\\text{L}$; $\\;1\\,\\text{g/cm}^3 = 1.000\\,\\text{kg/m}^3$.',
        '<strong>Água pura:</strong> $\\rho \\approx 1.000\\,\\text{kg/m}^3$ e $g \\approx 9{,}81\\,\\text{m/s}^2$ (ou $10$ quando indicado).'
      ]
    },
    m1: {
      sintese: [
        '<strong>Trabalho:</strong> $W = Fd\\cos\\theta$ ($\\text{J}$); força variável: $W = \\int F(x)\\,dx$ (área sob $F\\text{–}d$).',
        '<strong>Potência & rendimento:</strong> $P = \\frac{W}{\\Delta t} = Fv$ ($\\text{W}$); $\\;\\eta = \\frac{P_{\\text{útil}}}{P_{\\text{total}}}$.'
      ],
      resgate: [
        '<strong>Conversões:</strong> $1\\,\\text{kWh} = 3{,}6\\times 10^6\\,\\text{J}$; $\\;1\\,\\text{cv} \\approx 735{,}5\\,\\text{W}$; $\\;1\\,\\text{hp} \\approx 745{,}7\\,\\text{W}$.',
        '<strong>Força perpendicular ($\\theta=90^\\circ$):</strong> trabalho sempre nulo ($W = 0$).'
      ]
    },
    m2: {
      sintese: [
        '<strong>Energias:</strong> $K = \\frac{1}{2}mv^2$, $\\;U_g = mgh$, $\\;E_{\\text{el}} = \\frac{1}{2}kx^2$ (todas em $\\text{J}$).',
        '<strong>TEC:</strong> $W_{\\text{res}} = \\Delta K = K_f - K_i$. Peso: $W_P = -\\Delta U_g = mg(h_i - h_f)$.'
      ],
      resgate: [
        '<strong>Escala quadrática:</strong> dobrar $v$ ou $x$ <em>quadruplica</em> $K$ ou $E_{\\text{el}}$.',
        '<strong>Trajeto fechado:</strong> trabalho de força conservativa (peso, mola) é sempre zero.'
      ]
    },
    m3: {
      sintese: [
        '<strong>Conservativo ($W_{\\text{nc}}=0$):</strong> $E_m = K + U = \\text{cte}$ ($mgh = \\frac{1}{2}mv^2 \\implies v=\\sqrt{2gh}$).',
        '<strong>Dissipativo:</strong> $E_{m,f} = E_{m,i} + W_{\\text{at}} = E_{m,i} - |f_c d|$. Looping: $h_{\\min} = \\frac{5}{2}R$.'
      ],
      resgate: [
        '<strong>Rendimento real:</strong> motor elétrico $\\approx 85\\%\\text{–}90\\%$; combustão interna $\\approx 25\\%\\text{–}35\\%$.',
        '<strong>Independência de massa:</strong> sem atrito, $v = \\sqrt{2gh}$ independe da massa do corpo.'
      ]
    },
    m4: {
      sintese: [
        '<strong>Gravitação Universal:</strong> $F = G\\frac{Mm}{r^2}$, $\\;g(r) = \\frac{GM}{r^2}$, $\\;v_{\\text{orb}} = \\sqrt{\\frac{GM}{r}}$.',
        '<strong>Leis de Kepler:</strong> (1ª) elipse, Sol no foco; (2ª) áreas iguais em tempos iguais ($v_p r_p = v_a r_a$); (3ª) $\\frac{T^2}{r^3} = \\frac{4\\pi^2}{GM}$.'
      ],
      resgate: [
        '<strong>Lei do inverso do quadrado:</strong> dobrar $r$ reduz $F$ e $g$ para $1/4$; triplicar reduz para $1/9$.',
        '<strong>Satélite geoestacionário:</strong> órbita equatorial com $T \\approx 24\\,\\text{h}$ ($23\\text{ h }56\\text{ min}$).'
      ]
    },
    m5: {
      sintese: [
        '<strong>Potencial geral:</strong> $U(r) = -\\frac{GMm}{r}$ ($U(\\infty)=0$). Órbita circular: $K = -\\frac{U}{2}$ e $E = -\\frac{GMm}{2r}$.',
        '<strong>Velocidade de escape:</strong> $v_{\\text{esc}} = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2}\\,v_{\\text{orb}}$ (Terra: $\\approx 11{,}2\\,\\text{km/s}$).'
      ],
      resgate: [
        '<strong>Classificação pela energia $E$:</strong> $E<0$ ligada (elíptica/circular); $E=0$ parabólica; $E>0$ hiperbólica.',
        '<strong>Independe de $m$:</strong> a massa da nave não altera $v_{\\text{esc}}$ nem $v_{\\text{orb}}$.'
      ]
    },
    m6: {
      sintese: [
        '<strong>Pressão & Stevin:</strong> $p = \\frac{F}{A}$ ($\\text{Pa}=\\text{N/m}^2$); $\\;p = p_0 + \\rho gh$ ($p_{\\text{abs}} = p_{\\text{atm}} + p_{\\text{man}}$).',
        '<strong>Pascal (prensa hidráulica):</strong> $\\frac{F_1}{A_1} = \\frac{F_2}{A_2}$ e $A_1 d_1 = A_2 d_2$ (conserva volume e trabalho).'
      ],
      resgate: [
        '<strong>Conversões:</strong> $1\\,\\text{atm} \\approx 101{,}3\\,\\text{kPa} = 760\\,\\text{mmHg}$; $\\;1\\,\\text{bar} = 100\\,\\text{kPa}$.',
        '<strong>Atenção ao raio:</strong> $A_2/A_1 = (r_2/r_1)^2$ — dobrar o diâmetro quadruplica a força!'
      ]
    },
    m7: {
      sintese: [
        '<strong>Arquimedes:</strong> $E = \\rho_f V_{\\text{sub}} g$ ($\\text{N}$, vertical p/ cima). Peso aparente: $P_{\\text{ap}} = P - E$.',
        '<strong>Flutuação ($E=P$):</strong> $\\frac{V_{\\text{sub}}}{V_{\\text{total}}} = \\frac{\\rho_c}{\\rho_f}$ (se $\\rho_c < \\rho_f$ flutua; $\\rho_c > \\rho_f$ afunda).'
      ],
      resgate: [
        '<strong>Erro clássico:</strong> usar $\\rho_c$ em vez de $\\rho_f$ na fórmula do empuxo!',
        '<strong>Gelo derretendo no copo:</strong> o nível de água permanece igual (mesmo volume deslocado).'
      ]
    },
    m8: {
      sintese: [
        '<strong>Continuidade:</strong> $Q = Av = \\text{cte}$ ($\\text{m}^3/\\text{s}$) $\\implies A_1v_1 = A_2v_2$.',
        '<strong>Bernoulli & Torricelli:</strong> $p + \\frac{1}{2}\\rho v^2 + \\rho gh = \\text{cte}$; furo livre: $v = \\sqrt{2gh}$ (alcance máx. em $h=H/2$).',
        '<strong>Potência hidrelétrica:</strong> $P = \\eta\\rho g Q H$ ($\\text{W}$).'
      ],
      resgate: [
        '<strong>Tubo horizontal (Venturi):</strong> seção mais estreita $\\implies v$ maior e $p$ <em>menor</em>!',
        '<strong>Unidades:</strong> $1\\,\\text{m}^3/\\text{s} = 1.000\\,\\text{L/s}$. Converta sempre $D$ e $v$ para SI.'
      ]
    },
    m9: {
      sintese: [
        '<strong>Escalas termométricas:</strong> $\\frac{T_C}{5} = \\frac{T_F-32}{9} = \\frac{T_K-273{,}15}{5}$; variações: $\\Delta T_K = \\Delta T_C = \\frac{\\Delta T_F}{1{,}8}$.',
        '<strong>Condução (Fourier):</strong> $\\Phi = \\frac{kA\\Delta T}{e}$ ($\\text{W}$); resistência térmica $R_t = \\frac{e}{kA}$ ($\\text{K/W}$).'
      ],
      resgate: [
        '<strong>Propagação de calor:</strong> só a <em>irradiação</em> atravessa o vácuo; condução e convecção exigem meio material.',
        '<strong>Stefan-Boltzmann:</strong> $P \\propto T^4$ (com $T$ obrigatoriamente em Kelvin!).'
      ]
    },
    m10: {
      sintese: [
        '<strong>Calor sensível & latente:</strong> $Q = mc\\Delta T = C\\Delta T$ e $Q = mL$ (trocas isoladas: $\\sum Q_i = 0$).',
        '<strong>Água ($1\\,\\text{atm}$):</strong> $c = 1\\,\\text{cal/(g}\\cdot^\\circ\\text{C)} = 4.184\\,\\text{J/(kg}\\cdot\\text{K)}$; $L_f = 80\\,\\text{cal/g}$; $L_v = 540\\,\\text{cal/g}$.'
      ],
      resgate: [
        '<strong>Curva $T\\times Q$:</strong> rampas inclinadas = calor sensível; patamares horizontais = mudança de fase ($T$ constante).',
        '<strong>Conversão:</strong> $1\\,\\text{cal} \\approx 4{,}184\\,\\text{J}$ ($1\\,\\text{kcal} \\approx 4{,}184\\,\\text{kJ}$).'
      ]
    },
    m11: {
      sintese: [
        '<strong>Dilatação de sólidos:</strong> $\\Delta L = L_0\\alpha\\Delta T$; $\\;\\Delta A = A_0\\beta\\Delta T$ ($\\beta=2\\alpha$); $\\;\\Delta V = V_0\\gamma\\Delta T$ ($\\gamma=3\\alpha$).',
        '<strong>Líquidos (aparente):</strong> $\\gamma_{\\text{real}} = \\gamma_{\\text{ap}} + \\gamma_{\\text{recip}}$ e $\\Delta V_{\\text{ap}} = V_0\\gamma_{\\text{ap}}\\Delta T$.'
      ],
      resgate: [
        '<strong>Chapa com furo:</strong> ao aquecer, o furo <em>aumenta</em> (expande como o próprio material); ao resfriar, diminui.',
        '<strong>Água anômala ($0\\text{–}4\\,\\text{°C}$):</strong> contrai ao aquecer; densidade máxima em $\\approx 4\\,\\text{°C}$.'
      ]
    }
  };

  function clonarModulo(m, opcoes) {
    var copy = {};
    for (var k in m) {
      if (Object.prototype.hasOwnProperty.call(m, k)) {
        copy[k] = Array.isArray(m[k]) ? m[k].slice() : m[k];
      }
    }
    if (opcoes && opcoes.ocultarLabResumo) {
      copy.labResumo = '';
    }
    return copy;
  }

  var CHAVE_PERFIL = 'cfis2_perfil_ativo_v1';

  function resolverPerfilAtivo() {
    try {
      var params = new URLSearchParams(window.location.search || '');
      var viaUrl = params.get('perfil');
      if (viaUrl && PERFIS[viaUrl]) return viaUrl;
    } catch (_) { /* ambiente sem URLSearchParams */ }
    try {
      var salvo = window.localStorage.getItem(CHAVE_PERFIL);
      if (salvo && PERFIS[salvo]) return salvo;
    } catch (_) { /* ambiente sem localStorage */ }
    return PERFIS[PERFIL_PADRAO] ? PERFIL_PADRAO : 'completo';
  }

  function montarUnidades(perfilKey) {
    var perfil = PERFIS[perfilKey] || PERFIS['completo'];
    if (!perfil.ordemUnidades) {
      return UNIDADES_BASE.map(function (u) {
        return {
          id: u.id,
          numero: u.numero,
          titulo: u.titulo,
          descricao: u.descricao,
          visivel: u.visivel,
          liberado: u.liberado,
          modulos: u.modulos.map(function (m) { return clonarModulo(m, perfil); })
        };
      });
    }

    var mapaModulos = {};
    UNIDADES_BASE.forEach(function (u) {
      u.modulos.forEach(function (m) { mapaModulos[m.id] = m; });
    });

    return perfil.ordemUnidades.map(function (u) {
      return {
        id: u.id,
        numero: u.numero,
        titulo: u.titulo,
        descricao: u.descricao,
        visivel: u.visivel,
        liberado: u.liberado,
        modulos: u.modulos
          .map(function (id) { return mapaModulos[id]; })
          .filter(Boolean)
          .map(function (m) { return clonarModulo(m, perfil); })
      };
    });
  }

  var perfilAtivo = resolverPerfilAtivo();
  var infoPerfil = PERFIS[perfilAtivo];

  window.CFIS_ESTRUTURA = {
    disciplina: infoPerfil.nome,
    ano: infoPerfil.ano,
    perfilAtivo: perfilAtivo,
    exibirOdsNaInterface: false,
    perfis: PERFIS,
    revisaoPorModulo: REVISAO_POR_MODULO,
    unidadesBase: UNIDADES_BASE,
    unidades: montarUnidades(perfilAtivo)
  };
})();
