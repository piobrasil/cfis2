# CFIS II — Central de Física II

Portal digital interativo para a disciplina de **Fundamentos de Fenômenos de Transportes (FFT)** *(nome provisório — 2º semestre das Engenharias, 2027)*, idealizado e criado pelo **Prof. Dr. Pedro Ivo Brasil**.

Derivado da arquitetura da **CFIS I** (100% HTML5, CSS3 e JS ES6+ puro, offline, pronto para GitHub Pages), com paleta diferenciada (**Índigo Técnico `#243E6E`**) e namespace de armazenamento isolado (`cfis2_`).

## Cobertura Bibliográfica Integral
Os **12 módulos (M0–M11)** distribuídos em **4 unidades** cobrem 100% dos dois livros-base:
- **MACETI, H.** *Física Aplicada à Engenharia II (BAE165).* FHO/CEMAD, 2024/2025.
- **SAGGIORO, B. Z.** *Física Geral II.* FHO/CEMAD, 2019.

No menu lateral (**☰ Índice → Modo**), estão disponíveis os perfis:
- **CFIS II — Grade Completa (2027)** *(padrão)*: M0–M11 (100% visível).
- **FFT — Grade 2026 (Plano de Ensino 2026)**: trilha reduzida de 2026 (sem Gravitação e Hidrodinâmica).
- **Física II — Foco Conceitual**: M0–M11 sem destaque de roteiros experimentais.

## Status Atual
- [x] Esqueleto completo (`index.html`, `aula-inaugural.html`, `lab-dados.html`, `saiba-mais.html`, `como-usar.html`, `votar.html`, `assets/`, `scripts/`)
- [x] Avaliação 2027 (Portaria nº 039/2026) na `aula-inaugural.html`
- [x] **M0–M11 (todos os 12 módulos)** completos no padrão integral CFIS I/II:
  - 4 abas + *Revisão rápida & Resgate* + *Etapas e condições aplicadas* em 100% dos tópicos
  - Baralho *ExDes* (5 pares por slide), SVGs animados em clique e *Saiba Mais* com SVGs + deduções em 100% dos tópicos
  - Laboratórios interativos *hero stage* com animação, modo Desafio, `ⓘ Sobre` e exportação PNG 2x (marca d'água)
  - *Bancada Experimental* em tela cheia, *Guru*, *Forms*, *Votação Rápida*, *Google Classroom* e Banco por Nível com **21 questões** em cada módulo.

## Padrão Obrigatório por Módulo (M0–M11)
1. **Revisão rápida & Resgate de pré-requisitos** (`#cfis-revisao-dinamica`, injetado automaticamente via `revisaoPorModulo` em `dados/estrutura-fisica.js`).
2. **Etapas e condições aplicadas** (`<details class="passos-deducao"><summary>Etapas e condições aplicadas</summary>...</details>`) em todo tópico com equação, dedução, regra de sinal ou condição de validade.
3. **Baralho Exemplo resolvido / Desafio** (`.exdes-box` com 5 pares embaralhados por tópico).
4. **Ilustrações SVG animáveis em clique** (`.conceito-ilustra.animavel` + badge LaTeX + botão de passo).
5. **Laboratório Interativo *hero stage*** (`.lab-selector-bar`, `Explorar / Desafio`, presets, animação, `ⓘ Sobre` e exportação PNG 2x com marca d'água).
6. **Saiba Mais**, **Bancada Experimental**, **Guru** e **Exercícios & Prática** completos.
