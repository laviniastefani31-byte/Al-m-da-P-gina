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
const {db}=await import('../portal/data.js?v=7');
const f=(type,values)=>({dataset:{form:type},values});
const content=()=>nodes.get('#content').innerHTML;
await start();
test('home and role navigation',()=>{assert.match(content(),/Oi, Lavínia/);assert.equal(nodes.get('#app').innerHTML.includes('Administração'),role==='admin')});
test('profile, birthday and wishlist',async()=>{await action('tab:profile');await action('editprofile');assert.match(nodes.get('#dialog').innerHTML,/Editar perfil/);await submit(f('profile',{target:'preview-person',name:'Prévia',bio:'Leitora',genres:'Fantasia',favorites:'',birthday_day:'13',birthday_month:'1'}));assert.match(content(),/Aniversário: 13\/01/);await submit(f('record',{table:'wishlist',id:'',title:'Livro teste',author:'Autora',url:'https://example.com',cover_url:''}));assert.match(content(),/Livro teste/);await action('tab:birthdayfund');await action('joinbirthday');assert.match(content(),/Enviar comprovante/);await submit(f('pay',{month:'2027-01',proof:{size:10,type:'application/pdf'}}));assert.match(content(),/Aguardando confirmação/)});
if(role==='admin')test('admin creates LC, records evaluation, reports, event, category and payment confirmation',async()=>{await action('tab:admin');await action('admin:categories');await submit(f('record',{table:'categories',id:'',title:'Gincana',description:'Categoria de teste'}));assert.match(content(),/Gincana/);await submit(f('record',{table:'readings',id:'',title:'LC teste',author:'Autora',publisher:'Editora',category_id:'',synopsis:'Sinopse',cover_url:'',start_date:'2026-12-19',end_date:'',meeting_at:''}));const [reading]=await db.list('readings');await action('tab:readings');await submit(f('complete',{reading_id:reading.id,liked:'Narrativa',opinion:'Gostei',rating:'5'}));assert.match(content(),/Concluída/);await action('report:'+reading.id);assert.match(nodes.get('#dialog').innerHTML,/Narrativa/);await action('tab:calendar');await submit(f('record',{table:'events',id:'',title:'Encontro teste',art:'https://example.org/capa.png',prize:'Caneca',description:'',category_id:'',starts_at:'2026-12-20T20:00',ends_at:'',location:''}));assert.match(content(),/Encontro teste/);assert.match(content(),/Prêmio: Caneca/);assert.ok(content().includes('https://example.org/capa.png'));const [payment]=await db.list('birthday_payments');await action('tab:admin');await action('admin:payments');await action('review:preview-person:'+payment.month.slice(0,7)+':confirmed');assert.match(content(),/Confirmado/)});
else test('member restriction in UI',async()=>{await action('tab:admin');assert.doesNotMatch(nodes.get('#app').innerHTML,/Painel administrativo/);await assert.rejects(action('edit:readings:'),/Acesso restrito/);await action('tab:calendar');assert.doesNotMatch(content(),/Novo evento/)});
test('mural, inscrição e privacidade',async()=>{
 await action('tab:wall');assert.match(content(),/Mural de LCs/);
 await action('rsvp:demo:join');assert.equal((await db.list('registrations')).length,1);
 await action('rsvp:demo:leave');assert.equal((await db.list('registrations')).length,0);
 await action('tab:birthdayfund');assert.match(content(),/2027/);assert.doesNotMatch(content(),/2026/);
 if(role==='admin'){await action('tab:admin');await action('admin:attendance');assert.match(content(),/Regular/)}
});
