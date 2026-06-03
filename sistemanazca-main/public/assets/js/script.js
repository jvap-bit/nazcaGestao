// Chaves e estado persistido do aplicativo.
const STORAGE_KEY = 'nazca_db_v3';
const EMPTY_VALUE = '-';

let DB = cloneDb(DEFAULT_DB);
let detailContext = { type: null, index: null };
let treinamentoEditIndex = null; // <-- Nova variável adicionada aqui!

// Cores usadas nos avatares automáticos.
const avColors = ['av-blue', 'av-teal', 'av-amber', 'av-purple', 'av-red'];

// Configuração do topo: título, botão principal e ação por página.
  pageConfig = {
  dashboard: { title: 'Dashboard', btnLabel: 'Novo POP', btnAction: 'openPopModal()' },
  pops: { title: 'Gestao de POPs', btnLabel: 'Novo POP', btnAction: 'openPopModal()' },
  treinamentos: { title: 'Treinamentos', btnLabel: 'Agendar treinamento', btnAction: 'openTrainingModal("agendar")' },
  colaboradores: { title: 'Colaboradores', btnLabel: 'Novo colaborador', btnAction: 'openModal("novoColab")' },
  cargos: { title: 'Cargos & Setores', btnLabel: 'Novo cargo', btnAction: 'openModal("novoCargo")' },
  indicadores: { title: 'Indicadores de Conformidade', btnLabel: 'Exportar relatorio', btnAction: 'exportPowerBI()' },
  alertas: { title: 'Central de Alertas' },
  calendario: { title: 'Calendário Inteligente' },
};

// Cria uma cópia profunda do banco em memória.
function cloneDb(source) {
  return JSON.parse(JSON.stringify(source || {}));
}

// Gera um avatar com iniciais e cor baseada no nome.
function av(name) {
  const safeName = (name || 'Usuario').trim();
  const cls = avColors[safeName.charCodeAt(0) % avColors.length];
  const ini = safeName
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .substring(0, 2)
    .toUpperCase();
  return `<div class="av ${cls}">${ini || 'NA'}</div>`;
}

// Monta o badge visual de status com ícone e cor.
function tag(status) {
  const map = {
    Vigente: 'ok',
    Concluido: 'ok',
    'Concluído': 'ok',
    Vencido: 'danger',
    Pendente: 'danger',
    Atrasado: 'danger',
    Obsoleto: 'danger',
    'Vence em breve': 'warn',
    Agendado: 'warn',
    'Para Reescrever': 'warn',
    'Em revisao': 'review',
    'Em revisão': 'review',
  };
  const icons = {
    Vigente: 'fa-check',
    Concluido: 'fa-check',
    'Concluído': 'fa-check',
    Vencido: 'fa-xmark',
    Pendente: 'fa-clock',
    Atrasado: 'fa-triangle-exclamation',
    Obsoleto: 'fa-ban',
    'Vence em breve': 'fa-triangle-exclamation',
    Agendado: 'fa-calendar',
    'Para Reescrever': 'fa-pen-to-square',
    'Em revisao': 'fa-arrows-rotate',
    'Em revisão': 'fa-arrows-rotate',
  };
  const css = map[status] || 'pending';
  const icon = icons[status] || 'fa-circle';
  return `<span class="tag tag-${css}"><i class="fa-solid ${icon}" style="font-size:10px;margin-right:2px"></i>${status}</span>`;
}

// Renderiza a barra de progresso de conformidade.
function progBar(pct) {
  const value = Number.isFinite(pct) ? pct : 0;
  const col = value >= 90 ? 'var(--teal)' : value >= 70 ? 'var(--blue)' : value >= 50 ? 'var(--amber)' : 'var(--red)';
  const txt = value >= 90 ? 'var(--teal)' : value >= 70 ? 'var(--blue)' : value >= 50 ? 'var(--amber)' : 'var(--red)';
  return `<div style="display:flex;align-items:center;gap:8px"><div class="prog-bg"><div class="prog-fill" style="width:${value}%;background:${col}"></div></div><span style="font-size:11px;font-weight:600;min-width:32px;color:${txt}">${value}%</span></div>`;
}

// Normaliza texto removendo acentos e espaços extras.
function normalizeText(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

// Padroniza códigos para comparação sem diferenças de caixa ou espaço.
function toComparableCode(value) {
  return normalizeText(value).replace(/\s+/g, ' ').toUpperCase();
}

// Limpa valores vazios e substitui marcadores por um fallback.
function sanitizeValue(value, fallback = EMPTY_VALUE) {
  const text = String(value ?? '').trim();
  if (text === '-' || text === '—' || text === '–') return fallback;
  return text || fallback;
}

// Normaliza o e-mail para validação e armazenamento.
function normalizeEmail(value) {
  return String(value ?? '').trim();
}

// Valida se o texto tem formato básico de e-mail.
function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizeEmail(value));
}

// Garante a estrutura esperada de um colaborador.
// obrig é sempre derivado: conc + pend — nunca lido do banco diretamente.
function normalizeColaborador(colab) {
  const conc = Number(colab?.conc) || 0;
  const pend = Number(colab?.pend) || 0;

  return {
    nome: sanitizeValue(colab?.nome, ''),
    cargo: sanitizeValue(colab?.cargo, 'Sem cargo'),
    setor: sanitizeValue(colab?.setor),
    email: normalizeEmail(colab?.email),
    status: colab?.status || 'Ativo',
    conc,
    pend,
    obrig: conc + pend,
  };
}

