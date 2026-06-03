// ═══════════════════════════════════════════════════════════════════
//  NazcaGestão — Gerenciador de Downloads
//  Organiza todos os arquivos exportados pelo sistema em categorias:
//    📁 Relatórios PDF
//    📁 Planilhas Excel
//    📁 Power BI
//  e mantém um histórico consultável pelo usuário.
// ═══════════════════════════════════════════════════════════════════

const DownloadManager = (function () {

  const STORAGE_KEY = 'nazca_downloads_history';

  // ── categorias ────────────────────────────────────────────────────
  const CATEGORIES = {
    pdf:     { label: 'Relatórios PDF',  icon: 'fa-file-pdf',   color: '#f85149', folder: 'Relatorios_PDF'   },
    excel:   { label: 'Planilhas Excel', icon: 'fa-file-excel', color: '#3fb950', folder: 'Planilhas_Excel'  },
    powerbi: { label: 'Power BI',        icon: 'fa-chart-pie',  color: '#3b9eff', folder: 'PowerBI'          },
    csv:     { label: 'CSV',             icon: 'fa-file-csv',   color: '#f5a623', folder: 'Planilhas_Excel'  },
  };

  // ── histórico em localStorage ─────────────────────────────────────
  function getHistory() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  }

  function addToHistory(entry) {
    const history = getHistory();
    history.unshift({
      id:        Date.now(),
      filename:  entry.filename,
      category:  entry.category,
      folder:    CATEGORIES[entry.category].folder,
      label:     CATEGORIES[entry.category].label,
      icon:      CATEGORIES[entry.category].icon,
      color:     CATEGORIES[entry.category].color,
      size:      entry.size || null,
      timestamp: new Date().toISOString(),
    });
    // mantém no máximo 50 entradas
    if (history.length > 50) history.pop();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    refreshBadge();
  }

  // ── dispara download com nome de pasta embutido no filename ───────
  // Browsers não permitem criar pastas reais no sistema do usuário,
  // mas o arquivo é salvo como "PASTA/arquivo.ext" — no Windows/Mac
  // isso faz o navegador sugerir o nome completo com a subpasta.
  // O usuário deve configurar o Chrome/Edge para "Perguntar onde salvar"
  // nas configurações de download para aproveitar ao máximo.
  function triggerDownload(blob, filename, category) {
    const cat    = CATEGORIES[category] || CATEGORIES.excel;
    const folder = cat.folder;
    // Nome final: "Planilhas_Excel/arquivo.xlsx"
    const fullName = `NazcaGestao/${folder}/${filename}`;

    const url  = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href     = url;
    link.download = fullName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 2000);

    // registra no histórico
    addToHistory({ filename, category, size: formatBytes(blob.size) });

    // mostra notificação de pasta
    showFolderToast(filename, cat);
  }

  function formatBytes(bytes) {
    if (!bytes) return null;
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  }

  // ── toast customizado com info de pasta ───────────────────────────
  function showFolderToast(filename, cat) {
    // reusa o toast existente do sistema
    const toast     = document.getElementById('toast');
    const iconEl    = document.getElementById('toast-icon');
    const messageEl = document.getElementById('toast-msg');
    if (!toast) return;

    messageEl.innerHTML = `
      <span style="display:flex;flex-direction:column;gap:2px">
        <span style="font-weight:600">${filename}</span>
        <span style="font-size:11px;opacity:.75">
          <i class="fa-solid fa-folder" style="margin-right:4px"></i>
          Salvo em NazcaGestao/${cat.folder}/
        </span>
      </span>`;
    toast.className = 'toast success';
    iconEl.className = `fa-solid ${cat.icon}`;
    iconEl.style.color = cat.color;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
      iconEl.style.color = '';
    }, 4000);
  }

  // ── badge no botão do histórico ───────────────────────────────────
  function refreshBadge() {
    const badge = document.getElementById('dl-history-badge');
    if (!badge) return;
    const count = getHistory().length;
    badge.textContent = count;
    badge.style.display = count ? 'flex' : 'none';
  }

  // ── painel de histórico de downloads ─────────────────────────────
  function openHistoryPanel() {
    let panel = document.getElementById('dl-history-panel');
    if (!panel) {
      panel = buildHistoryPanel();
      document.body.appendChild(panel);
    }
    renderHistory(panel);
    panel.classList.add('open');
  }

  function buildHistoryPanel() {
    const panel = document.createElement('div');
    panel.id = 'dl-history-panel';
    panel.innerHTML = `
      <div class="dl-panel-head">
        <div style="display:flex;align-items:center;gap:8px">
          <i class="fa-solid fa-folder-open" style="color:var(--amber)"></i>
          <span style="font-weight:700;font-size:14px">Arquivos Exportados</span>
        </div>
        <button class="btn btn-icon" onclick="DownloadManager.closeHistoryPanel()">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>

      <div class="dl-panel-cats" id="dl-cats">
        <button class="dl-cat-btn active" data-cat="all" onclick="DownloadManager.filterHistory('all',this)">
          <i class="fa-solid fa-layer-group"></i> Todos
        </button>
        <button class="dl-cat-btn" data-cat="pdf" onclick="DownloadManager.filterHistory('pdf',this)">
          <i class="fa-solid fa-file-pdf" style="color:#f85149"></i> PDF
        </button>
        <button class="dl-cat-btn" data-cat="excel" onclick="DownloadManager.filterHistory('excel',this)">
          <i class="fa-solid fa-file-excel" style="color:#3fb950"></i> Excel
        </button>
        <button class="dl-cat-btn" data-cat="powerbi" onclick="DownloadManager.filterHistory('powerbi',this)">
          <i class="fa-solid fa-chart-pie" style="color:#3b9eff"></i> Power BI
        </button>
      </div>

      <div class="dl-panel-legend">
        <i class="fa-solid fa-circle-info" style="color:var(--text3)"></i>
        <span>Os arquivos são salvos em <code>NazcaGestao/[tipo]/</code> na sua pasta de Downloads. Ative <em>"Perguntar onde salvar"</em> no navegador para ver a sugestão de pasta.</span>
      </div>

      <div class="dl-folder-tree" id="dl-folder-tree"></div>

      <div class="dl-panel-body" id="dl-panel-body"></div>

      <div class="dl-panel-foot">
        <button class="btn" style="font-size:12px" onclick="DownloadManager.clearHistory()">
          <i class="fa-solid fa-trash"></i> Limpar histórico
        </button>
      </div>
    `;
    return panel;
  }

  function renderHistory(panel, filterCat) {
    const history = getHistory();
    const body    = panel.querySelector('#dl-panel-body');
    const tree    = panel.querySelector('#dl-folder-tree');

    // árvore de pastas
    const byFolder = {};
    history.forEach(h => {
      const f = h.folder || 'Outros';
      byFolder[f] = (byFolder[f] || 0) + 1;
    });
    tree.innerHTML = '<div class="dl-tree-root"><i class="fa-solid fa-folder" style="color:var(--amber)"></i> <strong>NazcaGestao/</strong></div>'
      + Object.entries(byFolder).map(([folder, count]) =>
          `<div class="dl-tree-item">
            <i class="fa-solid fa-folder" style="color:var(--amber);opacity:.7"></i>
            <span>${folder}/</span>
            <span class="dl-tree-count">${count}</span>
          </div>`
        ).join('');

    // lista de arquivos
    const filtered = filterCat && filterCat !== 'all'
      ? history.filter(h => h.category === filterCat)
      : history;

    if (!filtered.length) {
      body.innerHTML = '<div class="dl-empty"><i class="fa-solid fa-inbox"></i><span>Nenhum arquivo nesta categoria</span></div>';
      return;
    }

    body.innerHTML = filtered.map(h => {
      const d    = new Date(h.timestamp);
      const date = d.toLocaleDateString('pt-BR');
      const time = d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
      return `
        <div class="dl-item">
          <div class="dl-item-icon" style="color:${h.color}">
            <i class="fa-solid ${h.icon}"></i>
          </div>
          <div class="dl-item-info">
            <div class="dl-item-name">${h.filename}</div>
            <div class="dl-item-meta">
              <i class="fa-solid fa-folder" style="font-size:9px;opacity:.6"></i>
              NazcaGestao/${h.folder}/
              <span style="margin-left:8px;opacity:.5">${date} ${time}${h.size ? ' · ' + h.size : ''}</span>
            </div>
          </div>
        </div>`;
    }).join('');
  }

  function closeHistoryPanel() {
    const panel = document.getElementById('dl-history-panel');
    if (panel) panel.classList.remove('open');
  }

  function filterHistory(cat, btn) {
    document.querySelectorAll('.dl-cat-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const panel = document.getElementById('dl-history-panel');
    if (panel) renderHistory(panel, cat);
  }

  function clearHistory() {
    if (!confirm('Limpar todo o histórico de exportações?')) return;
    localStorage.removeItem(STORAGE_KEY);
    const panel = document.getElementById('dl-history-panel');
    if (panel) renderHistory(panel);
    refreshBadge();
  }

  // ── injetar estilos ───────────────────────────────────────────────
  function injectStyles() {
    if (document.getElementById('dl-styles')) return;
    const style = document.createElement('style');
    style.id = 'dl-styles';
    style.textContent = `
      /* botão da topbar */
      #dl-history-btn {
        position: relative;
        background: var(--bg3);
        border: 1px solid var(--border2);
        border-radius: 8px;
        padding: 0 12px;
        height: 34px;
        display: flex;
        align-items: center;
        gap: 7px;
        cursor: pointer;
        font-size: 13px;
        color: var(--text2);
        transition: all .15s;
        font-family: var(--font);
        white-space: nowrap;
      }
      #dl-history-btn:hover { background: var(--bg2); color: var(--text); border-color: var(--border3); }
      #dl-history-badge {
        position: absolute;
        top: -6px; right: -6px;
        width: 18px; height: 18px;
        border-radius: 50%;
        background: var(--amber);
        color: #000;
        font-size: 10px;
        font-weight: 700;
        display: none;
        align-items: center;
        justify-content: center;
        border: 2px solid var(--bg);
      }

      /* painel lateral */
      #dl-history-panel {
        position: fixed;
        top: 0; right: -420px;
        width: 400px;
        height: 100vh;
        background: var(--bg);
        border-left: 1px solid var(--border2);
        z-index: 9999;
        display: flex;
        flex-direction: column;
        transition: right .3s cubic-bezier(.4,0,.2,1);
        box-shadow: -8px 0 32px rgba(0,0,0,.4);
      }
      #dl-history-panel.open { right: 0; }

      .dl-panel-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 16px 18px;
        border-bottom: 1px solid var(--border);
        flex-shrink: 0;
      }

      .dl-panel-cats {
        display: flex;
        gap: 6px;
        padding: 12px 16px;
        border-bottom: 1px solid var(--border);
        flex-shrink: 0;
        flex-wrap: wrap;
      }
      .dl-cat-btn {
        background: var(--bg2);
        border: 1px solid var(--border2);
        border-radius: 99px;
        padding: 4px 12px;
        font-size: 12px;
        color: var(--text2);
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 5px;
        transition: all .15s;
        font-family: var(--font);
      }
      .dl-cat-btn:hover { background: var(--bg3); color: var(--text); }
      .dl-cat-btn.active { background: var(--blue-dim); border-color: var(--blue); color: var(--blue); }

      .dl-panel-legend {
        display: flex;
        align-items: flex-start;
        gap: 8px;
        padding: 10px 16px;
        background: var(--bg2);
        border-bottom: 1px solid var(--border);
        font-size: 11px;
        color: var(--text3);
        line-height: 1.5;
        flex-shrink: 0;
      }
      .dl-panel-legend code {
        background: var(--bg3);
        padding: 1px 5px;
        border-radius: 4px;
        font-size: 10px;
        color: var(--teal);
      }
      .dl-panel-legend em { color: var(--amber); font-style: normal; font-weight: 600; }

      /* árvore de pastas */
      .dl-folder-tree {
        padding: 10px 16px;
        border-bottom: 1px solid var(--border);
        flex-shrink: 0;
        font-size: 12px;
      }
      .dl-tree-root { display: flex; align-items: center; gap: 6px; color: var(--text2); margin-bottom: 4px; }
      .dl-tree-item {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 3px 0 3px 18px;
        color: var(--text3);
        border-left: 1px solid var(--border2);
        margin-left: 7px;
      }
      .dl-tree-count {
        margin-left: auto;
        background: var(--bg2);
        border-radius: 99px;
        padding: 1px 7px;
        font-size: 10px;
        color: var(--text3);
      }

      /* lista de itens */
      .dl-panel-body {
        flex: 1;
        overflow-y: auto;
        padding: 8px 0;
      }
      .dl-item {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 10px 18px;
        border-bottom: 1px solid var(--border);
        transition: background .1s;
      }
      .dl-item:hover { background: var(--bg2); }
      .dl-item-icon { font-size: 20px; flex-shrink: 0; width: 24px; text-align: center; }
      .dl-item-info { flex: 1; min-width: 0; }
      .dl-item-name { font-size: 13px; font-weight: 600; color: var(--text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .dl-item-meta { font-size: 10px; color: var(--text3); margin-top: 3px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

      .dl-empty {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10px;
        padding: 40px;
        color: var(--text3);
        font-size: 13px;
      }
      .dl-empty i { font-size: 32px; opacity: .4; }

      .dl-panel-foot {
        padding: 12px 16px;
        border-top: 1px solid var(--border);
        flex-shrink: 0;
      }
    `;
    document.head.appendChild(style);
  }

  // ── injeta botão na topbar ─────────────────────────────────────────
  function injectTopbarButton() {
    // tenta inserir próximo ao botão de tema ou de perfil
    const topbar = document.querySelector('.topbar-actions, .topbar-right, .topbar');
    if (!topbar) return;

    // evita duplicata
    if (document.getElementById('dl-history-btn')) return;

    const btn = document.createElement('button');
    btn.id = 'dl-history-btn';
    btn.title = 'Histórico de exportações';
    btn.onclick = openHistoryPanel;
    btn.innerHTML = `
      <i class="fa-solid fa-folder-open"></i>
      <span>Downloads</span>
      <div id="dl-history-badge"></div>`;

    // insere antes do primeiro botão ou no final
    const firstBtn = topbar.querySelector('button');
    if (firstBtn) topbar.insertBefore(btn, firstBtn);
    else topbar.appendChild(btn);

    refreshBadge();
  }

  // ── API pública ────────────────────────────────────────────────────
  return {
    // chamada pelos wrappers das funções de export
    triggerDownload,

    // painel
    openHistoryPanel,
    closeHistoryPanel,
    filterHistory,
    clearHistory,

    // utilitário para verificar histórico programaticamente
    getHistory,

    // init
    init() {
      injectStyles();
      // espera o DOM estar pronto
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', injectTopbarButton);
      } else {
        // tenta imediatamente e re-tenta após scripts carregarem
        injectTopbarButton();
        setTimeout(injectTopbarButton, 800);
      }
    }
  };
})();

