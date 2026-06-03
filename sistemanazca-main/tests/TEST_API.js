// Arquivo para testar a integração de emails
// Abra este arquivo no DevTools do navegador ou em um Node.js REPL

// 1. Teste de envio de email de treinamento
async function testarEmailTreinamento() {
  const colab = {
    nome: 'João Silva',
    email: 'joao@empresa.com',
    setor: 'Qualidade'
  };

  const result = await sendTrainingNotificationEmail(
    colab,
    'POP-042',
    '2026-05-15'
  );

  console.log('Resultado:', result);
}

// 2. Teste de envio de email de POP
async function testarEmailPop() {
  const result = await sendPopNotificationEmails(
    'POP-050',
    'Novo Procedimento de Análise',
    'Produção',
    'Descrição detalhada do procedimento'
  );

  console.log('Resultado:', result);
}

// 3. Teste de saúde da API
async function testarSaudeAPI() {
  const isHealthy = await checkApiHealth();
  console.log('API está saudável:', isHealthy);
}

// 4. Teste de configuração
function testarConfiguracao() {
  console.log('Configuração da API:');
  console.log('- URL Base:', API_CONFIG.BASE_URL);
  console.log('- Endpoint de Treinamento:', API_CONFIG.endpoints.sendTrainingNotification);
  console.log('- Endpoint de POP:', API_CONFIG.endpoints.sendPopNotification);
  console.log('- Timeout:', API_CONFIG.timeout, 'ms');
}

// Como usar:
// 1. Copie e cole testarConfiguracao() no console do navegador
// 2. Verifique a configuração
// 3. Copie e cole testarSaudeAPI() para verificar se o backend está rodando
// 4. Copie e cole testarEmailTreinamento() para enviar um email de teste
// 5. Copie e cole testarEmailPop() para enviar emails de POP

console.log('Testes disponíveis:');
console.log('- testarConfiguracao()');
console.log('- testarSaudeAPI()');
console.log('- testarEmailTreinamento()');
console.log('- testarEmailPop()');
