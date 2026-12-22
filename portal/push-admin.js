import {config} from './config.js';
export const pushOwner='c76a510a-b07c-4683-9d9c-bf6df9452b2f';
async function call(db,action,params={}){const session=await db.session();if(!session?.access_token)throw Error('Entre novamente no portal.');const r=await fetch(config.url+'/functions/v1/portal-push-admin',{method:'POST',headers:{'Content-Type':'application/json',apikey:config.publishableKey,Authorization:'Bearer '+session.access_token},body:JSON.stringify({action,...params})});const result=await r.json();if(!r.ok)throw Error(result.error||'Não foi possível concluir.');return result}
const fmt=v=>v?new Intl.DateTimeFormat('pt-BR',{timeZone:'America/Sao_Paulo',dateStyle:'short',timeStyle:'short'}).format(new Date(v)):'';
const labels={scheduled:'Agendado',sending:'Enviando',sent:'Concluído',partial:'Enviado parcialmente',failed:'Falha no envio',cancelled:'Cancelado'};
function element(tag,text,css){const el=document.createElement(tag);if(text!=null)el.textContent=text;if(css)el.style.cssText=css;return el}
export async function mountPushAdmin(root,db){
 if(!root||root.dataset.mounted)return;root.dataset.mounted='1';
 root.innerHTML='<style>[data-push-admin] .aura-compose{padding:16px;border:1px solid #e7bd96;border-radius:18px;background:#fff8ed;margin:12px 0}[data-push-admin] .aura-compose input,[data-push-admin] .aura-compose textarea{width:100%;box-sizing:border-box}[data-push-admin] [hidden]{display:none!important}[data-push-admin] .aura-history-row{border-bottom:1px dashed #e4cbaa;padding:11px 0;overflow-wrap:anywhere}[data-push-admin] .aura-history-row:last-child{border:0}[data-push-admin] summary{cursor:pointer;font-weight:700;color:#91502c}[data-push-admin] .aura-preview{background:#fff;border:1px solid #edd6ba;border-radius:16px;padding:13px;margin:12px 0;overflow-wrap:anywhere}[data-push-admin] .aura-preview p{white-space:pre-wrap;margin:5px 0;line-height:1.4}</style><section class="aura-compose"><div class="row spread"><div><strong>🦊 Recadinhos da Aura</strong><p style="margin:4px 0;color:#89695d">Notificações no celular das Alenzetes.</p></div><button type="button" class="btn outline small" data-aura-reload>Atualizar</button></div><p data-aura-count aria-live="polite">Consultando alcance…</p></section><section class="aura-compose"><h3>Nova notificação</h3><form data-aura-form><label>Título<input name="title" maxlength="80" required placeholder="Oi, Alenzete! 🧡"></label><label>Mensagem<textarea name="body" maxlength="300" rows="4" required placeholder="Escreva o recadinho da Aura…"></textarea></label><div class="aura-preview"><div style="display:flex;gap:8px;align-items:center"><img src="./aura-icon-192.png" alt="" width="28" height="28" style="border-radius:7px"><small>Além da Página · agora</small></div><strong data-aura-title>Prévia do título</strong><p data-aura-body>Sua mensagem aparecerá aqui.</p></div><label>Quando enviar?<select name="when"><option value="now">Enviar agora</option><option value="later">Agendar envio</option></select></label><label data-aura-time hidden>Data e hora (Brasília)<input name="scheduled" type="datetime-local"></label><p data-aura-status role="status" style="margin:8px 0;color:#85543a"></p><button class="btn" type="submit" data-aura-submit>Enviar agora</button></form></section><details class="aura-compose" open><summary>Histórico de notificações <span data-aura-history-count></span></summary><div data-aura-history style="margin-top:8px">Carregando…</div></details>';
 const form=root.querySelector('form'),title=form.elements.title,body=form.elements.body,when=form.elements.when,scheduled=form.elements.scheduled,send=root.querySelector('[data-aura-submit]'),status=root.querySelector('[data-aura-status]'),history=root.querySelector('[data-aura-history]'),count=root.querySelector('[data-aura-count]'),reload=root.querySelector('[data-aura-reload]');
 let requestId=crypto.randomUUID(),pending=false;
 function preview(){root.querySelector('[data-aura-title]').textContent=title.value.trim()||'Prévia do título';root.querySelector('[data-aura-body]').textContent=body.value.trim()||'Sua mensagem aparecerá aqui.'}
 title.addEventListener('input',preview);body.addEventListener('input',preview);
 when.addEventListener('change',()=>{const later=when.value==='later';root.querySelector('[data-aura-time]').hidden=!later;scheduled.required=later;send.textContent=later?'Agendar recadinho':'Enviar agora'});
 async function refresh(){
 reload.disabled=true;
 try{
 const data=await call(db,'list');
 count.replaceChildren(element('strong',data.members+' integrante'+(data.members===1?'':'s')+' com notificações ativadas'),element('small',' · '+data.devices+' dispositivo'+(data.devices===1?'':'s')));
 history.replaceChildren();root.querySelector('[data-aura-history-count]').textContent='('+((data.history||[]).length+(data.hydrationCount?1:0))+')';
 for(const job of data.history||[]){
 const row=element('div',null);row.className='aura-history-row';const details=element('details',null),summary=element('summary',job.title+' · '+(labels[job.status]||job.status));details.append(summary,element('p',job.body,'white-space:pre-wrap;margin:8px 0'),element('small','Envio: '+fmt(job.scheduled_at)));
 if(['sent','partial','failed'].includes(job.status))details.append(element('p',job.targeted?job.accepted+' de '+job.targeted+' dispositivos aceitaram o envio; '+job.failed+' falha(s).':'Nenhum dispositivo alcançado.','margin:8px 0;font-size:.9em'));
 if(job.status==='sending')details.append(element('p','Envio em processamento; atualize o histórico para acompanhar.'));
 if(job.status==='scheduled'){const cancel=element('button','Cancelar agendamento');cancel.type='button';cancel.className='btn outline small';cancel.addEventListener('click',async()=>{if(!confirm('Cancelar este recadinho agendado?'))return;cancel.disabled=true;try{await call(db,'cancel',{id:job.id});await refresh()}catch(e){status.textContent=e.message;cancel.disabled=false}});details.append(element('div',null,'height:8px'),cancel)}
 row.append(details);history.append(row);
 }
 if(data.hydrationCount){const row=element('div',null);row.className='aura-history-row';const d=element('details',null);d.append(element('summary','Oi, Alenzete! 🧡 · Primeiro recadinho'),element('p',data.hydrationCount+' integrante(s) com envio registrado em 22/12/2026.'));row.append(d);history.append(row)}
 if(!history.children.length)history.append(element('p','Nenhum recadinho cadastrado.'));
 }catch(e){count.textContent='Não foi possível consultar o alcance.';history.textContent=e.message}
 finally{reload.disabled=false}
 }
 reload.addEventListener('click',refresh);
 form.addEventListener('submit',async ev=>{ev.preventDefault();if(pending)return;
 const later=when.value==='later';let date=null;
 if(later){date=new Date(scheduled.value+'-03:00');if(!Number.isFinite(date.getTime())||date<=new Date()){status.textContent='Escolha uma data e um horário futuros.';return}}
 if(!title.value.trim()||!body.value.trim()){status.textContent='Preencha o título e a mensagem.';return}
 if(!confirm(later?'Agendar este recadinho para '+fmt(date)+'?':'Enviar este recadinho para todas as integrantes com notificações ativadas?'))return;
 pending=true;send.disabled=true;status.textContent=later?'Agendando…':'Cadastrando envio…';
 try{const result=await call(db,'create',{title:title.value,body:body.value,scheduled_at:date?.toISOString()||null,request_id:requestId});if(!result.ok)throw Error('Não foi possível cadastrar.');status.textContent=later?'Recadinho agendado! 🧡':'Recadinho na fila de envio! Atualize o histórico em instantes. 🧡';requestId=crypto.randomUUID();form.reset();when.dispatchEvent(new Event('change'));preview();await refresh()}
 catch(e){status.textContent=e.message+' Confira o histórico antes de repetir.'}
 finally{pending=false;send.disabled=false}
 });
 await refresh();
}
