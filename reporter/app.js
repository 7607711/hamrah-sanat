const readPrefix='hamrah-seen:';
function incomingCount(id){
 return (data.messages[id]||[]).filter(item=>item.from==='expert').length;
}
function unread(id){
 return Math.max(0,incomingCount(id)-Number(localStorage.getItem(readPrefix+id)||0));
}
function markOpen(){
 if(page==='chat'&&!document.hidden&&unread(selectedCode))
   localStorage.setItem(readPrefix+selectedCode,String(incomingCount(selectedCode)));
}
function counter(id){
 const count=id?unread(id):data.reports.reduce((sum,report)=>sum+unread(report.id),0);
 return count?'<i class="unread" aria-label="'+count+' پیام خوانده‌نشده">'+count.toLocaleString('fa-IR')+'</i>':'';
}
function paintCounts(){
 for(const node of document.querySelectorAll('[data-unread]'))node.innerHTML=counter(node.dataset.unread);
}
window.addEventListener('storage',event=>{
 if(event.key?.startsWith(readPrefix))paintCounts();
});
document.addEventListener('visibilitychange',()=>{
 if(document.hidden||false)return;
 markOpen();
 paintCounts();
});
const storageKey='hamrah-reporter-standalone-v1';
let data;
try{data=JSON.parse(localStorage.getItem(storageKey))||{reports:[],messages:{}}}catch{data={reports:[],messages:{}}}
let page='home', selectedCode='', message='', menuOpen=false;
const app=document.getElementById('app');
const escapeHtml=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const normalize=value=>String(value).replace(/ك/g,'ک').replace(/ي/g,'ی').trim();
const save=()=>localStorage.setItem(storageKey,JSON.stringify(data));
const findReport=()=>data.reports.find(report=>report.id.toLowerCase()===selectedCode.trim().toLowerCase());
const dateNow=()=>new Intl.DateTimeFormat('fa-IR',{dateStyle:'short',timeStyle:'short'}).format(new Date());
const nav=[['home','M3 10 12 3 21 10V21H15V14H9V21H3Z','خانه'],['new','M12 7V17M7 12H17M3 3H21V21H3Z','ثبت گزارش'],['track','M16 16L21 21M18 10A8 8 0 1 1 2 10A8 8 0 1 1 18 10','پیگیری'],['inbox','M3 4H21V17H9L3 21Z M8 9H16 M8 13H13','مکاتبات'],['public','M3 10V14L20 20V4ZM6 16L8 21H11L10 17','اطلاعیه‌ها']];
function icon(key){
 return '<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+nav.find(item=>item[0]===key)[1]+'"/></svg>';
}
function heading(title,subtitle){return `<div class="heading"><div><h1>${title}</h1><p>${subtitle}</p></div></div>`}
function refreshLocal(){
 const saved=localStorage.getItem(storageKey);
 if(saved)data=JSON.parse(saved);
}
window.addEventListener('storage',event=>{
 if(event.key!==storageKey||!event.newValue)return;
 refreshLocal();
 paintCounts();
 if(page==='inbox'||page==='chat'){
   const input=app.querySelector('#chat-form input');
   const draft=input?.value, focused=input===document.activeElement;
   render();
   const updated=app.querySelector('#chat-form input');
   if(updated){updated.value=draft||'';if(focused)updated.focus();}
 }
});
function content(){
 if(page==='home')return `
 <section class="hero">
 <svg viewBox="0 0 148 130" aria-hidden="true"><circle cx="57" cy="53" r="35" fill="#f2c574"/><path fill="#54998e" d="M0 76L29 54V75L60 56V95H0M95 100V29H107L111 100Z"/><path fill="#90cbb6" d="M12 130V80H35V94L67 74V94L98 74V130Z"/><path stroke="#24635b" stroke-width="8" stroke-dasharray="9 7" d="M22 108H92"/><path fill="#124b45" d="M0 118H148V130H0Z"/></svg>
 <h1>گزارش‌های مردمی</h1><p>شهرک‌های صنعتی استان اصفهان</p>
 <button data-page="new">${icon('new')} ثبت گزارش جدید</button></section>
 <h2 class="services">خدمات گزارش‌دهنده</h2>
 <div class="shortcuts">
 <button data-page="track">${icon('track')} پیگیری گزارش <b>‹</b></button>
 <button data-page="inbox">${icon("inbox")} مکاتبات با کارشناس <span data-unread aria-live="polite">${counter()}</span> <b>‹</b></button>
 <button data-page="public">${icon('public')} اطلاعیه‌های عمومی <b>‹</b></button></div>
 <div class="notice">در نسخه آزمایشی، گزارش و پیام فقط در همین مرورگر ذخیره می‌شوند و به سازمان ارسال نمی‌شوند.</div>
 `;
 if(page==='new'){const counties=[...new Set(towns.map(town=>normalize(town.CountyName)).filter(county=>county!=='nan'))].sort((a,b)=>a.localeCompare(b,'fa'));return `${heading('ثبت گزارش جدید','اطلاعات گزارش خود را وارد کنید')}<section class="panel reporter-form"><form id="new-form" class="stack"><label>شهرستان<select name="county" id="county" required><option value="">شهرستان را انتخاب کنید</option>${counties.map(county=>`<option value="${escapeHtml(county)}">${escapeHtml(county)}</option>`).join('')}<option value="unknown">سایر / شهرستان نامشخص</option></select></label><label>شهرک یا ناحیه صنعتی<select name="town" id="town" required disabled><option value="">ابتدا شهرستان را انتخاب کنید</option></select></label><label>آدرس محل گزارش (اختیاری)<textarea name="address" rows="2" maxlength="500" placeholder="مثلاً خیابان صنعت، روبه‌روی پلاک ۱۲"></textarea></label><label>دسته‌بندی<select name="category" required><option value="">دسته‌بندی را انتخاب کنید</option><option>زیرساخت و خدمات</option><option>عمران و تاسیسات</option><option>محیط زیست</option><option>سایر موارد</option></select></label><label>عنوان گزارش<input name="title" required maxlength="120" placeholder="موضوع گزارش را کوتاه بنویسید"></label><label>شرح گزارش<textarea name="text" required maxlength="3000" placeholder="جزئیات موضوع را بنویسید..."></textarea></label><p class="muted small">در این نسخه آزمایشی، گزارش به سازمان ارسال نمی‌شود و فقط در همین مرورگر ذخیره خواهد شد.</p><button class="button">ثبت آزمایشی و دریافت کد پیگیری</button></form></section>`}
 if(page==='track'){const report=findReport();return `${heading('پیگیری گزارش','کد پیگیری گزارش خود را وارد کنید')}<section class="panel"><form id="track-form" class="toolbar"><input name="code" required value="${escapeHtml(selectedCode)}" dir="ltr" placeholder="کد پیگیری"><button class="button">جستجو</button></form>${message?`<p class="muted">${escapeHtml(message)}</p>`:''}${report?`<div class="reporter-result"><div class="panel-head"><h2>${escapeHtml(report.title)}</h2><span class="badge pending">ثبت آزمایشی در مرورگر</span></div><div class="info-grid"><div><small>کد پیگیری</small><span class="code" dir="ltr">${escapeHtml(report.id)}</span></div><div><small>تاریخ ثبت</small>${escapeHtml(report.date)}</div><div><small>شهرک صنعتی</small>${escapeHtml(report.town)}</div><div><small>دسته‌بندی</small>${escapeHtml(report.category)}</div></div>${report.address?`<p class="detail-text" style="white-space:pre-wrap;overflow-wrap:anywhere"><strong>آدرس محل گزارش:</strong> ${escapeHtml(report.address)}</p>`:""}<p class="detail-text">${escapeHtml(report.text)}</p><button class="button secondary" data-page="chat">مکاتبه با کارشناس</button></div>`:''}</section>`}
 if(page==='inbox'){
   const rows=data.reports.map(report=>{
     const last=data.messages[report.id]?.at(-1);
     return `<button class="thread" data-page="chat" data-code="${escapeHtml(report.id)}">
       <strong>${escapeHtml(report.title)} <span data-unread="${escapeHtml(report.id)}">${counter(report.id)}</span></strong><bdi class="code">${escapeHtml(report.id)}</bdi>
       <span>${last?(last.from==='expert'?'کارشناس: ':'شما: ')+escapeHtml(last.text):'شروع گفت‌وگو با کارشناس'}</span>
       <small>${escapeHtml(last?.time||report.date)}</small></button>`;
   }).join('');
   return heading('مکاتبات','برای گفت‌وگو با کارشناس، گزارش را انتخاب کنید.')+
     (rows||'<section class="panel">هنوز گزارشی در این مرورگر ثبت نکرده‌اید. <button class="button" data-page="new">ثبت گزارش</button></section>');
 }
 if(page==='chat'){const report=findReport();if(!report){page='track';return content()}return `${heading('مکاتبه با کارشناس','پیام‌ها فقط در همین مرورگر ذخیره می‌شوند')}<section class="panel chat"><div class="panel-head"><div><h2>${escapeHtml(report.title)}</h2><span class="muted small">کد پیگیری: ${escapeHtml(report.id)}</span></div><button class="link" data-page="inbox">همه مکاتبات</button><button class="link" data-page="track">مشاهده گزارش</button></div><div class="notice">گفت‌وگو فقط در نسخه آزمایشی همین مرورگر قابل مشاهده است.</div><div class="chat-body">${(data.messages[report.id]||[]).map(item=>`<div class="bubble ${item.from==="expert"?"":"mine"}">${escapeHtml(item.text)}<small>${escapeHtml(item.time)} · ${item.from==="expert"?"کارشناس":"شما"}</small></div>`).join('')||'<div class="empty">هنوز پیامی ثبت نشده است.</div>'}</div><form id="chat-form" class="chat-form"><input name="text" required placeholder="پیام خود را بنویسید..."><button class="button">ارسال پیام آزمایشی</button></form></section>`}
 return `${heading('اطلاعیه‌های عمومی','اطلاعیه‌های منتشرشده')}<section class="panel"><div class="empty">اتصال دریافت اطلاعیه‌ها هنوز راه‌اندازی نشده است.</div></section>`
}
function render(){markOpen();app.innerHTML=`<div class="shell"><div class="menu-overlay ${menuOpen?'open':''}" data-menu></div><aside class="sidebar ${menuOpen?'open':''}"><div class="brand"><img src="logo-main.png" alt="شهرک‌های صنعتی استان اصفهان" width="42" height="44" style="object-fit:contain"><div><strong>همراه صنعت</strong><small>سامانه گزارش‌های مردمی</small></div></div><div class="nav-label">خدمات گزارش‌دهندگان</div><nav class="nav">${nav.map(([key,path,label])=>`<button class="${page===key||(page==='chat'&&key==='inbox')?'active':''}" data-page="${key}"><span class="nav-icon">${icon(key)}${key==='inbox'?`<span data-unread aria-live="polite">${counter()}</span>`:''}</span>${label}</button>`).join('')}</nav><div class="sidebar-bottom">نسخه آزمایشی سامانه</div></aside><main class="main"><header class="topbar"><strong class="row"><span class="mobile-menu"><img src="logo-main.png" alt="شهرک‌های صنعتی استان اصفهان" width="42" height="44" style="object-fit:contain"></span>همراه صنعت</strong><span class="chip">نسخه آزمایشی</span></header><div class="content">${content()}</div></main></div>`;const body=app.querySelector(".chat-body");if(body)body.scrollTop=body.scrollHeight;}
app.addEventListener('click',event=>{const link=event.target.closest('[data-page]');if(link){if(link.dataset.code)selectedCode=link.dataset.code;if(link.dataset.page===page)return;page=link.dataset.page;message='';menuOpen=false;render();window.scrollTo(0,0)}else if(event.target.closest('[data-menu]')){menuOpen=!menuOpen;render()}});
app.addEventListener('change',event=>{if(event.target.id!=='county')return;const county=event.target.value,townSelect=document.getElementById('town');const matches=towns.filter(town=>county==='unknown'?town.CountyName==='nan':normalize(town.CountyName)===county).sort((first,second)=>normalize(first.TownName).localeCompare(normalize(second.TownName),'fa'));townSelect.disabled=!county;townSelect.innerHTML='<option value="">شهرک یا ناحیه را انتخاب کنید</option>'+matches.map(town=>`<option value="${escapeHtml(town.TownCode)}">${escapeHtml(normalize(town.TownName))}</option>`).join('')});
app.addEventListener('submit',event=>{event.preventDefault();refreshLocal();const form=event.target,fields=new FormData(form);if(form.id==='new-form'){const title=fields.get('title').trim(),text=fields.get('text').trim(),town=towns.find(item=>item.TownCode===fields.get('town'));if(!title||!text||!town)return;const id=`R-${Date.now().toString(36).toUpperCase()}`;data.reports.unshift({id,title,text,address:fields.get('address').trim(),county:normalize(town.CountyName),town:normalize(town.TownName),townCode:town.TownCode,category:fields.get('category'),date:dateNow()});save();selectedCode=id;page='track';message='گزارش آزمایشی ذخیره شد. این کد فقط در همین مرورگر قابل پیگیری است.';render();window.scrollTo(0,0)}else if(form.id==='track-form'){selectedCode=fields.get('code').trim();message=findReport()?'':'گزارشی با این کد در این مرورگر پیدا نشد.';render()}else if(form.id==='chat-form'){const report=findReport(),text=fields.get('text').trim();if(!report||!text)return;data.messages[report.id] ||= [];data.messages[report.id].push({from:"reporter",text,time:dateNow()});save();render()}});
render();