// Monta o link mailto usado no aviso automático de treinamento.
function buildTrainingMailto(colab, popCode, data, mode) {
  const pop = DB.pops.find((item) => item.cod === popCode);
  const subject = `NazcaGestão - Treinamento ${mode === 'agendar' ? 'agendado' : 'registrado'}: ${popCode}`;
  const body = [
    `Olá, ${colab.nome}.`,
    '',
    `Seu treinamento foi ${mode === 'agendar' ? 'agendado' : 'registrado'} no sistema NazcaGestão.`,
    `POP: ${pop?.cod || popCode} - ${pop?.titulo || EMPTY_VALUE}`,
    `Setor: ${sanitizeValue(pop?.setor, colab.setor)}`,
    `Data: ${data ? formatDate(data) : 'A definir'}`,
    '',
    'Acesse o sistema para acompanhar os detalhes.',
  ].join('\n');

  return `mailto:${encodeURIComponent(colab.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

// Dispara a abertura do e-mail para o colaborador selecionado.
function triggerTrainingEmail(colabName, popCode, data, mode) {
  const colab = DB.colaboradores.find((item) => item.nome === colabName);
  if (!colab || !colab.email) return false;

  const link = document.createElement('a');
  link.href = buildTrainingMailto(colab, popCode, data, mode);
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  link.remove();
  return true;
}

// Converte data ISO para o formato exibido no sistema.
function formatDate(isoDate) {
  if (!isoDate) return EMPTY_VALUE;
  const [year, month, day] = String(isoDate).split('-');
  if (!year || !month || !day) return EMPTY_VALUE;
  return `${day}/${month}/${year}`;
}

// Converte data exibida para o formato aceito por input[type=date].
function toInputDate(displayDate) {
  if (!displayDate || displayDate === EMPTY_VALUE) return '';
  const parts = String(displayDate).split('/');
  if (parts.length !== 3) return '';
  const [day, month, year] = parts;
  return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
}

// Converte células de planilha para a data amigável do app.
function excelDateToDisplay(value) {
  if (value == null || value === '') return EMPTY_VALUE;
  if (typeof value === 'number' && window.XLSX && XLSX.SSF) {
    const parsed = XLSX.SSF.parse_date_code(value);
    if (parsed && parsed.y && parsed.m && parsed.d) {
      return `${String(parsed.d).padStart(2, '0')}/${String(parsed.m).padStart(2, '0')}/${parsed.y}`;
    }
  }
  const text = String(value).trim();
  if (!text) return EMPTY_VALUE;
  if (/^\d{4}-\d{2}-\d{2}$/.test(text)) return formatDate(text);
  if (/^\d{2}\/\d{2}\/\d{4}$/.test(text)) return text;
  return EMPTY_VALUE;
}

// Calcula o status do POP a partir da validade.
function computePopStatus(validade, currentStatus) {
  if (currentStatus === 'Em revisão') return currentStatus;
  if (!validade || validade === EMPTY_VALUE) return currentStatus || 'Vigente';

  const [day, month, year] = validade.split('/');
  const dueDate = new Date(Number(year), Number(month) - 1, Number(day));
  if (Number.isNaN(dueDate.getTime())) return currentStatus || 'Vigente';

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  dueDate.setHours(0, 0, 0, 0);
  const diffDays = Math.round((dueDate - today) / 86400000);

  if (diffDays < 0) return 'Vencido';
  if (diffDays <= 30) return 'Vence em breve';
  return 'Vigente';
}

// Traduz o status importado da planilha para o vocabulário do app.
function normalizeImportedStatus(value) {
  const status = normalizeText(value).toUpperCase();
  if (status.includes('OBSOLETO') || status.includes('CANCELADO') || status.includes('INATIVO')) return 'Vencido';
  if (status.includes('REVISAO')) return 'Em revisão';
  if (status.includes('VENCE')) return 'Vence em breve';
  if (status.includes('PEND')) return 'Pendente';
  return 'Vigente';
}

// Garante o formato final esperado para um POP.
function normalizePop(pop) {
  const normalized = {
    cod: sanitizeValue(pop.cod),
    titulo: sanitizeValue(pop.titulo || pop.descricao),
    ver: sanitizeValue(pop.ver, '01'),
    setor: sanitizeValue(pop.setor),
    cargos: sanitizeValue(pop.cargos),
    validade: sanitizeValue(pop.validade),
    status: sanitizeValue(pop.status, 'Vigente'),
    desc: sanitizeValue(pop.desc || pop.titulo || pop.descricao),
    origem: sanitizeValue(pop.origem, 'Sistema'),
  };
  normalized.status = computePopStatus(normalized.validade, normalized.status);
  return normalized;
}

// Ajusta o banco para que todas as coleções existam e estejam normalizadas.
function ensureDbShape() {
  DB.pops = Array.isArray(DB.pops) ? DB.pops.map(normalizePop) : [];
  DB.treinamentos = Array.isArray(DB.treinamentos) ? DB.treinamentos : [];
  DB.colaboradores = Array.isArray(DB.colaboradores) ? DB.colaboradores.map(normalizeColaborador) : [];
  DB.cargos = Array.isArray(DB.cargos) ? DB.cargos : [];
  DB.setores = Array.isArray(DB.setores) ? DB.setores : [];
}

// Persiste o banco atual no localStorage.
function saveToLocalStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(DB));
}

// Carrega o banco salvo e reconstrói os dados derivados.
function loadFromLocalStorage() {
  const savedData = localStorage.getItem(STORAGE_KEY);
  DB = savedData ? JSON.parse(savedData) : cloneDb(DEFAULT_DB);
  ensureDbShape();
  refreshDerivedData();
}

// Recalcula listas derivadas como setores, cargos e ordenações.
// IMPORTANTE: sincroniza conc/pend de cada colaborador a partir de DB.treinamentos reais,
// garantindo que todas as métricas do dashboard reflitam os dados mais recentes.
function refreshDerivedData() {
  DB.pops = DB.pops.map(normalizePop).sort((a, b) => a.cod.localeCompare(b.cod, 'pt-BR'));

  // Deriva conc e pend de cada colaborador a partir dos treinamentos registrados.
  // Isso garante que conformidade, badges e métricas fiquem sempre sincronizados
  // sem depender de campos manuais que ficam desatualizados.
  DB.colaboradores = DB.colaboradores.map((colab) => {
    const treinColab = DB.treinamentos.filter((t) => t.colab === colab.nome);
    const conc = treinColab.filter((t) => t.status === 'Concluído' || t.status === 'Concluido').length;
    const pend = treinColab.filter((t) => t.status !== 'Concluído' && t.status !== 'Concluido').length;
    return { ...colab, conc, pend, obrig: conc + pend };
  });

  const sectorMap = new Map();
  DB.pops.forEach((pop) => {
    if (!sectorMap.has(pop.setor)) {
      sectorMap.set(pop.setor, { nome: pop.setor, pops: 0, colab: 0, cor: pickSectorColor(sectorMap.size) });
    }
    sectorMap.get(pop.setor).pops += 1;
  });

  DB.colaboradores.forEach((colab) => {
    const setor = sanitizeValue(colab.setor);
    if (!sectorMap.has(setor)) {
      sectorMap.set(setor, { nome: setor, pops: 0, colab: 0, cor: pickSectorColor(sectorMap.size) });
    }
    sectorMap.get(setor).colab += 1;
  });

  DB.setores = Array.from(sectorMap.values()).sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));

  DB.cargos = DB.cargos.map((cargo) => {
    const colabCount = DB.colaboradores.filter((colab) => normalizeText(colab.cargo) === normalizeText(cargo.cargo)).length;
    return {
      cargo: sanitizeValue(cargo.cargo),
      setor: sanitizeValue(cargo.setor),
      pops: Number(cargo.pops) || 0,
      colab: colabCount,
    };
  });
}

// Escolhe uma cor da paleta para identificar cada setor.
function pickSectorColor(index) {
  const palette = ['#a1213d', '#12544d', '#db6645', '#262e45', '#0f766e', '#7c3aed', '#1d4ed8', '#b45309'];
  return palette[index % palette.length];
}

// Atualiza os indicadores resumidos do dashboard.
// Pendentes = somente Atrasados (não inclui Agendados no prazo, evitando alarme falso).
// Conformidade calculada sobre conc/pend já sincronizados com DB.treinamentos.
function updateSummaryMetrics() {
  const totalPops  = DB.pops.length;
  const totalColab = DB.colaboradores.length;

  // Conta apenas treinamentos realmente atrasados/pendentes (não inclui Agendados no prazo)
  const atrasados  = DB.treinamentos.filter((t) =>
    t.status === 'Atrasado' || t.status === 'Pendente'
  ).length;
  // Agendados = compromissos futuros (exibidos separado para não inflar o vermelho)
  const agendados  = DB.treinamentos.filter((t) => t.status === 'Agendado').length;
  const pendingTrein = atrasados; // badge vermelho só para atrasados/pendentes

  // Conformidade: usa conc/pend derivados de DB.treinamentos via refreshDerivedData
  // Nova regra: conformidade geral é calculada com base na média de todas as conformidades do setor
  let totalSectorCompliance = 0;
  let activeSectors = 0;

  DB.setores.forEach((setor) => {
    const colabsDoSetor = DB.colaboradores.filter(c => c.setor === setor.nome);
    const totalObrig = colabsDoSetor.reduce((sum, c) => sum + (Number(c.obrig) || 0), 0);
    const totalConc = colabsDoSetor.reduce((sum, c) => sum + (Number(c.conc) || 0), 0);
    
    if (totalObrig > 0) {
      totalSectorCompliance += (totalConc / totalObrig) * 100;
      activeSectors++;
    }
  });

  const compliance = activeSectors > 0 ? Math.round(totalSectorCompliance / activeSectors) : 0;

  setText('m-pops',  totalPops);
  setText('m-colab', totalColab);
  setText('m-pend',  pendingTrein);
  setText('nb-pend', pendingTrein);
  setText('m-conf',  `${compliance}%`);
  setText('ind-m-conf', `${compliance}%`);
}

// Popula os 3 cards de métricas da página de Treinamentos com dados reais de DB.treinamentos.
// Realizado no mês: concluídos no mês corrente.
// Atrasados/Urgentes: status Atrasado ou Agendados com prazo já vencido.
// Evidências: % de treinamentos concluídos que têm evidência registrada.
function updateTrainingPageMetrics() {
  const now   = new Date();
  const mes   = now.getMonth();
  const ano   = now.getFullYear();

  const concluidos = DB.treinamentos.filter((t) => t.status === 'Concluído' || t.status === 'Concluido');

  // Realizados no mês corrente
  const realizadosMes = concluidos.filter((t) => {
    if (!t.data || t.data === EMPTY_VALUE) return false;
    const parts = t.data.split('/');
    if (parts.length !== 3) return false;
    const d = new Date(Number(parts[2]), Number(parts[1]) - 1, Number(parts[0]));
    return d.getMonth() === mes && d.getFullYear() === ano;
  }).length;

  // Atrasados: status Atrasado + Agendados com prazo já vencido
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  const urgentes = DB.treinamentos.filter((t) => {
    if (t.status === 'Atrasado') return true;
    if (t.status === 'Agendado' && t.data && t.data !== EMPTY_VALUE) {
      const parts = t.data.split('/');
      if (parts.length === 3) {
        const prazo = new Date(Number(parts[2]), Number(parts[1]) - 1, Number(parts[0]));
        return prazo < hoje;
      }
    }
    return false;
  }).length;

  // % de concluídos que têm evidência registrada
  const comEvidencia = concluidos.filter((t) => t.evid && t.evid !== EMPTY_VALUE).length;
  const pctEvidencia = concluidos.length ? Math.round((comEvidencia / concluidos.length) * 100) : 0;

  setText('tr-realizados', realizadosMes);
  setText('tr-urgentes',   urgentes);
  setText('tr-evidencias', `${pctEvidencia}%`);
}

// Escreve texto em um elemento, se ele existir.
function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

// Atualiza automaticamente o status de treinamentos Agendados cujo prazo já venceu.
// Chamado em renderAll() antes de qualquer renderização para manter o banco consistente.
// Não persiste (saveToLocalStorage) aqui — a próxima ação do usuário fará isso.
function syncTrainingStatuses() {
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);

  let changed = false;
  DB.treinamentos.forEach((t) => {
    if (t.status !== 'Agendado') return;
    if (!t.data || t.data === EMPTY_VALUE) return;
    const parts = t.data.split('/');
    if (parts.length !== 3) return;
    const prazo = new Date(Number(parts[2]), Number(parts[1]) - 1, Number(parts[0]));
    if (prazo < hoje) {
      t.status = 'Atrasado';
      changed = true;
    }
  });

  if (changed) saveToLocalStorage();
}

// Busca os treinamentos vinculados a um POP.
function getLinkedTrainings(popCode) {
  return DB.treinamentos.filter((item) => item.pop === popCode);
}

// Define o peso de risco de acordo com o status do POP.
function getStatusWeight(status) {
  if (status === 'Vencido') return 35;
  if (status === 'Em revisão' || status === 'Em revisao') return 24;
  if (status === 'Vence em breve') return 18;
  return 8;
}

// Converte a pontuação em nível de risco.
function getRiskLevel(score) {
  if (score >= 85) return { key: 'critical', label: 'Critico' };
  if (score >= 65) return { key: 'high', label: 'Alto' };
  if (score >= 40) return { key: 'medium', label: 'Moderado' };
  return { key: 'low', label: 'Baixo' };
}

// Quebra listas separadas por vírgula em arrays limpos.
function splitList(value) {
  return String(value || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
    .filter((item) => item !== EMPTY_VALUE);
}

// Extrai setores citados na descrição do POP.
function parsePopSectors(pop) {
  const match = String(pop.desc || '').match(/Setores:\s*(.+)$/i);
  if (!match) return pop.setor && pop.setor !== EMPTY_VALUE ? [pop.setor] : [];
  return match[1].split(',').map((item) => item.trim()).filter(Boolean);
}

// Calcula o risco por POP, setor e cargo.
function getRiskAnalysis() {
  const popResults = DB.pops.map((pop) => {
    // Cada POP recebe uma nota com base em status, cobertura e validade.
    const trainings = getLinkedTrainings(pop.cod);
    const completedTrainings = trainings.filter((item) => item.status === 'Concluído' || item.status === 'Concluido').length;
    const scheduledTrainings = trainings.filter((item) => item.status === 'Agendado').length;
    const cargoList = splitList(pop.cargos);
    const sectors = parsePopSectors(pop);
    const missingTrainingPenalty = trainings.length === 0 ? 26 : Math.max(0, 18 - completedTrainings * 3);
    const scopeScore = Math.min(22, cargoList.length * 2 + sectors.length * 3);
    const statusScore = getStatusWeight(pop.status);
    const planningPenalty = scheduledTrainings > 0 ? 0 : 10;
    const noValidityPenalty = pop.validade === EMPTY_VALUE ? 5 : 0;
    const score = Math.min(100, statusScore + scopeScore + missingTrainingPenalty + planningPenalty + noValidityPenalty);
    const level = getRiskLevel(score);
    const impact = `${cargoList.length || 1} cargos · ${sectors.length || 1} setores`;
    const priorityReason = score >= 85
      ? 'Cobertura insuficiente e alto impacto operacional'
      : score >= 65
        ? 'Afeta varios cargos e requer planejamento imediato'
        : score >= 40
          ? 'Impacto moderado, acompanhar agenda e cobertura'
          : 'Baixo impacto relativo no momento';

    return {
      cod: pop.cod,
      titulo: pop.titulo,
      setor: pop.setor,
      sectors,
      cargos: cargoList,
      score,
      level,
      impact,
      priorityReason,
      status: pop.status,
    };
  }).sort((a, b) => b.score - a.score);

  // Agrupa os riscos por setor para apontar onde agir primeiro.
  const sectorMap = new Map();
  popResults.forEach((item) => {
    const sectors = item.sectors.length ? item.sectors : [item.setor];
    sectors.forEach((sector) => {
      if (!sectorMap.has(sector)) {
        sectorMap.set(sector, { nome: sector, totalRisk: 0, pops: 0, critical: 0, topPop: item.cod, topScore: item.score });
      }
      const current = sectorMap.get(sector);
      current.totalRisk += item.score;
      current.pops += 1;
      if (item.level.key === 'critical' || item.level.key === 'high') current.critical += 1;
      if (item.score > current.topScore) {
        current.topPop = item.cod;
        current.topScore = item.score;
      }
    });
  });

  const sectorResults = Array.from(sectorMap.values())
    .map((sector) => {
      const avgRisk = sector.pops ? Math.round(sector.totalRisk / sector.pops) : 0;
      const level = getRiskLevel(avgRisk + sector.critical * 3);
      return {
        ...sector,
        avgRisk,
        level,
        action: avgRisk >= 70
          ? 'Priorizar reciclagem e agenda imediata'
          : avgRisk >= 45
            ? 'Acompanhar cronograma por cargo'
            : 'Monitorar sem urgencia alta',
      };
    })
    .sort((a, b) => b.avgRisk - a.avgRisk);

  // Resume o risco por cargo com base nos POPs relacionados.
  const cargoResults = DB.cargos.map((cargo) => {
    const relatedPops = popResults.filter((item) => item.cargos.some((name) => normalizeText(name) === normalizeText(cargo.cargo)));
    const totalRisk = relatedPops.reduce((sum, item) => sum + item.score, 0);
    const avgRisk = relatedPops.length ? Math.round(totalRisk / relatedPops.length) : 0;
    const level = getRiskLevel(avgRisk);
    return {
      cargo: cargo.cargo,
      setor: cargo.setor,
      popCount: relatedPops.length,
      avgRisk,
      level,
      action: avgRisk >= 70
        ? 'Treinar primeiro este cargo'
        : avgRisk >= 45
          ? 'Planejar turma por prioridade'
          : 'Baixo risco relativo',
    };
  })
    .filter((item) => item.popCount > 0)
    .sort((a, b) => b.avgRisk - a.avgRisk);

  const topRisk = popResults[0];
  const lowestRisk = popResults[popResults.length - 1];

  return {
    pops: popResults,
    sectors: sectorResults,
    cargos: cargoResults,
    summary: {
      topRisk,
      lowestRisk,
      criticalCount: popResults.filter((item) => item.level.key === 'critical').length,
      highCount: popResults.filter((item) => item.level.key === 'high').length,
    },
  };
}

// Cria o selo visual de risco usado nas análises.
function riskPill(level, score) {
  return `<span class="risk-pill ${level.key}">${level.label}${score != null ? ` · ${score}` : ''}</span>`;
}

// Renderiza a área de análise de risco da tela de indicadores.
function renderRiskAnalysis() {
  const summaryEl = document.getElementById('risk-summary');
  const sectorEl = document.getElementById('risk-sector-list');
  const popBody = document.getElementById('risk-pop-body');
  const cargoBody = document.getElementById('risk-cargo-body');
  if (!summaryEl || !sectorEl || !popBody || !cargoBody) return;

  const analysis = getRiskAnalysis();
  const topRisk = analysis.summary.topRisk;
  const lowestRisk = analysis.summary.lowestRisk;
  const criticalCount = analysis.summary.criticalCount;
  const highCount = analysis.summary.highCount;

  summaryEl.innerHTML = `
    <div class="risk-stack">
      <div class="risk-ai-banner">
        <span class="ai-chip"><i class="fa-solid fa-sparkles ai-icon"></i>IA</span>
        <div>
          <div class="risk-ai-title">Analise gerada por IA</div>
          <div class="risk-ai-copy">A pontuacao cruza status, validade, cobertura de treinamentos e impacto por setor para destacar os POPs mais sensiveis.</div>
        </div>
      </div>
      <div class="risk-line">
        <div>
          <div class="risk-main">${topRisk ? `${topRisk.cod} - ${topRisk.titulo}` : 'Sem dados suficientes'}</div>
          <div class="risk-sub">POP mais sensivel para ficar sem cobertura. ${topRisk ? topRisk.priorityReason : ''}</div>
        </div>
        ${topRisk ? riskPill(topRisk.level, topRisk.score) : ''}
      </div>
      <div class="risk-line">
        <div>
          <div class="risk-main">POPs criticos ou altos: ${criticalCount + highCount}</div>
          <div class="risk-sub">Esses POPs devem ser priorizados por treinamento, revisão e acompanhamento.</div>
        </div>
        ${riskPill(getRiskLevel((criticalCount * 20) + (highCount * 10)), null)}
      </div>
      <div class="risk-line">
        <div>
          <div class="risk-main">${lowestRisk ? `${lowestRisk.cod} - ${lowestRisk.titulo}` : 'Sem dados suficientes'}</div>
          <div class="risk-sub">Entre os POPs atuais, este tem o menor risco relativo de desassistencia.</div>
        </div>
        ${lowestRisk ? riskPill(lowestRisk.level, lowestRisk.score) : ''}
      </div>
    </div>
  `;

  sectorEl.innerHTML = analysis.sectors.slice(0, 6).map((sector) => `
    <div class="risk-line">
      <div>
        <div class="risk-main">${sector.nome}</div>
        <div class="risk-sub">Risco medio ${sector.avgRisk} · ${sector.critical} POPs altos/criticos · POP referencia ${sector.topPop}</div>
      </div>
      <div style="text-align:right">
        ${riskPill(sector.level, sector.avgRisk)}
        <div class="risk-sub">${sector.action}</div>
      </div>
    </div>
  `).join('');

  popBody.innerHTML = analysis.pops.slice(0, 12).map((item) => `
    <tr>
      <td><span class="code">${item.cod}</span><div style="font-size:12px;color:var(--text2);margin-top:4px">${item.titulo}</div></td>
      <td>${item.setor}</td>
      <td>${riskPill(item.level, item.score)}</td>
      <td style="font-size:12px;color:var(--text2)">${item.impact}</td>
      <td style="font-size:12px">${item.priorityReason}</td>
    </tr>
  `).join('');

  if (!popBody.innerHTML) popBody.innerHTML = '<tr><td colspan="5">Sem dados para analise.</td></tr>';

  cargoBody.innerHTML = analysis.cargos.slice(0, 12).map((item) => `
    <tr>
      <td>${item.cargo}</td>
      <td>${item.setor}</td>
      <td style="text-align:center">${item.popCount}</td>
      <td>${riskPill(item.level, item.avgRisk)}</td>
      <td style="font-size:12px">${item.action}</td>
    </tr>
  `).join('');

  if (!cargoBody.innerHTML) cargoBody.innerHTML = '<tr><td colspan="5">Sem cargos suficientes para analise.</td></tr>';
}

// Atualiza todas as áreas visíveis do sistema.
function renderAll() {
  verificarPrazosPOPs();
  syncTrainingStatuses();      // ← atualiza Atrasado/Agendado com base nas datas reais
  refreshDerivedData();        // ← sincroniza conc/pend dos colaboradores com DB.treinamentos
  renderSetorOptions();
  renderCargoOptions();
  renderColabOptions();
  renderPopOptions();
  renderPops();
  renderTrein();
  renderColab();
  renderCargos();
  renderSetorChart('setor-chart');
  renderSetorChart('ind-setor-chart');
  updateSummaryMetrics();
  updateTrainingPageMetrics(); // ← popula os cards da página Treinamentos
  renderRiskAnalysis();
}

// Repreenche os selects de setor em todo o app.
function renderSetorOptions() {
  const sectorNames = DB.setores.map((setor) => setor.nome);
  ['pop-setor', 'co-setor', 'cg-setor'].forEach((id) => {
    const select = document.getElementById(id);
    if (!select) return;
    const firstOption = select.querySelector('option[value=""]');
    const placeholder = firstOption ? firstOption.outerHTML : '<option value="">Selecionar setor</option>';
    select.innerHTML = placeholder + sectorNames.map((nome) => `<option>${nome}</option>`).join('');
  });
}

// Repreenche o select de cargos do modal de colaborador.
function renderCargoOptions() {
  const select = document.getElementById('co-cargo');
  if (!select) return;
  const cargoNames = DB.cargos.map((cargo) => cargo.cargo);
  select.innerHTML = '<option value="">Selecionar cargo</option>' +
    cargoNames.map((nome) => `<option>${nome}</option>`).join('');
}

// Repreenche o select de colaboradores do modal de treinamento.
function renderColabOptions() {
  const select = document.getElementById('tr-colab');
  if (!select) return;
  select.innerHTML = '<option value="">Selecionar colaborador</option>' +
    DB.colaboradores.map((colab) => `<option>${colab.nome}</option>`).join('');
}

// Repreenche o select de POPs do modal de treinamento.
function renderPopOptions() {
  const select = document.getElementById('tr-pop');
  if (!select) return;
  select.innerHTML = '<option value="">Selecionar POP</option>' +
    DB.pops.map((pop) => `<option value="${pop.cod}">${pop.cod} - ${pop.titulo}</option>`).join('');
}

// Monta a tabela principal de POPs.
function renderPops() {
  const tableBody = document.getElementById('pop-body');
  if (!tableBody) return;

  tableBody.innerHTML = DB.pops.map((pop, index) => {
    // Handle cargos as array or string
    const cargosDisplay = Array.isArray(pop.cargos) ? pop.cargos.join(', ') : pop.cargos;

    return `
    <tr onclick="showPopDetail(${index})">
      <td><span class="code">${pop.cod}</span></td>
      <td style="max-width:260px">${pop.titulo}</td>
      <td style="color:var(--text2);font-size:12px">v${pop.ver}</td>
      <td>${pop.setor}</td>
      <td style="color:var(--text2);font-size:12px">${cargosDisplay}</td>
      <td style="font-size:12px;color:${pop.status === 'Vencido' ? 'var(--red)' : pop.status === 'Vence em breve' ? 'var(--amber)' : 'var(--text2)'}">${pop.validade}</td>
      <td>${tag(pop.status)}</td>
      <td>
        <div style="display:flex;gap:6px;justify-content:flex-end">
          <button class="btn btn-icon" onclick="event.stopPropagation();editPop(${index})"><i class="fa-solid fa-pen"></i></button>
          <button class="btn btn-icon" onclick="event.stopPropagation();showPopDetail(${index})"><i class="fa-solid fa-arrow-right" style="font-size:12px"></i></button>
        </div>
      </td>
    </tr>
  `}).join('');
}

// Monta a tabela de treinamentos e o resumo do dashboard.
// Monta a tabela de treinamentos e o resumo do dashboard.
function renderTrein() {
  const tableBody = document.getElementById('trein-body');
  if (tableBody) {
    tableBody.innerHTML = DB.treinamentos.map((item, index) => {
      
      const popOriginal = DB.pops.find(p => p.cod === item.pop) || {};
      
      // 1. Calcula o status de exibição
      let statusExibicao = item.status;
      if (toComparableCode(item.status) === 'CONCLUIDO') {
        if (popOriginal && (popOriginal.status === 'Vencido' || popOriginal.status === 'Obsoleto')) {
          statusExibicao = 'Expirado'; 
        } else {
          statusExibicao = 'Válido'; 
        }
      }

      // 2. LÓGICA DA DATA MÁXIMA E DATA DE REALIZAÇÃO
      let dataRealizacao = item.data;
      let dataMaxima = popOriginal.venc || EMPTY_VALUE; // Limite padrão é a validade do POP

      // Se ainda não foi concluído (Agendado ou Atrasado)
      if (toComparableCode(item.status) === 'AGENDADO' || toComparableCode(item.status) === 'ATRASADO') {
        dataMaxima = item.data; // A data combinada é o prazo máximo
        dataRealizacao = '-';   // Ainda não foi realizado, por isso fica vazio
      }

      // Retorna a linha desenhada com a nova coluna incluída
// Substitua o 'return' dentro do map do tableBody.innerHTML por este:

      return `
        <tr onclick="showTreinDetail(${index})">
          <td><div class="user-row">${av(item.colab)}<span>${item.colab}</span></div></td>
          
          <td><span class="code">${item.pop}</span></td>
          
          <td>${item.setor}</td>
          
          <td style="color:var(--text2);font-size:12px;font-weight:500">${dataRealizacao}</td>
          
          <td style="color:var(--red);font-size:12px;font-weight:600">${dataMaxima}</td>
          
          <td style="font-size:12px;color:${item.evid === EMPTY_VALUE ? 'var(--text3)' : 'var(--blue)'}">${item.evid === EMPTY_VALUE ? EMPTY_VALUE : `<i class="fa-solid fa-file-check" style="margin-right:4px"></i>${item.evid}`}</td>
          
          <td>${tag(statusExibicao)}</td>
          
          <td><button class="btn btn-icon" onclick="event.stopPropagation();showTreinDetail(${index})"><i class="fa-solid fa-arrow-right" style="font-size:12px"></i></button></td>
        </tr>
      `;
    }).join('');
  }

  // Atualiza também a mini-tabela do Dashboard (sem adicionar coluna extra para não quebrar o layout visual)
  const dashboardBody = document.getElementById('dash-trein-body');
  if (!dashboardBody) return;
  dashboardBody.innerHTML = DB.treinamentos.slice(0, 5).map((item) => {
      
      const popOriginal = DB.pops.find(p => p.cod === item.pop) || {};
      let statusExibicao = item.status;
      
      if (toComparableCode(item.status) === 'CONCLUIDO') {
        if (popOriginal && (popOriginal.status === 'Vencido' || popOriginal.status === 'Obsoleto')) {
          statusExibicao = 'Expirado'; 
        } else {
          statusExibicao = 'Válido'; 
        }
      }

      // No dashboard mostramos um texto que avisa se é realização ou prazo
      let dataParaMostrar = (toComparableCode(item.status) === 'AGENDADO' || toComparableCode(item.status) === 'ATRASADO') 
                            ? `<span style="color:var(--red)">Prazo: ${item.data}</span>` 
                            : item.data;

      return `
      <tr>
        <td><div class="user-row">${av(item.colab)}<span>${item.colab}</span></div></td>
        <td><span class="code">${item.pop}</span></td>
        <td>${item.setor}</td>
        <td style="font-size:12px;color:var(--text2)">${dataParaMostrar}</td>
        <td>${tag(statusExibicao)}</td>
        <td style="font-size:12px;color:${item.evid === EMPTY_VALUE ? 'var(--text3)' : 'var(--blue)'}">${item.evid === EMPTY_VALUE ? '-' : item.evid}</td>
      </tr>
      `;
  }).join('');
}

// Monta a tabela de colaboradores com conformidade por pessoa.
function renderColab() {

  const tableBody = document.getElementById('colab-body');

  if (!tableBody) return;

  tableBody.innerHTML = DB.colaboradores.map((colab, index) => {

    const completed = Number(colab.conc) || 0;
    const pending   = Number(colab.pend) || 0;
    const required  = completed + pending;          // obrig = conc + pend
    const pct = required ? Math.round((completed / required) * 100) : 0;

    const statusColor =
      colab.status === 'Ativo'
        ? 'var(--teal)'
        : 'var(--text3)';

    const statusIcon =
      colab.status === 'Ativo'
        ? 'fa-circle-check'
        : 'fa-circle-xmark';

    return `
      <tr>

        <td onclick="showColabDetail(${index})">
          <div class="user-row">
            ${av(colab.nome)}
            <span>${colab.nome}</span>
          </div>
        </td>

        <td onclick="showColabDetail(${index})">
          ${colab.cargo}
        </td>

        <td onclick="showColabDetail(${index})">
          ${colab.setor}
        </td>

        <td onclick="showColabDetail(${index})">
          ${required}
        </td>

        <td onclick="showColabDetail(${index})">
          ${completed}
        </td>

        <td onclick="showColabDetail(${index})">
          ${pending}
        </td>

        <td onclick="showColabDetail(${index})">
          ${progBar(pct)}
        </td>

        <td onclick="showColabDetail(${index})">
          <i class="fa-solid ${statusIcon}"
             style="color:${statusColor}">
          </i>
          ${colab.status}
        </td>

        <td style="text-align:center">

          <button
            onclick="event.stopPropagation(); editColab(${index})"
            style="
              background:var(--blue);
              color:white;
              border:none;
              padding:8px 10px;
              border-radius:10px;
              cursor:pointer;
              margin-right:8px;
            "
          >
            <i class="fa-solid fa-pen"></i>
          </button>

          <button
            onclick="event.stopPropagation(); excluirColaborador(${index})"
            style="
              background:var(--red);
              color:white;
              border:none;
              padding:8px 10px;
              border-radius:10px;
              cursor:pointer;
            "
          >
            <i class="fa-solid fa-trash"></i>
          </button>

        </td>

      </tr>
    `;

  }).join('');

}
function excluirColaborador(index) {

  if (!confirm('Deseja excluir este colaborador?')) {
    return;
  }

  DB.colaboradores.splice(index, 1);

  refreshDerivedData();
  saveToLocalStorage();
  renderAll();
  closeDetail();
  showToast('Colaborador removido.', 'success');

}

// Monta a tabela de cargos e a lista de setores.
function renderCargos() {
  const tableBody = document.getElementById('cargos-body');
  if (tableBody) {
    tableBody.innerHTML = DB.cargos.map((cargo) => `
      <tr>
        <td style="font-weight:500">${cargo.cargo}</td>
        <td style="font-size:12px;color:var(--text2)">${cargo.setor}</td>
        <td style="text-align:center;font-weight:600;color:var(--blue)">${cargo.pops}</td>
        <td style="text-align:center">${cargo.colab}</td>
      </tr>
    `).join('');
  }

  const sectorList = document.getElementById('setores-list');
  if (!sectorList) return;
  sectorList.innerHTML = DB.setores.map((setor) => `
    <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--border)">
      <div style="display:flex;align-items:center;gap:10px">
        <div style="width:10px;height:10px;border-radius:50%;background:${setor.cor};flex-shrink:0"></div>
        <span style="font-size:13px;font-weight:500">${setor.nome}</span>
      </div>
      <div style="display:flex;gap:16px;font-size:12px;color:var(--text2)">
        <span><b style="color:var(--text)">${setor.pops}</b> POPs</span>
        <span><b style="color:var(--text)">${setor.colab}</b> colaboradores</span>
      </div>
    </div>
  `).join('');
}

// Desenha o gráfico de barras de conformidade de treinamentos por setor.
// Usa DB.treinamentos como fonte de verdade: % de concluídos sobre o total por setor.
// Se não houver treinamentos no setor, exibe a proporção de POPs como fallback.
// Desenha o gráfico de barras de setor (Conformidade em Porcentagem) no elemento informado.
function renderSetorChart(id) {
  const element = document.getElementById(id);
  if (!element) return;
  
  element.innerHTML = DB.setores.map((setor) => {
    // 1. Encontra todos os colaboradores que pertencem a este setor
    const colabsDoSetor = DB.colaboradores.filter(c => c.setor === setor.nome);
    
    // 2. Soma todos os POPs obrigatórios e os já concluídos apenas das pessoas deste setor
    const totalObrig = colabsDoSetor.reduce((sum, c) => sum + (Number(c.obrig) || 0), 0);
    const totalConc = colabsDoSetor.reduce((sum, c) => sum + (Number(c.conc) || 0), 0);
    
    // 3. Calcula a porcentagem real de conformidade do setor
    const conformidadePct = totalObrig > 0 ? Math.round((totalConc / totalObrig) * 100) : 0;
    
    // 4. Largura visual da barra (mínimo de 2% para a cor sempre aparecer um pouquinho)
    const barWidth = Math.max(2, conformidadePct);

    return `
      <div class="bar-row">
        <span class="bar-label" style="font-size:11px">${setor.nome}</span>
        <div class="bar-track">
          <div class="bar-fill" style="width:${barWidth}%;background:${setor.cor}"></div>
        </div>
        <span class="bar-val" style="color:${setor.cor};font-size:12px;font-weight:600">${conformidadePct}%</span>
      </div>
    `;
  }).join('');
}

// Renderiza dinamicamente os alertas a partir do banco de dados
function renderAlertas(filterType) {
  const container = document.querySelector('#page-alertas .card-body');
  if (!container) return;

  const alerts = DB.alertas || [];

  // Atualiza os contadores de estatísticas dos POPs
  const vencidos = alerts.filter(a => a.type === 'danger').length;
  const atrasados = alerts.filter(a => a.type === 'warn').length;
  const revisoes = alerts.filter(a => a.type === 'info').length;
  setText('al-vencidos', vencidos);
  setText('al-atrasados', atrasados);
  setText('al-revisoes', revisoes);

  const filtered = filterType ? alerts.filter(a => {
    if (filterType === 'vencidos') return a.type === 'danger';
    if (filterType === 'atrasados') return a.type === 'warn';
    if (filterType === 'revisoes') return a.type === 'info';
    return true;
  }) : alerts;

  container.innerHTML = filtered.map(alert => {
    const iconClass = alert.type === 'danger' ? 'fa-circle-xmark' : alert.type === 'warn' ? 'fa-triangle-exclamation' : 'fa-circle-info';
    const opacity = alert.read ? '0.6' : '1';

    return `
      <div class="alert-item ${alert.type}" data-alert-id="${alert.id}" style="opacity: ${opacity}">
        <i class="fa-solid ${iconClass}"></i>
        <div class="alert-text">
          <strong>${alert.title}</strong><br>${alert.description}
        </div>
      </div>
    `;
  }).join('');
}

// Filtra os alertas por tipo ao clicar nas métricas
function filterAlerts(type) {
  renderAlertas(type);
}

// Marca todos os alertas como lidos
function markAlertsAsRead() {
  if (!DB.alertas) return;

  DB.alertas.forEach(alert => alert.read = true);
  saveToLocalStorage();
  renderAlertas();

  showToast('Todos os alertas marcados como lidos', 'success');
}

// Alterna a página ativa e ajusta a ação principal do topo.
function nav(id, element) {
  document.querySelectorAll('.page').forEach((page) => page.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach((item) => item.classList.remove('active'));
  document.getElementById(`page-${id}`).classList.add('active');
  if (element) element.classList.add('active');
  const cfg = pageConfig[id] || { title: id.charAt(0).toUpperCase() + id.slice(1) };
  setText('page-title', cfg.title);
  
  const btnActionEl = document.getElementById('btn-action');
  if (cfg.btnLabel) {
    btnActionEl.style.display = '';
    setText('btn-label', cfg.btnLabel);
    btnActionEl.onclick = cfg.btnAction ? () => eval(cfg.btnAction) : null;
  } else {
    btnActionEl.style.display = 'none';
  }

  // Render alerts page if navigating to alertas
  if (id === 'alertas') {
    renderAlertas();
  }

  closeDetail();
  closeSidebar();
}

// Executa a ação principal da página atual.
function topbarAction() {
  const page = getCurrentPage();
  if (pageConfig[page] && pageConfig[page].btnAction) eval(pageConfig[page].btnAction);
}

// Descobre qual página está ativa no momento.
function getCurrentPage() {
  const activePage = document.querySelector('.page.active');
  return activePage ? activePage.id.replace('page-', '') : 'dashboard';
}

// Abre ou fecha a sidebar no mobile.
function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
  document.getElementById('backdrop').classList.toggle('open');
}

// Fecha a sidebar e o backdrop do menu lateral.
function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('backdrop').classList.remove('open');
}

// Abre um modal pelo identificador lógico.
function openModal(id) {
  document.getElementById(`modal-${id}`).classList.add('open');
}

// Fecha um modal pelo identificador lógico.
function closeModal(id) {
  document.getElementById(`modal-${id}`).classList.remove('open');
}
// Prepara o modal de treinamento para registrar ou agendar.
// Quando treinIndex >= 0, o modal abre pré-preenchido com os dados do agendamento
// existente e a data é definida automaticamente como hoje — eliminando entrada manual
// ao registrar a conclusão de um treinamento já agendado.
function openTrainingModal(mode = 'registrar', popCode = '', colabName = '', index = null) {
  treinamentoEditIndex = index; // Guarda a posição do treino na tabela

  const title = document.querySelector('#modal-novoTreinamento .modal-title');
  const submitButton = document.getElementById('tr-submit-btn');
  const modeInput = document.getElementById('tr-mode');
  const dateInput = document.getElementById('tr-data');
  const colabInput = document.getElementById('tr-colab');
  const popInput = document.getElementById('tr-pop');
  const dateLabel = dateInput ? dateInput.previousElementSibling : null;

  if (modeInput) modeInput.value = mode;

  // Se estiver a editar um treino agendado existente:
  if (index !== null) {
      const trein = DB.treinamentos[index];
      if (colabInput) {
          colabInput.value = trein.colab;
          colabInput.disabled = true; // Tranca o campo para não mudar a pessoa sem querer
      }
      if (popInput) {
          popInput.value = trein.pop;
          popInput.disabled = true; // Tranca o POP
      }
  } else {
      // Se for um novo registo do zero:
      if (colabInput) {
          colabInput.value = colabName || '';
          colabInput.disabled = false;
      }
      if (popInput) {
          popInput.value = popCode || '';
          popInput.disabled = false;
      }
  }

  if (mode === 'agendar') {
    if (title) title.innerHTML = '<i class="fa-solid fa-calendar-plus" style="color:var(--teal);margin-right:8px"></i>Agendar treinamento';
    if (submitButton) submitButton.innerHTML = '<i class="fa-solid fa-floppy-disk"></i> Agendar';
    if (dateInput) dateInput.value = '';
    if (dateLabel) dateLabel.innerText = 'Prazo Máximo'; 
  } else {
    // MODO CONCLUIR
    if (title) title.innerHTML = '<i class="fa-solid fa-graduation-cap" style="color:var(--teal);margin-right:8px"></i>Registrar Conclusão';
    if (submitButton) submitButton.innerHTML = '<i class="fa-solid fa-check"></i> Marcar como Concluído';
    if (dateInput) dateInput.value = ''; 
    if (dateLabel) dateLabel.innerText = 'Data de Realização (Exata)';
  }

  openModal('novoTreinamento');
}


// Mostra ou esconde os botões do painel de detalhes.
function setDetailActionsVisible(visible) {
  const actions = document.querySelector('.dp-actions');
  if (actions) actions.style.display = visible ? 'flex' : 'none';
}

// Prepara o modal de POP para cadastro ou edição.
function openPopModal(index = null) {
  const title = document.querySelector('#modal-novoPop .modal-title');
  const saveButton = document.querySelector('#modal-novoPop .btn-primary');

  if (index == null) {
    clearPopForm();
    if (title) title.innerHTML = '<i class="fa-solid fa-file-plus" style="color:var(--blue);margin-right:8px"></i>Cadastrar novo POP';
    if (saveButton) saveButton.innerHTML = '<i class="fa-solid fa-floppy-disk"></i> Salvar POP';
  } else {
    populatePopForm(index);
    if (title) title.innerHTML = '<i class="fa-solid fa-pen-to-square" style="color:var(--blue);margin-right:8px"></i>Editar POP';
    if (saveButton) saveButton.innerHTML = '<i class="fa-solid fa-floppy-disk"></i> Atualizar POP';
  }

  openModal('novoPop');
}

// Popula checkboxes de cargos com TODOS os cargos disponíveis
function populateCargoCheckboxes() {
  const container = document.getElementById('cargo-checkboxes-container');

  if (DB.cargos.length === 0) {
    container.innerHTML = '<span style="font-size:12px;color:var(--text3);padding:8px">Nenhum cargo cadastrado</span>';
    return;
  }

  const html = DB.cargos
    .map(cargo => `
      <label class="cargo-checkbox-label">
        <input type="checkbox" value="${cargo.cargo}" class="cargo-check">
        <span>${cargo.cargo} <span style="font-size:11px;color:var(--text3)">(${cargo.setor})</span></span>
      </label>
    `)
    .join('');

  container.innerHTML = html;
  const searchInput = document.getElementById('cargo-search');
  if (searchInput) searchInput.value = '';
}

// Filtra cargos na UI baseado na entrada de pesquisa
function filterCargos(searchTerm) {
  const normalizedSearch = normalizeText(searchTerm).toLowerCase();
  const labels = document.querySelectorAll('.cargo-checkbox-label');

  labels.forEach(label => {
    const cargoName = label.querySelector('span').textContent;
    const normalizedCargo = normalizeText(cargoName).toLowerCase();
    label.style.display = normalizedCargo.includes(normalizedSearch) ? '' : 'none';
  });
}

// Seleciona todos os cargos visíveis (não ocultos pelo filtro) ou desseleciona se todos já estão selecionados (toggle)
function selectAllCargos() {
  const labels = document.querySelectorAll('.cargo-checkbox-label');
  const checkboxes = Array.from(labels)
    .filter(label => label.style.display !== 'none')
    .map(label => label.querySelector('.cargo-check'))
    .filter(cb => cb !== null);

  if (checkboxes.length === 0) {
    showToast('Nenhum cargo disponível para selecionar', 'warn');
    return;
  }

  const todosChecados = checkboxes.every(cb => cb.checked);

  checkboxes.forEach(checkbox => {
    checkbox.checked = !todosChecados;
  });

  if (todosChecados) {
    showToast('Todos os cargos desmarcados', 'success');
  } else {
    showToast(`${checkboxes.length} cargos selecionados`, 'success');
  }
}

// Limpa os campos do formulário de POP.

function clearPopForm() {
  ['pop-edit-index', 'pop-cod', 'pop-titulo', 'pop-setor', 'pop-ver', 'pop-venc', 'pop-desc', 'pop-status'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.value = id === 'pop-status' ? 'Vigente' : '';
  });
  const searchInput = document.getElementById('cargo-search');
  if (searchInput) searchInput.value = '';
  document.querySelectorAll('.cargo-check').forEach(cb => cb.checked = false);
  populateCargoCheckboxes();
}

// Preenche o formulário de POP com dados existentes.
function populatePopForm(index) {
  const pop = DB.pops[index];
  if (!pop) return;
  document.getElementById('pop-edit-index').value = index;
  document.getElementById('pop-cod').value = pop.cod;
  document.getElementById('pop-titulo').value = pop.titulo;
  document.getElementById('pop-setor').value = pop.setor;
  document.getElementById('pop-ver').value = pop.ver;
  document.getElementById('pop-venc').value = toInputDate(pop.validade);
  document.getElementById('pop-status').value = pop.status || 'Vigente';
  document.getElementById('pop-desc').value = pop.desc === EMPTY_VALUE ? '' : pop.desc;

  const savedCargos = Array.isArray(pop.cargos) ? pop.cargos : (pop.cargos ? [pop.cargos] : []);

  populateCargoCheckboxes();

  setTimeout(() => {
    savedCargos.forEach(cargoName => {
      const checkbox = document.querySelector(`input.cargo-check[value="${cargoName}"]`);
      if (checkbox) checkbox.checked = true;
    });
  }, 50);
}

// Salva um novo POP ou atualiza um existente.
function savePop() {
  const editIndex = document.getElementById('pop-edit-index').value;
  const cod = sanitizeValue(document.getElementById('pop-cod').value, '');
  const titulo = sanitizeValue(document.getElementById('pop-titulo').value, '');
  const setor = sanitizeValue(document.getElementById('pop-setor').value, '');
  const ver = sanitizeValue(document.getElementById('pop-ver').value, '01');
  const venc = document.getElementById('pop-venc').value;
  const status = document.getElementById('pop-status').value || 'Vigente';
  const desc = sanitizeValue(document.getElementById('pop-desc').value, titulo || EMPTY_VALUE);

  // Get selected cargos from checkboxes
  const cargosArray = Array.from(document.querySelectorAll('.cargo-check:checked')).map(cb => cb.value);

  if (!cod || !titulo || !setor) {
    showToast('Preencha codigo, titulo e setor do POP.', 'error');
    return;
  }

  if (cargosArray.length === 0) {
    showToast('Selecione pelo menos um cargo.', 'error');
    return;
  }

  const duplicateIndex = DB.pops.findIndex((pop) => toComparableCode(pop.cod) === toComparableCode(cod));
  if (duplicateIndex !== -1 && String(duplicateIndex) !== editIndex) {
    showToast('Ja existe um POP com esse codigo.', 'error');
    return;
  }

  const pop = normalizePop({
    cod,
    titulo,
    ver,
    setor,
    cargos: cargosArray,
    validade: venc ? formatDate(venc) : EMPTY_VALUE,
    status: status,
    desc,
    origem: 'Cadastro manual',
  });

  if (editIndex !== '') {
    DB.pops[Number(editIndex)] = pop;
  } else {
    DB.pops.unshift(pop);
  }

  refreshDerivedData();
  saveToLocalStorage();
  renderAll();
  closeModal('novoPop');
  clearPopForm();
  showToast(editIndex !== '' ? `POP ${cod} atualizado com sucesso!` : `POP ${cod} cadastrado com sucesso!`, 'success');
}

// Atalho para abrir o POP em modo de edição.
function editPop(index) {
  openPopModal(index);
}

// Remove um POP e seus treinamentos vinculados.
function deletePop(index) {
  const pop = DB.pops[index];
  if (!pop) return;
  const confirmed = window.confirm(`Deseja excluir o POP ${pop.cod}?`);
  if (!confirmed) return;

  DB.pops.splice(index, 1);
  DB.treinamentos = DB.treinamentos.filter((item) => item.pop !== pop.cod);
  refreshDerivedData();
  saveToLocalStorage();
  renderAll();
  closeDetail();
  showToast(`POP ${pop.cod} removido.`, 'success');
}

// Exibe o painel lateral com detalhes do POP.
function showPopDetail(index) {
  const pop = DB.pops[index];
  if (!pop) return;
  detailContext = { type: 'pop', index };
  setDetailActionsVisible(false);
  setText('dp-title', `${pop.cod} - ${pop.titulo}`);

  document.getElementById('dp-body').innerHTML = `
    <div class="dp-section">
      <div style="margin-bottom:12px">${tag(pop.status)}</div>
      <div class="dp-section-title">Informacoes do documento</div>
      <div class="dp-field"><span class="dp-key">Codigo</span><span class="dp-val"><span class="code">${pop.cod}</span></span></div>
      <div class="dp-field"><span class="dp-key">Versao</span><span class="dp-val">v${pop.ver}</span></div>
      <div class="dp-field"><span class="dp-key">Setor</span><span class="dp-val">${pop.setor}</span></div>
      <div class="dp-field"><span class="dp-key">Validade</span><span class="dp-val" style="color:${pop.status === 'Vencido' ? 'var(--red)' : pop.status === 'Vence em breve' ? 'var(--amber)' : 'var(--text2)'}">${pop.validade}</span></div>
      <div class="dp-field"><span class="dp-key">Cargos vinculados</span><span class="dp-val">${pop.cargos}</span></div>
      <div class="dp-field"><span class="dp-key">Origem</span><span class="dp-val">${pop.origem}</span></div>
    </div>
    <div class="dp-section">
      <div class="dp-section-title">Descricao</div>
      <p style="font-size:13px;color:var(--text2);line-height:1.6">${pop.desc}</p>
    </div>
    <div class="dp-section">
      <div class="dp-section-title">Treinamentos vinculados</div>
      ${DB.treinamentos.filter((item) => item.pop === pop.cod).map((item) => `
        <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--border);font-size:12px">
          <div class="user-row">${av(item.colab)}<span>${item.colab}</span></div>
          <div>${tag(item.status)}</div>
        </div>
      `).join('') || '<p style="font-size:13px;color:var(--text3)">Nenhum treinamento registrado.</p>'}
    </div>
    <div style="margin-top:16px;display:flex;gap:8px">
      <button class="btn" style="flex:1" onclick="editPop(${index})"><i class="fa-solid fa-pen"></i> Editar POP</button>
      <button class="btn btn-primary" style="flex:1" onclick="openTrainingModal('registrar', '${pop.cod}')"><i class="fa-solid fa-graduation-cap"></i> Registrar treinamento</button>
      <button class="btn" style="flex:1" onclick="openTrainingModal('agendar', '${pop.cod}')"><i class="fa-solid fa-calendar-plus"></i> Agendar treinamento</button>
      <button class="btn" style="flex:1" onclick="deletePop(${index})"><i class="fa-solid fa-trash"></i> Excluir</button>
    </div>
  `;
  document.getElementById('detail-panel').classList.add('open');
}

// Exibe o painel lateral com detalhes do treinamento.
function showTreinDetail(index) {
  const item = DB.treinamentos[index];
  if (!item) return;
  detailContext = { type: 'treinamento', index };
  setDetailActionsVisible(false);
  setText('dp-title', `Treinamento - ${item.pop}`);

  document.getElementById('dp-body').innerHTML = `
    <div class="dp-section">
      <div style="margin-bottom:12px">${tag(item.status)}</div>
      <div class="dp-section-title">Dados do treinamento</div>
      <div class="dp-field"><span class="dp-key">Colaborador</span><div class="user-row" style="justify-content:flex-end">${av(item.colab)}<span class="dp-val">${item.colab}</span></div></div>
      <div class="dp-field"><span class="dp-key">POP</span><span class="dp-val"><span class="code">${item.pop}</span></span></div>
      <div class="dp-field"><span class="dp-key">Setor</span><span class="dp-val">${item.setor}</span></div>
      <div class="dp-field"><span class="dp-key">Data realizacao</span><span class="dp-val">${item.data}</span></div>
      <div class="dp-field"><span class="dp-key">Tipo de evidencia</span><span class="dp-val">${item.evid}</span></div>
      ${item.instrutor ? `<div class="dp-field"><span class="dp-key">Instrutor / Responsável</span><span class="dp-val">${item.instrutor}</span></div>` : ''}
    </div>
    ${item.obs ? `
    <div class="dp-section">
      <div class="dp-section-title">Observações</div>
      <div style="font-size:13px;color:var(--text2);line-height:1.5;white-space:pre-wrap">${item.obs}</div>
    </div>` : ''}
    ${item.status !== 'Concluído' && item.status !== 'Concluido' ? `<div style="margin-top:16px"><button class="btn btn-primary" style="width:100%" onclick="openTrainingModal('registrar', '', '', ${index})"><i class="fa-solid fa-calendar-check"></i> Registrar conclusão</button></div>` : ''}
    <div style="margin-top:16px;display:flex;gap:8px">
      <button class="btn btn-primary" style="flex:1" onclick="toggleTreinamentoStatus(${index})"><i class="fa-solid fa-circle-check"></i> Marcar como ${item.status === 'Concluído' || item.status === 'Concluido' ? 'Pendente' : 'Concluído'}</button>
      <button class="btn" style="flex:1" onclick="deletarTreinamento(${index})"><i class="fa-solid fa-trash"></i> Excluir agendamento</button>
    </div>
  `;
  document.getElementById('detail-panel').classList.add('open');
}

// Exibe o painel lateral com detalhes do colaborador.
function showColabDetail(index) {
  const colab = DB.colaboradores[index];
  if (!colab) return;
  detailContext = { type: 'colaborador', index };
  setDetailActionsVisible(true);

  const completed = Number(colab.conc) || 0;
  const pending   = Number(colab.pend) || 0;
  const required  = completed + pending;            // obrig = conc + pend
  const pct = required ? Math.round((completed / required) * 100) : 0;
  const trainings = DB.treinamentos.filter((item) => item.colab === colab.nome);

  setText('dp-title', colab.nome);
  document.getElementById('dp-body').innerHTML = `
    <div class="dp-section">
      <div style="text-align:center;margin-bottom:16px">
        <div style="display:inline-flex;width:56px;height:56px;border-radius:50%;align-items:center;justify-content:center;font-size:18px;font-weight:700;background:var(--blue-dim);color:var(--blue);margin-bottom:8px">${colab.nome.split(' ').map((part) => part[0]).join('').substring(0, 2)}</div>
        <div style="font-size:15px;font-weight:600">${colab.nome}</div>
        <div style="font-size:12px;color:var(--text2)">${colab.cargo} · ${colab.setor}</div>
      </div>
      <div style="margin-bottom:12px">${progBar(pct)}</div>
      <div class="dp-section-title">Metricas</div>
      <div class="dp-field"><span class="dp-key">POPs obrigatorios</span><span class="dp-val">${required}</span></div>
      <div class="dp-field"><span class="dp-key">Concluidos</span><span class="dp-val" style="color:var(--teal)">${completed}</span></div>
      <div class="dp-field"><span class="dp-key">Pendentes</span><span class="dp-val" style="color:${pending > 0 ? 'var(--red)' : 'var(--text2)'}">${pending}</span></div>
    </div>
    <div class="dp-section">
      <div class="dp-section-title">Contato</div>
      <div class="dp-field"><span class="dp-key">E-mail</span><span class="dp-val">${colab.email || 'Nao cadastrado'}</span></div>
      <div class="dp-field"><span class="dp-key">Aviso automatico</span><span class="dp-val">${colab.email ? 'Ativado' : 'Desativado'}</span></div>
    </div>
    <div style="margin-top:16px;display:flex;gap:8px;flex-wrap:wrap">
      <button class="btn btn-primary" style="flex:1" onclick='openTrainingModal("agendar", "", ${JSON.stringify(colab.nome)})'><i class="fa-solid fa-calendar-plus"></i> Agendar treinamento</button>
      <button class="btn" style="flex:1" onclick='openTrainingModal("registrar", "", ${JSON.stringify(colab.nome)})'><i class="fa-solid fa-graduation-cap"></i> Registrar treinamento</button>
      <button class="btn" style="flex:1" onclick="editColabEmail(${index})"><i class="fa-solid fa-envelope"></i> ${colab.email ? 'Atualizar e-mail' : 'Adicionar e-mail'}</button>
      <button class="btn" style="flex:1" onclick="editColab(${index})"><i class="fa-solid fa-pen"></i> Editar dados</button>
    </div>
    <div class="dp-section">
      <div class="dp-section-title">Historico de treinamentos</div>
      ${trainings.map((item) => {
        const treinIndex = DB.treinamentos.findIndex(t => t.colab === colab.nome && t.pop === item.pop && t.data === item.data);
        return `
        <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--border);font-size:12px">
          <span class="code">${item.pop}</span>
          <div style="display:flex;gap:8px;align-items:center">
            <span style="color:var(--text2)">${item.data}</span>
            ${tag(item.status)}
            <button class="btn btn-icon" style="padding:4px 8px;font-size:11px" onclick="event.stopPropagation();toggleTreinamentoStatus(${treinIndex});showColabDetail(${index})" title="Mudar status"><i class="fa-solid fa-refresh"></i></button>
          </div>
        </div>
      `}).join('') || '<p style="font-size:13px;color:var(--text3)">Sem historico registrado.</p>'}
    </div>
  `;
  document.getElementById('detail-panel').classList.add('open');
}

// Fecha o painel lateral de detalhes.
function closeDetail() {
  document.getElementById('detail-panel').classList.remove('open');
  detailContext = { type: null, index: null };
}

// Remove um agendamento/treinamento do banco.
function deletarTreinamento(index) {
  const item = DB.treinamentos[index];
  if (!item) return;

  const confirmed = window.confirm(
    `Deseja excluir este agendamento?\n\nColaborador: ${item.colab}\nPOP: ${item.pop}\nData: ${item.data}`
  );
  if (!confirmed) return;

  DB.treinamentos.splice(index, 1);
  saveToLocalStorage();
  renderAll();
  closeDetail();
  showToast(`Agendamento de ${item.colab} removido com sucesso!`, 'success');
}

// Alterna o status do treinamento entre Pendente e Concluído.
function toggleTreinamentoStatus(index) {
  const item = DB.treinamentos[index];
  if (!item) return;

  const isConcluido = item.status === 'Concluído' || item.status === 'Concluido';
  item.status = isConcluido ? 'Pendente' : 'Concluído';

  saveToLocalStorage();
  renderAll();
  showTreinDetail(index);
  showToast(`Status alterado para ${item.status}!`, 'success');
}

// Filtra linhas de uma tabela pelo texto digitado.
function filterTable(tableId, value) {
  const query = String(value || '').toLowerCase();
  document.querySelectorAll(`#${tableId} tr`).forEach((row) => {
    row.style.display = row.textContent.toLowerCase().includes(query) ? '' : 'none';
  });
}

