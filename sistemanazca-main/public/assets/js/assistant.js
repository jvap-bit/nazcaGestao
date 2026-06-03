// ============================================
// CONFIGURAÇÃO E ESTADO
// ============================================

const AssistantState = {
  isListening: false,
  isProcessing: false,
  isSpeaking: false,
  recognition: null,
  synthesis: window.speechSynthesis,
  pendingAction: null,
  conversationContext: [],
  lastQuery: null
};

// Configurações
const ASSISTANT_CONFIG = {
  language: 'pt-BR',
  voiceRate: 1.0,
  voicePitch: 1.0,
  maxContextMessages: 10,
  confirmDestructiveActions: true
};

// ============================================
// INICIALIZAÇÃO DO RECONHECIMENTO DE VOZ
// ============================================

function initSpeechRecognition() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  
  if (!SpeechRecognition) {
    console.warn('Speech Recognition não suportado neste navegador');
    document.getElementById('voice-btn')?.classList.add('disabled');
    return null;
  }
  
  const recognition = new SpeechRecognition();
  recognition.lang = ASSISTANT_CONFIG.language;
  recognition.continuous = false;
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;
  
  recognition.onstart = () => {
    AssistantState.isListening = true;
    updateVoiceUI('listening');
    console.log('🎤 Escutando...');
  };
  
  recognition.onresult = (event) => {
    const transcript = Array.from(event.results)
      .map(result => result[0].transcript)
      .join('');
    
    const isFinal = event.results[event.results.length - 1].isFinal;
    
    if (isFinal) {
      processVoiceCommand(transcript);
    } else {
      showTranscriptPreview(transcript);
    }
  };
  
  recognition.onerror = (event) => {
    console.error('Erro no reconhecimento:', event.error);
    AssistantState.isListening = false;
    updateVoiceUI('idle');
    
    if (event.error === 'not-allowed') {
      addAssistantMessage('⚠️ Permissão de microfone negada. Por favor, permita o acesso ao microfone nas configurações do navegador.', 'warning');
    } else if (event.error === 'no-speech') {
      addAssistantMessage('Não ouvi nada. Pode repetir?', 'info');
    }
  };
  
  recognition.onend = () => {
    AssistantState.isListening = false;
    if (!AssistantState.isProcessing) {
      updateVoiceUI('idle');
    }
  };
  
  return recognition;
}

// ============================================
// CONTROLE DE VOZ
// ============================================

function toggleVoiceRecognition() {
  if (!AssistantState.recognition) {
    AssistantState.recognition = initSpeechRecognition();
  }
  
  if (!AssistantState.recognition) {
    showToast('Reconhecimento de voz não suportado', 'error');
    return;
  }
  
  if (AssistantState.isListening) {
    AssistantState.recognition.stop();
  } else {
    // Parar síntese se estiver falando
    if (AssistantState.isSpeaking) {
      AssistantState.synthesis.cancel();
    }
    
    try {
      AssistantState.recognition.start();
    } catch (e) {
      console.error('Erro ao iniciar reconhecimento:', e);
    }
  }
}

function updateVoiceUI(state) {
  const voiceBtn = document.getElementById('voice-btn');
  const micIcon = document.getElementById('mic-icon');
  const voiceStatus = document.getElementById('voice-status');
  
  voiceBtn?.classList.remove('listening', 'processing', 'speaking');
  
  switch (state) {
    case 'listening':
      voiceBtn?.classList.add('listening');
      micIcon.className = 'fa-solid fa-microphone';
      if (voiceStatus) {
        voiceStatus.textContent = '● Ouvindo...';
        voiceStatus.className = 'voice-status listening';
      }
      break;
      
    case 'processing':
      voiceBtn?.classList.add('processing');
      micIcon.className = 'fa-solid fa-spinner';
      if (voiceStatus) {
        voiceStatus.textContent = '⟳ Processando...';
        voiceStatus.className = 'voice-status processing';
      }
      break;
      
    case 'speaking':
      voiceBtn?.classList.add('speaking');
      micIcon.className = 'fa-solid fa-volume-high';
      if (voiceStatus) {
        voiceStatus.textContent = '🔊 Falando...';
        voiceStatus.className = 'voice-status speaking';
      }
      break;
      
    default:
      micIcon.className = 'fa-solid fa-microphone';
      if (voiceStatus) {
        voiceStatus.textContent = '';
        voiceStatus.className = 'voice-status';
      }
  }
}

