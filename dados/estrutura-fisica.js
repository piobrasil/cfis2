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
        'Base de Física I: $\\vec{F}_R = m\\vec{a}$, $v = \\Delta s / \\Delta t$, MUV ($v = v_0 + at$, $v^2 = v_0^2 + 2a\\Delta s$) e conversão $\\text{km/h} \\div 3{,}6 = \\text{m/s}$.',
        'Forças essenciais: Peso $P = mg$, Normal em rampa $N = mg\\cos\\theta$ e Atrito $f_{at} = \\mu N$.',
        'Conversões SI críticas: $1\\,\\text{m}^2 = 10^4\\,\\text{cm}^2$, $1\\,\\text{m}^3 = 1.000\\,\\text{L}$, $1\\,\\text{g/cm}^3 = 1.000\\,\\text{kg/m}^3$.'
      ],
      resgate: [
        '<strong>Trigonometria rápida:</strong> $\\sin 30^\\circ = \\cos 60^\\circ = 0{,}5$; $\\sin 60^\\circ = \\cos 30^\\circ \\approx 0{,}87$; $\\sin 45^\\circ = \\cos 45^\\circ \\approx 0{,}71$.',
        '<strong>Álgebra &amp; gráficos:</strong> isolar incógnitas em frações e calcular área de triângulo ($\\frac{bh}{2}$) e trapézio ($\\frac{(B+b)h}{2}$).',
        '<strong>Unidades no SI:</strong> massa em $\\text{kg}$, comprimento em $\\text{m}$, tempo em $\\text{s}$ e força em $\\text{N} = \\text{kg}\\cdot\\text{m/s}^2$.'
      ]
    },
    m1: {
      sintese: [
        'Força constante: $W = F\\cdot d\\cdot\\cos\\theta$ ($W > 0$ motor, $W < 0$ resistente, $W = 0$ perpendicular ou sem deslocamento).',
        'Força variável: $W = \\text{Área}(F \\times d)$. Equivalência de Joule: $1\\,\\text{cal} = 4{,}184\\,\\text{J}$.',
        'Potência e rendimento: $P = W/\\Delta t = F\\cdot v_m$ ($1\\,\\text{W} = 1\\,\\text{J/s}$) e $\\eta = P_{\\text{útil}}/P_{\\text{total}}$.'
      ],
      resgate: [
        '<strong>Pré-requisito de M0 (vetores):</strong> decomposição $F_t = F\\cos\\theta$ e $F_y = F\\sin\\theta$; saber quando $\\cos\\theta$ é $+$, $0$ ou $-$.',
        '<strong>Conversões de potência e energia:</strong> $1\\,\\text{cv} \\approx 735{,}5\\,\\text{W}$, $1\\,\\text{hp} \\approx 745{,}7\\,\\text{W}$, $1\\,\\text{kWh} = 3{,}6\\times 10^6\\,\\text{J}$ e $1\\,\\text{cal} = 4{,}184\\,\\text{J}$.',
        '<strong>Área de figuras:</strong> retângulo ($b\\cdot h$), triângulo ($\\tfrac{b\\cdot h}{2}$) e trapézio ($\\tfrac{(B+b)\\cdot h}{2}$).'
      ]
    },
    m2: {
      sintese: [
        'Teorema da Energia Cinética (TEC): $W_R = \\Delta E_c = \\tfrac{1}{2}mv^2 - \\tfrac{1}{2}mv_0^2$.',
        'Peso: $W_P = \\pm mgh$ (independe da trajetória). Elástica: $W_{el} = \\pm \\tfrac{1}{2}kx^2$.'
      ],
      resgate: [
        '<strong>Quadrado da velocidade:</strong> dobrar $v$ multiplica $E_c$ por $4$!'
      ]
    },
    m3: {
      sintese: [
        'Sistema conservativo: $E_{m,i} = E_{m,f}$ ($E_c + E_p = \\text{cte}$).',
        'Sistema dissipativo: $E_{m,f} - E_{m,i} = W_{\\text{dissip}}$ (geralmente $W_{at} < 0$).'
      ],
      resgate: [
        '<strong>Referencial de altura:</strong> defina $h = 0$ no ponto mais baixo para eliminar sinais negativos de $mgh$.'
      ]
    },
    m4: {
      sintese: [
        'Lei da Gravitação Universal: $F = G\\frac{Mm}{r^2}$; campo gravitacional: $g(r) = \\frac{GM}{r^2}$.',
        'Órbita circular: $v = \\sqrt{GM/r}$ e $T^2 = \\frac{4\\pi^2}{GM}r^3$ (3ª Lei de Kepler).'
      ],
      resgate: [
        '<strong>Raio orbital:</strong> use sempre $r = R_{\\text{planeta}} + h$ (medido a partir do <em>centro</em> do astro).'
      ]
    },
    m5: {
      sintese: [
        'Energia potencial gravitacional geral: $U = -\\frac{GMm}{r}$.',
        'Velocidade de escape: $v_{esc} = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2gR}$.'
      ],
      resgate: [
        '<strong>Referência no infinito:</strong> em grandes distâncias, adota-se $U(\\infty) = 0$; por isso $U < 0$ para corpos ligados.'
      ]
    },
    m6: {
      sintese: [
        'Densidade $\\rho = m/V$, pressão $p = F/A$ e Teorema de Stevin: $p = p_0 + \\rho g h$.',
        'Prensa hidráulica (Pascal): $F_1/A_1 = F_2/A_2$. Pressão atmosférica: $1\\,\\text{atm} \\approx 1{,}013\\times 10^5\\,\\text{Pa} = 760\\,\\text{mmHg}$.'
      ],
      resgate: [
        '<strong>Conversão de área e volume:</strong> $1\\,\\text{m}^3 = 10^3\\,\\text{L} = 10^6\\,\\text{cm}^3$ e $1\\,\\text{g/cm}^3 = 1000\\,\\text{kg/m}^3$.'
      ]
    },
    m7: {
      sintese: [
        'Empuxo (Arquimedes): $E = \\rho_{\\text{fluido}}\\,V_{\\text{sub}}\\,g$; peso aparente $P_{ap} = P - E$.',
        'Equilíbrio em flutuação: $\\frac{V_{\\text{sub}}}{V_{\\text{total}}} = \\frac{\\rho_{\\text{corpo}}}{\\rho_{\\text{fluido}}}$.'
      ],
      resgate: [
        '<strong>Volume submerso:</strong> só entra no cálculo a parte do corpo que está efetivamente imersa no fluido.'
      ]
    },
    m8: {
      sintese: [
        'Continuidade: $Q = A_1 v_1 = A_2 v_2$. Bernoulli: $p + \\tfrac{1}{2}\\rho v^2 + \\rho g h = \\text{cte}$.',
        'Torricelli (orifício): $v = \\sqrt{2gh}$. Potência hidráulica: $P = \\eta\\,\\rho g Q H$.'
      ],
      resgate: [
        '<strong>Vazão no SI:</strong> $Q$ em $\\text{m}^3/\\text{s}$ ($1\\,\\text{L/s} = 10^{-3}\\,\\text{m}^3/\\text{s}$).'
      ]
    },
    m9: {
      sintese: [
        'Escalas: $\\frac{T_C}{5} = \\frac{T_F - 32}{9} = \\frac{T_K - 273}{5}$; variações: $\\frac{\\Delta T_C}{5} = \\frac{\\Delta T_F}{9}$ e $\\Delta T_K = \\Delta T_C$.',
        'Lei Zero da Termodinâmica define equilíbrio térmico ($T_A = T_B = T_C$). Propagação: condução, convecção e irradiação.'
      ],
      resgate: [
        '<strong>Não confunda leitura com variação:</strong> $0\\,\\text{°C} = 273\\,\\text{K}$, mas $\\Delta T = 10\\,\\text{°C}$ equivale a $\\Delta T = 10\\,\\text{K}$!'
      ]
    },
    m10: {
      sintese: [
        'Calor sensível: $Q = mc\\Delta T$ ($C = mc$). Calor latente: $Q = mL$.',
        'Sistema isolado: $\\sum Q_i = 0$ (calor cedido + calor recebido = 0).'
      ],
      resgate: [
        '<strong>Atenção à fase:</strong> antes de somar, verifique se há mudança de estado (patamar horizontal na curva $T \\times Q$).'
      ]
    },
    m11: {
      sintese: [
        'Sólidos: $\\Delta L = L_0\\alpha\\Delta T$, $\\Delta A = A_0\\beta\\Delta T$ ($\\beta \\approx 2\\alpha$), $\\Delta V = V_0\\gamma\\Delta T$ ($\\gamma \\approx 3\\alpha$).',
        'Líquidos: $\\Delta V_{\\text{real}} = \\Delta V_{\\text{aparente}} + \\Delta V_{\\text{recipiente}}$; anomalia da água entre $0\\,\\text{°C}$ e $4\\,\\text{°C}$.'
      ],
      resgate: [
        '<strong>Furos dilatam junto:</strong> ao aquecer uma chapa com furo, o diâmetro do furo <em>aumenta</em> na mesma proporção.'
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
