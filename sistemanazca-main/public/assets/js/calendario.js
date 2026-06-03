/* ══════════════════════════════════════
   PROFILE MODAL — NazcaGestão
══════════════════════════════════════ */
const P_KEY = 'nazca_profile_accounts';

function pLoadAccounts(){
  try{ const r=localStorage.getItem(P_KEY); return r?JSON.parse(r):pDefault(); }
  catch{ return pDefault(); }
}
function pDefault(){
  return [
    {id:1,name:'Qualidade Admin',role:'Supervisor de Qualidade',email:'qualidade@nazca.com.br',matricula:'NAZ-000101',cargo:'Supervisor de Qualidade',setor:'Qualidade',initials:'QA',photo:null,active:true},
    {id:2,name:'Gerente Geral',role:'Gerente de Operações',email:'gerente@nazca.com.br',matricula:'NAZ-000050',cargo:'Gerente',setor:'Operações',initials:'GG',photo:null,active:false}
  ];
}
function pSave(acc){ localStorage.setItem(P_KEY,JSON.stringify(acc)); }
function pGetActive(){ return pAccounts.find(a=>a.active)||pAccounts[0]; }

let pAccounts = pLoadAccounts();

/* Sync sidebar footer on load */
document.addEventListener('DOMContentLoaded', pSyncFooter);

function pSyncFooter(){
  const acc = pGetActive();
  const sfName = document.getElementById('sf-name');
  const sfRole = document.getElementById('sf-role');
  const sfAv   = document.getElementById('sf-av');
  if(sfName) sfName.textContent = acc.name;
  if(sfRole) sfRole.textContent = acc.role;
  if(sfAv){
    sfAv.className = 'av av-purple';
    if(acc.photo){ sfAv.innerHTML=`<img src="${acc.photo}" style="width:100%;height:100%;border-radius:50%;object-fit:cover" alt="">`; }
    else{ sfAv.textContent = acc.initials; }
  }
}

/* ── Open / Close ── */
function openProfileModal(){
  pLoadForm();
  pRenderAccounts();
  document.getElementById('overlay-profile').classList.add('open');
  /* reset to tab perfil */
  document.querySelectorAll('.ptab-btn').forEach((b,i)=>b.classList.toggle('active',i===0));
  document.querySelectorAll('.ptab-panel').forEach((p,i)=>p.classList.toggle('active',i===0));
  pCloseChangePw();
}
function closeProfileModal(){
  document.getElementById('overlay-profile').classList.remove('open');
}
function pHandleOverlay(e){
  if(e.target===document.getElementById('overlay-profile')) closeProfileModal();
}