// Filtra uma tabela por status e atualiza o botão ativo.
function filterByStatus(tableId, status, element) {
  document.querySelectorAll('.filter-btn').forEach((button) => {
    if (button.closest('.filters') === element.closest('.filters')) button.classList.remove('active');
  });
  element.classList.add('active');
  document.querySelectorAll(`#${tableId} tr`).forEach((row) => {
    row.style.display = status === 'todos' || row.textContent.includes(status) ? '' : 'none';
  });
}


// Salva o treinamento agendado ou concluído.
// Quando tr-trein-index estiver preenchido (conclusão de agendamento existente),
// o registro existente é atualizado em vez de criar um novo — evitando duplicatas.
function saveTreinamento() {
  const mode = document.getElementById('tr-mode')?.value || 'registrar';
  
  // CORREÇÃO 1: Usar a variável global que diz qual linha estamos a editar!
  const treinIdx = typeof treinamentoEditIndex !== 'undefined' && treinamentoEditIndex !== null ? treinamentoEditIndex : -1;

  const colab    = document.getElementById('tr-colab').value;
  const popCode  = document.getElementById('tr-pop').value;
  const data     = document.getElementById('tr-data').value;
  
  // Garantir que os campos existem antes de tentar higienizar (sanitize)
  const evidField = document.getElementById('tr-evid');
  const evid     = evidField && typeof sanitizeValue === 'function' ? sanitizeValue(evidField.value) : (evidField ? evidField.value : EMPTY_VALUE);
  
  const instField = document.getElementById('tr-inst');
  const instrutor = instField && typeof sanitizeValue === 'function' ? sanitizeValue(instField.value) : (instField ? instField.value : '');
  
  const obsField = document.getElementById('tr-obs');
  const obs      = obsField && typeof sanitizeValue === 'function' ? sanitizeValue(obsField.value) : (obsField ? obsField.value : '');

  if (!colab || !popCode) {
    showToast('Selecione colaborador e POP.', 'error');
    return;
  }

  const setor = DB.colaboradores.find((item) => item.nome === colab)?.setor
    || DB.pops.find((item) => item.cod === popCode)?.setor
    || EMPTY_VALUE;

  if (treinIdx >= 0 && DB.treinamentos[treinIdx]) {
    // ── Atualiza agendamento existente (conclusão) ───────────────────────────
    const existing = DB.treinamentos[treinIdx];
    DB.treinamentos[treinIdx] = {
      ...existing,
      colab,
      pop: popCode,
      setor,
      data: data ? (typeof formatDate === 'function' ? formatDate(data) : data.split('-').reverse().join('/')) : EMPTY_VALUE,
      evid,
      instrutor,
      obs,
      status: 'Concluído',
    };

    // CORREÇÃO 2: Limpar a variável e desbloquear os campos para a próxima vez!
    treinamentoEditIndex = null;
    document.getElementById('tr-colab').disabled = false;
    document.getElementById('tr-pop').disabled = false;

    saveToLocalStorage();
    renderAll();
    closeModal('novoTreinamento');
    
    // CORREÇÃO 3: Fechar o painel lateral (se existir) para você conseguir ver a tabela atualizada
    if (typeof closeDetail === 'function') closeDetail(); 
    
    showToast(`Conclusão de ${colab} registrada com sucesso!`, 'success');
    
  } else {
    // ── Cria novo registro do zero ───────────────────────────────────────────
    DB.treinamentos.unshift({
      colab,
      pop: popCode,
      setor,
      data: data ? (typeof formatDate === 'function' ? formatDate(data) : data.split('-').reverse().join('/')) : EMPTY_VALUE,
      evid,
      instrutor,
      obs,
      status: mode === 'agendar' ? 'Agendado' : (data ? 'Concluído' : 'Agendado'),
    });

    saveToLocalStorage();
    renderAll();
    closeModal('novoTreinamento');

    if (mode === 'agendar') {
      const colaborador = DB.colaboradores.find((item) => item.nome === colab);
      if (colaborador && colaborador.email && typeof sendTrainingNotificationEmail === 'function') {
        sendTrainingNotificationEmail(colaborador, popCode, data).then((result) => {
          if (result.success) {
            showToast(`Treinamento agendado para ${colab} e e-mail enviado!`, 'success');
          } else {
            showToast(`Treinamento agendado para ${colab}. Erro ao enviar e-mail: ${result.reason}`, 'warning');
          }
        }).catch((err) => {
          showToast(`Erro ao enviar e-mail: ${err.message}`, 'error');
        });
      } else {
        showToast(`Treinamento agendado para ${colab}. Cadastre o e-mail para avisos automáticos.`, 'success');
      }
    } else {
      showToast(`Treinamento registrado para ${colab}!`, 'success');
    }
  }
}


