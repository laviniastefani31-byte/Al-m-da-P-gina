import {cover,prepareImage,photoInput,hydrateMedia,clearMedia} from './media.js?v=11';
import {db,clearReads,preview,configured} from './data.js?v=11';
import {attendance,esc as e,safeUrl,today,monthNow,brDate,monthLabel,eventDay,money,monthsBetween,dueDate,paymentState,csv,validateBirth,dateTimeInput,toIso} from './core.js?v=11';
const app=document.querySelector('#app'),dialog=document.querySelector('#dialog'),toast=document.querySelector('#toast');
let pref,activity=[],fundMonth=monthNow()<'2027-01'?'2027-01':monthNow(),fundYear=2027;
const enrolled=x=>x.joined_month>='2027-01-01'&&x.active;
const openFund=()=>today()>='2026-12-01'&&today()<='2027-01-15';
const titleOf=x=>x.display_title||(x.role==='admin'?'Criadora do clube':'Integrante');
const lcCount=x=>activity.filter(y=>y.reader===x.id).length;
function amazonURL(value){
 const raw=String(value||'').trim();
 if(!raw)return '';
 try{
  const u=new URL(/^https:\/\//i.test(raw)?raw:'https://'+raw);
  if(u.protocol==='https:'&&!u.username&&!u.password&&!u.port&&u.pathname.length>1&&
   /^(?:(?:www\.)?amazon\.com(?:\.br)?|amzn\.to|a\.co|amzn\.eu|amzn\.in|amzn\.asia)$/i.test(u.hostname))return u.href;
 }catch{}
 return '';
}
const amazonInput=x=>input('amazon_url','Link da wishlist da Amazon','text',x.amazon_url||'',false,'inputmode="url" autocapitalize="off" spellcheck="false" placeholder="https://www.amazon.com.br/…"');
function amazonBlock(x,own){
 const link=amazonURL(x.amazon_url);
 if(!own&&!link)return '';
 return '<section class="amazon-box"><h3>Wishlist da Amazon</h3><div class="row">'+
  (link?ext(link,'Abrir na Amazon ↗'):'')+
  (own?btn(link?'Editar link':'+ Adicionar link','amazon','small'):'')+'</div></section>';
}
async function profileData(id){
 const {profile:x,wishes:w,shelf:s,badges:a,books}=await db.rpc('portal_profile',{person_key:id})||{};
 if(!x)throw new Error('Perfil indisponível.');
 const b=a.map(z=>({member_id:id,badge_id:z.id}));
 activity=books.map(z=>({reader:id,reading_id:z.id}));
 return {x,w,s,b,a,books};
}
function eventHeading(x){
 return '<h3><button type="button" class="event-title" data-action="eventview:'+e(x.id)+'">'+e(x.title)+' ›</button></h3>';
}
let eventRequest=0;
async function openEvent(id){
 const seq=++eventRequest,account=user.id;
 const {event:x,mine,names}=await db.rpc('portal_event',{event_key:id})||{};
 if(seq!==eventRequest||account!==user?.id)return;
 if(!x)throw new Error('Evento indisponível.');
 let roster='';
 if(isAdmin()&&Array.isArray(names)){
  const rows=names.slice().sort((a,b)=>a.localeCompare(b,'pt-BR'));
  roster='<section class="roster"><div class="row spread"><h3>Inscritas ('+rows.length+')</h3>'+
   btn('Atualizar lista','eventview:'+id,'outline small')+'</div>'+
   (rows.length?'<ol>'+rows.map(name=>'<li>'+e(name)+'</li>').join('')+'</ol>':'<p>Nenhuma inscrição até agora.</p>')+'</section>';
 }
 showDialog(x.title,'<p>'+e(brDate(x.starts_at))+' · '+e(x.location||'A definir')+'</p>'+roster+
  '<div class="row">'+(mine?tag('Você está inscrita',true):'')+
  (Date.parse(x.ends_at||x.starts_at)>Date.now()?btn(mine?'Cancelar inscrição':'Inscrever-me','rsvp:'+id+':'+(mine?'leave':'join')):'')+'</div>'+
  '<div class="event-detail">'+eventArt(x)+'</div><p class="pre-line">'+e(eventText(x))+'</p>');
}

const extraFields=p=>input('club_since','Entrada no clube','month',p.club_since?.slice(0,7)||'',true,'max="'+monthNow()+'"')+amazonInput(p)+(p.id===user.id?input('phone','Celular com DDD (privado)','tel',pref?.phone||'',true)+(!pref?select('choice','Participar da vaquinha?', [['','Selecione'],['no','Não'],...(openFund()?[['yes','Sim, R$ 10 por mês']]:[])]):''):'');
let user,me,tab='home',month=monthNow(),adminTab='members',mode='login',recovery=['recovery','invite'].includes(new URLSearchParams(location.hash.slice(1)).get('type')),busy=false,renderVersion=0,shelfFilter='all',paymentView='pending';
const logo='./aura_selo_oficial.webp',aura='./aura_mascote.webp';
const brand=()=>'<div class="brand"><img src="'+logo+'" alt="Aura"><div><strong>Além da Página</strong><small>Clube de leitura</small></div></div>';
const btn=(label,action,cls='secondary')=>'<button type="button" class="btn '+cls+'" data-action="'+e(action)+'">'+e(label)+'</button>';
const heading=(title,sub='',action='')=>'<div class="heading"><div><h1>'+e(title)+'</h1><p>'+e(sub)+'</p></div>'+action+'</div>';
const empty=(s)=>'<div class="empty">'+e(s)+'</div>', card=(s)=>'<article class="card">'+s+'</article>';
const tag=(s,good=false)=>'<span class="tag '+(good?'good':'')+'">'+e(s)+'</span>';
const status={pending:'Aguardando aprovação',active:'Ativa',inactive:'Inativa',submitted:'Aguardando confirmação',confirmed:'Confirmado',rejected:'Rejeitado',unpaid:'Não enviado',overdue:'Em atraso',reading:'Lendo',finished:'Concluído',want:'Quero ler',sent:'Enviado',delivered:'Entregue'};
const birthdayText=p=>p.birthday_day&&p.birthday_month?'🎂 Aniversário: '+String(p.birthday_day).padStart(2,'0')+'/'+String(p.birthday_month).padStart(2,'0'):'';
const birthdayLine=p=>birthdayText(p)?'<small class="birthday-line">'+e(birthdayText(p))+'</small>':'';
const badgeList=(id,b,a)=>{const earned=b.filter(y=>y.member_id===id).map(y=>a.find(z=>z.id===y.badge_id)).filter(Boolean);return earned.length?'<div class="badge-list">'+earned.map(x=>tag((x.symbol||'🏅')+' '+x.title)).join('')+'</div>':''};
const allBirthdays=async()=> (await db.list('profiles',{},'id,name,access,birthday_month,birthday_day,avatar_path')).filter(p=>p.access==='active'&&p.birthday_day&&p.birthday_month);
const nameOf=(people,id)=>people.find(p=>p.id===id)?.name||'Integrante';
const paymentAdminIds=['f6f2d007-945c-4608-955a-415e89fe132a','6d6758c9-ca21-4611-aa0a-9f31844de95c'];const eventAdminId='c6452b22-9bac-487d-a944-5ab71d131aa9';const isAdmin=()=>me?.role==='admin'&&me?.access==='active';const isPaymentOnlyAdmin=()=>isAdmin()&&paymentAdminIds.includes(me?.id);const isEventOnlyAdmin=()=>isAdmin()&&me?.id===eventAdminId;
const notify=s=>{if(dialog.open)dialog.append?.(toast);else document.body?.append(toast);toast.textContent=s;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),4000)};
const errorMessage=err=>({ 'Invalid login credentials':'E-mail ou senha incorretos.','Email not confirmed':'Confirme seu e-mail antes de entrar.','User already registered':'Já existe um cadastro com esse e-mail.'}[err.message]||err.message||'Não foi possível concluir.');
const guard=async fn=>{if(busy){notify('Ainda carregando…');return}busy=true;const buttons=[...document.querySelectorAll('button[type=submit]')];buttons.forEach(b=>b.disabled=true);try{await fn()}catch(err){notify(errorMessage(err))}finally{busy=false;buttons.forEach(b=>b.disabled=false)}};
const input=(name,label,type='text',val='',required=false,extra='')=>'<label>'+e(label)+'<input name="'+e(name)+'" type="'+type+'" value="'+e(val)+'" '+(required?'required ':'')+extra+'></label>';
const textarea=(name,label,val='',required=false)=>'<label>'+e(label)+'<textarea name="'+name+'" '+(required?'required':'')+'>'+e(val)+'</textarea></label>';
const select=(name,label,arr,val='')=>'<label>'+e(label)+'<select name="'+e(name)+'" required>'+arr.map(([v,l])=>'<option value="'+e(v)+'" '+(String(v)===String(val)?'selected':'')+'>'+e(l)+'</option>').join('')+'</select></label>';
const form=(type,body,label='Salvar')=>'<form class="form" data-form="'+type+'">'+body+'<button class="btn" type="submit">'+e(label)+'</button></form>';
const hidden=(name,val)=>'<input type="hidden" name="'+name+'" value="'+e(val)+'">';
const showDialog=(title,html)=>{dialog.innerHTML='<div class="dialog-head"><h2>'+e(title)+'</h2>'+btn('✕','close','outline small')+'</div>'+html;if(!dialog.open)dialog.showModal();hydrateMedia()};
const bookCover=url=>'<div class="book-cover">'+(cover(url)||'📖')+'</div>';
const avatar=p=>'<span class="avatar" '+(p.avatar_path?'data-avatar="'+e(p.avatar_path)+'"':'')+'>'+e(p.name?.[0]||'🦊')+'</span>';

