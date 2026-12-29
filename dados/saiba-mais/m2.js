/* =========================================================================
   CFIS II — Saiba Mais • Módulo M2: Energia Cinética, Peso, Elástica & Transformações
   Guia expandido com Ponte Matemática, deduções passo a passo e SVGs autorais
   Baseado em SAGGIORO (Cap. 3) e MACETI / BAE165 (Aula 2)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.CFIS_SAIBA_MAIS = window.CFIS_SAIBA_MAIS || {};

  window.CFIS_SAIBA_MAIS.m2 = {
    codigo: 'M2',
    unidade: 'Unidade 1',
    titulo: 'Energia Cinética, Peso, Elástica & Transformações',
    subtitulo: 'Da equação de Torricelli ao Teorema da Energia Cinética (TEC), independência da trajetória da força peso, energia elástica pela Lei de Hooke e cadeias reais de transformação energética.',
    arquivoModulo: 'modulos/m2-energia-tec.html',

    topicos: [
      {
        id: 't1',
        kicker: 'Tópico 1 de 4 • Saggioro Cap. 3',
        tituloCurto: 'Energia Cinética & TEC',
        titulo: 'Energia Cinética (E_c) & Teorema da Energia Cinética (W_R = ΔE_c)',
        resumoExpandido:
          'A <strong>energia cinética</strong> $E_c = \\frac{1}{2}mv^2$ mede a energia associada ao estado de movimento de um corpo de massa $m$ e rapidez $v$. Pelo <strong>Teorema da Energia Cinética (TEC)</strong>, o trabalho líquido de todas as forças aplicadas equivale exatamente à variação de $E_c$: $W_R = \\Delta E_c = E_{c,f} - E_{c,0}$.',
        introducao:
          '<p>Muitos problemas de Dinâmica que seriam trabalhosos via Leis de Newton (especialmente com forças variáveis ou trajetórias curvas) ficam surpreendentemente simples quando resolvidos pelo <strong>TEC</strong>. A grande vantagem é que trabalhamos apenas com grandezas escalares — sem precisar decompor acelerações instante a instante!</p>' +
          '<p>Observe o fator $v^2$ na fórmula: ele explica por que o excesso de velocidade no trânsito é tão perigoso. Um automóvel a $100\\,\\text{km/h}$ carrega <strong>quatro vezes</strong> mais energia cinética do que a $50\\,\\text{km/h}$, exigindo quatro vezes mais distância para frear com os mesmos pneus.</p>',
        ponteMatematica: [
          '<strong>Equação de Torricelli:</strong> $v^2 = v_0^2 + 2a\\Delta s$ elimina o tempo. Multiplicando por $m/2$ e usando $ma = F_R$, obtemos $F_R\\Delta s = \\frac{1}{2}mv^2 - \\frac{1}{2}mv_0^2$.',
          '<strong>Versão integral (força variável):</strong> $W_R = \\int_{x_0}^{x} m\\,v\\,\\frac{dv}{dx}\\,dx = \\int_{v_0}^{v} m\\,v\\,dv = \\frac{1}{2}mv^2 - \\frac{1}{2}mv_0^2$.'
        ],
        svg:
          '<svg viewBox="0 0 660 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Carrinho acelerado sob força resultante com barras de energia cinética">' +
            '<rect x="6" y="6" width="648" height="203" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<rect x="44" y="114" width="572" height="10" rx="4" fill="#E2E8F0"/>' +
            '<line x1="44" y1="114" x2="616" y2="114" stroke="#334155" stroke-width="2.2"/>' +
            '<rect x="92" y="66" width="76" height="40" rx="7" fill="none" stroke="#94A3B8" stroke-width="1.8" stroke-dasharray="5,4"/>' +
            '<text x="130" y="90" text-anchor="middle" font-size="11.5" font-weight="700" fill="#64748B">v₀</text>' +
            '<rect x="404" y="66" width="76" height="40" rx="7" fill="#EEF2F9" stroke="#243E6E" stroke-width="2.6"/>' +
            '<text x="442" y="90" text-anchor="middle" font-size="12.5" font-weight="800" fill="#243E6E">m</text>' +
            '<circle cx="420" cy="109" r="6" fill="#334155"/><circle cx="464" cy="109" r="6" fill="#334155"/>' +
            '<line x1="168" y1="86" x2="394" y2="86" stroke="#D97706" stroke-width="3.2"/><polygon points="402,86 390,80 390,92" fill="#D97706"/>' +
            '<text x="285" y="75" text-anchor="middle" font-size="12" font-weight="800" fill="#B45309">F<tspan dy="2.4" font-size="74%">R</tspan><tspan dy="-2.4"> constante → W</tspan><tspan dy="2.4" font-size="74%">R</tspan><tspan dy="-2.4"> = F</tspan><tspan dy="2.4" font-size="74%">R</tspan><tspan dy="-2.4"> · d</tspan></text>' +
            '<line x1="442" y1="48" x2="544" y2="48" stroke="#15803D" stroke-width="3"/><polygon points="552,48 540,42 540,54" fill="#15803D"/>' +
            '<text x="496" y="38" text-anchor="middle" font-size="12" font-weight="800" fill="#15803D">v > v₀</text>' +
            '<rect x="88" y="142" width="484" height="50" rx="8" fill="#F8FAFC" stroke="#CBD5E1"/>' +
            '<text x="104" y="162" font-size="11" font-weight="800" fill="#334155">E<tspan dy="2.4" font-size="74%">c0</tspan></text><rect x="148" y="152" width="90" height="12" rx="4" fill="#64748B"/>' +
            '<text x="104" y="182" font-size="11" font-weight="800" fill="#15803D">E<tspan dy="2.4" font-size="74%">cf</tspan></text><rect x="148" y="172" width="90" height="12" rx="4" fill="#64748B"/>' +
            '<rect x="238" y="172" width="210" height="12" rx="4" fill="#D97706"/><text x="343" y="166" text-anchor="middle" font-size="10.5" font-weight="800" fill="#B45309">+ W<tspan dy="2.4" font-size="74%">R</tspan><tspan dy="-2.4"> = ΔE</tspan><tspan dy="2.4" font-size="74%">c</tspan></text>' +
            '<text x="556" y="176" text-anchor="end" font-size="11.5" font-weight="800" fill="#15803D">E<tspan dy="2.4" font-size="74%">cf</tspan><tspan dy="-2.4"> = E</tspan><tspan dy="2.4" font-size="74%">c0</tspan><tspan dy="-2.4"> + W</tspan><tspan dy="2.4" font-size="74%">R</tspan></text>' +
          '</svg>',
        legendaSvg: 'O trabalho líquido realizado sobre o corpo acrescenta (ou remove) diretamente energia cinética.',
        deducao: {
          titulo: 'Dedução direta do Teorema da Energia Cinética (TEC)',
          condicao: 'Movimento retilíneo sob força resultante constante $F_R$.',
          passos: [
            { titulo: 'Combinar 2ª Lei de Newton e Torricelli', eq: 'F_R = m\\cdot a \\qquad\\text{e}\\qquad v^2 - v_0^2 = 2a\\,d', explicacao: 'Substituindo $a = F_R/m$ na equação de Torricelli eliminamos a aceleração.' },
            { titulo: 'Rearranjar os termos de energia', eq: 'F_R\\cdot d = \\frac{1}{2}mv^2 - \\frac{1}{2}mv_0^2 \\iff W_R = E_{c,f} - E_{c,0}', explicacao: 'Note que a unidade de $E_c$ é $\\text{kg}\\cdot\\text{m}^2/\\text{s}^2 = \\text{N}\\cdot\\text{m} = \\text{J}$.' }
          ]
        },
        simbolos: [
          { simbolo: '$E_c$', nome: 'Energia cinética', detalhe: 'Sempre $\\ge 0$ • unidade: $\\text{J}$' },
          { simbolo: '$m$', nome: 'Massa do corpo', detalhe: 'Unidade: $\\text{kg}$' },
          { simbolo: '$v_0, v$', nome: 'Rapidez inicial e final', detalhe: 'Unidade: $\\text{m/s}$ (atenção: $\\div 3{,}6$ de km/h)' },
          { simbolo: '$W_R$', nome: 'Trabalho da resultante', detalhe: 'Soma escalar $\\sum W_i$ em $\\text{J}$' }
        ],
        historia:
          'O termo <em>energia cinética</em> foi cunhado por <strong>Lord Kelvin</strong> (William Thomson) em 1849. Antes disso, <strong>Gottfried Wilhelm Leibniz</strong> chamava a quantidade $mv^2$ (sem o fator $\\frac{1}{2}$) de <em>vis viva</em> ("força viva"), já intuindo que ela se conservava em choques elásticos.',
        aplicacoes: [
          { titulo: 'Frenagem & Segurança Viária', texto: 'Normas de distância mínima de visibilidade em rodovias são dimensionadas diretamente a partir do TEC ($d \\propto v^2$).' },
          { titulo: 'Testes Balísticos', texto: 'Medindo a penetração de um projétil em gelatina balística, determina-se a força média de resistência.' }
        ],
        errosComuns: [
          'Esquecer de converter $\\text{km/h}$ para $\\text{m/s}$ (dividir por $3{,}6$) antes de elevar ao quadrado.',
          'Aplicar $W_F = \\Delta E_c$ usando apenas <em>uma</em> força quando existem outras (como atrito ou peso) atuando.'
        ]
      },
      {
        id: 't2',
        kicker: 'Tópico 2 de 4 • Saggioro Cap. 3',
        tituloCurto: 'Trabalho da Força Peso',
        titulo: 'Trabalho da Força Peso (W_P = ±mgh): Independência da Trajetória',
        resumoExpandido:
          'Em campo gravitacional aproximadamente uniforme ($g$ constante), o trabalho realizado pela força peso depende <strong>unicamente da diferença vertical de altitude</strong> $h$ entre o ponto inicial e o final: $W_P = \\pm mgh$. Isso define a gravidade como uma <strong>força conservativa</strong>.',
        introducao:
          '<p>Se você solta uma esfera em queda livre vertical, por um escorregador inclinado ou por um tobogã cheio de curvas, o trabalho feito pela gravidade entre o topo $A$ e a base $B$ é rigorosamente o mesmo: $+mgh$.</p>' +
          '<p>Por causa dessa propriedade notável, podemos atribuir a cada posição vertical uma <strong>energia potencial gravitacional</strong> $E_{pg} = mgh$ em relação a um nível de referência escolhido ($h = 0$).</p>',
        svg:
          '<svg viewBox="0 0 660 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Três caminhos entre os níveis A e B com o mesmo desnível vertical h">' +
            '<rect x="6" y="6" width="648" height="203" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<line x1="48" y1="48" x2="612" y2="48" stroke="#94A3B8" stroke-width="1.6" stroke-dasharray="6,4"/>' +
            '<line x1="48" y1="164" x2="612" y2="164" stroke="#334155" stroke-width="2.4"/>' +
            '<text x="52" y="38" font-size="11.5" font-weight="800" fill="#243E6E">Nível A (y<tspan dy="2.4" font-size="74%">A</tspan><tspan dy="-2.4"> = h)</tspan></text>' +
            '<text x="52" y="182" font-size="11.5" font-weight="800" fill="#334155">Nível B — Referência (y<tspan dy="2.4" font-size="74%">B</tspan><tspan dy="-2.4"> = 0)</tspan></text>' +
            '<line x1="140" y1="48" x2="140" y2="164" stroke="#243E6E" stroke-width="4"/><circle cx="140" cy="48" r="7" fill="#243E6E"/><circle cx="140" cy="164" r="6" fill="#FFFFFF" stroke="#243E6E" stroke-width="2.4"/>' +
            '<text x="140" y="112" dx="-14" text-anchor="end" font-size="11.5" font-weight="800" fill="#243E6E">Vertical</text>' +
            '<line x1="250" y1="48" x2="365" y2="164" stroke="#D97706" stroke-width="4"/><circle cx="250" cy="48" r="7" fill="#D97706"/><circle cx="365" cy="164" r="6" fill="#FFFFFF" stroke="#D97706" stroke-width="2.4"/>' +
            '<text x="322" y="102" font-size="11.5" font-weight="800" fill="#B45309">Rampa</text>' +
            '<path d="M408,48 C508,58 378,122 528,164" fill="none" stroke="#15803D" stroke-width="4"/><circle cx="408" cy="48" r="7" fill="#15803D"/><circle cx="528" cy="164" r="6" fill="#FFFFFF" stroke="#15803D" stroke-width="2.4"/>' +
            '<text x="486" y="88" font-size="11.5" font-weight="800" fill="#15803D">Curva</text>' +
            '<line x1="578" y1="48" x2="578" y2="164" stroke="#15803D" stroke-width="2.6"/><polygon points="578,164 572,152 584,152" fill="#15803D"/><polygon points="578,48 572,60 584,60" fill="#15803D"/>' +
            '<text x="596" y="110" font-size="13" font-weight="900" fill="#15803D">h</text>' +
            '<text x="330" y="198" text-anchor="middle" font-size="12" font-weight="800" fill="#243E6E">W<tspan dy="2.4" font-size="74%">P</tspan><tspan dy="-2.4">(Vertical) = W</tspan><tspan dy="2.4" font-size="74%">P</tspan><tspan dy="-2.4">(Rampa) = W</tspan><tspan dy="2.4" font-size="74%">P</tspan><tspan dy="-2.4">(Curva) = +m·g·h</tspan></text>' +
          '</svg>',
        legendaSvg: 'Apenas o deslocamento vertical h entra no cálculo do trabalho da força peso.',
        deducao: {
          titulo: 'Por que a trajetória não importa para a força peso?',
          condicao: 'Campo gravitacional constante $\\vec{P} = -mg\\,\\hat{j}$.',
          passos: [
            { titulo: 'Produto escalar em cada deslocamento infinitesimal', eq: 'dW_P = \\vec{P}\\cdot d\\vec{s} = (0\\,\\hat{i} - mg\\,\\hat{j})\\cdot(dx\\,\\hat{i} + dy\\,\\hat{j}) = -mg\\,dy', explicacao: 'A componente horizontal $dx$ multiplica zero e desaparece completamente.' },
            { titulo: 'Integrar de y_A até y_B', eq: 'W_P = \\int_{y_A}^{y_B} (-mg)\\,dy = mg(y_A - y_B) = \\pm mgh', explicacao: 'Se desce ($y_A > y_B$), $W_P > 0$; se sobe ($y_A < y_B$), $W_P < 0$.' }
          ]
        },
        simbolos: [
          { simbolo: '$W_P$', nome: 'Trabalho do peso', detalhe: '$+$ descendo, $-$ subindo • em $\\text{J}$' },
          { simbolo: '$E_{pg}$', nome: 'Energia potencial gravitacional', detalhe: 'Depende do referencial $h = 0$' },
          { simbolo: '$g$', nome: 'Aceleração da gravidade', detalhe: '$9{,}81\\,\\text{m/s}^2$ (ou $10\\,\\text{m/s}^2$)' }
        ],
        historia:
          'Já no século XVII, <strong>Galileu Galilei</strong> usou planos inclinados polidos para argumentar que uma esfera sempre busca recuperar a mesma altura vertical de partida, independentemente do ângulo da rampa — uma intuição seminal da conservação da energia.',
        aplicacoes: [
          { titulo: 'Usinas Hidrelétricas', texto: 'O potencial energético de uma represa depende fundamentalmente da altura útil de queda $h$ e da vazão mássica.' },
          { titulo: 'Ergonomia & Escadas', texto: 'No deslocamento horizontal de carga em piso nivelado, o peso não exige trabalho (apenas o atrito e os músculos).' }
        ],
        errosComuns: [
          'Usar o comprimento $L$ da rampa em vez da altura vertical $h = L\\sin\\theta$.',
          'Errar o sinal: na <strong>subida</strong> o peso aponta para baixo e o corpo vai para cima $\\implies W_P < 0$!'
        ]
      },
      {
        id: 't3',
        kicker: 'Tópico 3 de 4 • Saggioro Cap. 3',
        tituloCurto: 'Força Elástica (Hooke)',
        titulo: 'Trabalho da Força Elástica & Lei de Hooke (W_el = −½kΔ(x²))',
        resumoExpandido:
          'Molas helicoidais e materiais em regime elástico seguem a <strong>Lei de Hooke</strong>: $F_{el} = -kx$, sempre apontando para a posição de equilíbrio. O trabalho da força elástica entre $x_i$ e $x_f$ é $W_{el} = -\\frac{1}{2}k(x_f^2 - x_i^2)$, e a energia armazenada é $E_{p,el} = \\frac{1}{2}kx^2$.',
        svg:
          '<svg viewBox="0 0 660 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mola linear de Hooke e gráfico F por x mostrando área triangular">' +
            '<rect x="6" y="6" width="648" height="203" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<rect x="40" y="62" width="16" height="90" rx="2" fill="#CBD5E1" stroke="#334155" stroke-width="2"/>' +
            '<line x1="40" y1="152" x2="340" y2="152" stroke="#334155" stroke-width="2.2"/>' +
            '<line x1="176" y1="48" x2="176" y2="168" stroke="#94A3B8" stroke-width="1.6" stroke-dasharray="5,4"/>' +
            '<text x="176" y="182" text-anchor="middle" font-size="11" font-weight="800" fill="#64748B">x = 0</text>' +
            '<path d="M56,120 L78,120 L92,98 L112,142 L132,98 L152,142 L172,98 L192,142 L212,98 L226,120 L248,120" fill="none" stroke="#243E6E" stroke-width="3" stroke-linejoin="round"/>' +
            '<rect x="248" y="88" width="56" height="64" rx="7" fill="#EEF2F9" stroke="#243E6E" stroke-width="2.5"/><text x="276" y="124" text-anchor="middle" font-size="13" font-weight="800" fill="#243E6E">m</text>' +
            '<line x1="276" y1="68" x2="196" y2="68" stroke="#B91C1C" stroke-width="3.2"/><polygon points="188,68 200,62 200,74" fill="#B91C1C"/>' +
            '<text x="236" y="56" text-anchor="middle" font-size="11.5" font-weight="800" fill="#B91C1C">F<tspan dy="2.4" font-size="74%">el</tspan><tspan dy="-2.4"> = −kx</tspan></text>' +
            '<line x1="396" y1="162" x2="612" y2="162" stroke="#334155" stroke-width="2"/><line x1="396" y1="38" x2="396" y2="174" stroke="#334155" stroke-width="2"/>' +
            '<polygon points="396,162 586,52 586,162" fill="rgba(21,128,61,0.22)" stroke="#15803D" stroke-width="1.8"/>' +
            '<line x1="396" y1="162" x2="586" y2="52" stroke="#243E6E" stroke-width="3"/>' +
            '<text x="518" y="132" text-anchor="middle" font-size="13" font-weight="900" fill="#15803D">E<tspan dy="2.4" font-size="74%">p</tspan><tspan dy="-2.4">,el = ½kx²</tspan></text>' +
            '<text x="586" y="178" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">x</text><text x="386" y="44" text-anchor="end" font-size="11" font-weight="800" fill="#334155">F</text>' +
          '</svg>',
        legendaSvg: 'A força elástica cresce linearmente com x, gerando energia armazenada proporcional a x².',
        deducao: {
          titulo: 'Dedução de W_el por integração e pela área triangular',
          condicao: 'Mola ideal obedecendo à Lei de Hooke ($F_{el}(x) = -kx$) sem deformação permanente.',
          passos: [
            { titulo: 'Integrar a força restauradora de x_i até x_f', eq: 'W_{el} = \\int_{x_i}^{x_f} (-kx)\\,dx = -k\\left[\\frac{x^2}{2}\\right]_{x_i}^{x_f}', explicacao: 'O sinal negativo vem do fato de $\\vec{F}_{el}$ apontar sempre para a origem.' },
            { titulo: 'Forma prática em função da energia potencial', eq: 'W_{el} = -\\left(\\frac{1}{2}kx_f^2 - \\frac{1}{2}kx_i^2\\right) = -\\Delta E_{p,el}', explicacao: 'A área entre $0$ e $x$ vale exatamente $\\frac{x\\cdot kx}{2} = \\frac{1}{2}kx^2$.' }
          ]
        },
        historia:
          '<strong>Robert Hooke</strong> (1635–1703) publicou em 1676 o célebre anagrama latino <em>ceiiinosssttuv</em>, revelado dois anos depois como <em>Ut tensio, sic vis</em> (“como a extensão, assim a força”) — uma das leis empíricas mais fecundas da engenharia.',
        aplicacoes: [
          { titulo: 'Suspensão Automotiva', texto: 'Molas armazenam temporariamente a energia de impactos no piso enquanto amortecedores dissipam o excesso em calor.' },
          { titulo: 'Dinamômetros & Células de Carga', texto: 'A proporcionalidade linear entre $F$ e $x$ permite medir força e massa com alta precisão.' }
        ],
        errosComuns: [
          'Esquecer de converter $x$ de $\\text{cm}$ para $\\text{m}$ — um erro de $100\\times$ em $x$ vira $10.000\\times$ em $x^2$!',
          'Usar $(x_f - x_i)^2$ em vez de $(x_f^2 - x_i^2)$ ao calcular o trabalho entre dois pontos deformados.'
        ]
      },
      {
        id: 't4',
        kicker: 'Tópico 4 de 4 • Maceti Aula 2',
        tituloCurto: 'Formas & Transformações',
        titulo: 'Formas de Energia, Cadeias de Transformação & Degradação Térmica',
        resumoExpandido:
          'A energia se apresenta nas formas <strong>mecânica</strong> (cinética + potencial), <strong>térmica</strong>, <strong>química</strong>, <strong>elétrica</strong>, <strong>radiante</strong> e <strong>nuclear</strong>. Em processos reais em série, o rendimento global é o produto dos rendimentos parciais: $\\eta_{\\text{total}} = \\eta_1\\cdot\\eta_2\\cdots\\eta_n$.',
        svg:
          '<svg viewBox="0 0 660 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cadeia energética completa de uma usina termelétrica com perdas térmicas">' +
            '<rect x="6" y="6" width="648" height="203" rx="12" fill="#FFFFFF" stroke="#C2CFE6" stroke-width="1.6"/>' +
            '<text x="330" y="32" text-anchor="middle" font-size="12.5" font-weight="800" fill="#243E6E">Exemplo em Série: Usina Termelétrica (100 MJ → 30,4 MJ úteis)</text>' +
            '<rect x="30" y="54" width="120" height="62" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="2.2"/>' +
            '<text x="90" y="80" text-anchor="middle" font-size="12" font-weight="800" fill="#B45309">Química</text><text x="90" y="98" text-anchor="middle" font-size="10" fill="#475569">100 MJ</text>' +
            '<line x1="152" y1="85" x2="184" y2="85" stroke="#243E6E" stroke-width="3"/><polygon points="190,85 180,79 180,91" fill="#243E6E"/>' +
            '<text x="171" y="72" text-anchor="middle" font-size="9.5" font-weight="800" fill="#243E6E">80%</text>' +
            '<rect x="192" y="54" width="120" height="62" rx="10" fill="#FEF2F2" stroke="#B91C1C" stroke-width="2.2"/>' +
            '<text x="252" y="80" text-anchor="middle" font-size="12" font-weight="800" fill="#B91C1C">Térmica</text><text x="252" y="98" text-anchor="middle" font-size="10" fill="#475569">80 MJ</text>' +
            '<line x1="314" y1="85" x2="346" y2="85" stroke="#243E6E" stroke-width="3"/><polygon points="352,85 342,79 342,91" fill="#243E6E"/>' +
            '<text x="333" y="72" text-anchor="middle" font-size="9.5" font-weight="800" fill="#243E6E">40%</text>' +
            '<rect x="354" y="54" width="120" height="62" rx="10" fill="#EEF2F9" stroke="#243E6E" stroke-width="2.2"/>' +
            '<text x="414" y="80" text-anchor="middle" font-size="12" font-weight="800" fill="#243E6E">Mecânica</text><text x="414" y="98" text-anchor="middle" font-size="10" fill="#475569">32 MJ</text>' +
            '<line x1="476" y1="85" x2="508" y2="85" stroke="#15803D" stroke-width="3"/><polygon points="514,85 504,79 504,91" fill="#15803D"/>' +
            '<text x="495" y="72" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803D">95%</text>' +
            '<rect x="516" y="54" width="114" height="62" rx="10" fill="#F0FDF4" stroke="#15803D" stroke-width="2.2"/>' +
            '<text x="573" y="80" text-anchor="middle" font-size="12" font-weight="800" fill="#15803D">Elétrica</text><text x="573" y="98" text-anchor="middle" font-size="10" fill="#15803D">30,4 MJ</text>' +
            '<line x1="252" y1="116" x2="252" y2="148" stroke="#B91C1C" stroke-width="2.6" stroke-dasharray="4,3"/>' +
            '<line x1="414" y1="116" x2="414" y2="148" stroke="#B91C1C" stroke-width="2.6" stroke-dasharray="4,3"/>' +
            '<rect x="132" y="152" width="396" height="38" rx="8" fill="#FEF2F2" stroke="#FECACA"/>' +
            '<text x="330" y="175" text-anchor="middle" font-size="11.5" font-weight="800" fill="#B91C1C">Perdas térmicas acumuladas: 69,6 MJ (calor dissipado ao ambiente)</text>' +
          '</svg>',
        legendaSvg: 'A cada conversão ocorre dispersão térmica; o rendimento global cai rapidamente em cadeias longas.',
        deducao: {
          titulo: 'Regra multiplicativa de rendimentos em série',
          condicao: 'Etapas sequenciais sem recuperação de calor (sem cogeração).',
          passos: [
            { titulo: 'Aplicar a definição de rendimento etapa a etapa', eq: 'E_1 = \\eta_1 E_0,\\qquad E_2 = \\eta_2 E_1 = \\eta_1\\eta_2 E_0', explicacao: 'A saída útil de uma máquina torna-se a entrada total da seguinte.' },
            { titulo: 'Generalizar para n etapas', eq: '\\eta_{\\text{total}} = \\frac{E_n}{E_0} = \\eta_1\\cdot\\eta_2\\cdots\\eta_n', explicacao: 'Por isso reduzir etapas intermediárias (ex.: solar fotovoltaica direta) é uma estratégia poderosa.' }
          ]
        },
        historia:
          'No século XIX, o físico <strong>Hermann von Helmholtz</strong> e o médico <strong>Julius Robert von Mayer</strong> consolidaram, junto a Joule, o Princípio da Conservação da Energia: em todo processo físico, químico ou biológico, a energia apenas muda de forma.',
        aplicacoes: [
          { titulo: 'Veículos Elétricos vs. Combustão', texto: 'Motores elétricos atingem ~85%–90% de rendimento no eixo, enquanto motores a combustão raramente passam de 35%.' },
          { titulo: 'Cogeração Industrial', texto: 'Aproveitar o calor residual de turbinas para aquecimento de processos eleva drasticamente o rendimento global da planta.' }
        ],
        errosComuns: [
          '<strong>Somar ou tirar média</strong> de rendimentos em série em vez de <strong>multiplicá-los</strong>!'
        ]
      }
    ],
    paraIrAlem: {
      "titulo": "Para ir Além — Energia Potencial, Gradiente & Equilíbrio Estável",
      "subtitulo": "Como ler estabilidade de estruturas, pontes e moléculas diretamente da curva U(x).",
      "ondeQuebra": {
        "resumo": "Não são apenas peso ($mgh$) e mola ($\\frac{1}{2}kx^2$) que guardam energia. Qualquer força conservativa nasce como o negativo da derivada espacial da energia potencial — e a concavidade de $U(x)$ decide a estabilidade:",
        "eq": "$$F_x(x) = -\\frac{dU}{dx} \\qquad U''(x_0) > 0 \\implies \\text{equilíbrio estável}$$",
        "pontos": [
          "<strong>Moléculas reais (Lennard-Jones):</strong> perto do mínimo de $U(r)$, toda ligação atômica parece uma mola harmônica — explicando por que a Lei de Hooke surge na macroescala!",
          "<strong>Equilíbrio instável e metaestável:</strong> zerar $F(x)$ não garante segurança; um pico de $U(x)$ ($U'' < 0$) desaba com qualquer perturbação mínima.",
          "<strong>Energia não se soma linearmente em alta velocidade:</strong> perto da luz, a energia cinética diverge segundo $(\\gamma - 1)mc^2$."
        ]
      },
      "conexoes": [
        {
          "disciplina": "Vibrações & Oscilações",
          "texto": "Expandir $U(x)$ em série de Taylor em torno do mínimo gera automaticamente $k_{\\text{ef}} = U''(x_0)$ e a frequência natural $\\omega_n = \\sqrt{k_{\\text{ef}}/m}$."
        },
        {
          "disciplina": "Ciência dos Materiais",
          "texto": "O poço de potencial interatômico explica rigidez (módulo de Young), resistência à ruptura e até dilatação térmica!"
        },
        {
          "disciplina": "Cálculo III",
          "texto": "Em 3D, a força aponta na direção de maior queda do potencial: $\\vec{F} = -\\nabla U$."
        }
      ],
      "desafio": {
        "titulo": "Ler uma curva de energia potencial como um engenheiro estrutural",
        "enunciado": "Um sistema mecânico tem energia potencial $U(x) = x^4 - 4x^2$ (em joules). Ele começa parado em $x = 0$ com um empurrãozinho de $0{,}2\\,\\mathrm{J}$. <strong>Para onde ele vai, onde oscila e qual energia mínima seria necessária</strong> para escapar da região esquerda para a direita?",
        "criterios": [
          "Localizar os pontos críticos ($U'(x) = 4x^3 - 8x = 0 \\implies x = 0, \\pm\\sqrt{2}$) e classificar $x = 0$ como pico instável ($U''(0) < 0$).",
          "Encontrar os dois vales simétricos em $x = \\pm\\sqrt{2}$ ($U = -4\\,\\mathrm{J}$).",
          "Entender visualmente o conceito de <em>barreira de potencial</em> ($\\Delta U = 4\\,\\mathrm{J}$ para atravessar o centro!)."
        ],
        "promptGuru": "Estou no desafio aberto 'Para ir Além' de Energia (M2 - CFIS II): analisar estabilidade e barreiras na curva U(x) = x^4 - 4x^2. Me faça perguntas socráticas sem entregar a solução pronta!"
      },
      "leiturasEProjetos": [
        {
          "tipo": "Leitura",
          "titulo": "Halliday Vol. 1 — Cap. 8 (Curvas de Energia Potencial)",
          "texto": "Seção dedicada a pontos de retorno, equilíbrio neutro, estável e instável."
        },
        {
          "tipo": "Leitura",
          "titulo": "Feynman Lectures Vol. 1 — Cap. 14",
          "texto": "Mostra a ligação profunda entre trabalho, forças conservativas e geometria de campos."
        },
        {
          "tipo": "Projeto",
          "titulo": "Medir a constante elástica de um conjunto",
          "texto": "Teste molas em série vs. paralelo no Lab de Dados (preset Hooke) e compare $k_{\\text{eq}}$ medido com a teoria.",
          "href": "lab-dados.html?preset=hooke",
          "linkLabel": "Abrir preset Hooke →"
        }
      ]
    },


    referencias: [
      { autor: 'SAGGIORO, B. Z.', obra: 'Física Geral II. 1. ed. Araras: FHO/CEMAD, 2019.', onde: 'Capítulo 3 — Energia cinética, trabalho da força peso e elástica.' },
      { autor: 'MACETI, H.', obra: 'Física Aplicada à Engenharia II (BAE165). 1. ed. Araras: FHO/CEMAD, 2024/2025.', onde: 'Aula 2 — Energia: formas e transformações.' },
      { autor: 'HALLIDAY, D.; RESNICK, R.; WALKER, J.', obra: 'Fundamentos de Física: Mecânica. Vol. 1. LTC.', onde: 'Capítulos 7 e 8 — Energia Cinética, Trabalho e Energia Potencial.' },
      { autor: 'TIPLER, P. A.; MOSCA, G.', obra: 'Física para Cientistas e Engenheiros. Vol. 1. LTC.', onde: 'Capítulos 6 e 7 — Trabalho e Energia.' }
    ]
  };
})();