// Limpa o formulário de colaborador para volta ao estado de criação.
function resetColabForm() {
  document.getElementById('colab-edit-index').value = '';
  ['co-nome', 'co-cargo', 'co-setor', 'co-email'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.value = id === 'co-cargo' || id === 'co-setor' ? '' : '';
  });
  document.querySelector('input[name="co-status"][value="Ativo"]').checked = true;

  const title = document.querySelector('#modal-novoColab .modal-title');
  const submitBtn = document.getElementById('btn-save-colab');
  if (title) {
    title.innerHTML = '<i class="fa-solid fa-user-plus" style="color:var(--purple);margin-right:8px"></i>Novo colaborador';
  }
  if (submitBtn) {
    submitBtn.innerHTML = '<i class="fa-solid fa-floppy-disk"></i> Cadastrar';
    submitBtn.onclick = saveColab;
  }
}

// Salva um novo colaborador no banco local.
function saveColab() {
  // 1. Captura os valores do modal
  const nome = document.getElementById('co-nome').value;
  const email = document.getElementById('co-email').value;
  const cargo = document.getElementById('co-cargo').value;
  const setor = document.getElementById('co-setor').value;
  const status = document.querySelector('input[name="co-status"]:checked').value;

  if (!nome || !cargo || !setor) {
    alert("Preencha nome, cargo e setor!");
    return;
  }

  // 2. Adiciona ao seu banco de dados na memória (variável DB)
  DB.colaboradores.push({
    nome: nome,
    email: email,
    cargo: cargo,
    setor: setor,
    status: status,
    conc: 0,
    pend: 0,
    obrig: 0,   // será recalculado como conc+pend em refreshDerivedData
  });

  // 3. Salva no localStorage e recalcula métricas!
  refreshDerivedData();
  saveToLocalStorage();
  renderAll();
  closeModal('novoColab');
  resetColabForm();
  showToast(`${nome} cadastrado com sucesso!`, 'success');
}

