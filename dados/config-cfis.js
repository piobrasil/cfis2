/* =========================================================================
   CFIS II — Central de Física II • Configurações Gerais
   Disciplina (provisório): Fundamentos de Fenômenos de Transportes (FFT)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.CFIS_CONFIG = {
    sigla: 'CFIS II',
    siglaCurta: 'CFIS II',
    disciplinaProvisoria: 'Fundamentos de Fenômenos de Transportes (FFT)',
    titulo: 'CFIS II — Central de Física II',
    subtitulo: 'Fundamentos de Fenômenos de Transportes (FFT) • 2º semestre das Engenharias — 2027',
    professor: {
      nome: 'Prof. Dr. Pedro Ivo Brasil',
      email: 'pedro.brasil@fho.edu.br',
      foto: 'assets/img/prof-pedro-ivo.png',
      apresentacao: 'Doutor em Física e docente de Ciências Exatas e Engenharia. Apaixonado por conectar modelagem matemática, experimentação de bancada e tecnologia para formar engenheiros críticos e práticos.'
    },
    semestrePadrao: '2027/2',
    // Controla a exibição do Ato 5 (Mentoria de Turma) na Aula Inaugural
    exibirMentoria: true,
    // URL do Google Apps Script Web App implantado a partir de scripts/cfis-forms-gas.gs
    // Se vazia (''), o fluxo "+ Nova Turma" entra automaticamente em Modo Demonstração Local.
    // (Compartilha o proxy atual; se desejar templates separados para FFT, atualize aqui.)
    formsWebAppUrl: 'https://script.google.com/macros/s/AKfycbzsV6N6LXid2S6T-UootXIjDKk77AtKv8IsPMZiAYC9H0oRjK0kiPl1gce5sWDbr6Nqtg/exec',
    // URL do Google Apps Script Web App implantado a partir de scripts/cfis-guru-gas.gs (Proxy Gemini)
    // Se vazia (''), o Guru atua em Modo Offline/Demo com dicas socráticas locais e cópia de prompt.
    guruWebAppUrl: 'https://script.google.com/macros/s/AKfycbyLh-8-83qNqMN_vXTlqo0nN7-umrOZPuSyMqrw0oT47dUKGodCqJly98DzSwnLnxdsQQ/exec',
    // Senha local do professor para desbloqueio rápido dos cadeados em sala (Base64 de "cfis")
    senhaProfessorB64: 'Y2Zpcw==',
    // Versão do armazenamento local (isolado de CFIS I via prefixo cfis2_)
    assetVersion: '2026-12-26j',
    storageVersion: 'v1'
  };
})();