function showTranscriptPreview(text) {
  let preview = document.getElementById('transcript-preview');
  if (!preview) {
    preview = document.createElement('div');
    preview.id = 'transcript-preview';
    preview.className = 'transcript-preview';
    const inputArea = document.querySelector('.chatbot-input-area');
    inputArea?.parentNode.insertBefore(preview, inputArea);
  }
  preview.textContent = `"${text}..."`;
}

function clearTranscriptPreview() {
  const preview = document.getElementById('transcript-preview');
  if (preview) preview.remove();
}

// ============================================
// SÍNTESE DE VOZ (TEXT-TO-SPEECH)
// ============================================

function speak(text, callback) {
  const voiceEnabled = document.getElementById('voice-response-toggle')?.checked ?? true;
  
  if (!voiceEnabled || !AssistantState.synthesis) {
    callback?.();
    return;
  }
  
  // Limpar texto de markdown e emojis para fala mais natural
  const cleanText = text
    .replace(/[*_#`]/g, '')
    .replace(/:\w+:/g, '')
    .replace(/[📋📚👥📊🎤⚠️✅❌🔍💾👋●⟳🔊]/g, '')
    .trim();
  
  if (!cleanText) {
    callback?.();
    return;
  }
  
  const utterance = new SpeechSynthesisUtterance(cleanText);
  utterance.lang = ASSISTANT_CONFIG.language;
  utterance.rate = ASSISTANT_CONFIG.voiceRate;
  utterance.pitch = ASSISTANT_CONFIG.voicePitch;
  
  // Tentar usar voz em português
  const voices = AssistantState.synthesis.getVoices();
  const ptVoice = voices.find(v => v.lang.startsWith('pt'));
  if (ptVoice) utterance.voice = ptVoice;
  
  utterance.onstart = () => {
    AssistantState.isSpeaking = true;
    updateVoiceUI('speaking');
  };
  
  utterance.onend = () => {
    AssistantState.isSpeaking = false;
    updateVoiceUI('idle');
    callback?.();
  };
  
  utterance.onerror = () => {
    AssistantState.isSpeaking = false;
    updateVoiceUI('idle');
    callback?.();
  };
  
  AssistantState.synthesis.speak(utterance);
}

// ============================================
// PROCESSAMENTO DE COMANDOS
// ============================================

function processVoiceCommand(transcript) {
  clearTranscriptPreview();
  AssistantState.isProcessing = true;
  updateVoiceUI('processing');
  
  // Adicionar mensagem do usuário
  addUserMessage(transcript);
  
  // Processar comando
  setTimeout(() => {
    const response = interpretCommand(transcript);
    AssistantState.isProcessing = false;
    
    addAssistantMessage(response.message, response.type);
    
    if (response.action) {
      executeAction(response.action);
    }
    
    // Falar resposta
    speak(response.message);
  }, 300);
}

function interpretCommand(input) {
  const text = input.toLowerCase().trim();
  
  // ============================================
  // COMANDOS DE CONSULTA (READ)
  // ============================================
  
  // Listar/Consultar POPs
  if (matches(text, ['listar pops', 'mostrar pops', 'quais pops', 'ver pops', 'todos os pops', 'quantos pops'])) {
    return queryPOPs(text);
  }
  
  // Consultar POP específico
  if (matches(text, ['pop ', 'sobre o pop', 'detalhes do pop', 'informações do pop'])) {
    const popCode = extractPOPCode(text);
    if (popCode) return getPOPDetails(popCode);
  }
  
  // Listar colaboradores
  if (matches(text, ['listar colaboradores', 'mostrar colaboradores', 'quais colaboradores', 'ver colaboradores', 'quantos colaboradores', 'funcionários'])) {
    return queryColaboradores(text);
  }
  
  // Listar treinamentos
  if (matches(text, ['listar treinamentos', 'mostrar treinamentos', 'treinamentos pendentes', 'quantos treinamentos', 'ver treinamentos'])) {
    return queryTreinamentos(text);
  }
  
  // Indicadores e métricas
  if (matches(text, ['indicadores', 'métricas', 'conformidade', 'estatísticas', 'dashboard', 'resumo'])) {
    return getIndicadores();
  }
  
  // POPs vencidos
  if (matches(text, ['pops vencidos', 'vencimentos', 'expirados', 'vencidos'])) {
    return getPOPsVencidos();
  }
  
  // POPs por setor
  if (matches(text, ['pops do setor', 'pops da', 'setor de'])) {
    const setor = extractSetor(text);
    if (setor) return getPOPsBySetor(setor);
  }
  
  // ============================================
  // COMANDOS DE CRIAÇÃO (CREATE)
  // ============================================
  
  // Novo POP
  if (matches(text, ['criar pop', 'novo pop', 'adicionar pop', 'cadastrar pop', 'registrar pop'])) {
    return initCreatePOP(text);
  }
  
  // Novo colaborador
  if (matches(text, ['criar colaborador', 'novo colaborador', 'adicionar colaborador', 'cadastrar colaborador', 'novo funcionário'])) {
    return initCreateColaborador(text);
  }
  
  // Novo treinamento
  if (matches(text, ['criar treinamento', 'novo treinamento', 'agendar treinamento', 'registrar treinamento'])) {
    return initCreateTreinamento(text);
  }
  
  // ============================================
  // COMANDOS DE ATUALIZAÇÃO (UPDATE)
  // ============================================
  
  // Editar POP
  if (matches(text, ['editar pop', 'atualizar pop', 'modificar pop', 'alterar pop'])) {
    const popCode = extractPOPCode(text);
    if (popCode) return initEditPOP(popCode);
    return { message: 'Qual POP você quer editar? Diga o código, por exemplo: "Editar POP CQ 005"', type: 'info' };
  }
  
  // Atualizar status
  if (matches(text, ['marcar como', 'alterar status', 'mudar status'])) {
    return initUpdateStatus(text);
  }
  
  // ============================================
  // COMANDOS DE EXCLUSÃO (DELETE)
  // ============================================
  
  // Excluir POP
  if (matches(text, ['excluir pop', 'deletar pop', 'remover pop', 'apagar pop'])) {
    const popCode = extractPOPCode(text);
    if (popCode) return initDeletePOP(popCode);
    return { message: 'Qual POP você quer excluir? Diga o código.', type: 'info' };
  }
  
  // ============================================
  // COMANDOS DE NAVEGAÇÃO
  // ============================================
  
  if (matches(text, ['ir para', 'abrir', 'mostrar página', 'navegar'])) {
    return navigateToPage(text);
  }
  
  // ============================================
  // COMANDOS ESPECIAIS
  // ============================================
  
  // Ajuda
  if (matches(text, ['ajuda', 'help', 'comandos', 'o que você pode fazer', 'como usar'])) {
    return getHelp();
  }
  
  // Confirmação de ação pendente
  if (AssistantState.pendingAction) {
    if (matches(text, ['sim', 'confirmar', 'pode', 'ok', 'confirmo', 'positivo'])) {
      return executePendingAction();
    }
    if (matches(text, ['não', 'cancelar', 'cancela', 'negativo', 'pare'])) {
      return cancelPendingAction();
    }
  }
  
  // Não entendeu
  return {
    message: `Não entendi "${input}". Tente comandos como:\n• "Listar POPs"\n• "Quantos treinamentos pendentes?"\n• "Criar novo POP"\n• "Editar POP CQ 005"\n\nDiga "ajuda" para ver todos os comandos.`,
    type: 'info'
  };
}

// ============================================
// FUNÇÕES DE CONSULTA (READ)
// ============================================

function queryPOPs(text) {
  const pops = getDB().pops || [];
  
  if (matches(text, ['quantos', 'total', 'número'])) {
    return {
      message: `📋 Temos **${pops.length} POPs** cadastrados no sistema.\n\n• Vigentes: ${pops.filter(p => p.status === 'Vigente').length}\n• Vencidos: ${pops.filter(p => p.status === 'Vencido').length}\n• Em revisão: ${pops.filter(p => p.status === 'Em revisão').length}`,
      type: 'query'
    };
  }
  
  // Listar primeiros POPs
  const sample = pops.slice(0, 5);
  const list = sample.map(p => `• **${p.cod}** - ${p.titulo} (${p.status})`).join('\n');
  
  return {
    message: `📋 **POPs cadastrados (${pops.length} total)**\n\n${list}\n\n${pops.length > 5 ? `...e mais ${pops.length - 5} POPs.` : ''}\n\nPara detalhes, diga o código do POP. Ex: "Detalhes do POP CQ 005"`,
    type: 'query'
  };
}

function getPOPDetails(code) {
  const pops = getDB().pops || [];
  const pop = pops.find(p => p.cod.toLowerCase() === code.toLowerCase());
  
  if (!pop) {
    return {
      message: `❌ POP "${code}" não encontrado. Verifique o código e tente novamente.`,
      type: 'error'
    };
  }
  
  return {
    message: `📋 **${pop.cod} - ${pop.titulo}**\n\n• **Versão:** ${pop.ver}\n• **Setor:** ${pop.setor}\n• **Status:** ${pop.status}\n• **Validade:** ${pop.validade || 'Não definida'}\n• **Cargos:** ${pop.cargos || 'Não especificados'}\n\n${pop.desc || ''}`,
    type: 'query',
    action: { type: 'highlight', data: { popCode: pop.cod } }
  };
}

function getPOPsVencidos() {
  const pops = getDB().pops || [];
  const vencidos = pops.filter(p => p.status === 'Vencido' || p.status === 'Vence em breve');
  
  if (vencidos.length === 0) {
    return {
      message: '✅ Ótima notícia! Não há POPs vencidos ou próximos do vencimento.',
      type: 'query'
    };
  }
  
  const list = vencidos.slice(0, 5).map(p => `• **${p.cod}** - ${p.titulo} (${p.status})`).join('\n');
  
  return {
    message: `⚠️ **POPs que precisam de atenção (${vencidos.length})**\n\n${list}`,
    type: 'warning'
  };
}

function getPOPsBySetor(setor) {
  const pops = getDB().pops || [];
  const filtered = pops.filter(p => p.setor?.toLowerCase().includes(setor.toLowerCase()));
  
  if (filtered.length === 0) {
    return {
      message: `Nenhum POP encontrado para o setor "${setor}".`,
      type: 'info'
    };
  }
  
  const list = filtered.slice(0, 5).map(p => `• **${p.cod}** - ${p.titulo}`).join('\n');
  
  return {
    message: `📋 **POPs do setor ${setor} (${filtered.length})**\n\n${list}`,
    type: 'query'
  };
}

function queryColaboradores(text) {
  const colaboradores = getDB().colaboradores || [];
  
  if (matches(text, ['quantos', 'total'])) {
    return {
      message: `👥 Temos **${colaboradores.length} colaboradores** cadastrados.`,
      type: 'query'
    };
  }
  
  const sample = colaboradores.slice(0, 5);
  const list = sample.map(c => `• **${c.nome}** - ${c.cargo} (${c.setor})`).join('\n');
  
  return {
    message: `👥 **Colaboradores (${colaboradores.length} total)**\n\n${list}${colaboradores.length > 5 ? `\n\n...e mais ${colaboradores.length - 5}.` : ''}`,
    type: 'query'
  };
}

function queryTreinamentos(text) {
  const treinamentos = getDB().treinamentos || [];
  const pendentes = treinamentos.filter(t => t.status === 'Pendente' || t.status === 'Atrasado');
  const concluidos = treinamentos.filter(t => t.status === 'Concluído');
  
  if (matches(text, ['pendentes', 'atrasados'])) {
    return {
      message: `📚 **Treinamentos pendentes: ${pendentes.length}**\n\n${pendentes.slice(0, 3).map(t => `• ${t.colaborador} - ${t.pop}`).join('\n') || 'Nenhum pendente!'}\n\nAtrasados: ${treinamentos.filter(t => t.status === 'Atrasado').length}`,
      type: pendentes.length > 0 ? 'warning' : 'query'
    };
  }
  
  return {
    message: `📚 **Treinamentos**\n\n• Total: ${treinamentos.length}\n• Concluídos: ${concluidos.length}\n• Pendentes: ${pendentes.length}\n\nDiga "treinamentos pendentes" para ver a lista.`,
    type: 'query'
  };
}

function getIndicadores() {
  const pops = getDB().pops || [];
  const treinamentos = getDB().treinamentos || [];
  const colaboradores = getDB().colaboradores || [];
  
  const vigentes = pops.filter(p => p.status === 'Vigente').length;
  const conformidade = pops.length > 0 ? Math.round((vigentes / pops.length) * 100) : 0;
  const pendentes = treinamentos.filter(t => t.status !== 'Concluído').length;
  
  return {
    message: `📊 **Indicadores do Sistema**\n\n• **POPs:** ${pops.length} cadastrados (${vigentes} vigentes)\n• **Conformidade:** ${conformidade}%\n• **Colaboradores:** ${colaboradores.length} ativos\n• **Treinamentos pendentes:** ${pendentes}`,
    type: 'query',
    action: { type: 'navigate', data: { page: 'indicadores' } }
  };
}

// ============================================
// FUNÇÕES DE CRIAÇÃO (CREATE)
// ============================================

function initCreatePOP(text) {
  // Extrair dados do comando se fornecidos
  const titulo = extractAfter(text, ['chamado', 'com título', 'título', 'nome']);
  const setor = extractSetor(text);
  
  if (titulo) {
    // Criar POP com dados extraídos
    const newPop = {
      cod: generatePOPCode(),
      titulo: titulo,
      ver: '01',
      setor: setor || 'Qualidade',
      cargos: '',
      validade: '',
      status: 'Em revisão',
      desc: ''
    };
    
    AssistantState.pendingAction = {
      type: 'createPOP',
      data: newPop
    };
    
    return {
      message: `📋 Vou criar o POP:\n\n• **Código:** ${newPop.cod}\n• **Título:** ${newPop.titulo}\n• **Setor:** ${newPop.setor}\n• **Status:** Em revisão\n\n**Confirma a criação?** (Sim/Não)`,
      type: 'create'
    };
  }
  
  // Abrir modal para preenchimento completo
  return {
    message: '📋 Abrindo formulário para cadastro de novo POP...',
    type: 'create',
    action: { type: 'openModal', data: { modal: 'novoPop' } }
  };
}

function initCreateColaborador(text) {
  return {
    message: '👥 Abrindo formulário para cadastro de novo colaborador...',
    type: 'create',
    action: { type: 'openModal', data: { modal: 'novoColab' } }
  };
}

function initCreateTreinamento(text) {
  const isAgendar = matches(text, ['agendar']);
  const mode = isAgendar ? 'agendar' : 'registrar';
  
  return {
    message: `📚 Abrindo formulário para ${isAgendar ? 'agendar' : 'registrar'} treinamento...`,
    type: 'create',
    action: { type: 'openTrainingModal', data: { mode } }
  };
}

// ============================================
// FUNÇÕES DE ATUALIZAÇÃO (UPDATE)
// ============================================

function initEditPOP(code) {
  const pops = getDB().pops || [];
  const index = pops.findIndex(p => p.cod.toLowerCase() === code.toLowerCase());
  
  if (index === -1) {
    return {
      message: `❌ POP "${code}" não encontrado.`,
      type: 'error'
    };
  }
  
  return {
    message: `📝 Abrindo editor para o POP ${code}...`,
    type: 'update',
    action: { type: 'editPOP', data: { index } }
  };
}

function initUpdateStatus(text) {
  const popCode = extractPOPCode(text);
  let newStatus = null;
  
  if (matches(text, ['vigente'])) newStatus = 'Vigente';
  else if (matches(text, ['vencido'])) newStatus = 'Vencido';
  else if (matches(text, ['revisão', 'em revisão'])) newStatus = 'Em revisão';
  
  if (!popCode || !newStatus) {
    return {
      message: 'Por favor, especifique o POP e o status. Ex: "Marcar POP CQ 005 como vigente"',
      type: 'info'
    };
  }
  
  const pops = getDB().pops || [];
  const index = pops.findIndex(p => p.cod.toLowerCase() === popCode.toLowerCase());
  
  if (index === -1) {
    return {
      message: `❌ POP "${popCode}" não encontrado.`,
      type: 'error'
    };
  }
  
  AssistantState.pendingAction = {
    type: 'updateStatus',
    data: { index, newStatus, popCode }
  };
  
  return {
    message: `Alterar status do **${popCode}** para **${newStatus}**?\n\n(Sim/Não)`,
    type: 'update'
  };
}

// ============================================
// FUNÇÕES DE EXCLUSÃO (DELETE)
// ============================================

function initDeletePOP(code) {
  const pops = getDB().pops || [];
  const index = pops.findIndex(p => p.cod.toLowerCase() === code.toLowerCase());
  
  if (index === -1) {
    return {
      message: `❌ POP "${code}" não encontrado.`,
      type: 'error'
    };
  }
  
  const pop = pops[index];
  
  AssistantState.pendingAction = {
    type: 'deletePOP',
    data: { index, code: pop.cod, titulo: pop.titulo }
  };
  
  return {
    message: `⚠️ **Atenção:** Você está prestes a excluir:\n\n**${pop.cod}** - ${pop.titulo}\n\nEsta ação não pode ser desfeita. **Confirma a exclusão?** (Sim/Não)`,
    type: 'delete'
  };
}

// ============================================
// EXECUÇÃO DE AÇÕES
// ============================================

function executeAction(action) {
  switch (action.type) {
    case 'navigate':
      const navBtn = document.querySelector(`[onclick*="nav('${action.data.page}'"]`);
      if (navBtn) navBtn.click();
      break;
      
    case 'openModal':
      openModal(action.data.modal);
      break;
      
    case 'openTrainingModal':
      openTrainingModal(action.data.mode);
      break;
      
    case 'editPOP':
      openPopModal(action.data.index);
      break;
      
    case 'highlight':
      // Implementar destaque visual se necessário
      break;
  }
}

function executePendingAction() {
  const action = AssistantState.pendingAction;
  AssistantState.pendingAction = null;
  
  if (!action) {
    return { message: 'Nenhuma ação pendente.', type: 'info' };
  }
  
  const db = getDB();
  
  switch (action.type) {
    case 'createPOP':
      db.pops = db.pops || [];
      db.pops.push(action.data);
      saveDB(db);
      renderPops();
      return {
        message: `✅ POP **${action.data.cod}** criado com sucesso!\n\nTítulo: ${action.data.titulo}`,
        type: 'success'
      };
      
    case 'updateStatus':
      db.pops[action.data.index].status = action.data.newStatus;
      saveDB(db);
      renderPops();
      return {
        message: `✅ Status do **${action.data.popCode}** alterado para **${action.data.newStatus}**.`,
        type: 'success'
      };
      
    case 'deletePOP':
      db.pops.splice(action.data.index, 1);
      saveDB(db);
      renderPops();
      return {
        message: `✅ POP **${action.data.code}** excluído com sucesso.`,
        type: 'success'
      };
      
    default:
      return { message: 'Ação não reconhecida.', type: 'error' };
  }
}

function cancelPendingAction() {
  AssistantState.pendingAction = null;
  return {
    message: '❌ Ação cancelada.',
    type: 'info'
  };
}

// ============================================
// NAVEGAÇÃO
// ============================================

function navigateToPage(text) {
  const pages = {
    'dashboard': ['dashboard', 'início', 'home', 'principal'],
    'pops': ['pops', 'procedimentos', 'documentos'],
    'treinamentos': ['treinamentos', 'treinamento'],
    'colaboradores': ['colaboradores', 'funcionários', 'pessoas', 'equipe'],
    'cargos': ['cargos', 'setores'],
    'indicadores': ['indicadores', 'métricas', 'relatórios'],
    'alertas': ['alertas', 'notificações']
  };
  
  for (const [page, keywords] of Object.entries(pages)) {
    if (keywords.some(k => text.includes(k))) {
      return {
        message: `📍 Navegando para ${page}...`,
        type: 'query',
        action: { type: 'navigate', data: { page } }
      };
    }
  }
  
  return {
    message: 'Qual página você quer abrir? (Dashboard, POPs, Treinamentos, Colaboradores, Indicadores, Alertas)',
    type: 'info'
  };
}

// ============================================
// AJUDA
// ============================================

function getHelp() {
  return {
    message: `🤖 **Comandos disponíveis:**\n\n**Consultas:**\n• "Listar POPs"\n• "Quantos treinamentos pendentes?"\n• "POPs vencidos"\n• "Ver indicadores"\n• "POPs do setor Qualidade"\n\n**Criar:**\n• "Criar novo POP"\n• "Cadastrar colaborador"\n• "Agendar treinamento"\n\n**Editar:**\n• "Editar POP CQ 005"\n• "Marcar POP AL 001 como vigente"\n\n**Excluir:**\n• "Excluir POP CQ 005"\n\n**Navegação:**\n• "Ir para Dashboard"\n• "Abrir Treinamentos"`,
    type: 'info'
  };
}

// ============================================
// UTILITÁRIOS
// ============================================

function matches(text, keywords) {
  return keywords.some(k => text.includes(k));
}

function extractPOPCode(text) {
  // Padrões: "POP-001", "POP 001", "CQ 005", "AL-001"
  const match = text.match(/\b([A-Za-z]{2,3}[\s\-]?\d{2,3})\b/i);
  return match ? match[1].toUpperCase().replace('-', ' ') : null;
}

function extractSetor(text) {
  const setores = ['qualidade', 'produção', 'almoxarifado', 'p&d', 'expedição', 'manutenção', 'pcp'];
  for (const setor of setores) {
    if (text.toLowerCase().includes(setor)) {
      return setor.charAt(0).toUpperCase() + setor.slice(1);
    }
  }
  return null;
}

function extractAfter(text, keywords) {
  for (const keyword of keywords) {
    const index = text.indexOf(keyword);
    if (index !== -1) {
      return text.substring(index + keyword.length).trim();
    }
  }
  return null;
}

function generatePOPCode() {
  const pops = getDB().pops || [];
  const existingCodes = pops.map(p => {
    const match = p.cod.match(/\d+/);
    return match ? parseInt(match[0]) : 0;
  });
  const maxCode = Math.max(0, ...existingCodes);
  return `NV ${String(maxCode + 1).padStart(3, '0')}`;
}

function getDB() {
  try {
    return JSON.parse(localStorage.getItem('nazcaDB')) || { pops: DEFAULT_DB.pops, treinamentos: [], colaboradores: [] };
  } catch {
    return { pops: DEFAULT_DB.pops, treinamentos: [], colaboradores: [] };
  }
}

function saveDB(db) {
  localStorage.setItem('nazcaDB', JSON.stringify(db));
}

// ============================================
// UI DO CHAT
// ============================================

function addUserMessage(text) {
  const container = document.getElementById('chatbot-messages');
  const time = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  
  const html = `
    <div class="message-group user-msg">
      <div class="message-bubble">${escapeHtml(text)}</div>
      <span class="message-time">${time}</span>
    </div>
  `;
  
  container.insertAdjacentHTML('beforeend', html);
  container.scrollTop = container.scrollHeight;
}

function addAssistantMessage(text, type = 'info') {
  const container = document.getElementById('chatbot-messages');
  const time = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  
  const typeClass = type === 'error' ? 'error-message' : 
                    type === 'warning' ? 'warning-message' : 
                    type === 'success' || type === 'create' || type === 'update' ? 'action-message' : '';
  
  const badgeMap = {
    'query': '<span class="command-badge query"><i class="fa-solid fa-magnifying-glass"></i> Consulta</span>',
    'create': '<span class="command-badge create"><i class="fa-solid fa-plus"></i> Criar</span>',
    'update': '<span class="command-badge update"><i class="fa-solid fa-pen"></i> Editar</span>',
    'delete': '<span class="command-badge delete"><i class="fa-solid fa-trash"></i> Excluir</span>',
    'success': '<span class="command-badge create"><i class="fa-solid fa-check"></i> Sucesso</span>'
  };
  
  const badge = badgeMap[type] || '';
  
  // Converter markdown básico para HTML
  const htmlText = text
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br>')
    .replace(/• /g, '&bull; ');
  
  const html = `
    <div class="message-group assistant-msg">
      <div class="message-bubble ${typeClass}">
        ${badge}
        <div>${htmlText}</div>
      </div>
      <span class="message-time">${time}</span>
    </div>
  `;
  
  container.insertAdjacentHTML('beforeend', html);
  container.scrollTop = container.scrollHeight;
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// ============================================
// INTEGRAÇÃO COM CHAT EXISTENTE
// ============================================

// Sobrescrever função de envio de mensagem
const originalSendChatMessage = window.sendChatMessage;

window.sendChatMessage = function() {
  const input = document.getElementById('chatbot-input');
  const text = input.value.trim();
  
  if (!text) return;
  
  input.value = '';
  processVoiceCommand(text);
};

// ============================================
// INICIALIZAÇÃO
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  // Carregar vozes
  if (window.speechSynthesis) {
    speechSynthesis.onvoiceschanged = () => {
      const voices = speechSynthesis.getVoices();
      console.log('Vozes disponíveis:', voices.length);
    };
  }
  
  // Inicializar reconhecimento (lazy)
  console.log('🤖 Assistente NazcaGestão inicializado');
});

// Expor funções globalmente
window.toggleVoiceRecognition = toggleVoiceRecognition;
window.AssistantState = AssistantState;
 