const ext=(url,label)=>safeUrl(url)?'<a class="btn outline small" target="_blank" rel="noopener noreferrer" href="'+e(safeUrl(url))+'">'+e(label)+'</a>':'';
const sections=[['home','⌂','Início'],['profile','♡','Meu perfil'],['members','♧','Integrantes'],['readings','📖','Leituras coletivas'],['calendar','▦','Calendário e eventos'],['birthdays','🎂','Aniversariantes'],['birthdayfund','♡','Vaquinha de aniversário'],['memories','✧','Memórias']];
function auth(){const title=recovery?'Defina sua senha':mode==='signup'?'Crie seu perfil':mode==='reset'?'Recupere sua senha':'Bem-vinda de volta!';
 let body= mode==='signup'?input('name','Seu nome','text','',true,'maxlength="100"'):'';
 if(!recovery)body+=input('email','E-mail','email','',true,'autocomplete="email"');
 if(mode!=='reset'||recovery)body+=input('password','Senha','password','',true,'minlength="8" autocomplete="'+(mode==='login'&&!recovery?'current-password':'new-password')+'"');
 app.innerHTML='<div class="auth"><div class="auth-art"><img src="'+aura+'" alt="Mascote Aura"><h1>Mais páginas, mais histórias.</h1><p>Seu cantinho literário no Além da Página. 🧡</p></div><div class="auth-form">'+brand()+'<h2>'+title+'</h2><p>'+ (mode==='signup'?'Seu cadastro será avaliado pela ADM.':'Acesse suas leituras, eventos e wishlist.')+'</p>'+
 (!configured?'<div class="notice">Portal em preparação. A conexão com o banco de dados ainda não foi configurada. Nenhum cadastro ou pagamento real pode ser enviado.</div><div class="row">'+ '<a class="btn" href="?preview=admin">Prévia ADM</a><a class="btn outline" href="?preview=member">Prévia integrante</a></div>':form('auth',body,recovery?'Alterar senha':mode==='signup'?'Criar conta':mode==='reset'?'Enviar link':'Entrar')+'<div class="row switch">'+btn(mode==='login'?'Criar conta':'Voltar ao login',mode==='login'?'signup':'login','outline')+btn('Esqueci a senha','reset','outline')+btn('Quero participar','apply:Clube','outline')+btn('Sou autora','apply:Parceria','outline')+'</div>')+'</div></div>';
}
async function start(){clearReads();if(!configured&&!preview){auth();return}try{let session=await db.session();user=session?.user;if(!user){if(recovery){recovery=false;mode='reset';notify('Link inválido ou expirado. Solicite um novo link.')}auth();return}if(recovery){auth();return}clearMedia();
 const account=user.id;
 const {profile,preferences,home:initial}=await db.rpc('portal_start')||{};
 if(user?.id!==account)return;
 if(initial)db.seedHome(initial);
 me=profile;pref=preferences;if(!me||me.access!=='active'){app.innerHTML='<div class="auth"><div class="auth-art"><img src="'+aura+'"><h1>Seu cantinho está quase pronto!</h1></div><div class="auth-form">'+brand()+'<h2>'+e(me?.access==='inactive'?'Acesso desativado':'Aguardando aprovação')+'</h2><p>Fale com a ADM do clube se precisar de ajuda.</p><div class="row switch">'+btn('Atualizar','refresh')+btn('Sair','logout','outline')+'</div></div></div>';return}await render();
 if(typeof window!=='undefined'&&pref&&me?.avatar_path&&me?.club_since&&me?.birthday_day&&!navigator.connection?.saveData){
  const warm=()=>{if(user?.id!==account||document.hidden)return;
   void Promise.allSettled([db.list('events'),db.list('readings'),allBirthdays()]);
  };
  if(window.requestIdleCallback)window.requestIdleCallback(warm,{timeout:1800});else setTimeout(warm,600);
 }
 }catch(err){app.innerHTML='<div class="auth-form" style="padding:30px">'+brand()+'<p>Não foi possível abrir o portal: '+e(errorMessage(err))+'</p>'+btn('Tentar novamente','refresh')+'</div>'}}