// Permite ajustar o e-mail de um colaborador já cadastrado.
function editColabEmail(index) {
  const colab = DB.colaboradores[index];
  if (!colab) return;

  const value = window.prompt('Informe o e-mail do colaborador:', colab.email || '');
  if (value === null) return;

  const email = normalizeEmail(value);
  if (email && !isValidEmail(email)) {
    showToast('Informe um e-mail valido para o colaborador.', 'error');
    return;
  }

  DB.colaboradores[index] = normalizeColaborador({ ...colab, email });
  saveToLocalStorage();
  renderAll();
  showToast(email ? `E-mail de ${colab.nome} atualizado.` : `E-mail de ${colab.nome} removido.`, 'success');
}

// Abre modal para editar colaborador existente
function openEditColabModal(index) {
  const colab = DB.colaboradores[index];
  if (!colab) return;

  // Limpa e preenche form com dados atuais
  document.getElementById('colab-edit-index').value = index;
  document.getElementById('co-nome').value = colab.nome;
  document.getElementById('co-email').value = colab.email || '';
  document.getElementById('co-cargo').value = colab.cargo;

  // Preenche setor
  const setorSelect = document.getElementById('co-setor');
  setorSelect.value = colab.setor;

  // Define status (rádios)
  document.querySelectorAll('input[name="co-status"]').forEach((radio) => {
    radio.checked = radio.value === colab.status;
  });

  // Atualiza título e botão
  const title = document.querySelector('#modal-novoColab .modal-title');
  const submitBtn = document.getElementById('btn-save-colab');
  if (title) {
    title.innerHTML = '<i class="fa-solid fa-pen-to-square" style="color:var(--blue);margin-right:8px"></i>Editar colaborador';
  }
  if (submitBtn) {
    submitBtn.innerHTML = '<i class="fa-solid fa-floppy-disk"></i> Atualizar';
    submitBtn.onclick = saveEditedColab;
  }

  openModal('novoColab');
}

