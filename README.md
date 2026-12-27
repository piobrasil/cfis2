# CFIS II — Central de Física II

Portal digital interativo para a disciplina de **Fundamentos de Fenômenos de Transportes (FFT) / Física II** *(2º semestre das Engenharias — 2027)*, idealizado e criado pelo **Prof. Dr. Pedro Ivo Brasil**.

Derivado da arquitetura da **CFIS I** (100% HTML5, CSS3 e JS ES6+ puro, offline com PWA, pronto para GitHub Pages), com paleta diferenciada (**Índigo Técnico `#243E6E`**) e namespace de armazenamento isolado (`cfis2_`).

## Recursos Principais
- **12 módulos completos (`M0`–`M11`):** teoria em slides, simuladores interativos com vetores padronizados (`CFIS.desenharSeta`), **Export PNG 2×** e marca d'água, roteiros de bancada e bancos de questões (`cfis-modulo-pratica.js`).
- **Saiba Mais (`saiba-mais.html`):** guias expandidos de `M0`–`M11` com deduções passo a passo, SVGs autorais, retorno exato ao slide (`?slide=N#conceito`), botão **Copiar LaTeX**, marcação de revisado e **Guru** contextual.
- **Simulado Cronometrado (`simulado.html`):** raciocínio guiado + paleta de 23 símbolos, auto-checagem numérica (`±2,5%`), correção imediata pelo **Guru** com veredicto/dicas, **resolução oficial comentada em 5 etapas**, **auto-salvamento de sessão** e **reforço de erros acumulados**.
- **Gaveta Professor (`☰ Índice`):** reúne *Google Classroom*, *Gerador de Listas*, *Apresentação / Pitch* (modo slides compatível com *Conceito & Síntese*), *Forms & Votação Rápida* e *Aula Inaugural*.
- **Modo Escuro completo (WCAG AA+):** tokens índigo de alto contraste em `assets/css/cfis-extras.css`, KaTeX nítido, helper `CFIS.temaCanvas()` e `@media print` sempre claro.
- **Folha de Fórmulas (`formulas.html`) & Gerador de Listas (`listas.html`):** resumo imprimível em 1–2 páginas A4 com QR-Codes e geração em 1 clique da **Versão do Aluno** + **Gabarito**.
- **Busca Global (`Ctrl+K` / `⌘K`) & Meu Progresso:** pesquisa instantânea offline (`dados/indice-busca.js`), acompanhamento por módulo e backup JSON.
- **PWA completo:** `manifest.json`, ícones PNG (`192`, `512`, `apple-touch-icon`) e `sw.js` com precache de todos os módulos e `votar.html` (`cache: 'no-cache'`).
- **Integrações Google Apps Script:** Guru (Gemini), Forms/QR-Codes, Votação Rápida e Google Classroom (`assets/js/cfis-classroom.js`).

## Validação e Sincronia com `CFIS`
```bash
python3 tools/check-cfis.py --parity ../CFIS --deep
```
Mudanças estruturais feitas em `CFIS2` devem ser espelhadas em `/Users/pedrobrasil/ANTGRVT/CFIS` (veja `AGENTS.md`).
