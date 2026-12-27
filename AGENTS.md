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

## Pendências em Aberto (incluir ao sugerir implementações ou melhorias)
- **Integrações `formsWebAppUrl` e `classroomWebAppUrl` (CFIS 2 e CDIN):** pendente decidir se serão mantidas compartilhadas com a `CFIS` ou isoladas em proxies próprios (`cfis-forms-gas.gs` / `cfis-classroom-gas.gs`). Estado atual na `CFIS2`: `formsWebAppUrl` compartilha o proxy da `CFIS`; `classroomWebAppUrl` e `classroomGoogleClientId` ainda não estão configurados em `dados/config-cfis.js`. Sempre lembrar o usuário quando perguntar por próximas implementações ou melhorias.