// Salva as mudanças do colaborador editado
function saveEditedColab() {
  const editIndex = document.getElementById('colab-edit-index').value;
  if (editIndex === '' || editIndex === null) {
    saveColab();
    return;
  }

  const index = Number(editIndex);
  const colab = DB.colaboradores[index];
  if (!colab) return;

  const nome = sanitizeValue(document.getElementById('co-nome').value, '');
  const email = normalizeEmail(document.getElementById('co-email').value);
  const cargo = sanitizeValue(document.getElementById('co-cargo').value, colab.cargo);
  const setor = sanitizeValue(document.getElementById('co-setor').value, colab.setor);
  const status = document.querySelector('input[name="co-status"]:checked').value || colab.status;

  // Validações
  if (!nome) {
    showToast('Informe o nome do colaborador.', 'error');
    return;
  }

  if (email && !isValidEmail(email)) {
    showToast('Informe um e-mail valido para o colaborador.', 'error');
    return;
  }

  // Atualiza objeto
  DB.colaboradores[index] = normalizeColaborador({
    ...colab,
    nome,
    email,
    cargo,
    setor,
    status,
  });

  refreshDerivedData();
  saveToLocalStorage();
  renderAll();
  closeModal('novoColab');
  resetColabForm();
  showToast(`${nome} atualizado com sucesso!`, 'success');
}

