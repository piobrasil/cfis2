# CFIS II — Central de Física II

Portal digital interativo para a disciplina de **Fundamentos de Fenômenos de Transportes (FFT) / Física II** *(2º semestre das Engenharias — 2027)*, idealizado e criado pelo **Prof. Dr. Pedro Ivo Brasil**.

Derivado da arquitetura da **CFIS I** (100% HTML5, CSS3 e JS ES6+ puro, offline com PWA, pronto para GitHub Pages), com paleta diferenciada (**Índigo Técnico `#243E6E`**) e namespace de armazenamento isolado (`cfis2_`).

## Recursos Principais
- **12 módulos completos (`M0`–`M11`):** teoria em slides, simuladores interativos com **Export PNG 2×** e marca d'água, roteiros de bancada e bancos de questões (`cfis-modulo-pratica.js`).
- **Saiba Mais (`saiba-mais.html`):** guias expandidos de `M0`–`M11` com deduções passo a passo, SVGs autorais, retorno exato ao slide (`?slide=N#conceito`), botão **Copiar LaTeX**, marcação de revisado e **Guru** contextual.
- **Folha de Fórmulas (`formulas.html`):** resumo imprimível em 1–2 páginas A4 gerado dinamicamente de `dados/estrutura-fisica.js`.
- **Gerador de Listas (`listas.html`):** cria em 1 clique a **Versão do Aluno** e o **Gabarito** em PDF a partir dos bancos `11/6/4`.
- **Busca Global (`Ctrl+K` / `⌘K`):** pesquisa instantânea offline (incluindo tópicos do *Saiba Mais* via `dados/indice-busca.js`).
- **Meu Progresso & Offline (`CFIS.abrirPainelProgresso()`):** acompanha `%` por módulo, exporta/importa JSON e oferece download 100% offline.
- **PWA completo:** `manifest.json`, ícones PNG (`192`, `512`, `apple-touch-icon`) e `sw.js` com precache de todos os módulos e revalidação imediata (`cache: 'no-cache'`).
- **Integrações Google Apps Script:** Guru (Gemini), Forms/QR-Codes, Votação Rápida e Google Classroom (`assets/js/cfis-classroom.js`).

## Validação e Sincronia com `CFIS`
```bash
python3 tools/check-cfis.py --parity ../CFIS
```
Mudanças estruturais feitas em `CFIS2` devem ser espelhadas em `/Users/pedrobrasil/ANTGRVT/CFIS` (veja `AGENTS.md`).
