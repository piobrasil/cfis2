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
    // URL do Google Apps Script Web App implantado a partir de scripts/cfis-forms-gas.gs (isolado para CFIS2)
    formsWebAppUrl: 'https://script.google.com/macros/s/AKfycbyXt4Qh8wOSpQT6WHsG_5HnguZl9X-6gLcZnrjUE64TP2YU52RLUtX_SQTERR-0rAv5pQ/exec',
    // URL do Google Apps Script Web App implantado a partir de scripts/cfis-guru-gas.gs (Proxy Gemini, compartilhado)
    guruWebAppUrl: 'https://script.google.com/macros/s/AKfycbyLh-8-83qNqMN_vXTlqo0nN7-umrOZPuSyMqrw0oT47dUKGodCqJly98DzSwnLnxdsQQ/exec',
    // URL do Google Apps Script Web App implantado a partir de scripts/cfis-classroom-gas.gs (isolado para CFIS2)
    classroomWebAppUrl: 'https://script.google.com/macros/s/AKfycbz88L9d01aYk9gzDPZjSTRDcD4z1nvZ-a7wk7uYaGr_Na5kW35fr-KI-IqRHGej5Ndglg/exec',
    // OAuth 2.0 Client ID público (compartilhado com CFIS/CDIN — não mistura dados nem turmas).
    classroomGoogleClientId: '969767408018-2h7fsnu0ts71tl9oo4835ns9q8260vj8.apps.googleusercontent.com',
    // Senha local do professor para desbloqueio rápido dos cadeados em sala (Base64 de "cfis")
    senhaProfessorB64: 'Y2Zpcw==',
    // Versão do armazenamento local (isolado de CFIS I via prefixo cfis2_)
    assetVersion: '2026-12-28n',
    storageVersion: 'v1'
  };
})();