async function render(){const version=++renderVersion;
 if(!preview&&(!pref||!me.avatar_path||!me.club_since||!me.birthday_day)){
 app.innerHTML='<main class="main">'+heading('Complete seu perfil','Confira os dados abaixo. Só você e a administração veem seu celular.')+form('profile',hidden('target',user.id)+input('name','Nome','text',me.name,true)+photoInput(me,true)+input('birthday_day','Dia','number',me.birthday_day,true)+input('birthday_month','Mês','number',me.birthday_month,true)+extraFields(me)+textarea('bio','Sobre mim (opcional)',me.bio)+hidden('genres',me.genres||''))+btn('Sair','logout')+'</main>';hydrateMedia();return}
 
 let links=[...sections,...(isAdmin()?[['admin','⚙','Administração']]:[])];if(!links.some(x=>x[0]===tab))tab='home';
 const shell=document.querySelector('.layout');
 if(shell){
  const side=shell.querySelector('aside');
  side.classList.remove('menu-open');
  side.querySelector('.mobile-menu').setAttribute('aria-expanded','false');
  side.querySelectorAll('nav button').forEach(el=>el.classList.toggle('active',el.dataset.action==='tab:'+tab));
  side.querySelector('.side-bottom span').innerHTML=e(me.name)+' '+tag(titleOf(me));
  document.querySelector('#content').setAttribute('aria-busy','true');
 }else app.innerHTML='<div class="layout"><aside>'+brand()+'<button type="button" class="mobile-menu" data-action="menu" aria-expanded="false" aria-controls="portal-nav">☰ Menu</button><nav id="portal-nav" aria-label="Menu">'+links.map(([id,icon,label])=>'<button class="'+(tab===id?'active':'')+'" data-action="tab:'+id+'"><span class="icon">'+icon+'</span>'+label+'</button>').join('')+'</nav><div class="side-bottom"><span>'+e(me.name)+' '+(tag(titleOf(me)))+'</span>'+btn('Sair','logout','outline small')+'</div></aside><main class="main"><div class="top"><span>Seu clube, suas histórias 🧡</span><button class="reload" data-action="refresh" type="button">↻ Atualizar</button><span class="date">'+e(brDate(today()))+'</span></div>'+(preview?'<div class="notice">PRÉVIA • Dados fictícios temporários. Não envie informações pessoais ou comprovantes reais. <a href="?preview='+(isAdmin()?'member':'admin')+'">Trocar visão</a></div>':'')+'<div id="content"><p>Carregando…</p></div></main></div>';
 let html;try{html=await ({home,profile,members,readings,calendar,birthdays,birthdayfund,memories,admin}[tab])()}catch(err){html=card('<h3>Não foi possível carregar</h3><p>'+e(errorMessage(err))+'</p>'+btn('Tentar novamente','refresh'))}
 if(version!==renderVersion)return;const content=document.querySelector('#content');content.innerHTML=html;content.removeAttribute?.('aria-busy');
 hydrateMedia();
}
const birthdayCommentBlock=(id,comments,people)=>{const rows=comments.filter(x=>x.birthday_member_id===id).sort((a,b)=>String(a.created_at).localeCompare(String(b.created_at)));return '<div class="birthday-comments">'+(rows.length?rows.map(x=>'<p><strong>'+e(people.find(p=>p.id===x.author_id)?.name||'Integrante')+'</strong> '+e(x.body)+'</p>').join(''):'<small>Seja a primeira pessoa a dar parabéns! 🧡</small>')+'</div>'};
const clubAnniversaryBadge=p=>{const now=monthNow(),year=Number(now.slice(0,4)),joined=p.club_since?.slice(0,7);if(!joined||joined.slice(5)!==now.slice(5)||Number(joined.slice(0,4))>=year)return '';return tag('🎉 '+(year-Number(joined.slice(0,4)))+' ano(s) de clube',true)};
const birthdayCard=(p,comments,people)=>{const [,mo,day]=today().split('-').map(Number),isToday=Number(p.birthday_month)===mo&&Number(p.birthday_day)===day;return card('<div class="birthday-card"><div class="person">'+avatar(p)+'<div><h3>'+e(p.name)+'</h3>'+birthdayLine(p)+'<p>'+(isToday?'Hoje é dia de celebrar você! ✨':'Aniversário em '+String(p.birthday_day).padStart(2,'0')+'/'+String(p.birthday_month).padStart(2,'0'))+'</p></div></div>'+(isToday?'<div class="birthday-actions">'+btn('🎉 Dar parabéns','birthday:'+p.id,'small')+'</div>'+birthdayCommentBlock(p.id,comments,people):'<small class="birthday-locked">🔒 O mural será liberado no dia do aniversário.</small>')+'</div>')};
async function home(){
 const {readings,completed,badges,people,notices:n,events:next}=await db.rpc('portal_home');
 const comments=await db.list('birthday_comments');
 const [,mo,day]=today().split('-').map(Number);
 const birthdays=people.filter(p=>Number(p.birthday_month)===mo&&Number(p.birthday_day)===day);
 return '<div class="dashboard"><div class="hero"><div><h1>Oi, '+e(me.name.split(' ')[0])+'! 🧡</h1><p>Que tal abrir uma nova página hoje?</p></div><img src="'+aura+'" alt="Aura"></div><section class="section">'+heading('📢 Avisos do clube')+'<div class="stack">'+(n.map(x=>card('<h3>'+e(x.title)+'</h3><p class="pre-line">'+e(x.body)+'</p>')).join('')||empty('Nenhum aviso por enquanto.'))+'</div></section><section class="section">'+card('<div class="quick-stats"><div class="stat-card stat-books"><span class="stat-icon">📚</span><div><strong>'+completed+'</strong><small>LCs concluídas</small></div></div><div class="stat-card stat-badges"><span class="stat-icon">🏅</span><div><strong>'+badges+'</strong><small>Insígnias</small></div></div></div>')+'</section>'+(birthdays.length?'<section class="section">'+heading('🎂 Aniversariantes de hoje','Deixe uma mensagem especial para quem está comemorando!')+'<div class="stack">'+birthdays.map(p=>birthdayCard(p,comments,people)).join('')+'</div></section>':'')+'<section class="section">'+heading('📅 Próximos eventos')+'<div class="stack">'+(next.map(x=>'<button type="button" class="event-link" data-action="eventview:'+e(x.id)+'">'+(eventArt(x)||'<span class="event-date">'+eventDay(x.starts_at).slice(-2)+'</span>')+'<span><strong>'+e(x.title)+'</strong><small>'+e(brDate(x.starts_at))+'</small></span><span aria-hidden="true">›</span></button>').join('')||empty('Nenhum evento agendado.'))+'</div></section></div>';
}
const eventArt=x=>cover(x.cover_url,'Capa do evento');
const eventText=x=>(x.prize?'Prêmio: '+x.prize+'\n':'')+(x.description||'');
const eventCard=x=>card('<button type="button" class="event-open" data-action="eventview:'+e(x.id)+'">'+eventArt(x)+'<strong>'+e(x.title)+' ›</strong></button><p>'+e(brDate(x.starts_at))+' · '+e(x.location||'A definir')+'</p><p class="pre-line">'+e(eventText(x))+'</p>'+btn(isAdmin()?'Ver inscritas':'Abrir evento','eventview:'+x.id)+(isAdmin()?actions('events',x.id):''));
function addLCs(id,s,books){
 for(const c of activity.filter(x=>x.reader===id)){const book=books.find(x=>x.id===c.reading_id);if(book)s.push({...book,status:'finished',lc:true})}
 return '<p>'+s.filter(x=>x.status==='finished').length+' livros lidos · '+s.reduce((n,x)=>n+(x.status==='finished'?Number(x.pages||0):0),0)+' páginas informadas</p>';
}
async function profile(){const {x,w,s,b,a:all,books}=await profileData(user.id);addLCs(user.id,s,books);return heading('Meu perfil','Seu espaço dentro do clube.',btn('Editar perfil','editprofile'))+card(profileIntro(x,b,all))+amazonBlock(x,true)+card('<div class="person"><img width="68" src="'+logo+'"><div><strong>Além da Página · '+String(me.card_no||1).padStart(4,"0")+'</strong><p>'+e(me.name)+' · '+e(titleOf(me))+'</p></div></div>')+profileFold('🎁 Minha wishlist',btn('+ Novo livro','edit:wishlist:')+(w.map(x=>wishCard(x,true)).join('')||empty('Sua wishlist está vazia.')))+profileFold('📚 Minha estante', '<p>'+s.filter(x=>x.status==='finished').length+' livros lidos · '+s.reduce((n,x)=>n+(x.status==='finished'?Number(x.pages||0):0),0)+' páginas informadas</p>'+btn('+ Novo livro','edit:personal_books:')+shelfBlock(s,true))}
function wishCard(x,own){return card('<div class="book">'+bookCover(x.cover_url)+'<div><h3>'+e(x.title)+'</h3><p>'+e(x.author)+'</p>'+ext(x.url,'Ver livro')+'</div></div>'+(own?actions('wishlist',x.id):''))}
function shelfCard(x,own){return card('<h3>'+e(x.title)+'</h3><p>'+e(x.author)+'</p>'+tag(status[x.status]||x.status)+(x.pages?' · '+e(x.pages)+' páginas':'')+ (x.rating?' <span>⭐ '+e(x.rating)+'/5</span>':'')+'<p>'+e(x.opinion)+'</p>'+(x.lc?tag('LC do clube'):own?actions('personal_books',x.id):''))}
function shelfBlock(items,own=true){const filters=[['all','Todos'],['finished','Lidos'],['reading','Lendo'],['want','Quero ler']];return '<div class="row shelf-filters">'+filters.map(([key,label])=>btn(label,'shelf:'+key,key===shelfFilter?'':'outline small')).join('')+'</div><div class="shelf-items">'+(items.map(x=>'<div data-shelf-status="'+e(x.status)+'">'+shelfCard(x,own)+'</div>').join('')||empty('Nenhum livro adicionado.'))+'</div>';}
async function members(){const [p,b,a,acts]=await Promise.all([db.list('profiles',{},'id,name,avatar_path,role,display_title,birthday_day,birthday_month,access'),db.list('member_badges',{},'member_id,badge_id'),db.list('badges'),db.rpc('club_activity')]);activity=acts||[];const active=p.filter(x=>x.access==='active').sort((a,b)=>a.name.localeCompare(b.name,'pt-BR'));const renderPerson=(x,i)=>'<div data-member="'+e(x.name.toLowerCase())+'"><article class="scrap-member card"><span class="scrap-tape tape-'+(i%3)+'"></span><div class="scrap-avatar">'+avatar(x)+'</div><h3>'+e(x.name)+'</h3><small class="member-role">'+e(titleOf(x))+'</small>'+(x.birthday_day&&x.birthday_month?'<div class="birthday-pill">Aniversário: <strong>'+String(x.birthday_day).padStart(2,'0')+'/'+String(x.birthday_month).padStart(2,'0')+'</strong></div>':'')+'<div class="scrap-meta">📚 '+lcCount(x)+' LCs concluídas</div>'+(badgeList(x.id,b,a)?'<div class="scrap-badges">'+badgeList(x.id,b,a)+'</div>':'')+btn('Ver perfil  →','member:'+x.id,'scrap-profile-btn')+'</article></div>';return heading('Integrantes',active.length+' integrantes cadastradas')+'<input class="search" id="member-search" placeholder="Buscar por nome" aria-label="Buscar por nome"><div class="scrap-members section" id="members-grid">'+(active.map(renderPerson).join('')||empty('Nenhuma integrante cadastrada.'))+'</div>'}
async function readings(){const [r,c]=await Promise.all([db.list('readings'),db.list('completions',{member_id:user.id})]);return heading('Leituras coletivas','Escolha uma LC e registre sua experiência.',isAdmin()?btn('+ Nova LC','edit:readings:'):'')+'<div class="grid two">'+(r.sort((a,b)=>b.start_date.localeCompare(a.start_date)).map(x=>{const done=c.find(y=>y.reading_id===x.id);return card('<div class="book">'+bookCover(x.cover_url)+'<div><h3>'+e(x.title)+'</h3><p>'+e(x.author)+' · '+e(x.publisher)+(x.pages?' · '+e(x.pages)+' páginas':'')+'</p><p>'+e(brDate(x.start_date))+' a '+e(brDate(x.end_date))+'</p>'+(done?tag('Concluída',true):tag('Leitura do clube'))+'</div></div><p class="pre-line">'+e(x.synopsis)+'</p><p>Encontro: '+e(brDate(x.meeting_at))+'</p>'+btn(done?'Editar avaliação':'Marcar como concluída','complete:'+x.id,'')+(isAdmin()?actions('readings',x.id):''))}).join('')||empty('As próximas leituras serão cadastradas pela ADM.'))+'</div>'}
async function calendar(){const [ev,r,b]=await Promise.all([db.list('events'),db.list('readings'),allBirthdays()]);const [yr,mo]=month.split('-').map(Number);const first=new Date(Date.UTC(yr,mo-1,1)).getUTCDay(),len=new Date(Date.UTC(yr,mo,0)).getUTCDate();
 ev.sort((a,b)=>Date.parse(a.starts_at)-Date.parse(b.starts_at));const items=[...ev.map(x=>({date:eventDay(x.starts_at),title:x.title,id:x.id})),...r.filter(x=>x.meeting_at).map(x=>({date:eventDay(x.meeting_at),title:'LC: '+x.title})),...r.map(x=>({date:x.start_date,title:'Início: '+x.title})),...b.filter(x=>x.birthday_month===mo).map(x=>({date:month+'-'+String(x.birthday_day).padStart(2,'0'),title:'🎂 '+x.name}))];
 return heading('Calendário e eventos','Tudo que acontece no clube.',isAdmin()?btn('+ Novo evento','edit:events:'):'')+card('<div class="heading">'+btn('‹','month:-1','outline')+'<h2>'+e(monthLabel(month))+'</h2>'+btn('›','month:1','outline')+'</div><div class="calendar">'+['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'].map(x=>'<div class="dayname">'+x+'</div>').join('')+Array.from({length:first},()=>'<div class="day blank"></div>').join('')+Array.from({length:len},(_,i)=>{const d=month+'-'+String(i+1).padStart(2,'0');return '<div class="day '+(d===today()?'today':'')+'"><span>'+(i+1)+'</span>'+items.filter(x=>x.date===d).map(x=>x.id?'<button type="button" data-action="eventview:'+e(x.id)+'" class="event">'+e(x.title)+'</button>':'<span class="event">'+e(x.title)+'</span>').join('')+'</div>'}).join('')+'</div>')+'<section class="section">'+heading('Eventos do mês')+'<div class="grid">'+(ev.filter(x=>eventDay(x.starts_at).startsWith(month)).sort((a,b)=>a.starts_at.localeCompare(b.starts_at)).map(x=>eventCard(x)).join('')||empty('Nenhum evento neste mês.'))+'</div></section>'}