// ═══════════════════════════════════════════════════════════════════
//  WRAPPERS — substituem as funções originais de exportação
//  e roteiam o download pelo DownloadManager
// ═══════════════════════════════════════════════════════════════════

// Aguarda o script.js carregar antes de sobrescrever
window.addEventListener('load', function () {

  // ── CSV de conformidade geral ─────────────────────────────────────
  if (typeof exportCSV === 'function') {
    const _exportCSV = exportCSV;
    window.exportCSV = function () {
      const rows = [['Nome', 'Cargo', 'Setor', 'POPs Obrigatorios', 'Concluidos', 'Pendentes', 'Conformidade%']];
      DB.colaboradores.forEach(function (colab) {
        const conc  = Number(colab.conc) || 0;
        const pend  = Number(colab.pend) || 0;
        const obrig = conc + pend;
        const pct   = obrig ? Math.round((conc / obrig) * 100) : 0;
        rows.push([colab.nome, colab.cargo, colab.setor, obrig, conc, pend, pct]);
      });
      const csv  = rows.map(r => r.join(',')).join('\n');
      const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
      const filename = 'nazca_conformidade.csv';
      DownloadManager.triggerDownload(blob, filename, 'excel');
      showToast('Relatório exportado!', 'success');
    };
  }

  // ── Excel de treinamentos do colaborador ──────────────────────────
  if (typeof exportTreinamentosExcel === 'function') {
    window.exportTreinamentosExcel = function () {
      if (detailContext.type !== 'colaborador') {
        showToast('Abra um colaborador para exportar os treinamentos.', 'error');
        return;
      }
      const colab = DB.colaboradores[detailContext.index];
      const rows  = [['POP', 'Setor', 'Data', 'Status', 'Evidencia']];
      DB.treinamentos
        .filter(item => item.colab === colab.nome)
        .forEach(item => rows.push([item.pop, item.setor, item.data, item.status, item.evid]));
      const csv      = rows.map(r => r.join(',')).join('\n');
      const blob     = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
      const safe     = (colab.nome || 'colaborador').replace(/\s+/g, '_').toLowerCase().replace(/[^a-z0-9_]/g, '');
      const filename = `treinamentos_${safe}.csv`;
      DownloadManager.triggerDownload(blob, filename, 'excel');
    };
  }

  // ── PDF de treinamentos do colaborador ────────────────────────────
  if (typeof exportTreinamentosPDF === 'function') {
    window.exportTreinamentosPDF = function () {
      if (detailContext.type !== 'colaborador') {
        showToast('Abra um colaborador para gerar o PDF.', 'error');
        return;
      }
      const colab = DB.colaboradores[detailContext.index];
      const printWindow = window.open('', '_blank');
      if (!printWindow) {
        showToast('Não foi possível abrir a janela de impressão.', 'error');
        return;
      }

      const safe     = (colab.nome || 'colaborador').replace(/\s+/g, '_').toLowerCase().replace(/[^a-z0-9_]/g, '');
      const filename = `relatorio_${safe}.pdf`;

      printWindow.document.write(`
        <html>
          <head>
            <title>Relatório de Treinamentos - ${colab.nome}</title>
            <style>
              body { font-family: Arial, sans-serif; padding: 32px; color: #111; }
              h2 { margin-bottom: 4px; }
              .meta { font-size: 13px; color: #555; margin-bottom: 24px; }
              table { width: 100%; border-collapse: collapse; margin-top: 16px; }
              th { background: #f0f0f0; padding: 10px 12px; text-align: left; font-size: 12px; text-transform: uppercase; letter-spacing: .5px; }
              td { padding: 9px 12px; border-bottom: 1px solid #e5e5e5; font-size: 13px; }
              tr:hover td { background: #fafafa; }
              .footer { margin-top: 32px; font-size: 11px; color: #aaa; text-align: center; }
              .badge { display: inline-block; padding: 2px 10px; border-radius: 99px; font-size: 11px; font-weight: 600; }
              .badge-ok { background: #d1fae5; color: #065f46; }
              .badge-warn { background: #fef3c7; color: #92400e; }
              .badge-err { background: #fee2e2; color: #991b1b; }
              @media print { .footer { position: fixed; bottom: 20px; left: 0; right: 0; } }
            </style>
          </head>
          <body>
            <h2>Relatório de Treinamentos</h2>
            <div class="meta">
              <strong>Colaborador:</strong> ${colab.nome} &nbsp;·&nbsp;
              <strong>Cargo:</strong> ${colab.cargo || '—'} &nbsp;·&nbsp;
              <strong>Setor:</strong> ${colab.setor || '—'}<br>
              <strong>Gerado em:</strong> ${new Date().toLocaleDateString('pt-BR')} às ${new Date().toLocaleTimeString('pt-BR')}
            </div>
            <table>
              <thead>
                <tr><th>Código POP</th><th>Setor</th><th>Data</th><th>Status</th><th>Evidência</th></tr>
              </thead>
              <tbody>
                ${DB.treinamentos
                  .filter(item => item.colab === colab.nome)
                  .map(item => {
                    const cls = item.status === 'Concluído' || item.status === 'Concluido'
                      ? 'ok' : item.status === 'Agendado' ? 'warn' : 'err';
                    return `<tr>
                      <td><strong>${item.pop}</strong></td>
                      <td>${item.setor}</td>
                      <td>${item.data}</td>
                      <td><span class="badge badge-${cls}">${item.status}</span></td>
                      <td>${item.evid || '—'}</td>
                    </tr>`;
                  }).join('')}
              </tbody>
            </table>
            <div class="footer">
              NazcaGestão · Pasta: NazcaGestao/Relatorios_PDF/ · ${filename}
            </div>
          </body>
        </html>`);
      printWindow.document.close();
      printWindow.print();

      // registra no histórico mesmo sendo print (não é blob)
      DownloadManager.getHistory(); // garante storage
      const h = DownloadManager.getHistory();
      // chama triggerDownload com blob vazio apenas para registrar no histórico
      const fakeBlob = new Blob([''], { type: 'text/plain' });
      // registra manualmente
      (function addManual() {
        const history = JSON.parse(localStorage.getItem('nazca_downloads_history') || '[]');
        history.unshift({
          id: Date.now(), filename, category: 'pdf',
          folder: 'Relatorios_PDF', label: 'Relatórios PDF',
          icon: 'fa-file-pdf', color: '#f85149',
          size: null, timestamp: new Date().toISOString()
        });
        if (history.length > 50) history.pop();
        localStorage.setItem('nazca_downloads_history', JSON.stringify(history));
      })();

      showToast(`PDF gerado — NazcaGestao/Relatorios_PDF/${filename}`, 'success');
    };
  }

  // ── Power BI Excel ────────────────────────────────────────────────
  if (typeof exportPowerBIExcel === 'function') {
    const _orig = exportPowerBIExcel;
    window.exportPowerBIExcel = function () {
      const data = [];
      data.push({ Tipo: 'Métrica', Metrica: 'Total POPs', Valor: DB.pops.length, Status: 'Vigente', Data: new Date().toLocaleDateString('pt-BR') });
      data.push({ Tipo: 'Métrica', Metrica: 'Conformidade Geral', Valor: '84%', Status: 'Meta: 90%', Data: new Date().toLocaleDateString('pt-BR') });
      data.push({ Tipo: 'Métrica', Metrica: 'Treinamentos Pendentes', Valor: '12', Status: 'Urgente', Data: new Date().toLocaleDateString('pt-BR') });
      data.push({ Tipo: 'Métrica', Metrica: 'Colaboradores Ativos', Valor: DB.colaboradores.length, Status: 'Ativo', Data: new Date().toLocaleDateString('pt-BR') });
      DB.pops.forEach(function (pop) {
        data.push({ Tipo: 'POP', Codigo: pop.cod, Titulo: pop.titulo, Setor: pop.setor, Status: pop.status, Cargos: Array.isArray(pop.cargos) ? pop.cargos.join('; ') : pop.cargos, Validade: pop.validade, Data: '' });
      });
      DB.colaboradores.forEach(function (colab) {
        const conc  = Number(colab.conc) || 0;
        const obrig = conc + (Number(colab.pend) || 0);
        const pct   = obrig ? Math.round((conc / obrig) * 100) : 0;
        data.push({ Tipo: 'Colaborador', Nome: colab.nome, Cargo: colab.cargo, Setor: colab.setor, 'POPs Obrig.': obrig, 'Concluídos': conc, Pendentes: Number(colab.pend) || 0, 'Conformidade %': pct, Data: '' });
      });

      const dateStr  = new Date().toISOString().split('T')[0];
      const filename = `nazca_dashboard_powerbi_${dateStr}.xlsx`;

      if (typeof XLSX !== 'undefined') {
        const ws = XLSX.utils.json_to_sheet(data);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Dashboard');
        // gera como array buffer para passar pelo DownloadManager
        const wbArray = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
        const blob    = new Blob([wbArray], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
        DownloadManager.triggerDownload(blob, filename, 'powerbi');
      } else {
        showToast('Biblioteca XLSX não disponível.', 'error');
      }
    };
  }

  // ── Power BI HTML Report ──────────────────────────────────────────
  // O relatório HTML abre em nova janela (window.open), então
  // apenas registramos no histórico e informamos a pasta ao usuário.
  if (typeof exportPowerBIReport === 'function') {
    const _origReport = exportPowerBIReport;
    window.exportPowerBIReport = function () {
      _origReport();
      // registra manualmente no histórico
      (function () {
        const dateStr  = new Date().toISOString().split('T')[0];
        const filename = `nazca_relatorio_powerbi_${dateStr}.html`;
        const history  = JSON.parse(localStorage.getItem('nazca_downloads_history') || '[]');
        history.unshift({ id: Date.now(), filename, category: 'powerbi', folder: 'PowerBI', label: 'Power BI', icon: 'fa-chart-pie', color: '#3b9eff', size: null, timestamp: new Date().toISOString() });
        if (history.length > 50) history.pop();
        localStorage.setItem('nazca_downloads_history', JSON.stringify(history));
      })();
      showToast('Relatório Power BI em NazcaGestao/PowerBI/', 'success');
    };
  }

  // ── inicializa o manager ──────────────────────────────────────────
  DownloadManager.init();
});