/* ── Tabs ── */
function pSwitchTab(id, btn){
  document.querySelectorAll('.ptab-btn').forEach(b=>b.classList.remove('active'));
  document.querySelectorAll('.ptab-panel').forEach(p=>p.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('ptab-'+id).classList.add('active');
}

/* ── Load form ── */
function pLoadForm(){
  const acc = pGetActive();
  document.getElementById('pedit-name').value   = acc.name;
  document.getElementById('pedit-email').value  = acc.email;
  document.getElementById('pedit-matricula').value = acc.matricula;
  document.getElementById('pedit-cargo').value  = acc.cargo;
  document.getElementById('pedit-setor').value  = acc.setor;
  document.getElementById('pheader-name').textContent  = acc.name;
  document.getElementById('pheader-role').textContent  = acc.role;
  document.getElementById('pheader-email').textContent = acc.email;
  pRenderAvLg(document.getElementById('pprofile-av'), acc);
}

function pRenderAvLg(el, acc){
  el.className = 'pav-lg';
  if(acc.photo){ el.innerHTML=`<img src="${acc.photo}" alt="">`; }
  else{ el.textContent = acc.initials; }
}
function pRenderAvSm(el, acc){
  el.className = 'pav-sm';
  el.style.background = 'var(--purple-dim,rgba(124,58,237,.12))';
  el.style.color = 'var(--purple,#7c3aed)';
  if(acc.photo){ el.innerHTML=`<img src="${acc.photo}" alt="">`; }
  else{ el.textContent = acc.initials; }
}

/* ── Photo ── */
function pTriggerPhoto(){ document.getElementById('pphoto-input').click(); }
function pHandlePhoto(e){
  const f = e.target.files[0]; if(!f) return;
  const r = new FileReader();
  r.onload = ev => {
    const acc = pGetActive();
    acc.photo = ev.target.result;
    pSave(pAccounts);
    pLoadForm();
    pRenderAccounts();
    pSyncFooter();
    showToast && showToast('Foto atualizada!');
  };
  r.readAsDataURL(f);
}

/* ── Save profile ── */
function pSaveProfile(){
  const name  = document.getElementById('pedit-name').value.trim();
  const email = document.getElementById('pedit-email').value.trim();
  if(!name){ showToast&&showToast('O nome não pode ficar vazio.','error'); return; }
  if(!email.includes('@')){ showToast&&showToast('E-mail inválido.','error'); return; }
  const acc = pGetActive();
  acc.name  = name;
  acc.email = email;
  const parts = name.split(' ').filter(Boolean);
  acc.initials = (parts[0][0]+(parts[1]?.[0]||'')).toUpperCase();
  pSave(pAccounts);
  pLoadForm();
  pSyncFooter();
  pRenderAccounts();
  showToast&&showToast('Perfil salvo com sucesso!');
}
function pCancelEdit(){ pLoadForm(); }

/* ── Accounts ── */
function pRenderAccounts(){
  const list = document.getElementById('paccounts-list');
  list.innerHTML = '';
  pAccounts.forEach(acc => {
    const div = document.createElement('div');
    div.className = 'paccount-item' + (acc.active?' pcurrent':'');

    const av = document.createElement('div');
    pRenderAvSm(av, acc);

    div.innerHTML = `
      <div class="pacc-info">
        <div class="pacc-name">${acc.name}</div>
        <div class="pacc-sub">${acc.email}</div>
      </div>
      ${acc.active?'<span class="pacc-badge">Ativa</span>':''}
      ${!acc.active?`<button class="pacc-remove" title="Remover" onclick="pRemoveAcc(event,${acc.id})"><i class="fa-solid fa-xmark"></i></button>`:''}
    `;
    div.insertBefore(av, div.firstChild);
    if(!acc.active) div.addEventListener('click', ()=>pSwitchToAcc(acc.id));
    list.appendChild(div);
  });
}
function pSwitchToAcc(id){
  pAccounts.forEach(a=>a.active=(a.id===id));
  pSave(pAccounts);
  pLoadForm();
  pSyncFooter();
  pRenderAccounts();
  showToast&&showToast('Conta alterada!');
}
function pRemoveAcc(e,id){
  e.stopPropagation();
  pAccounts = pAccounts.filter(a=>a.id!==id);
  pSave(pAccounts);
  pRenderAccounts();
  showToast&&showToast('Conta removida.');
}
function pGoToLogin(){
  showToast&&showToast('Redirecionando para o login…');
  setTimeout(()=>{ closeProfileModal(); /*window.location.href='login.html';*/ },1200);
}

/* ── Logout ── */
function pConfirmLogout(){
  const acc = pGetActive();
  showToast&&showToast(`Saindo de ${acc.name}…`);
  setTimeout(()=>{ closeProfileModal(); window.location.href='login.html'; },1400);
}

/* ── Change password ── */
function pOpenChangePw(){
  document.getElementById('pconfig-main').style.display='none';
  document.getElementById('pconfig-password').classList.add('open');
  ['ppw-current','ppw-new','ppw-confirm'].forEach(id=>document.getElementById(id).value='');
  document.getElementById('ppw-bar').style.width='0%';
  document.getElementById('ppw-hint').textContent='Digite uma nova senha';
  document.getElementById('ppw-hint').style.color='var(--text3)';
}
function pCloseChangePw(){
  document.getElementById('pconfig-main').style.display='';
  document.getElementById('pconfig-password').classList.remove('open');
}
function pCheckPwStrength(v){
  let s=0;
  if(v.length>=8)s++;
  if(/[A-Z]/.test(v))s++;
  if(/[0-9]/.test(v))s++;
  if(/[^A-Za-z0-9]/.test(v))s++;
  const L=[
    {p:'0%',c:'transparent',t:'Digite uma nova senha'},
    {p:'25%',c:'var(--red,#dc2626)',t:'Fraca — inclua números e letras'},
    {p:'50%',c:'var(--amber,#d97706)',t:'Razoável — adicione caracteres especiais'},
    {p:'75%',c:'var(--blue)',t:'Boa — quase lá!'},
    {p:'100%',c:'var(--teal,#0d9488)',t:'Forte — senha segura ✓'}
  ];
  const l = v.length===0?L[0]:L[s];
  const bar=document.getElementById('ppw-bar');
  const hint=document.getElementById('ppw-hint');
  bar.style.width=l.p; bar.style.background=l.c;
  hint.textContent=l.t; hint.style.color=v.length?l.c:'var(--text3)';
}
function pSavePw(){
  const cur=document.getElementById('ppw-current').value;
  const nw=document.getElementById('ppw-new').value;
  const cf=document.getElementById('ppw-confirm').value;
  if(!cur){ showToast&&showToast('Informe sua senha atual.','error'); return; }
  if(nw.length<6){ showToast&&showToast('Mínimo 6 caracteres.','error'); return; }
  if(nw!==cf){ showToast&&showToast('As senhas não coincidem.','error'); return; }
  showToast&&showToast('Senha alterada com sucesso!');
  pCloseChangePw();
}

/* ══════════════════════════════════════
   SETOR MODAL — NazcaGestão
══════════════════════════════════════ */
const SETOR_KEY = 'nazca_setores';

function loadSetores(){
  try{ const r=localStorage.getItem(SETOR_KEY); return r?JSON.parse(r):[]; }
  catch{ return []; }
}

function saveSetores(setores){ localStorage.setItem(SETOR_KEY,JSON.stringify(setores)); }

function openNovoSetorModal(){
  document.getElementById('st-nome').value = '';
  document.getElementById('st-desc').value = '';
  document.getElementById('st-gerente').value = '';
  openModal('novoSetor');
}

function saveSetor(){
  const nome = document.getElementById('st-nome').value.trim();
  const desc = document.getElementById('st-desc').value.trim();
  const gerente = document.getElementById('st-gerente').value.trim();

  if(!nome){ showToast&&showToast('O nome do setor não pode ficar vazio.','error'); return; }

  const setores = loadSetores();
  const novoSetor = {
    id: Date.now(),
    nome: nome,
    descricao: desc,
    gerente: gerente,
    dataCriacao: new Date().toLocaleDateString('pt-BR')
  };

  setores.push(novoSetor);
  saveSetores(setores);
  closeModal('novoSetor');
  showToast&&showToast('Setor adicionado com sucesso!');
  renderSetores();
}

function renderSetores(){
  const setores = loadSetores();
  const setoresList = document.getElementById('setores-list');
  if(!setoresList) return;

  if(setores.length === 0){
    setoresList.innerHTML = '<div style="padding: 16px; text-align: center; color: var(--text3); font-size: 13px;">Nenhum setor cadastrado. Clique em "Novo setor" para adicionar.</div>';
    return;
  }

  setoresList.innerHTML = setores.map(setor => `
    <div style="padding: 12px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center;">
      <div>
        <div style="font-weight: 600; color: var(--text);">${setor.nome}</div>
        <div style="font-size: 12px; color: var(--text2); margin-top: 2px;">${setor.gerente ? 'Gerente: ' + setor.gerente : 'Sem gerente atribuído'}</div>
        ${setor.descricao ? '<div style="font-size: 12px; color: var(--text3); margin-top: 4px;">' + setor.descricao + '</div>' : ''}
      </div>
      <button class="btn" style="font-size: 11px; padding: 5px 10px;" onclick="deleteSetor(${setor.id})">
        <i class="fa-solid fa-trash"></i>
      </button>
    </div>
  `).join('');
}

function deleteSetor(id){
  if(!confirm('Deseja realmente remover este setor?')) return;
  const setores = loadSetores().filter(s => s.id !== id);
  saveSetores(setores);
  showToast&&showToast('Setor removido.');
  renderSetores();
}

/* Carregar setores ao abrir a página */
document.addEventListener('DOMContentLoaded', renderSetores);

//  ═══════════════════════════════════════════
//      CALENDÁRIO INTELIGENTE — NazcaGestão JS
// ═══════════════════════════════════════════ 
(function(){

/* ─── STORAGE ─── */
const CAL_KEY = 'nazca_calendario_v2';
function calLoad(){ try{ const r=localStorage.getItem(CAL_KEY); return r?JSON.parse(r):[]; }catch{ return []; } }
function calSave(evts){ localStorage.setItem(CAL_KEY,JSON.stringify(evts)); }

/* ─── STATE ─── */
let calEvents = calLoad();
let calCurrentDate = new Date();
let calView = 'month';
let calSelectedDate = null;
let calEditId = null;
let calSelectedType = 'reuniao';
let calReminderIntervals = [];

/* ─── TYPE CONFIG ─── */
const CAL_TYPES = {
  reuniao:     { label:'Reunião',     color:'#2f81f7', cls:'evt-reuniao' },
  treinamento: { label:'Treinamento', color:'#3fb950', cls:'evt-treinamento' },
  prazo:       { label:'Prazo',       color:'#d2993a', cls:'evt-prazo' },
  compromisso: { label:'Compromisso', color:'#a371f7', cls:'evt-compromisso' },
  urgente:     { label:'Urgente',     color:'#f85149', cls:'evt-urgente' },
  importado:   { label:'Importado',   color:'#6496c8', cls:'evt-importado' }
};

/* ─── INIT ─── */
document.addEventListener('DOMContentLoaded', ()=>{
  calRender();
  calRenderUpcoming();
  calUpdateBadge();
  calStartReminders();
  // Importar automaticamente dados do sistema na primeira vez
  if(!localStorage.getItem('nazca_cal_system_imported')){
    setTimeout(()=>calImportFromSystem(true), 1200);
  }
});

/* ─── NAVIGATION ─── */
window.calNavMonth = function(dir){
  calCurrentDate.setMonth(calCurrentDate.getMonth()+dir);
  calRender();
};
window.calGoToday = function(){
  calCurrentDate = new Date();
  calRender();
};
window.calSetView = function(v, btn){
  calView = v;
  document.querySelectorAll('.cal-view-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('cal-grid-month').style.display = v==='month'?'':'none';
  document.getElementById('cal-grid-week').style.display  = v==='week' ?'':'none';
  document.getElementById('cal-grid-day').style.display   = v==='day'  ?'':'none';
  calRender();
};

/* ─── MAIN RENDER ─── */
function calRender(){
  const months = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
  const y = calCurrentDate.getFullYear(), m = calCurrentDate.getMonth();
  document.getElementById('cal-month-label').textContent = months[m]+' '+y;
  if(calView==='month') renderMonth(y,m);
  else if(calView==='week') renderWeek();
  else renderDay();
  calRenderUpcoming();
  calUpdateBadge();
}

/* ── MONTH ── */
function renderMonth(y,m){
  const grid = document.getElementById('cal-grid-month');
  const today = new Date(); today.setHours(0,0,0,0);
  const firstDay = new Date(y,m,1);
  const lastDay = new Date(y,m+1,0);
  const startDow = (firstDay.getDay()+6)%7; // Mon=0

  let html = '<div class="cal-header-row">';
  ['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'].forEach(d=>{ html+=`<div class="cal-header-cell">${d}</div>`; });
  html += '</div><div class="cal-days-grid">';

  // Pre-fill
  for(let i=0;i<startDow;i++){
    const d = new Date(y,m,1-startDow+i);
    html += calMonthCell(d, today, true);
  }
  for(let d=1;d<=lastDay.getDate();d++){
    const dt = new Date(y,m,d);
    html += calMonthCell(dt, today, false);
  }
  // Post-fill to complete grid
  const total = startDow + lastDay.getDate();
  const rem = total%7===0?0:7-(total%7);
  for(let i=1;i<=rem;i++){
    const dt = new Date(y,m+1,i);
    html += calMonthCell(dt, today, true);
  }
  html += '</div>';
  grid.innerHTML = html;
}

function calMonthCell(dt, today, other){
  const key = calDateKey(dt);
  const isToday = dt.getTime()===today.getTime();
  const isSelected = calSelectedDate && calDateKey(new Date(calSelectedDate))===key;
  const evts = calEvents.filter(e=>e.date===key);
  let cls = 'cal-cell';
  if(other) cls+=' other-month';
  if(isToday) cls+=' today';
  if(isSelected) cls+=' selected';

  let evtHtml = '';
  const max = 3;
  evts.slice(0,max).forEach(e=>{
    const t = CAL_TYPES[e.type]||CAL_TYPES.compromisso;
    evtHtml += `<span class="cal-event-pill ${t.cls}" onclick="event.stopPropagation();calOpenEdit('${e.id}')" title="${e.title}">${e.hora?e.hora+' ':''} ${e.title}</span>`;
  });
  if(evts.length>max) evtHtml += `<span class="cal-more-pill">+${evts.length-max} mais</span>`;

  return `<div class="${cls}" onclick="calDayClick('${key}')">
    <div class="cal-day-num">${dt.getDate()}</div>
    ${evtHtml}
  </div>`;
}

/* ── WEEK ── */
function renderWeek(){
  const grid = document.getElementById('cal-grid-week');
  const today = new Date(); today.setHours(0,0,0,0);
  const dow = (calCurrentDate.getDay()+6)%7;
  const weekStart = new Date(calCurrentDate); weekStart.setDate(weekStart.getDate()-dow);
  const days = Array.from({length:7},(_,i)=>{ const d=new Date(weekStart); d.setDate(d.getDate()+i); return d; });
  const months=['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];
  const dows=['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'];

  let hdr = '<div class="cal-week-header cal-week-header-7"><div></div>';
  days.forEach((d,i)=>{
    const isT = d.getTime()===today.getTime();
    hdr += `<div class="cal-week-col-hd${isT?' today':''}"><div class="wk-dow">${dows[i]}</div><div class="wk-day">${d.getDate()}</div><div style="font-size:9px;color:var(--text3)">${months[d.getMonth()]}</div></div>`;
  });
  hdr += '</div>';

  let body = '<div class="cal-week-body cal-week-body-7">';
  // Time column
  body += '<div class="cal-time-col">';
  for(let h=0;h<24;h++) body += `<div class="cal-time-slot">${h.toString().padStart(2,'0')}:00</div>`;
  body += '</div>';

  // Day columns
  days.forEach(d=>{
    const key = calDateKey(d);
    const dayEvts = calEvents.filter(e=>e.date===key);
    body += `<div class="cal-day-col">`;
    for(let h=0;h<24;h++) body += '<div class="cal-hour-line"></div>';
    dayEvts.forEach(e=>{
      const t = CAL_TYPES[e.type]||CAL_TYPES.compromisso;
      const top = e.hora ? (parseInt(e.hora.split(':')[0])*60+parseInt(e.hora.split(':')[1]||0))*48/60 : 0;
      const dur = (e.duracao||60)*48/60;
      body += `<div class="cal-week-event ${t.cls}" style="top:${top}px;height:${Math.max(dur,20)}px" onclick="calOpenEdit('${e.id}')" title="${e.title}">${e.hora?e.hora+' ':''}${e.title}</div>`;
    });
    // Now line
    if(d.getTime()===today.getTime()){
      const now = new Date();
      const topNow = (now.getHours()*60+now.getMinutes())*48/60;
      body += `<div class="cal-now-line" style="top:${topNow}px"></div>`;
    }
    body += '</div>';
  });
  body += '</div>';
  grid.innerHTML = hdr+body;
  // Scroll to business hours
  setTimeout(()=>{ const b=grid.querySelector('.cal-week-body'); if(b) b.scrollTop=8*48; },50);
}

/* ── DAY ── */
function renderDay(){
  const grid = document.getElementById('cal-grid-day');
  const today = new Date(); today.setHours(0,0,0,0);
  const isT = calCurrentDate.getTime()===today.getTime();
  const dows=['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'];
  const months=['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];

  let hdr = `<div class="cal-week-header cal-week-header-1"><div></div>
    <div class="cal-week-col-hd${isT?' today':''}">
      <div class="wk-dow">${dows[calCurrentDate.getDay()]}</div>
      <div class="wk-day">${calCurrentDate.getDate()}</div>
      <div style="font-size:10px;color:var(--text3)">${months[calCurrentDate.getMonth()]}</div>
    </div></div>`;

  const key = calDateKey(calCurrentDate);
  const dayEvts = calEvents.filter(e=>e.date===key);
  let body = '<div class="cal-week-body cal-week-body-1">';
  body += '<div class="cal-time-col">';
  for(let h=0;h<24;h++) body += `<div class="cal-time-slot">${h.toString().padStart(2,'0')}:00</div>`;
  body += '</div><div class="cal-day-col">';
  for(let h=0;h<24;h++) body += '<div class="cal-hour-line"></div>';
  dayEvts.forEach(e=>{
    const t = CAL_TYPES[e.type]||CAL_TYPES.compromisso;
    const top = e.hora ? (parseInt(e.hora.split(':')[0])*60+parseInt(e.hora.split(':')[1]||0))*48/60 : 0;
    const dur = (e.duracao||60)*48/60;
    body += `<div class="cal-week-event ${t.cls}" style="top:${top}px;height:${Math.max(dur,24)}px;left:2px;right:2px" onclick="calOpenEdit('${e.id}')" title="${e.title}">${e.hora?e.hora+' ':''}${e.title}</div>`;
  });
  if(isT){
    const now = new Date();
    const topNow = (now.getHours()*60+now.getMinutes())*48/60;
    body += `<div class="cal-now-line" style="top:${topNow}px"></div>`;
  }
  body += '</div></div>';
  grid.innerHTML = hdr+body;
  setTimeout(()=>{ const b=grid.querySelector('.cal-week-body'); if(b) b.scrollTop=8*48; },50);
}

/* ─── DAY CLICK ─── */
window.calDayClick = function(dateKey){
  calSelectedDate = dateKey;
  // Update grid selection
  document.querySelectorAll('.cal-cell').forEach(c=>c.classList.remove('selected'));
  const cells = document.querySelectorAll('.cal-cell');
  cells.forEach(c=>{ if(c.getAttribute('onclick')===`calDayClick('${dateKey}')`) c.classList.add('selected'); });
  calOpenSidePanel(dateKey);
};

function calOpenSidePanel(dateKey){
  const panel = document.getElementById('cal-side-panel');
  const body  = document.getElementById('cal-side-body');
  const label = document.getElementById('cal-side-date-label');

  const dt = new Date(dateKey+'T12:00:00');
  const months=['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];
  label.textContent = `${dt.getDate()} de ${months[dt.getMonth()]} de ${dt.getFullYear()}`;

  const evts = calEvents.filter(e=>e.date===dateKey).sort((a,b)=>(a.hora||'00:00').localeCompare(b.hora||'00:00'));
  if(evts.length===0){
    body.innerHTML = '<div style="text-align:center;padding:24px 0;color:var(--text3);font-size:13px"><i class="fa-solid fa-calendar-day" style="font-size:24px;margin-bottom:8px;display:block"></i>Nenhum compromisso neste dia</div>';
  } else {
    body.innerHTML = evts.map(e=>{
      const t = CAL_TYPES[e.type]||CAL_TYPES.compromisso;
      const sub = e.type==='treinamento' && e.treinandos ? `<div class="cal-side-evt-sub"><i class="fa-solid fa-users" style="margin-right:3px"></i>${e.treinandos}</div>` :
                  e.type==='reuniao' && e.participantes ? `<div class="cal-side-evt-sub"><i class="fa-solid fa-users" style="margin-right:3px"></i>${e.participantes}</div>` :
                  e.descricao ? `<div class="cal-side-evt-sub">${e.descricao.substring(0,60)}${e.descricao.length>60?'…':''}</div>` : '';
      return `<div class="cal-side-evt" onclick="calOpenEdit('${e.id}')">
        <div class="cal-side-evt-time">${e.hora||'Dia inteiro'} ${e.duracao&&e.duracao>0?'· '+calFormatDur(e.duracao):''}</div>
        <div class="cal-side-evt-title">${e.title}</div>
        ${sub}
        <div class="cal-side-evt-type" style="background:${t.color}"></div>
      </div>`;
    }).join('');
  }
  panel.classList.add('open');
}

/* ─── UPCOMING LIST ─── */
function calRenderUpcoming(filter=''){
  const list = document.getElementById('cal-upcoming-list');
  if(!list) return;
  const today = new Date(); today.setHours(0,0,0,0);
  const months=['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];

  let evts = calEvents
    .filter(e=>{ const d=new Date(e.date+'T12:00:00'); return d>=today; })
    .sort((a,b)=>a.date.localeCompare(b.date)||(a.hora||'').localeCompare(b.hora||''));

  if(filter) evts = evts.filter(e=>e.title.toLowerCase().includes(filter.toLowerCase())||
    (e.descricao||'').toLowerCase().includes(filter.toLowerCase())||
    (e.treinandos||'').toLowerCase().includes(filter.toLowerCase()));

  if(evts.length===0){
    list.innerHTML = '<div style="text-align:center;padding:24px;color:var(--text3);font-size:13px">Nenhum compromisso futuro encontrado</div>';
    return;
  }

  list.innerHTML = evts.slice(0,30).map(e=>{
    const t = CAL_TYPES[e.type]||CAL_TYPES.compromisso;
    const dt = new Date(e.date+'T12:00:00');
    const isToday = calDateKey(dt)===calDateKey(today);
    const dayDiff = Math.round((dt-today)/(1000*60*60*24));
    let badge = '';
    if(isToday) badge = `<span class="cal-tag" style="background:rgba(47,129,247,.12);color:#2f81f7">Hoje</span>`;
    else if(dayDiff===1) badge = `<span class="cal-tag" style="background:rgba(210,153,34,.12);color:#d2993a">Amanhã</span>`;
    else if(dayDiff<=7) badge = `<span class="cal-tag" style="background:rgba(210,153,34,.1);color:#d2993a">Em ${dayDiff} dias</span>`;

    const typeBadge = `<span class="cal-tag" style="background:${t.color}20;color:${t.color}">${t.label}</span>`;

    const sub = e.type==='treinamento' && e.treinandos ? `<div class="ui-meta"><i class="fa-solid fa-users" style="margin-right:3px"></i>${e.treinandos}${e.instrutor?' · Instrutor: '+e.instrutor:''}</div>` :
                e.type==='reuniao' && e.participantes ? `<div class="ui-meta"><i class="fa-solid fa-users" style="margin-right:3px"></i>${e.participantes}${e.local?' · '+e.local:''}</div>` :
                e.descricao ? `<div class="ui-meta">${e.descricao.substring(0,80)}${e.descricao.length>80?'…':''}</div>` : '';

    return `<div class="cal-upcoming-item">
      <div class="cal-upcoming-date">
        <div class="ud-day">${dt.getDate()}</div>
        <div class="ud-mon">${months[dt.getMonth()]}</div>
      </div>
      <div class="cal-upcoming-dot" style="background:${t.color}"></div>
      <div class="cal-upcoming-info">
        <div class="ui-title">${e.title}${e.hora?'<span style="font-size:11px;font-weight:400;color:var(--text2);margin-left:6px">'+e.hora+'</span>':''}</div>
        ${sub}
        <div class="ui-tags">${typeBadge}${badge}</div>
      </div>
      <div class="cal-upcoming-actions">
        <button class="btn" style="font-size:11px;padding:4px 8px" onclick="calOpenEdit('${e.id}')"><i class="fa-solid fa-pen"></i></button>
        <button class="btn" style="font-size:11px;padding:4px 8px;color:var(--red)" onclick="calDeleteById('${e.id}')"><i class="fa-solid fa-trash"></i></button>
      </div>
    </div>`;
  }).join('');
}

window.calFilterList = function(v){ calRenderUpcoming(v); };

/* ─── MODAL NEW/EDIT ─── */
window.calOpenNewEvent = function(dateKey){
  calEditId = null;
  calSelectedType = 'reuniao';
  document.getElementById('cal-modal-title').innerHTML = '<i class="fa-solid fa-calendar-plus" style="color:var(--blue);margin-right:8px"></i>Novo compromisso';
  document.getElementById('cal-btn-delete').style.display='none';
  document.getElementById('cal-evt-id').value = '';
  document.getElementById('cal-evt-titulo').value = '';
  document.getElementById('cal-evt-data').value = dateKey || calDateKey(new Date());
  document.getElementById('cal-evt-hora').value = '09:00';
  document.getElementById('cal-evt-duracao').value = '60';
  document.getElementById('cal-evt-desc').value = '';
  document.getElementById('cal-evt-lembrete').value = '30';
  document.getElementById('cal-evt-treinandos').value = '';
  document.getElementById('cal-evt-pop').value = '';
  document.getElementById('cal-evt-instrutor').value = '';
  document.getElementById('cal-evt-participantes').value = '';
  document.getElementById('cal-evt-local').value = '';
  document.getElementById('cal-evt-recorrente').checked = false;
  calToggleRecorrente(false);

  document.querySelectorAll('.cal-type-btn').forEach(b=>b.classList.remove('active'));
  document.querySelector('.cal-type-btn[data-type="reuniao"]').classList.add('active');
  calToggleTypeFields('reuniao');
  openModal('calEvento');
};

window.calOpenEdit = function(id){
  const e = calEvents.find(ev=>ev.id===id);
  if(!e) return;
  calEditId = id;
  calSelectedType = e.type;
  document.getElementById('cal-modal-title').innerHTML = '<i class="fa-solid fa-pen-to-square" style="color:var(--blue);margin-right:8px"></i>Editar compromisso';
  document.getElementById('cal-btn-delete').style.display='';
  document.getElementById('cal-evt-id').value = id;
  document.getElementById('cal-evt-titulo').value = e.title;
  document.getElementById('cal-evt-data').value = e.date;
  document.getElementById('cal-evt-hora').value = e.hora||'09:00';
  document.getElementById('cal-evt-duracao').value = e.duracao||'60';
  document.getElementById('cal-evt-desc').value = e.descricao||'';
  document.getElementById('cal-evt-lembrete').value = e.lembrete||'30';
  document.getElementById('cal-evt-treinandos').value = e.treinandos||'';
  document.getElementById('cal-evt-pop').value = e.pop||'';
  document.getElementById('cal-evt-instrutor').value = e.instrutor||'';
  document.getElementById('cal-evt-participantes').value = e.participantes||'';
  document.getElementById('cal-evt-local').value = e.local||'';
  const rec = !!e.recorrencia;
  document.getElementById('cal-evt-recorrente').checked = rec;
  calToggleRecorrente(rec);
  if(rec) document.getElementById('cal-evt-recorrencia').value = e.recorrencia;

  document.querySelectorAll('.cal-type-btn').forEach(b=>b.classList.toggle('active',b.dataset.type===e.type));
  calToggleTypeFields(e.type);
  openModal('calEvento');
};

window.calSelectType = function(type, btn){
  calSelectedType = type;
  document.querySelectorAll('.cal-type-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  calToggleTypeFields(type);
};

function calToggleTypeFields(type){
  document.getElementById('cal-trein-fields').style.display   = type==='treinamento'?'':'none';
  document.getElementById('cal-reuniao-fields').style.display = type==='reuniao'?'':'none';
}

window.calToggleRecorrente = function(checked){
  document.getElementById('cal-recorrente-opts').style.display = checked?'':'none';
};

/* ─── SAVE ─── */
window.calSaveEvent = function(){
  const titulo = document.getElementById('cal-evt-titulo').value.trim();
  const data   = document.getElementById('cal-evt-data').value;
  if(!titulo){ showToast&&showToast('Informe o título do compromisso.','error'); return; }
  if(!data)  { showToast&&showToast('Informe a data.','error'); return; }

  const evt = {
    id: calEditId || ('cal_'+Date.now()+'_'+Math.random().toString(36).slice(2,7)),
    type: calSelectedType,
    title: titulo,
    date: data,
    hora: document.getElementById('cal-evt-hora').value,
    duracao: parseInt(document.getElementById('cal-evt-duracao').value)||60,
    descricao: document.getElementById('cal-evt-desc').value.trim(),
    lembrete: parseInt(document.getElementById('cal-evt-lembrete').value)||0,
    treinandos: document.getElementById('cal-evt-treinandos').value.trim(),
    pop: document.getElementById('cal-evt-pop').value.trim(),
    instrutor: document.getElementById('cal-evt-instrutor').value.trim(),
    participantes: document.getElementById('cal-evt-participantes').value.trim(),
    local: document.getElementById('cal-evt-local').value.trim(),
    recorrencia: document.getElementById('cal-evt-recorrente').checked ? document.getElementById('cal-evt-recorrencia').value : null,
    criadoEm: calEditId ? (calEvents.find(e=>e.id===calEditId)||{}).criadoEm || new Date().toISOString() : new Date().toISOString()
  };

  if(calEditId){
    const idx = calEvents.findIndex(e=>e.id===calEditId);
    if(idx>-1) calEvents[idx]=evt;
  } else {
    calEvents.push(evt);
    // Recorrência: gerar ocorrências futuras
    if(evt.recorrencia){
      const base = new Date(data+'T12:00:00');
      for(let i=1;i<=11;i++){
        const nd = new Date(base);
        if(evt.recorrencia==='semanal') nd.setDate(nd.getDate()+7*i);
        else if(evt.recorrencia==='quinzenal') nd.setDate(nd.getDate()+14*i);
        else nd.setMonth(nd.getMonth()+i);
        calEvents.push({...evt, id:'cal_'+Date.now()+'_r'+i, date:calDateKey(nd), criadoEm:new Date().toISOString()});
      }
    }
  }
  calSave(calEvents);
  closeModal('calEvento');
  calRender();
  calStartReminders();
  showToast&&showToast(calEditId?'Compromisso atualizado!':'Compromisso salvo!');
};

/* ─── DELETE ─── */
window.calDeleteEvent = function(){
  if(!calEditId) return;
  if(!confirm('Deseja excluir este compromisso?')) return;
  calDeleteById(calEditId);
  closeModal('calEvento');
};
window.calDeleteById = function(id){
  calEvents = calEvents.filter(e=>e.id!==id);
  calSave(calEvents);
  calRender();
  showToast&&showToast('Compromisso excluído.','error');
};

/* ─── REMINDERS ─── */
function calStartReminders(){
  calReminderIntervals.forEach(clearInterval);
  calReminderIntervals = [];
  const active = calEvents.filter(e=>e.lembrete>0);
  if(active.length){
    document.getElementById('cal-reminder-status').style.display='';
    const iv = setInterval(calCheckReminders, 60000);
    calReminderIntervals.push(iv);
    calCheckReminders();
  }
}

function calCheckReminders(){
  const now = new Date();
  calEvents.forEach(e=>{
    if(!e.lembrete||e.lembrete<=0) return;
    if(e._reminded) return;
    const evtDate = new Date(e.date+'T'+(e.hora||'09:00')+':00');
    const diff = (evtDate - now)/(1000*60); // minutes
    if(diff<=e.lembrete && diff>=0){
      e._reminded = true;
      calSave(calEvents);
      calShowReminderToast(e, Math.round(diff));
    }
  });
}

function calShowReminderToast(evt, minsLeft){
  const t = CAL_TYPES[evt.type]||CAL_TYPES.compromisso;
  const el = document.createElement('div');
  el.className = 'cal-reminder-toast';
  el.style.borderColor = t.color;
  el.innerHTML = `
    <i class="fa-solid fa-bell" style="color:${t.color};font-size:18px;margin-top:2px"></i>
    <div>
      <div style="font-size:12px;font-weight:700;color:var(--text)">${evt.title}</div>
      <div style="font-size:11px;color:var(--text2);margin-top:2px">
        ${minsLeft<=0?'Acontecendo agora!':'Em '+minsLeft+' minuto'+(minsLeft===1?'':'s')}
        ${evt.hora?' · '+evt.hora:''}
      </div>
      ${evt.type==='treinamento'&&evt.treinandos?`<div style="font-size:11px;color:var(--text3);margin-top:2px"><i class="fa-solid fa-users" style="margin-right:3px"></i>${evt.treinandos}</div>`:''}
    </div>
    <button class="cal-reminder-close" onclick="this.parentElement.remove()"><i class="fa-solid fa-xmark"></i></button>
  `;
  document.body.appendChild(el);
  setTimeout(()=>el.remove(), 12000);
}

/* ─── SYNC / IMPORT ─── */
window.calImportGoogle = function(){
  openModal('calSync');
};

window.calSyncWith = function(source){
  const progress = document.getElementById('cal-sync-progress');
  const bar = document.getElementById('cal-sync-bar');
  const msg = document.getElementById('cal-sync-msg');
  progress.style.display='';
  let pct=0;
  const steps = {
    google:  ['Conectando ao Google...','Verificando permissões...','Lendo eventos...','Importando compromissos...','Concluído!'],
    outlook: ['Conectando ao Outlook...','Autenticando...','Lendo calendário...','Importando eventos...','Concluído!'],
    ical:    ['Abrindo seletor de arquivo...'],
    sistema: ['Lendo treinamentos do sistema...','Lendo vencimentos de POPs...','Lendo alertas...','Importando para o calendário...','Concluído!']
  };
  if(source==='ical'){
    closeModal('calSync');
    document.getElementById('cal-ics-input').click();
    return;
  }
  const msgs = steps[source]||steps.google;
  let i=0;
  const iv = setInterval(()=>{
    pct += 100/msgs.length;
    bar.style.width=Math.min(pct,100)+'%';
    msg.textContent = msgs[i]||msgs[msgs.length-1];
    i++;
    if(i>=msgs.length){
      clearInterval(iv);
      setTimeout(()=>{
        closeModal('calSync');
        if(source==='sistema') calImportFromSystem(false);
        else calSimulateImport(source);
      },400);
    }
  },500);
};

function calSimulateImport(source){
  const today = new Date();
  const imported = [];
  const sources_data = {
    google:[
      {title:'Reunião de Planejamento Q3',type:'reuniao',offsetDays:2,hora:'10:00',participantes:'Gerência, Qualidade, Produção'},
      {title:'Review Mensal de KPIs',type:'reuniao',offsetDays:5,hora:'14:30',participantes:'Diretoria'},
      {title:'Sincronização de Equipes',type:'compromisso',offsetDays:8,hora:'09:00'},
      {title:'Workshop de Boas Práticas',type:'treinamento',offsetDays:12,hora:'08:00',treinandos:'Todos os setores'},
    ],
    outlook:[
      {title:'Auditoria Interna',type:'urgente',offsetDays:3,hora:'08:00'},
      {title:'Reunião com Fornecedores',type:'reuniao',offsetDays:7,hora:'15:00',participantes:'Almoxarifado, Compras'},
      {title:'Entrega de Relatório ANVISA',type:'prazo',offsetDays:10},
    ]
  };
  const data = sources_data[source]||sources_data.google;
  data.forEach((d,i)=>{
    const dt = new Date(today);
    dt.setDate(dt.getDate()+(d.offsetDays||i+1));
    imported.push({
      id:'cal_imp_'+Date.now()+'_'+i,
      type: d.type||'importado',
      title: d.title,
      date: calDateKey(dt),
      hora: d.hora||'',
      duracao: 60,
      descricao: `Importado do ${source==='google'?'Google Calendar':'Outlook'}`,
      lembrete: 30,
      treinandos: d.treinandos||'',
      participantes: d.participantes||'',
      criadoEm: new Date().toISOString()
    });
  });
  const newOnes = imported.filter(imp=>!calEvents.find(e=>e.title===imp.title&&e.date===imp.date));
  calEvents.push(...newOnes);
  calSave(calEvents);
  calRender();
  calStartReminders();
  showToast&&showToast(`${newOnes.length} evento(s) importado(s) com sucesso!`);
}

function calImportFromSystem(silent){
  // Puxar treinamentos agendados
  const trainings = JSON.parse(localStorage.getItem('nazca_trainings')||'[]');
  const pops      = JSON.parse(localStorage.getItem('nazca_pops')||'[]');
  let added = 0;

  trainings.filter(t=>t.status==='Agendado'&&t.data).forEach((t,i)=>{
    const key = t.data;
    if(!calEvents.find(e=>e.title&&e.title.includes(t.pop)&&e.date===key)){
      calEvents.push({
        id:'cal_sys_tr_'+Date.now()+'_'+i,
        type:'treinamento',
        title:`Treinamento: ${t.pop}`,
        date: key,
        hora:'08:00',
        duracao:120,
        descricao:`Treinamento agendado pelo sistema`,
        lembrete:1440,
        treinandos: t.colaborador||'',
        pop: t.pop||'',
        criadoEm: new Date().toISOString()
      });
      added++;
    }
  });

  // Vencimentos de POPs próximos (30 dias)
  const today = new Date(); today.setHours(0,0,0,0);
  pops.filter(p=>p.validade).forEach((p,i)=>{
    const venc = new Date(p.validade+'T12:00:00');
    const diff = Math.round((venc-today)/(1000*60*60*24));
    if(diff>=0&&diff<=30){
      const key = calDateKey(venc);
      if(!calEvents.find(e=>e.title&&e.title.includes(p.codigo)&&e.date===key)){
        calEvents.push({
          id:'cal_sys_pop_'+Date.now()+'_'+i,
          type: diff<=7?'urgente':'prazo',
          title:`Vencimento: ${p.codigo} — ${p.titulo}`,
          date: key,
          hora:'',
          duracao:0,
          descricao:`POP ${p.codigo} vence em ${diff} dia(s). Setor: ${p.setor||'—'}`,
          lembrete: diff<=7?1440:2880,
          criadoEm: new Date().toISOString()
        });
        added++;
      }
    }
  });

  if(added>0||!silent){
    calSave(calEvents);
    localStorage.setItem('nazca_cal_system_imported','1');
    calRender();
    calStartReminders();
    if(!silent) showToast&&showToast(`${added} evento(s) importado(s) do sistema!`);
  }
}

window.calHandleICS = function(e){
  const file = e.target.files[0];
  if(!file) return;
  const reader = new FileReader();
  reader.onload = ev=>{
    const text = ev.target.result;
    const events = parseICS(text);
    const newOnes = events.filter(imp=>!calEvents.find(ex=>ex.title===imp.title&&ex.date===imp.date));
    calEvents.push(...newOnes);
    calSave(calEvents);
    calRender();
    calStartReminders();
    showToast&&showToast(`${newOnes.length} evento(s) importado(s) do arquivo .ics!`);
  };
  reader.readAsText(file);
  e.target.value='';
};

function parseICS(text){
  const events=[];
  const blocks = text.split('BEGIN:VEVENT');
  blocks.slice(1).forEach(b=>{
    const get=(k)=>{ const m=b.match(new RegExp(k+'[^:]*:([^\r\n]+)')); return m?m[1].trim():''; };
    const dtstart = get('DTSTART');
    const summary = get('SUMMARY');
    if(!summary||!dtstart) return;
    // Parse date YYYYMMDD or YYYYMMDDTHHMMSS
    const dateStr = dtstart.replace(/T.*/,'');
    const y=dateStr.slice(0,4), mo=dateStr.slice(4,6), d=dateStr.slice(6,8);
    const hora = dtstart.includes('T') ? dtstart.slice(9,11)+':'+dtstart.slice(11,13) : '';
    events.push({
      id:'cal_ics_'+Date.now()+'_'+Math.random().toString(36).slice(2,6),
      type:'importado', title:summary,
      date:`${y}-${mo}-${d}`, hora,
      duracao:60, descricao:get('DESCRIPTION'),
      lembrete:30, criadoEm:new Date().toISOString()
    });
  });
  return events;
}

/* ─── HELPERS ─── */
function calDateKey(d){
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}
function calFormatDur(min){
  if(min===0) return 'Dia inteiro';
  if(min<60) return min+'min';
  const h=Math.floor(min/60), r=min%60;
  return h+'h'+(r?r+'min':'');
}
function calUpdateBadge(){
  const today = new Date(); today.setHours(0,0,0,0);
  const count = calEvents.filter(e=>{
    const d=new Date(e.date+'T12:00:00');
    return d>=today && Math.round((d-today)/(1000*60*60*24))<=7;
  }).length;
  const nb = document.getElementById('nb-cal');
  if(nb){ nb.textContent=count; nb.style.display=count>0?'':'none'; }
}

/* ─── NAV INTEGRATION ─── */
// Patch nav() to support calendário page
document.addEventListener('DOMContentLoaded',()=>{
  const origNav = window.nav;
  window.nav = function(page, btn){
    if(page==='calendario'){
      document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
      document.querySelectorAll('.nav-item').forEach(b=>b.classList.remove('active'));
      const pg = document.getElementById('page-calendario');
      if(pg) pg.classList.add('active');
      if(btn) btn.classList.add('active');
      const title = document.getElementById('page-title');
      if(title) title.textContent = 'Calendário';
      const btnLabel = document.getElementById('btn-label');
      if(btnLabel) btnLabel.textContent = 'Novo compromisso';
      calRender();
      return;
    }
    if(origNav) origNav(page,btn);
  };
});

})();