// Atalho para editar colaborador
function editColab(index) {
  openEditColabModal(index);
}

// Salva um novo cargo com sua quantidade de POPs.
function saveCargo() {
  const nomeCargo = document.getElementById('cg-nome').value;
  const setor = document.getElementById('cg-setor').value;
  const pops = document.getElementById('cg-pops').value; // Ex: POP-001, POP-015

  if (!nomeCargo) {
    alert("Preencha o nome do cargo!");
    return;
  }

  // Conta quantos POPs foram digitados (separados por vírgula)
  const qtdPops = pops.trim() === '' ? 0 : pops.split(',').length;

  DB.cargos.push({
    cargo: nomeCargo,
    setor: setor,
    pops: qtdPops
  });

  refreshDerivedData();
  saveToLocalStorage();
  document.getElementById('cg-nome').value = '';
  document.getElementById('cg-pops').value = '';
  
  closeModal('novoCargo');
  renderAll();
}

// Exporta a base de colaboradores em CSV.
function exportCSV() {
  const rows = [['Nome', 'Cargo', 'Setor', 'POPs Obrigatorios', 'Concluidos', 'Pendentes', 'Conformidade%']];
  DB.colaboradores.forEach((colab) => {
    const conc  = Number(colab.conc) || 0;
    const pend  = Number(colab.pend) || 0;
    const obrig = conc + pend;
    const pct   = obrig ? Math.round((conc / obrig) * 100) : 0;
    rows.push([colab.nome, colab.cargo, colab.setor, obrig, conc, pend, pct]);
  });

  const csv = rows.map((row) => row.join(',')).join('\n');
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'nazca_conformidade.csv';
  link.click();
  showToast('Relatorio exportado com sucesso!', 'success');
}

// Exporta os treinamentos do colaborador atual em CSV/Excel.
function exportTreinamentosExcel() {
  if (detailContext.type !== 'colaborador') {
    showToast('Abra um colaborador para exportar os treinamentos.', 'error');
    return;
  }

  const colab = DB.colaboradores[detailContext.index];
  const rows = [['POP', 'Setor', 'Data', 'Status', 'Evidencia']];
  DB.treinamentos
    .filter((item) => item.colab === colab.nome)
    .forEach((item) => rows.push([item.pop, item.setor, item.data, item.status, item.evid]));

  const csv = rows.map((row) => row.join(',')).join('\n');
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `treinamentos_${normalizeText(colab.nome).replace(/\s+/g, '_').toLowerCase()}.csv`;
  link.click();
  showToast('Relatorio Excel exportado!', 'success');
}

// Gera uma versão impressa do relatório de treinamentos.
function exportTreinamentosPDF() {
  if (detailContext.type !== 'colaborador') {
    showToast('Abra um colaborador para gerar o PDF.', 'error');
    return;
  }

  const colab = DB.colaboradores[detailContext.index];
  const printWindow = window.open('', '_blank');
  if (!printWindow) {
    showToast('Nao foi possivel abrir a janela de impressao.', 'error');
    return;
  }

  printWindow.document.write(`
    <html>
      <head><title>Relatorio de Treinamentos - ${colab.nome}</title></head>
      <body style="font-family:sans-serif;padding:20px;">
        <h2>Relatorio de Treinamentos</h2>
        <p><strong>Colaborador:</strong> ${colab.nome}</p>
        <table border="1" style="width:100%;border-collapse:collapse;margin-top:20px;">
          <tr style="background:#f4f4f4;">
            <th>POP</th><th>Setor</th><th>Data</th><th>Status</th>
          </tr>
          ${DB.treinamentos
            .filter((item) => item.colab === colab.nome)
            .map((item) => `<tr><td>${item.pop}</td><td>${item.setor}</td><td>${item.data}</td><td>${item.status}</td></tr>`)
            .join('')}
        </table>
      </body>
    </html>
  `);
  printWindow.document.close();
  printWindow.print();
  showToast('Relatorio PDF gerado!', 'success');
}

// Exporta dados para Power BI (oferece escolha entre Excel e HTML)
function exportPowerBI() {
  const choice = confirm('Escolha o formato de exportação:\n\n✓ = Excel (recomendado para Power BI)\n✗ = Relatório HTML visual');
  if (choice) {
    exportPowerBIExcel();
  } else {
    exportPowerBIReport();
  }
}

// Exporta dados otimizados para Power BI em formato Excel
function exportPowerBIExcel() {
  const data = [];

  // Dashboard metrics
  data.push({
    'Tipo': 'Métrica',
    'Metrica': 'Total POPs',
    'Valor': DB.pops.length,
    'Status': 'Vigente',
    'Data': new Date().toLocaleDateString('pt-BR')
  });

  data.push({
    'Tipo': 'Métrica',
    'Metrica': 'Conformidade Geral',
    'Valor': '84%',
    'Status': 'Meta: 90%',
    'Data': new Date().toLocaleDateString('pt-BR')
  });

  data.push({
    'Tipo': 'Métrica',
    'Metrica': 'Treinamentos Pendentes',
    'Valor': '12',
    'Status': 'Urgente',
    'Data': new Date().toLocaleDateString('pt-BR')
  });

  data.push({
    'Tipo': 'Métrica',
    'Metrica': 'Colaboradores Ativos',
    'Valor': DB.colaboradores.length,
    'Status': 'Ativo',
    'Data': new Date().toLocaleDateString('pt-BR')
  });

  // POPs data
  DB.pops.forEach(pop => {
    data.push({
      'Tipo': 'POP',
      'Codigo': pop.cod,
      'Titulo': pop.titulo,
      'Setor': pop.setor,
      'Status': pop.status,
      'Cargos': Array.isArray(pop.cargos) ? pop.cargos.join('; ') : pop.cargos,
      'Validade': pop.validade,
      'Data': ''
    });
  });

  // Colaboradores data with conformity
  DB.colaboradores.forEach(colab => {
    const conc  = Number(colab.conc) || 0;
    const obrig = conc + (Number(colab.pend) || 0);
    const pct   = obrig ? Math.round((conc / obrig) * 100) : 0;

    data.push({
      'Tipo': 'Colaborador',
      'Nome': colab.nome,
      'Cargo': colab.cargo,
      'Setor': colab.setor,
      'POPs Obrig.': obrig,
      'Concluídos': conc,
      'Pendentes': Number(colab.pend) || 0,
      'Conformidade %': pct,
      'Data': ''
    });
  });

  // Use XLSX library (already included in HTML)
  if (typeof XLSX !== 'undefined') {
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Dashboard');
    XLSX.writeFile(workbook, `nazca_dashboard_powerbi_${new Date().toISOString().split('T')[0]}.xlsx`);
    showToast('Arquivo Excel exportado com sucesso!', 'success');
  } else {
    showToast('Biblioteca XLSX não disponível. Usando exportação CSV.', 'warning');
    exportCSV();
  }
}