async function birthdays(){const [people,comments]=await Promise.all([allBirthdays(),db.list('birthday_comments')]);const names=['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];return heading('Aniversariantes','Todas as integrantes do clube.')+names.map((name,i)=>{const group=people.filter(p=>Number(p.birthday_month)===i+1).sort((a,b)=>a.birthday_day-b.birthday_day||a.name.localeCompare(b.name));return '<h2 class="birthday-month">'+e(name)+'</h2><div class="birthday-list">'+(group.map(p=>birthdayCard(p,comments,people)).join('')||empty('Nenhum aniversário cadastrado.'))+'</div>'}).join('')}
async function birthdayfund(){const [bm,ps,gs,profile]=await Promise.all([db.list('birthday_members',{member_id:user.id}),db.list('birthday_payments',{member_id:user.id}),db.list('birthday_gifts',{member_id:user.id}),db.list('profiles',{id:user.id})]);const membership=bm.find(enrolled),birth=profile[0],months=membership?monthsBetween(membership.joined_month.slice(0,7),fundYear+'-12').filter(m=>m>='2027-01'):[],rows=months.map(m=>{const p=ps.find(x=>x.month===m+'-01'),st=paymentState(p,dueDate(m));return {m,p,st}}),pending=rows.filter(x=>['unpaid','overdue','rejected','submitted'].includes(x.st)),paid=rows.filter(x=>x.st==='confirmed'),dueRows=rows.filter(x=>dueDate(x.m)<=today()),allPaid=dueRows.length>0&&dueRows.every(x=>x.st==='confirmed');const paymentCard=({m,p,st})=>card('<div class="row spread"><div><h3>'+e(monthLabel(m))+'</h3><p>Vencimento: '+e(brDate(dueDate(m)))+' · R$ 10,00</p>'+tag(status[st],st==='confirmed')+'<p>'+e(p?.admin_note||'')+'</p></div><div class="row">'+(membership.active&&['unpaid','overdue','rejected'].includes(st)?btn('Enviar comprovante','pay:'+m,''):'')+(p?.receipt_path?btn('Ver comprovante','receipt:'+user.id+':'+m):'')+'</div></div>');return heading('Vaquinha de aniversário','Participação opcional. Celebre com um presente literário.')+card('<h3>Como funciona</h3><p>Contribuição de R$ 10,00 por mês, a partir do mês de entrada, até o dia 15. O presente é um livro de até R$ 50,00. Envie o comprovante e aguarde confirmação da ADM.</p>'+(!membership?(openFund()||preview?btn('Entrar na vaquinha','joinbirthday',''):tag('Inscrições encerradas')):tag(membership.active?'Participante':'Participação desativada',membership.active)))+(membership?'<div class="row section">'+btn('Envios do mês','shipping:'+fundMonth)+'</div>':'')+'<section class="section">'+heading('Meus pagamentos','Apenas você e a ADM podem visualizar.')+(membership?'<div class="row">'+(fundYear>2027?btn('Anterior','year:-1'):'')+fundYear+btn('Próximo','year:1')+'</div>'+(allPaid?card('<h3>✅ Tudo certo! Você está em dia :)</h3><p>Seus pagamentos estão confirmados.</p>'):'')+'<h3>Pendentes</h3><div class="stack">'+(pending.map(paymentCard).join('')||empty('Nenhum pagamento pendente.'))+'</div><h3>Pagos</h3><div class="stack">'+(paid.map(paymentCard).join('')||empty('Nenhum pagamento confirmado ainda.'))+'</div>':empty('Entre no grupo para acessar suas contribuições.'))+'</section><section class="section">'+heading('Meus presentes')+'<div class="grid">'+(gs.map(x=>card('<h3>'+e(x.book)+'</h3><p>'+money(x.amount)+' · '+e(monthLabel(x.month.slice(0,7)))+'</p>'+tag(status[x.status])+'<p>'+e(x.note)+'</p>')).join('')||empty('Nenhum presente registrado.'))+'</div></section>'}
async function memories(){const x=await db.list('memories');return heading('Memórias','Os momentos especiais do nosso clubinho.',isAdmin()?btn('+ Nova memória','edit:memories:'):'')+'<div class="grid two">'+(x.sort((a,b)=>b.happened_on.localeCompare(a.happened_on)).map(x=>card((safeUrl(x.image_url)?'<img src="'+e(safeUrl(x.image_url))+'" alt="" loading="lazy" referrerpolicy="no-referrer">':'')+'<small>'+e(brDate(x.happened_on))+'</small><h3>'+e(x.title)+'</h3><p class="pre-line">'+e(x.body)+'</p>'+(isAdmin()?actions('memories',x.id):''))).join('')||empty('Ainda não há memórias cadastradas.'))+'</div>'}
const specs={
 categories:['categoria',[['title','Nome','text',1],['description','Descrição','textarea']]],
 wishlist:['livro',[['title','Título','text',1],['author','Autora ou autor'],['url','Link de compra','url'],['cover_url','Link da capa','url']]],
 personal_books:['livro',[['pages','Páginas','number'],['title','Título','text',1],['author','Autora ou autor'],['status','Status','select',[['reading','Lendo'],['finished','Concluído'],['want','Quero ler']]],['rating','Nota (1 a 5)','number'],['opinion','Minha opinião','textarea']]],
 readings:['leitura coletiva',[['title','Título','text',1],['author','Autora ou autor'],['publisher','Editora'],['pages','Páginas do livro','number'],['category_id','Categoria','categories'],['synopsis','Sinopse','textarea'],['start_date','Data de início','date',1],['end_date','Data de término','date'],['meeting_at','Encontro (horário de Brasília)','datetime-local']]],
 events:['evento',[['title','Nome do evento','text',1],['prize','Prêmio (opcional)'],['description','Descrição','textarea'],['category_id','Categoria','categories'],['starts_at','Início (horário de Brasília)','datetime-local',1],['ends_at','Fim (horário de Brasília)','datetime-local'],['location','Local ou link']]],
 notices:['aviso',[['title','Título','text',1],['body','Mensagem','textarea',1]]],
 badges:['insígnia',[['title','Nome','text',1],['description','Descrição','textarea'],['symbol','Emoji ou símbolo']]],
 memories:['memória',[['title','Título','text',1],['body','Lembrança','textarea'],['happened_on','Data','date',1],['image_url','Link da foto','url']]],
 club_holidays:['feriado',[['day','Data','date',1],['label','Nome do feriado','text',1]]],
 birthday_gifts:['presente',[['member_id','Aniversariante','members'],['month','Mês','month',1],['book','Livro escolhido','text',1],['amount','Valor (até R$ 50)','number',1],['status','Status','select',[['pending','Pendente'],['sent','Enviado'],['delivered','Entregue']]],['note','Observação','textarea']]],
 member_badges:['conquista',[['member_id','Integrante','members'],['badge_id','Insígnia','badges'],['awarded_on','Data','date',1],['reason','Motivo','textarea']]]
};
const keyField=t=>t==='club_holidays'?'day':'id';
function actions(t,id){return '<div class="row">'+btn('Editar','edit:'+t+':'+id,'outline small')+btn('Excluir','delete:'+t+':'+id,'danger small')+'</div>'}
const adminSections=[['attendance','Participação'],['applications','Inscrições'],['members','Integrantes'],['readings','Leituras e relatórios'],['events','Eventos'],['notices','Avisos'],['badges','Insígnias'],['member_badges','Conceder insígnias'],['memories','Memórias'],['categories','Categorias'],['payments','Pagamentos'],['birthday_gifts','Presentes'],['club_holidays','Feriados']];
async function admin(){if(!isAdmin())return empty('Acesso restrito.');if(isPaymentOnlyAdmin())adminTab='payments';if(isEventOnlyAdmin())adminTab='events';const visibleAdminSections=isPaymentOnlyAdmin()?adminSections.filter(([id])=>id==='payments'):isEventOnlyAdmin()?adminSections.filter(([id])=>id==='events'):adminSections;const people=['members','attendance','payments','birthday_gifts','member_badges'].includes(adminTab)?await db.list('profiles'):[];let html=heading('Painel administrativo','Gerencie o clube sem alterar o código.')+'<div class="tabs">'+visibleAdminSections.map(([id,t])=>'<button class="'+(id===adminTab?'active':'')+'" data-action="admin:'+id+'">'+e(t)+'</button>').join('')+'</div>';
 if(adminTab==='attendance'){
 const [books,records]=await Promise.all([db.list('readings'),db.list('completions')]);
 return html+heading('Participação','Últimas quatro LCs encerradas, da mais recente para a mais antiga.')+people.filter(x=>x.access==='active').map(p=>{
 const {level,marks}=attendance(p,books,records);
 return card('<strong>'+e(p.name)+'</strong><p>'+level+' · '+(marks.map(x=>x?'✓':'×').join('  ')||'Sem LCs encerradas')+'</p>')}).join('')
 }
 if(adminTab==='applications')return html+(await db.list('applications')).map(x=>card('<h3>'+e(x.kind)+' · '+e(x.name)+'</h3><p>'+e(x.email)+'</p><p>'+e(x.message)+'</p>')).join('');
 if(adminTab==='members'){
  const [phones,earned,definitions]=await Promise.all([db.list('preferences'),db.list('member_badges'),db.list('badges')]);
  const ordered=[...people].sort((a,b)=>a.name.localeCompare(b.name,'pt-BR',{sensitivity:'base'}));
  const renderPerson=p=>'<div data-member="'+e(p.name.toLowerCase())+'">'+card('<div class="row spread"><div class="person">'+avatar(p)+'<div><h3>'+e(p.name)+'</h3><small>Entrada: '+e(brDate(p.joined_at))+'</small></div></div>'+tag(status[p.access],p.access==='active')+'</div>'+(p.role==='member'&&p.card_no?btn('Título e carteirinha','title:'+p.id,'outline small'):'')+'<p>'+e(phones.find(x=>x.member_id===p.id)?.phone||'')+'</p>'+badgeList(p.id,earned,definitions)+'<div class="row">'+btn('Ver perfil','member:'+p.id,'outline small')+btn('Editar cadastro','editmember:'+p.id,'outline small')+(p.role==='member'?(p.access!=='active'?btn('Aprovar / reativar','access:'+p.id+':active','small'):btn('Desativar','access:'+p.id+':inactive','danger small')):'')+'</div>')+'</div>';
  const pending=ordered.filter(p=>p.access==='pending'), active=ordered.filter(p=>p.access==='active'), inactive=ordered.filter(p=>p.access==='inactive');
  const group=(label,items)=>items.length?'<h2 class="member-group-title">'+label+' ('+items.length+')</h2>'+items.map(renderPerson).join(''):'';
  return html+heading('Cadastros',pending.length+' aguardando aprovação')+'<input class="search" id="member-search" placeholder="Buscar integrante" aria-label="Buscar"><div class="stack section" id="members-grid">'+group('Pendentes',pending)+group('Ativas',active)+group('Inativas',inactive)+'</div>';
 }
 if(adminTab==='payments'){
 if(month<'2027-01')month='2027-01';
 const [bm,ps]=await Promise.all([db.list('birthday_members'),db.list('birthday_payments',{month:month+'-01'})]);
 const due=dueDate(month);
 const eligible=bm.filter(enrolled).filter(x=>x.joined_month.slice(0,7)<=month&&(x.active||(x.ended_month||x.joined_month).slice(0,7)>=month||ps.some(p=>p.member_id===x.member_id&&p.month===month+'-01')));
 const rows=eligible.map(x=>({b:x,p:ps.find(y=>y.member_id===x.member_id&&y.month===month+'-01')}));
 const sortedRows=rows.sort((x,y)=>nameOf(people,x.b.member_id).localeCompare(nameOf(people,y.b.member_id),'pt-BR',{sensitivity:'base'}));
 const paid=sortedRows.filter(x=>x.p?.status==='confirmed');
 const pending=sortedRows.filter(x=>x.p?.status!=='confirmed');
 const birthdays=people.filter(p=>Number(p.birthday_month)===Number(month.slice(5))&&p.access==='active'&&eligible.some(x=>x.member_id===p.id)).sort((x,y)=>x.name.localeCompare(y.name,'pt-BR',{sensitivity:'base'}));
 const aptas=birthdays.filter(p=>paid.some(x=>x.b.member_id===p.id));
 const notAptas=birthdays.filter(p=>!aptas.some(x=>x.id===p.id));
 const names=list=>list.length?'<ul>'+list.map(p=>'<li>'+e(p.name)+'</li>').join('')+'</ul>':'<p>Ninguém nesta categoria.</p>';
 const paymentCard=x=>{const b=x.b,p=x.p,st=paymentState(p,due);return card('<div class="row spread"><h3>'+e(nameOf(people,b.member_id))+'</h3>'+tag(status[st],st==='confirmed')+'</div><p>Entrada: '+e(monthLabel(b.joined_month.slice(0,7)))+'</p><div class="row">'+(p?btn('Comprovante','receipt:'+b.member_id+':'+month,'outline small'):'')+(p?.status==='submitted'?btn('Confirmar','review:'+b.member_id+':'+month+':confirmed','small')+btn('Rejeitar','review:'+b.member_id+':'+month+':rejected','danger small'):'')+btn(b.active?'Desativar participação':'Reativar participação','birthday-access:'+b.member_id+':'+!b.active,'outline small')+'</div>')};
 const paymentFilters='<div class="row shelf-filters">'+btn('Pendentes','paymentview:pending',paymentView==='pending'?'':'outline small')+btn('Pagos','paymentview:paid',paymentView==='paid'?'':'outline small')+btn('Aptas','paymentview:aptas',paymentView==='aptas'?'':'outline small')+btn('Não aptas','paymentview:notaptas',paymentView==='notaptas'?'':'outline small')+'</div>';
 const paymentContent=paymentView==='pending'?'<section class="section"><h2>Pendentes / atrasados</h2><div class="stack">'+(pending.map(paymentCard).join('')||empty('Nenhum pagamento pendente.'))+'</div></section>':paymentView==='paid'?'<section class="section"><h2>Pagos</h2><div class="stack">'+(paid.map(paymentCard).join('')||empty('Nenhum pagamento confirmado.'))+'</div></section>':paymentView==='aptas'?'<section class="section"><h2>✅ Aptas a receber o presente</h2>'+names(aptas)+'</section>':'<section class="section"><h2>⏳ Não aptas a receber o presente</h2>'+names(notAptas)+'</section>';
 return html+heading('Contribuições','Relatório privado da ADM',btn('Exportar CSV','export-pay'))+card('<div class="row spread">'+btn('‹','month:-1')+'<h2>'+e(monthLabel(month))+'</h2>'+btn('›','month:1')+'</div><p>Vencimento: '+e(brDate(due))+' · '+paid.length+' pagos de '+sortedRows.length+' · '+money(paid.length*10)+'</p>')+paymentFilters+paymentContent;
}
 let t=adminTab,x=await db.list(t);if(t==='events')x.sort((a,b)=>Date.parse(a.starts_at)-Date.parse(b.starts_at));let s=specs[t];html+=heading(s[0][0].toUpperCase()+s[0].slice(1),x.length+' registros',btn('+ Criar '+s[0],'edit:'+t+':',''))+'<div class="grid">'+(x.map(y=>card((t==='events'?eventHeading(y):'<h3>'+e(y.title||y.label||y.book||nameOf(people,y.member_id))+'</h3>')+'<p class="pre-line">'+e(y.description||y.body||y.reason||y.note||'')+'</p>'+(y.amount!=null?'<p>'+money(y.amount)+' · '+e(status[y.status])+'</p>':'')+(y.day?'<p>'+e(brDate(y.day))+'</p>':'')+(t==='events'?'<p>'+e(brDate(y.starts_at))+'</p>'+btn('Ver inscritas','eventview:'+y.id):'')+(t==='readings'?btn('Relatório desta LC','report:'+y.id):'')+actions(t,y[keyField(t)]))).join('')||empty('Nenhum registro. Use o botão para criar.'))+'</div>';
 return html;
}
async function openEditor(t,id){if(!specs[t]||(!isAdmin()&&!['wishlist','personal_books'].includes(t)))throw new Error('Acesso restrito.');let x=id?(await db.list(t,{[keyField(t)]:id}))[0]:{};if(!x)throw new Error('Registro não encontrado.');let fields='';
 if(['events','readings'].includes(t)){
  if(x.cover_url)fields+='<div class="previous-cover">'+cover(x.cover_url,'Capa atual')+'<small>Capa atual · mantida se não escolher outra.</small></div>';
  fields+=input('cover_file',x.cover_url?'Trocar capa':'Escolher capa da galeria','file','',false,'accept="image/jpeg,image/png,image/webp"');
 }
 for(const [k,label,type='text',req] of specs[t][1]){let val=x[k]??(k==='awarded_on'?today():k==='symbol'?'🏅':k==='month'?monthNow():'');if(type==='datetime-local')val=dateTimeInput(val);if(type==='month'){val=String(val).slice(0,7);if(val<'2027-01')val='2027-01'}if(type==='textarea')fields+=textarea(k,label,val,!!req);else if(type==='select')fields+=select(k,label,req,val);else if(type==='members'){let p=await db.list('profiles');if(t==='birthday_gifts'){let bm=await db.list('birthday_members');p=p.filter(x=>bm.some(y=>enrolled(y)&&y.member_id===x.id))}fields+=select(k,label,p.filter(x=>x.access==='active').map(x=>[x.id,x.name]),val)}else if(type==='categories')fields+=select(k,label,[['','Sem categoria'],...(await db.list('categories')).map(x=>[x.id,x.title])],val).replace(' required','');else if(type==='badges')fields+=select(k,label,(await db.list('badges')).map(x=>[x.id,x.title]),val);else fields+=input(k,label,type,val,!!req,type==='month'?'min="2027-01"':k==='pages'?'min="1" step="1"':k==='rating'?'min="1" max="5"':k==='amount'?'min="0" max="50" step="0.01"':'')}
 showDialog((id?'Editar ':'Criar ')+specs[t][0],form('record',hidden('table',t)+hidden('id',id)+fields))
}
function profileIntro(x,b,a){return '<div style="text-align:center;display:grid;justify-items:center;gap:6px">'+avatar(x).replace('class="avatar"','class="avatar large"')+'<h2 style="margin:0">'+e(x.name)+'</h2><small>'+e(titleOf(x))+'</small>'+birthdayLine(x)+'<small>'+lcCount(x)+' LCs concluídas'+(x.club_since?' · Desde '+e(monthLabel(x.club_since.slice(0,7))):'')+'</small>'+'<div style="margin-top:8px"><h3>Insígnias</h3>'+(badgeList(x.id,b,a)||'<small>Nenhuma insígnia conquistada.</small>')+'</div></div><div style="border-top:1px solid #e8d7c3;margin-top:16px;padding-top:14px"><h3>Sobre mim</h3><p class="pre-line" style="font-size:.9rem;line-height:1.55;overflow-wrap:anywhere">'+e(x.bio||'Ainda não preenchido.')+'</p></div><div style="border-top:1px solid #e8d7c3;margin-top:14px;padding-top:14px"><h3>Gêneros favoritos</h3><div class="badge-list">'+(String(x.genres||'').split(/[,;\n]+/).map(v=>v.trim()).filter(Boolean).map(v=>tag(v)).join('')||'<small>Ainda não preenchido.</small>')+'</div></div>'}
function profileFold(label,body){return '<details style="border:1px solid #e8d7c3;border-radius:12px;padding:12px;margin-top:14px"><summary style="cursor:pointer;font-weight:700">'+e(label)+'</summary><div class="stack" style="margin-top:12px">'+body+'</div></details>'}
async function memberView(id){const {x,w,s,b,a,books}=await profileData(id);if(!user)return;addLCs(id,s,books);showDialog('Perfil da integrante','<div data-member-id="'+e(id)+'">'+profileIntro(x,b,a)+amazonBlock(x,false)+profileFold('🎁 Wishlist',w.map(y=>wishCard(y,false)).join('')||empty('Nenhum livro na wishlist.'))+profileFold('📚 Estante literária','<p>'+s.filter(y=>y.status==='finished').length+' livros lidos</p>'+shelfBlock(s,false))+'</div>')}
function downloadCsv(rows,filename){const url=URL.createObjectURL(new Blob(['\ufeff',csv(rows)],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
async function report(id,download=false){const [p,c,r]=await Promise.all([db.list('profiles'),db.list('completions',{reading_id:id}),db.list('readings',{id})]);const people=p.filter(x=>x.access==='active'||c.some(y=>y.member_id===x.id)),rows=people.map(x=>{const y=c.find(z=>z.member_id===x.id);return [x.name,y?'Concluída':'Não concluída',y?.rating||'',y?.liked||'',y?.opinion||'']});
 if(download){downloadCsv([['Integrante','Status','Nota','O que gostou','Opinião'],...rows],'relatorio-lc.csv');return}
 showDialog('Relatório: '+(r[0]?.title||'LC'),'<p>'+c.length+' conclusões registradas.</p>'+btn('Exportar CSV','export-lc:'+id)+'<div class="stack section">'+rows.map(x=>card('<h3>'+e(x[0])+'</h3>'+tag(x[1],x[1]==='Concluída')+'<p>'+e(x[2]?'Nota: '+x[2]+'/5':'')+'</p><p>'+e(x[3])+'</p><p>'+e(x[4])+'</p>')).join('')+'</div>')
}
async function action(s){const [a,b,c,d]=s.split(':');
 if(a==='apply'){showDialog(b,form('application','<p>'+(b==='Clube'?'Leituras coletivas e encontros. Novas entradas e reentradas em 2027 têm taxa única de R$ 25.':'Apresente sua obra para uma leitura coletiva com o clube.')+'</p>'+hidden('kind',b)+input('name','Nome','text','',true)+input('email','E-mail','email','',true)+textarea('message',b==='Clube'?'Conte sobre suas leituras':'Livro e proposta','',true),'Enviar'));return}
 if(a==='close'){eventRequest++;dialog.close();return}if(['signup','login','reset'].includes(a)){mode=a;recovery=false;auth();return}if(a==='logout'){await db.logout();clearMedia();pref=null;activity=[];renderVersion++;user=null;me=null;tab='home';auth();return}if(a==='refresh'){await start();return}
 if(a==='menu'){const side=document.querySelector('.layout aside');const open=side.classList.toggle('menu-open');side.querySelector('.mobile-menu').setAttribute('aria-expanded',String(open));return}if(a==='shelf'){shelfFilter=b||'all';document.querySelectorAll('[data-shelf-status]').forEach(el=>{el.hidden=shelfFilter!=='all'&&el.dataset.shelfStatus!==shelfFilter});document.querySelectorAll('.shelf-filters .btn').forEach(el=>{const active=el.dataset.action==='shelf:'+shelfFilter;el.classList.toggle('outline',!active);});return}if(a==='tab'){tab=b;await render();if(typeof window!=='undefined')window.scrollTo(0,0);return}if(a==='admin'&&isAdmin()){if(isPaymentOnlyAdmin()&&b!=='payments')return;if(isEventOnlyAdmin()&&b!=='events')return;adminTab=b;await render();return}
 if(a==='month'){let dt=new Date(month+'-01T12:00:00Z');dt.setUTCMonth(dt.getUTCMonth()+Number(b));month=dt.toISOString().slice(0,7);await render();return}
 if(a==='editprofile'||(a==='editmember'&&isAdmin())){const p=a==='editprofile'?me:(await db.list('profiles',{id:b}))[0];if(!p)throw new Error('Cadastro indisponível.');showDialog('Editar perfil',form('profile',hidden('target',p.id)+input('name','Nome','text',p.name,true,'maxlength="100"')+extraFields(p)+textarea('bio','Sobre mim',p.bio)+input('genres','Gêneros favoritos','text',p.genres)+'<div class="row">'+input('birthday_day','Dia do aniversário','number',p.birthday_day,true,'min="1" max="31"')+input('birthday_month','Mês','number',p.birthday_month,true,'min="1" max="12"')+'</div>'+(p.id===user.id?photoInput(p):'')));return}
 if(a==='edit'){await openEditor(b,c);return}if(a==='delete'){if(!isAdmin()&&!['wishlist','personal_books'].includes(b))return;if(!confirm('Excluir este registro?'))return;await db.remove(b,{[keyField(b)]:c});await render();return}
 if(a==='title'&&isAdmin()){const [p]=await db.list('profiles',{id:b});showDialog(p.name,form('title',hidden('person',b)+select('label','Título público',[['Integrante','Integrante'],['ADM','ADM']],titleOf(p))+select('num','Carteirinha',[[p.card_no,String(p.card_no).padStart(4,'0')],[2,'0002 · Reservada para Tayná']])));return}
 if(a==='rsvp'){const key={member_id:user.id,event_id:b};if(c==='leave')await db.remove('registrations',key);else await db.add('registrations',key);if(dialog.open&&dialog.innerHTML.includes('rsvp:'+b+':'))await openEvent(b);notify(c==='leave'?'Inscrição cancelada':'Inscrição confirmada');return}
 if(a==='eventview'){await openEvent(b);return}
 if(a==='amazon'){showDialog('Wishlist da Amazon',form('amazon','<p>Cole o link de compartilhamento da sua lista. As integrantes poderão abrir na Amazon. Para remover, deixe o campo vazio.</p>'+amazonInput(me),'Salvar link'));return}
 if(a==='birthday'){showDialog('Dar parabéns',form('birthday_comment',hidden('birthday_member_id',b)+textarea('body','Sua mensagem','',true),'Publicar parabéns'));return}
 if(a==='member'){await memberView(b);return}
 if(a==='complete'){const x=(await db.list('completions',{member_id:user.id,reading_id:b}))[0]||{};showDialog('Avalie a leitura',form('complete',hidden('reading_id',b)+textarea('liked','O que você mais gostou?',x.liked,true)+textarea('opinion','Sua opinião sobre o livro',x.opinion,true)+select('rating','Nota',[1,2,3,4,5].map(n=>[n,n+' estrela(s)']),x.rating||5),'Concluir LC'));return}
 if(a==='year'){fundYear=Math.max(2027,Math.min(9999,fundYear+Number(b)));await render();return}
 if(a==='shipping'){fundMonth=b;const [ship,people]=await Promise.all([db.rpc('shipments'),db.list('profiles')]);const go=n=>new Date(Date.UTC(+b.slice(0,4),+b.slice(5)-1+n,1)).toISOString().slice(0,7);showDialog('Envios · '+monthLabel(b),(b>'2027-01'?btn('Anterior','shipping:'+go(-1)):'')+btn('Próximo','shipping:'+go(1))+(ship.filter(x=>x.period.startsWith(b)).map(x=>card(e(nameOf(people,x.person))+' · '+e(status[x.state]||x.state))).join('')||empty('Sem envios registrados.')));return}
 if(a==='joinbirthday'){if(confirm('Confirmar entrada no grupo e contribuição mensal de R$ 10 a partir de janeiro de 2027?')){await db.rpc('join_birthdays');if(pref){await db.edit('preferences',{member_id:user.id},{choice:'yes'});pref.choice='yes'}await render()}return}
 if(a==='pay'){showDialog('Enviar comprovante',form('pay',hidden('month',b)+input('proof','Comprovante (imagem ou PDF, até 10 MB)','file','',true,'accept="image/jpeg,image/png,image/webp,application/pdf"'),'Enviar para ADM'));return}
 if(a==='receipt'){const p=(await db.list('birthday_payments',{member_id:b,month:c+'-01'}))[0];if(!p)throw new Error('Comprovante indisponível.');const blob=await db.download('club-receipts',p.receipt_path);const url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download='comprovante-'+c+'.'+p.receipt_path.split('.').pop();link.click();setTimeout(()=>URL.revokeObjectURL(url),2000);return}
 if(a==='paymentview'){paymentView=b;await render();return}
 if(!isAdmin())return;
 if(a==='access'){if(confirm('Confirma a alteração de acesso?')){await db.rpc('set_member_access',{target:b,new_access:c});await render()}return}
 if(a==='birthday-access'){if(confirm('Alterar participação no grupo de aniversário?')){await db.rpc('set_birthday_access',{target:b,enabled:c==='true'});await render()}return}
 if(a==='review'){if(d==='rejected'){showDialog('Rejeitar comprovante',form('review',hidden('member_id',b)+hidden('month',c)+textarea('note','Motivo da rejeição','',true),'Rejeitar'));return}if(confirm('Confirma o recebimento de R$ 10,00?')){await db.rpc('review_payment',{target:b,pay_month:c+'-01',decision:'confirmed',note:''});await render()}return}
 if(a==='report'||a==='export-lc'){await report(b,a==='export-lc');return}
 if(a==='export-pay'){const [p,bm,ps]=await Promise.all([db.list('profiles'),db.list('birthday_members'),db.list('birthday_payments',{month:month+'-01'})]);const due=dueDate(month);downloadCsv([['Integrante','Mês','Vencimento','Status','Valor'],...bm.filter(enrolled).filter(x=>x.joined_month.slice(0,7)<=month&&(x.active||(x.ended_month||x.joined_month).slice(0,7)>=month||ps.some(y=>y.member_id===x.member_id&&y.month===month+'-01'))).map(x=>{let y=ps.find(y=>y.member_id===x.member_id&&y.month===month+'-01');return [nameOf(p,x.member_id),month,due,status[paymentState(y,due)],y?.status==='confirmed'?'10,00':'0,00']})],'contribuicoes-'+month+'.csv')}
}
async function submit(f){const type=f.dataset.form,v=Object.fromEntries(new FormData(f));if(type==='application'){await db.add('applications',v);dialog.close();notify('Solicitação enviada!');return}
 if(type==='amazon'){
  const amazon_url=amazonURL(v.amazon_url);
  if(v.amazon_url?.trim()&&!amazon_url)throw new Error('Cole um link válido da Amazon.');
  await db.edit('profiles',{id:user.id},{amazon_url});me.amazon_url=amazon_url;
 }
 if(type==='title'&&isAdmin())await db.rpc('title_for',{...v,num:Number(v.num)});
 if(type==='auth'){if(recovery){await db.password(v.password);recovery=false;mode='login';notify('Senha alterada.');await start()}else if(mode==='signup'){await db.signup(v.email,v.password,v.name);notify('Cadastro enviado. Confirme seu e-mail.');mode='login';await start()}else if(mode==='reset'){await db.reset(v.email);notify('Se o e-mail estiver cadastrado, você receberá um link.');mode='login';auth()}else{await db.login(v.email,v.password);await start()}return}
 if(type==='profile'){if((!preview&&!v.birthday_day)||!validateBirth(v.birthday_month,v.birthday_day))throw new Error('Informe uma data de aniversário válida.');if(v.amazon_url&&!amazonURL(v.amazon_url))throw new Error('Confira o link da Amazon.');
 const phone=(v.phone||'').replace(/\D/g,'');
 if(!preview&&v.target===user.id&&!/^\d{10,13}$/.test(phone))throw new Error('Informe o celular com DDD.');
 const values={club_since:v.club_since?v.club_since+'-01':null,amazon_url:amazonURL(v.amazon_url),name:v.name.trim(),bio:v.bio,genres:v.genres,birthday_day:v.birthday_day?Number(v.birthday_day):null,birthday_month:v.birthday_month?Number(v.birthday_month):null};if(v.avatar?.size){values.avatar_path=await db.upload('club-avatars',user.id,await prepareImage(v.avatar,true))}const target=v.target||user.id;if(target!==user.id&&!isAdmin())throw new Error('Acesso restrito.');await db.edit('profiles',{id:target},values);if(target===user.id){me={...me,...values};if(!preview||phone){if(v.choice==='yes')await db.rpc('join_birthdays');const settings={member_id:user.id,phone,choice:pref?.choice||v.choice};await db.upsert('preferences',settings,'member_id');pref=settings}}}
 if(type==='record'){let t=v.table,id=v.id;if(!specs[t]||(!isAdmin()&&!['wishlist','personal_books'].includes(t)))throw new Error('Acesso restrito.');let values={};for(const [k,l,kind] of specs[t][1]){const val=v[k];values[k]=kind==='categories'?(val||null):kind==='datetime-local'?toIso(val):kind==='month'?val+'-01':kind==='number'?(val!=null&&val!==''?Number(val):null):kind==='date'?(val||null):String(val||'').trim()}
 if(values.pages!=null&&(!Number.isInteger(values.pages)||values.pages<1))throw new Error('Informe um número de páginas válido.');
 if(t==='events'&&values.ends_at&&values.ends_at<values.starts_at)throw new Error('O fim precisa ser depois do início.');
 if(t==='readings'&&values.end_date&&values.end_date<values.start_date)throw new Error('Confira o período da LC.');
 if(['readings','events'].includes(t)&&v.cover_file?.size){
  if(!isAdmin())throw new Error('Acesso restrito.');
  values.cover_url='storage:'+await db.upload('club-covers',user.id,await prepareImage(v.cover_file));
 }
 if(t==='birthday_gifts'&&values.month<'2027-01-01')throw new Error('Selecione janeiro de 2027 ou um mês posterior.');if(t==='birthday_gifts'&&(!Number.isFinite(values.amount)||values.amount>50||values.amount<0))throw new Error('O presente deve respeitar o teto de R$ 50.');if(['wishlist','personal_books'].includes(t)&&!id)values.member_id=user.id;if(id){if(t==='club_holidays')delete values.day;await db.edit(t,{[keyField(t)]:id},values)}else await db.add(t,values)}
 if(type==='birthday_comment'){if(!v.body?.trim())throw new Error('Escreva uma mensagem.');await db.add('birthday_comments',{birthday_member_id:v.birthday_member_id,author_id:user.id,body:v.body.trim()});if(dialog.open)dialog.close();notify('Parabéns publicado! 🧡');await render();return}
 if(type==='complete'){if(!v.liked.trim()||!v.opinion.trim())throw new Error('Preencha a avaliação.');await db.upsert('completions',{member_id:user.id,reading_id:v.reading_id,liked:v.liked.trim(),opinion:v.opinion.trim(),rating:Number(v.rating)},'member_id,reading_id')}
 if(type==='pay'){if(!v.proof?.size||v.proof.size>10485760)throw new Error('Selecione um arquivo de até 10 MB.');const proof=await db.upload('club-receipts',user.id,v.proof);await db.rpc('submit_payment',{pay_month:v.month+'-01',proof})}
 if(type==='review'){if(!isAdmin())return;await db.rpc('review_payment',{target:v.member_id,pay_month:v.month+'-01',decision:'rejected',note:v.note})}
 if(dialog.open)dialog.close();notify('Salvo com sucesso.');await render()
}
document.addEventListener('click',ev=>{let target=ev.target.closest('[data-action]');if(target){if(target.dataset.action.startsWith('shelf:')){ev.preventDefault();ev.stopPropagation();action(target.dataset.action).catch(err=>notify(errorMessage(err)));return}if(target.dataset.action==='menu'||(!busy&&/^(tab|month|admin):/.test(target.dataset.action)))action(target.dataset.action).catch(err=>notify(errorMessage(err)));else guard(()=>action(target.dataset.action))}});
document.addEventListener('submit',ev=>{if(ev.target.matches('[data-form]')){ev.preventDefault();guard(()=>submit(ev.target))}});
document.addEventListener('input',ev=>{if(ev.target.id==='member-search'){let q=ev.target.value.toLowerCase();for(const el of document.querySelectorAll('[data-member]'))el.hidden=!el.dataset.member.includes(q)}});
dialog.addEventListener?.('cancel',()=>{eventRequest++});
document.addEventListener('visibilitychange',()=>{if(document.hidden)clearReads()});
if(configured)db.watch((event,session)=>{if(event==='SIGNED_IN'||event==='SIGNED_OUT'||event==='PASSWORD_RECOVERY')clearReads();if(event==='PASSWORD_RECOVERY'){recovery=true;mode='login';setTimeout(auth,0)}else if(event==='SIGNED_IN'&&user&&session?.user?.id!==user.id){location.reload();return}
else if(event==='SIGNED_OUT'){dialog.close();clearMedia();pref=null;activity=[];renderVersion++;user=null;me=null;setTimeout(auth,0)}}).catch(()=>{});
start();
// Named exports allow exercising the same handlers in the offline test runner.
export {start,action,submit};
