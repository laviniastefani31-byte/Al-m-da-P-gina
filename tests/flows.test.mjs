import test from 'node:test';
import assert from 'node:assert/strict';
const role=process.env.PREVIEW_ROLE||'admin';
globalThis.location={search:'?preview='+role,hash:'',pathname:'/portal/',origin:'http://localhost'};
globalThis.confirm=()=>true;
const nodes=new Map();
for(const key of ['#app','#dialog','#toast','#content'])nodes.set(key,{innerHTML:'',textContent:'',open:false,classList:{add(){},remove(){}},showModal(){this.open=true},close(){this.open=false}});
globalThis.document={querySelector:k=>nodes.get(k),querySelectorAll:()=>[],addEventListener(){}};
globalThis.FormData=class{constructor(f){this.f=f}*[Symbol.iterator](){yield* Object.entries(this.f.values)}};
const {start,action,submit}=await import('../portal/app.js');
const {db}=await import('../portal/data.js?v=9');
const f=(type,values)=>({dataset:{form:type},values});
const content=()=>nodes.get('#content').innerHTML;
await start();
test('home and role navigation',()=>{assert.match(content(),/Oi, Lavínia/);assert.equal(nodes.get('#app').innerHTML.includes('Administração'),role==='admin')});
test('profile, birthday and wishlist',async()=>{await action('tab:profile');await action('editprofile');assert.match(nodes.get('#dialog').innerHTML,/Editar perfil/);await submit(f('profile',{target:'preview-person',name:'Prévia',bio:'Leitora',genres:'Fantasia',favorites:'',birthday_day:'13',birthday_month:'1'}));assert.match(content(),/Aniversário: 13\/01/);await submit(f('record',{table:'wishlist',id:'',title:'Livro teste',author:'Autora',url:'https://example.com',cover_url:''}));assert.match(content(),/Livro teste/);await action('tab:birthdayfund');await action('joinbirthday');assert.match(content(),/Enviar comprovante/);await submit(f('pay',{month:'2027-01',proof:{size:10,type:'application/pdf'}}));assert.match(content(),/Aguardando confirmação/)});
if(role==='admin')test('admin creates LC, records evaluation, reports, event, category and payment confirmation',async()=>{await action('tab:admin');await action('admin:categories');await submit(f('record',{table:'categories',id:'',title:'Gincana',description:'Categoria de teste'}));assert.match(content(),/Gincana/);await submit(f('record',{table:'readings',id:'',title:'LC teste',author:'Autora',publisher:'Editora',category_id:'',synopsis:'Sinopse',cover_url:'',start_date:'2026-12-19',end_date:'',meeting_at:''}));const [reading]=await db.list('readings');await action('tab:readings');await submit(f('complete',{reading_id:reading.id,liked:'Narrativa',opinion:'Gostei',rating:'5'}));assert.match(content(),/Concluída/);await action('report:'+reading.id);assert.match(nodes.get('#dialog').innerHTML,/Narrativa/);await action('tab:calendar');await submit(f('record',{table:'events',id:'',title:'Encontro teste',cover_file:{type:'image/jpeg',size:987},prize:'Caneca',description:'',category_id:'',starts_at:'2026-12-20T20:00',ends_at:'',location:''}));assert.match(content(),/Encontro teste/);assert.match(content(),/Prêmio: Caneca/);assert.match(content(),/data-cover=/);const [payment]=await db.list('birthday_payments');await action('tab:admin');await action('admin:payments');await action('review:preview-person:'+payment.month.slice(0,7)+':confirmed');assert.match(content(),/Confirmado/)});
else test('member restriction in UI',async()=>{await action('tab:admin');assert.doesNotMatch(nodes.get('#app').innerHTML,/Painel administrativo/);await assert.rejects(action('edit:readings:'),/Acesso restrito/);await action('tab:calendar');assert.doesNotMatch(content(),/Novo evento/)});
test('sem mural, inscrição e privacidade',async()=>{
 await action('tab:home');assert.doesNotMatch(nodes.get('#app').innerHTML,/Mural|tab:wall/);
 await action('rsvp:demo:join');assert.equal((await db.list('registrations')).length,1);
 await action('rsvp:demo:leave');assert.equal((await db.list('registrations')).length,0);
 await action('tab:birthdayfund');assert.match(content(),/2027/);assert.doesNotMatch(content(),/2026/);assert.match(content(),/Envios do mês/);
 if(role==='admin'){await action('tab:admin');await action('admin:attendance');assert.match(content(),/Regular/)}
});
test('início em uma chamada, sem recarregar histórico em outras abas',async()=>{
 const list=db.list,rpc=db.rpc,seen=[];
 try{
  db.list=(t,...args)=>{seen.push(t);return list.call(db,t,...args)};
  db.rpc=(t,...args)=>{seen.push(t);return rpc.call(db,t,...args)};
  await action('tab:home');assert.deepEqual(seen,['portal_home']);assert.match(content(),/Avisos do clube/);
  seen.length=0;await action('tab:calendar');assert.deepEqual(seen,['events','readings','profiles']);
 }finally{db.list=list;db.rpc=rpc}
});
test('foto atual opcional e carregamento em lote',async()=>{
 const {photoInput,hydrateMedia,clearMedia}=await import('../portal/media.js?v=9');
 const html=photoInput({avatar_path:'a/1.jpg'},true);
 assert.match(html,/Foto atual/);assert.doesNotMatch(html,/required/);assert.match(photoInput({},true),/required/);
 const q=document.querySelectorAll,sign=db.signBatch;let calls=0;
 try{
  document.querySelectorAll=selector=>selector==='[data-avatar]'?['a','a','b'].map(avatar=>({dataset:{avatar},isConnected:false})):[];
  db.signBatch=async(bucket,paths)=>{calls++;assert.deepEqual(paths,['a','b']);return paths.map(path=>({path,signedUrl:'https://example.org/'+path}))};
  await hydrateMedia();await hydrateMedia();assert.equal(calls,1);
  clearMedia();await hydrateMedia();assert.equal(calls,2);
 }finally{document.querySelectorAll=q;db.signBatch=sign;clearMedia()}
});
if(role==='admin')test('galeria de capas, edição e controles de evento',async()=>{
 for(const table of ['readings','events']){
  await action('edit:'+table+':');const html=nodes.get('#dialog').innerHTML;
  assert.match(html,/name="cover_file" type="file"/);assert.doesNotMatch(html,/Link da capa|link HTTPS/);
 }
 const [ev]=await db.list('events');
 const update={table:'events',id:ev.id,title:'Novo horário',prize:'Livro',description:'Detalhes',category_id:'',starts_at:'2030-01-01T15:00',ends_at:'',location:''};
 await submit(f('record',update));const [saved]=await db.list('events');assert.equal(saved.cover_url,ev.cover_url);
 await action('eventview:'+ev.id);assert.match(nodes.get('#dialog').innerHTML,/Prêmio: Livro/);
 assert.match(nodes.get('#dialog').innerHTML,/Inscrever-me/);
 await action('rsvp:'+ev.id+':join');await action('eventview:'+ev.id);
 assert.match(nodes.get('#dialog').innerHTML,/Cancelar inscrição/);assert.match(nodes.get('#dialog').innerHTML,/Inscritas \(1\)/);
});
test('Amazon separada da lista local, validação e remoção',async()=>{
 await action('tab:profile');
 assert.match(content(),/Minha wishlist/);assert.match(content(),/Adicionar link/);
 await action('amazon');assert.match(nodes.get('#dialog').innerHTML,/name="amazon_url"/);
 await assert.rejects(submit(f('amazon',{amazon_url:'https://amazon.com.br.example.org/ls/a'})),/válido/);
 await submit(f('amazon',{amazon_url:'www.amazon.com.br/hz/wishlist/ls/TEST'}));
 assert.match(content(),/Abrir na Amazon/);assert.match(content(),/Livro teste/);
 await action('member:preview-person');
 assert.match(nodes.get('#dialog').innerHTML,/https:\/\/www.amazon.com.br\/hz\/wishlist\/ls\/TEST/);
 assert.doesNotMatch(nodes.get('#dialog').innerHTML,/Editar link/);
 await submit(f('amazon',{amazon_url:''}));assert.doesNotMatch(content(),/Abrir na Amazon/);
});
test('inscritas por evento, incluindo a própria ADM, sem expor nomes na visão de integrante',async()=>{
 const id='check-event',dlg=nodes.get('#dialog');
 await db.add('events',{id,title:'Amigo secreto',starts_at:'2032-12-18T20:00:00Z'});
 await db.add('profiles',{id:'second',name:'Bia <Teste>',role:'member',access:'active'});
 await db.add('registrations',{event_id:id,member_id:'second'});
 if(role==='admin'){
  await action('tab:admin');await action('admin:events');assert.match(content(),/data-action="eventview:check-event">Amigo secreto/);
 }
 await action('eventview:'+id);await action('rsvp:'+id+':join');
 assert.match(dlg.innerHTML,/Você está inscrita/);
 if(role==='admin'){
  assert.match(dlg.innerHTML,/Inscritas \(2\)/);assert.match(dlg.innerHTML,/Bia &lt;Teste&gt;/);
  assert.match(dlg.innerHTML,/Atualizar lista/);
 }else assert.doesNotMatch(dlg.innerHTML,/Inscritas|Bia/);
 await action('rsvp:'+id+':leave');
 assert.doesNotMatch(dlg.innerHTML,/Você está inscrita/);
 if(role==='admin')assert.match(dlg.innerHTML,/Inscritas \(1\)/);
 await db.remove('registrations',{event_id:id,member_id:'second'});
 await action('eventview:'+id);
 if(role==='admin')assert.match(dlg.innerHTML,/Nenhuma inscrição/);
});
test('cache agrupa leituras e respeita expiração, isolamento e erros',async()=>{
 const {readCache}=await import('../portal/data.js?v=9');
 let clock=0,n=0;
 const cache=readCache(30,()=>clock);
 const run=()=>cache.read('same',async()=>[{n:++n}]);
 const [a,b]=await Promise.all([run(),run()]);
 a[0].n=777;assert.equal(b[0].n,1);assert.equal((await run())[0].n,1);
 clock=31;assert.equal((await run())[0].n,2);
 cache.clear();assert.equal((await run())[0].n,3);
 await assert.rejects(cache.read('broken',async()=>{throw Error('offline')}));
 assert.equal(await cache.read('broken',async()=>123),123);
});
if(role==='admin')test('LC concluída soma as páginas da edição cadastrada',async()=>{
 const [book]=await db.list('readings');
 await action('edit:readings:'+book.id);
 assert.match(nodes.get('#dialog').innerHTML,/name="pages"/);
 const record={...book,table:'readings',pages:'213'};
 await submit(f('record',record));await action('tab:profile');
 assert.match(content(),/213 páginas/);
 await assert.rejects(submit(f('record',{...record,pages:'-1'})),/páginas válido/);
});