// Gera relatório HTML visual estilo Power BI
function exportPowerBIReport() {
  const conformity = 84;
  const totalPops = DB.pops.length;
  const pendingTrainings = 12;
  const activeEmployees = DB.colaboradores.length;

  const popsByStatus = {
    vigente: DB.pops.filter(p => p.status === 'Vigente').length,
    vencido: DB.pops.filter(p => p.status === 'Vencido').length,
    revisao: DB.pops.filter(p => p.status === 'Em revisão').length,
    breve: DB.pops.filter(p => p.status === 'Vence em breve').length
  };

  const html = `
    <!DOCTYPE html>
    <html lang="pt-BR">
    <head>
      <meta charset="UTF-8">
      <title>NazcaGestão - Dashboard Power BI</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: Arial, sans-serif; background: #0d1117; color: #e6edf3; padding: 20px; }
        .container { max-width: 1400px; margin: 0 auto; }
        .header { font-size: 28px; font-weight: bold; margin-bottom: 30px; color: #fff; }
        .metrics { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 30px; }
        .metric-card {
          background: #161b22;
          padding: 20px;
          border-radius: 8px;
          border: 1px solid rgba(255,255,255,0.1);
          text-align: center;
        }
        .metric-value { font-size: 36px; font-weight: bold; color: #2f81f7; margin: 10px 0; }
        .metric-label { font-size: 12px; color: #8b949e; text-transform: uppercase; }
        .charts { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 30px; }
        .chart { background: #161b22; padding: 20px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.1); }
        .chart-title { font-size: 14px; font-weight: bold; margin-bottom: 16px; color: #fff; }
        .bar { display: flex; align-items: center; margin-bottom: 12px; }
        .bar-label { width: 120px; font-size: 12px; color: #8b949e; }
        .bar-container { flex: 1; height: 24px; background: #21262d; border-radius: 4px; overflow: hidden; margin: 0 12px; }
        .bar-fill { height: 100%; background: #2f81f7; display: flex; align-items: center; justify-content: flex-end; padding-right: 8px; font-size: 11px; color: #fff; font-weight: bold; }
        table { width: 100%; border-collapse: collapse; background: #161b22; margin-top: 20px; border: 1px solid rgba(255,255,255,0.1); }
        th { background: #21262d; padding: 12px; text-align: left; font-size: 11px; color: #8b949e; text-transform: uppercase; letter-spacing: 0.05em; border-bottom: 1px solid rgba(255,255,255,0.1); }
        td { padding: 12px; border-bottom: 1px solid rgba(255,255,255,0.08); font-size: 12px; }
        tr:hover { background: #1c2128; }
        .status-vigente { color: #3ff185; }
        .status-vencido { color: #f85149; }
        .status-revisao { color: #8b5cf6; }
        .status-breve { color: #d69e34; }
        @media print { body { background: #fff; color: #000; } .metric-card { background: #f5f5f5; border-color: #ddd; } }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">📊 NazcaGestão - Dashboard Power BI</div>

        <div class="metrics">
          <div class="metric-card">
            <div class="metric-label">Total de POPs</div>
            <div class="metric-value">${totalPops}</div>
            <div class="metric-label" style="margin-top: 8px;">Cadastrados</div>
          </div>
          <div class="metric-card">
            <div class="metric-label">Conformidade</div>
            <div class="metric-value">${conformity}%</div>
            <div class="metric-label" style="margin-top: 8px;">Meta: 90%</div>
          </div>
          <div class="metric-card">
            <div class="metric-label">Pendentes</div>
            <div class="metric-value" style="color: #f85149;">${pendingTrainings}</div>
            <div class="metric-label" style="margin-top: 8px;">Treinamentos</div>
          </div>
          <div class="metric-card">
            <div class="metric-label">Colaboradores</div>
            <div class="metric-value">${activeEmployees}</div>
            <div class="metric-label" style="margin-top: 8px;">Ativos</div>
          </div>
        </div>

        <div class="charts">
          <div class="chart">
            <div class="chart-title">📋 POPs por Status</div>
            <div class="bar">
              <div class="bar-label">Vigentes</div>
              <div class="bar-container"><div class="bar-fill status-vigente" style="width: ${(popsByStatus.vigente/totalPops)*100}%">${popsByStatus.vigente}</div></div>
            </div>
            <div class="bar">
              <div class="bar-label">Vencidos</div>
              <div class="bar-container"><div class="bar-fill status-vencido" style="width: ${Math.max(10, (popsByStatus.vencido/totalPops)*100)}%">${popsByStatus.vencido}</div></div>
            </div>
            <div class="bar">
              <div class="bar-label">Em Revisão</div>
              <div class="bar-container"><div class="bar-fill status-revisao" style="width: ${Math.max(10, (popsByStatus.revisao/totalPops)*100)}%">${popsByStatus.revisao}</div></div>
            </div>
            <div class="bar">
              <div class="bar-label">Vence em Breve</div>
              <div class="bar-container"><div class="bar-fill status-breve" style="width: ${Math.max(10, (popsByStatus.breve/totalPops)*100)}%">${popsByStatus.breve}</div></div>
            </div>
          </div>

          <div class="chart">
            <div class="chart-title">👥 Setores</div>
            ${(DB.setores || []).slice(0, 8).map(setor => `
              <div class="bar">
                <div class="bar-label">${setor.nome.substring(0, 12)}</div>
                <div class="bar-container"><div class="bar-fill" style="width: ${Math.min(100, (setor.pops/Math.max(...DB.setores.map(s => s.pops || 0), 1))*100)}%; background: ${setor.cor}">${setor.pops}</div></div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="chart">
          <div class="chart-title">📊 Top 10 POPs Críticos</div>
          <table>
            <thead>
              <tr>
                <th>Código</th>
                <th>Título</th>
                <th>Setor</th>
                <th>Status</th>
                <th>Validade</th>
              </tr>
            </thead>
            <tbody>
              ${DB.pops.slice(0, 10).map(pop => `
                <tr>
                  <td><strong>${pop.cod}</strong></td>
                  <td>${pop.titulo.substring(0, 40)}...</td>
                  <td>${pop.setor}</td>
                  <td class="status-${pop.status.toLowerCase().replace(/\\s+/g, '')}">${pop.status}</td>
                  <td>${pop.validade}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid rgba(255,255,255,0.1); text-align: center; font-size: 11px; color: #8b949e;">
          <p>Relatório gerado em ${new Date().toLocaleDateString('pt-BR')} às ${new Date().toLocaleTimeString('pt-BR')}</p>
          <p>Sistema NazcaGestão | Dashboard Executivo</p>
        </div>
      </div>
    </body>
    </html>
  `;

  const printWindow = window.open('', 'PowerBI_Report');
  printWindow.document.write(html);
  printWindow.document.close();
  showToast('Relatório Power BI aberto. Use Imprimir/Exportar PDF do navegador.', 'success');
}

// Mostra mensagens rápidas de sucesso ou erro.
function showToast(message, type = 'success') {
  const toast = document.getElementById('toast');
  const icon = document.getElementById('toast-icon');
  const messageEl = document.getElementById('toast-msg');
  if (!toast || !icon || !messageEl) return;

  messageEl.textContent = message;
  toast.className = `toast ${type}`;
  icon.className = type === 'success' ? 'fa-solid fa-circle-check' : 'fa-solid fa-circle-xmark';
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}

// Dispara o seletor de arquivo para importação de POPs.
function triggerPopImport() {
  const input = document.getElementById('pop-import-input');
  if (input) input.click();
}

// Lê a planilha selecionada e importa os POPs válidos.
function handlePopImport(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  if (!window.XLSX) {
    showToast('Biblioteca de planilha nao carregada.', 'error');
    return;
  }

  const reader = new FileReader();
  reader.onload = (loadEvent) => {
    try {
      const data = new Uint8Array(loadEvent.target.result);
      const workbook = XLSX.read(data, { type: 'array' });
      const imported = parseWorkbookPops(workbook, file.name);
      if (!imported.length) {
        showToast('Nenhum POP valido foi encontrado na planilha.', 'error');
        return;
      }

      const merged = new Map(DB.pops.map((pop) => [toComparableCode(pop.cod), pop]));
      imported.forEach((pop) => merged.set(toComparableCode(pop.cod), pop));
      DB.pops = Array.from(merged.values());
      refreshDerivedData();
      saveToLocalStorage();
      renderAll();
      showToast(`${imported.length} POPs importados da planilha.`, 'success');
    } catch (error) {
      console.error(error);
      showToast('Nao foi possivel importar a planilha.', 'error');
    } finally {
      event.target.value = '';
    }
  };
  reader.readAsArrayBuffer(file);
}

// Converte a primeira planilha em registros de POP.
function parseWorkbookPops(workbook, fileName) {
  const sheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[sheetName];
  const rows = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: '' });
  const headerIndex = rows.findIndex((row) => row.some((cell) => normalizeText(cell).toUpperCase() === 'CODIGO' || normalizeText(cell).toUpperCase() === 'CÓDIGO'));
  if (headerIndex === -1) return [];

  const headers = rows[headerIndex].map((cell) => normalizeText(cell).toUpperCase());
  const getIndex = (candidates) => headers.findIndex((header) => candidates.includes(header));

  const codeIndex = getIndex(['CODIGO', 'CÓDIGO']);
  const setorIndex = getIndex(['SETOR']);
  const descIndex = getIndex(['DESCRICAO DO PROCEDIMENTO', 'DESCRIÇÃO DO PROCEDIMENTO', 'TITULO', 'DESCRICAO']);
  const statusIndex = getIndex(['STATUS']);
  const validadeIndex = getIndex(['VALIDADE', 'DATA DE VENCIMENTO', 'VENCIMENTO']);

  if (codeIndex === -1 || descIndex === -1) return [];

  return rows.slice(headerIndex + 1)
    .map((row) => {
      const cod = sanitizeValue(row[codeIndex], '');
      const titulo = sanitizeValue(row[descIndex], '');
      if (!cod || !titulo) return null;
      return normalizePop({
        cod,
        titulo,
        ver: '01',
        setor: sanitizeValue(row[setorIndex]),
        cargos: EMPTY_VALUE,
        validade: excelDateToDisplay(row[validadeIndex]),
        status: normalizeImportedStatus(row[statusIndex]),
        desc: titulo,
        origem: `Importado de ${fileName}`,
      });
    })
    .filter(Boolean);
}
// Alterna entre tema escuro e claro.
function toggleTheme() {
  const body = document.body;
  const icon = document.getElementById('theme-icon');
  const logo = document.getElementById('logo-img');
  const themeText = document.getElementById('theme-text');

  body.classList.toggle('light-theme');

  if (body.classList.contains('light-theme')) {

    // ícone
    icon.classList.replace('fa-moon', 'fa-sun');

    // texto
    themeText.textContent = 'Modo claro';

    // imagem tema claro
    logo.src = 'img/nazcalogo.png';

    localStorage.setItem('theme', 'light');

  } else {

    // ícone
    icon.classList.replace('fa-sun', 'fa-moon');

    // texto
    themeText.textContent = 'Modo escuro';

    // imagem tema escuro
    logo.src = 'img/nazcalogoinvertida-removebg-preview.png';

    localStorage.setItem('theme', 'dark');
  }
}

// Restaura o tema salvo anteriormente.
function loadTheme() {

  const logo = document.getElementById('logo-img');
  const themeText = document.getElementById('theme-text');

  if (localStorage.getItem('theme') === 'light') {

    document.body.classList.add('light-theme');

    document
      .getElementById('theme-icon')
      .classList.replace('fa-moon', 'fa-sun');

    // texto
    themeText.textContent = 'Modo claro';

    // logo
    logo.src = 'img/nazcalogo.png';

  } else {

    // texto
    themeText.textContent = 'Modo escuro';

    // logo
    logo.src = 'img/nazcalogoinvertida-removebg-preview.png';
  }
}

// Inicializa limpeza, tema e renderização inicial.
function initApp() {
  localStorage.removeItem('nazca_db');
  localStorage.removeItem('nazca_db_v2');
  loadFromLocalStorage();
  loadTheme();
  attachOverlayClose();
  renderAll();
}

// Inicia o app assim que o DOM estiver pronto.
window.addEventListener('DOMContentLoaded', initApp);


  // Chatbot — clique no container minimizado abre o painel
  const chatbotContainer = document.getElementById('chatbot-container');
  if(chatbotContainer){
    chatbotContainer.addEventListener('click', (e) => {
      if(chatbotContainer.classList.contains('minimized')){
        toggleChatBot();
      }
    });
    const chatbotHeader = document.getElementById('chatbot-header');
    if(chatbotHeader){
      chatbotHeader.addEventListener('click', (e) => {
        if(!chatbotContainer.classList.contains('minimized')){
          if(!e.target.closest('button')) toggleChatBot();
        }
      });
    }
  }


window.addEventListener('DOMContentLoaded', initApp);

// ===================== CONFIGURAÇÕES INICIAIS =====================
const GEMINI_API_KEY = 'AIzaSyBXxZLHm82CmwZaw6DNk-bj-Jm3cXaxYqM'; 
let chatHistory = [];

const SYSTEM_PROMPT = "Você é um assistente inteligente do sistema NazcaGestão. Responda em português de forma clara.";

// ===================== FUNÇÃO PARA ABRIR/FECHAR =====================
function toggleChatBot() {
    const chatbot = document.getElementById('chatbot-container');
    if (!chatbot) {
        console.error("Erro: O elemento 'chatbot-container' não foi encontrado.");
        return;
    }
    
    chatbot.classList.toggle('minimized');
    
    if (!chatbot.classList.contains('minimized')) {
        setTimeout(() => {
            const input = document.getElementById('chatbot-input');
            if (input) input.focus();
        }, 200);
    }
}

// ===================== FUNÇÕES DE MENSAGEM =====================
function addMessage(text, isUser = false) {
    const container = document.getElementById('chatbot-messages');
    if (!container) return;

    const messageGroup = document.createElement('div');
    messageGroup.className = `message-group ${isUser ? 'user-msg' : 'assistant-msg'}`;
    
    const bubble = document.createElement('div');
    bubble.className = 'message-bubble';
    bubble.innerHTML = text.replace(/\n/g, '<br>');
    
    messageGroup.appendChild(bubble);
    container.appendChild(messageGroup);
    container.scrollTop = container.scrollHeight;
}

function showTypingIndicator() {
    const container = document.getElementById('chatbot-messages');
    const typing = document.createElement('div');
    typing.className = 'typing-indicator';
    typing.id = 'typing-indicator';
    typing.innerHTML = '<span>.</span><span>.</span><span>.</span>';
    container.appendChild(typing);
    container.scrollTop = container.scrollHeight;
}

function removeTypingIndicator() {
    const typing = document.getElementById('typing-indicator');
    if (typing) typing.remove();
}

// ===================== ENVIO PARA API (VERSÃO ESTÁVEL V1) =====================
async function sendChatMessage() {
    const input = document.getElementById('chatbot-input');
    const message = input.value.trim();

    if (!message) return;

    input.value = '';
    addMessage(message, true);
    showTypingIndicator();

    // Monta o corpo da requisição com o histórico e o prompt de sistema
    const requestBody = {
        contents: [
            {
                role: "user",
                parts: [{ text: `INSTRUÇÃO DE SISTEMA: ${SYSTEM_PROMPT}` }]
            },
            ...chatHistory,
            {
                role: "user",
                parts: [{ text: message }]
            }
        ]
    };

    try {
        // Mudança crucial: v1beta -> v1
        const url = `https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`;
        
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(requestBody)
        });

        const data = await response.json();
        removeTypingIndicator();

        if (data.candidates && data.candidates[0].content) {
            const aiText = data.candidates[0].content.parts[0].text;
            
            // Adiciona ao histórico para a IA manter o contexto
            chatHistory.push({ role: "user", parts: [{ text: message }] });
            chatHistory.push({ role: "model", parts: [{ text: aiText }] });
            
            addMessage(aiText, false);
        } else {
            const errorReason = data.error ? data.error.message : "Resposta inesperada da IA";
            console.error("Erro detalhado:", data);
            addMessage("Ops, tive um problema: " + errorReason, false);
        }
    } catch (error) {
        removeTypingIndicator();
        console.error("Erro total:", error);
        addMessage("Erro de conexão. Verifique se você está rodando via Live Server.", false);
    }
}
// carrega o tema ao abrir a página
window.onload = loadTheme;

// Assim que a janela carregar, ele busca os dados e desenha a tela
window.addEventListener('load', () => {
    loadFromLocalStorage(); // Sua função que puxa do storage
    renderAll();            // Sua função que desenha as tabelas e gráficos
});
// Função para verificar se algum POP agendado já passou do prazo máximo
function verificarPrazosPOPs() {
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0); // Zera as horas para comparar apenas os dias

  let teveAtraso = false;

  DB.treinamentos.forEach(trein => {
    // Só verifica os que estão com status de 'Agendado'
    if (toComparableCode(trein.status) === 'AGENDADO' && trein.data !== EMPTY_VALUE) {
      
      let dataPrazo;
      
      // Checa se a data está no formato Brasileiro (DD/MM/YYYY)
      if (trein.data.includes('/')) {
        const partes = trein.data.split('/');
        // Mês no JavaScript começa no 0 (janeiro = 0), por isso o "- 1"
        dataPrazo = new Date(partes[2], partes[1] - 1, partes[0]);
      } else {
        // Assume formato padrão de banco de dados (YYYY-MM-DD)
        dataPrazo = new Date(trein.data + 'T00:00:00'); 
      }

      // Se a data do prazo for menor que hoje, estourou o limite!
      if (dataPrazo < hoje) {
        trein.status = 'Atrasado'; // Muda o status para Atrasado
        teveAtraso = true;
      }
    }
  });

  // Se o sistema encontrou algum atraso, ele salva as mudanças e recalcula as métricas
  if (teveAtraso) {
    refreshDerivedData();
    saveToLocalStorage();
    renderColab();
  }
}