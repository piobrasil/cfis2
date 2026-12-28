---
description: Sincronizar mudanças estruturais entre CFIS2 e CFIS
---

# Regras do Projeto CFIS2

## Sincronização estrutural com CFIS (projeto irmão)

Toda implementação ou ajuste de **cunho estrutural** feito em `CFIS2` (layout, `assets/css/cfis.css`, `assets/js/cfis-core.js`, `saiba-mais.*`, `formulas.html`, `listas.html`, `sw.js`, `manifest.json`, modos de exibição/tela cheia, impressão ou navegação) deve ser **automaticamente aplicado também** ao projeto irmão `/Users/pedrobrasil/ANTGRVT/CFIS`.

Ao replicar para `CFIS`:
- Preserve a identidade visual (`#00526B`), títulos (`CFIS — Central de Física`), namespaces (`cfis_`) e módulos exclusivos de Física I (`M0`–`M9`).
- Não replique conteúdos didáticos específicos de Física II (`dados/saiba-mais/m*.js`, `modulos/m*.html`, bancos de questões) — apenas a **estrutura/funcionalidade** compartilhada.
- Rode `python3 tools/check-cfis.py --parity ../CFIS` após sincronizar.

## Integrações Google Apps Script (Decisão Final — Opção A: Isolamento por Disciplina)
- **Compartilhados (stateless / públicos):** `guruWebAppUrl` (proxy Gemini) e `classroomGoogleClientId` (OAuth 2.0 público preenchido em `dados/config-cfis.js`).
- **Isolados para CFIS2 (em `scripts/`):**
  - `scripts/cfis-forms-gas.gs` → pasta `CFIS2 - Forms 2027`, templates de FFT (`criarTemplatesBaseCFIS2`) e votações `EL_CFIS2_*`.
  - `scripts/cfis-classroom-gas.gs` → planilha-mestre `CFIS2 • Classroom 2027` (`setupCFIS2Classroom`) e tópicos `M0`–`M11` de FFT.
- **Estado atual:** ambos os Web Apps estão implantados, autorizados, configurados e testados ao vivo em `dados/config-cfis.js` (`formsWebAppUrl`, `classroomWebAppUrl`, `guruWebAppUrl` e `classroomGoogleClientId`).
