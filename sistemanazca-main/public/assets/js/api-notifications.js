// Aguarda o carregamento do DOM para inicializar
window.addEventListener('DOMContentLoaded', function() {
  // Configuração da API de notificações (Resend)
  window.API_CONFIG = {
    BASE_URL: 'http://localhost:3000',
    endpoints: {
      sendTrainingNotification: '/api/send-training-notification',
      sendPopNotification: '/api/send-pop-notification',
    },
    timeout: 10000,
  };

  console.log('✅ API_CONFIG carregada:', window.API_CONFIG);
});

// Função para enviar notificação de treinamento agendado
async function sendTrainingNotificationEmail(colab, popCode, trainingDate) {
  try {
    if (!window.API_CONFIG) {
      console.warn('API_CONFIG não está configurada ainda');
      return { success: false, reason: 'config_not_ready' };
    }

    if (!DB || !DB.pops) {
      console.warn('Banco de dados não está pronto');
      return { success: false, reason: 'db_not_ready' };
    }

    const pop = DB.pops.find((item) => item.cod === popCode);
    if (!colab || !colab.email || !popCode) {
      console.warn('Dados incompletos para enviar email de treinamento');
      return { success: false, reason: 'incomplete_data' };
    }

    const payload = {
      email: colab.email,
      name: colab.nome,
      popCode: popCode,
      popTitle: pop?.titulo || '-',
      trainingDate: trainingDate ? formatDate(trainingDate) : null,
      sector: colab.setor,
    };

    console.log('Enviando email de treinamento:', payload);

    const response = await fetch(`${window.API_CONFIG.BASE_URL}${window.API_CONFIG.endpoints.sendTrainingNotification}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(window.API_CONFIG.timeout),
    });

    if (!response.ok) {
      throw new Error(`Erro HTTP: ${response.status}`);
    }

    const result = await response.json();
    console.log('Email de treinamento enviado:', result);
    return { success: true, data: result };
  } catch (error) {
    console.error('Erro ao enviar email de treinamento:', error);
    return { success: false, reason: error.message };
  }
}

// Função para notificar colaboradores sobre novo POP disponível
async function sendPopNotificationEmails(popCode, popTitle, sector, description = '') {
  try {
    if (!window.API_CONFIG) {
      console.warn('API_CONFIG não está configurada ainda');
      return { success: false, reason: 'config_not_ready' };
    }

    if (!DB || !DB.pops || !DB.colaboradores) {
      console.warn('Banco de dados não está pronto');
      return { success: false, reason: 'db_not_ready' };
    }

    const pop = DB.pops.find((item) => item.cod === popCode);
    if (!pop) {
      console.warn(`POP ${popCode} não encontrado`);
      return { success: false, reason: 'pop_not_found' };
    }

    const cargoList = splitList(pop.cargos);
    const colaboradoresParaNotificar = DB.colaboradores.filter((colab) => {
      if (!colab.email) return false;
      if (cargoList.length === 0) return true;
      return cargoList.some((cargo) => normalizeText(cargo) === normalizeText(colab.cargo));
    });

    if (colaboradoresParaNotificar.length === 0) {
      console.warn(`Nenhum colaborador para notificar do POP ${popCode}`);
      return { success: false, reason: 'no_recipients' };
    }

    const emails = colaboradoresParaNotificar.map((colab) => ({
      email: colab.email,
      name: colab.nome,
    }));

    const payload = {
      emails,
      popCode,
      popTitle,
      sector: sector || '-',
      description,
    };

    console.log('Enviando emails de POP:', payload);

    const response = await fetch(`${window.API_CONFIG.BASE_URL}${window.API_CONFIG.endpoints.sendPopNotification}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(window.API_CONFIG.timeout),
    });

    if (!response.ok) {
      throw new Error(`Erro HTTP: ${response.status}`);
    }

    const result = await response.json();
    console.log(`Emails de POP enviados para ${colaboradoresParaNotificar.length} colaboradores:`, result);
    return { success: true, data: result, recipientCount: colaboradoresParaNotificar.length };
  } catch (error) {
    console.error('Erro ao enviar emails de POP:', error);
    return { success: false, reason: error.message };
  }
}

// Verifica se o servidor de API está disponível
async function checkApiHealth() {
  try {
    if (!window.API_CONFIG) {
      console.warn('API_CONFIG não está configurada');
      return false;
    }

    const response = await fetch(`${window.API_CONFIG.BASE_URL}/health`, {
      signal: AbortSignal.timeout(5000),
    });
    return response.ok;
  } catch (error) {
    console.warn('API não está disponível:', error.message);
    return false;
  }
}

