import {config} from './config.js';
import {monthNow,dueDate,eventDay} from './core.js?v=9';
export const preview = (!config.url || typeof window==='undefined' || ['localhost','127.0.0.1'].includes(location.hostname)) && ['admin','member'].includes(new URLSearchParams(location.search).get('preview'));
export const configured = !!(config.url && config.publishableKey);
const tables=['portal_secret_hunts','preferences','registrations','applications','profiles','wishlist','personal_books','categories','readings','completions','events','notices','badges','member_badges','memories','birthday_members','birthday_payments','birthday_gifts','club_holidays','bingo_games','bingo_cards','bingo_orders','book_requests','profile_private_details'];
const data=Object.fromEntries(tables.map(t=>[t,[]]));
const id='preview-person';
let client,initializing;
const localFiles=new Map();
if(preview){data.portal_secret_hunts=[{id:'preview-hunt',title:'O Pequeno Príncipe',emoji:'📖',message:'A Lavi ama O Pequeno Príncipe e deixou este livrinho aqui especialmente para você! Parabéns, você encontrou o mimo secreto e ganhou o livro! 🦊📚✨',placement:'profile',target_member_id:id,active:true,winner_id:null}];data.profiles=[{id,name:'Lavínia • Prévia',role:new URLSearchParams(location.search).get('preview')==='admin'?'admin':'member',access:'active',bio:'',genres:'',favorites:'',joined_at:new Date().toISOString()}]}
async function api(){
 if(client)return client;
 if(!initializing)initializing=import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/+esm')
   .then(({createClient})=>client=createClient(config.url,config.publishableKey,{auth:{detectSessionInUrl:true,persistSession:true,autoRefreshToken:true}}))
   .finally(()=>{initializing=null});
 return initializing;
}
const unwrap = ({data,error})=>{if(error)throw new Error(error.message);return data};
const filter=(rows,criteria={})=> rows.filter(row=>Object.entries(criteria).every(([k,v])=>row[k]===v));
function query(q,criteria={}){for(const [k,v] of Object.entries(criteria))q=q.eq(k,v);return q}
export const db={
 async session(){if(preview)return {user:{id,email:'prévia'}};return unwrap(await (await api()).auth.getSession()).session},
 async watch(fn){if(!preview)return (await api()).auth.onAuthStateChange(fn)},
 async login(email,password){return unwrap(await (await api()).auth.signInWithPassword({email,password}))},
 async signup(email,password,name){return unwrap(await (await api()).auth.signUp({email,password,options:{data:{name},emailRedirectTo:location.origin+location.pathname}}))},
 async reset(email){return unwrap(await (await api()).auth.resetPasswordForEmail(email,{redirectTo:location.origin+location.pathname}))},
 async password(password){return unwrap(await (await api()).auth.updateUser({password}))},
 async logout(){if(preview){location.href=location.pathname;return}return unwrap(await (await api()).auth.signOut())},
 async list(table,criteria={},fields="*"){if(preview)return structuredClone(filter(data[table],criteria));return unwrap(await query((await api()).from(table).select(fields),criteria))},
 async add(table,values){if(preview){let row={id:crypto.randomUUID(),...values};data[table].push(row);return row}return unwrap(await (await api()).from(table).insert(values))},
 async edit(table,criteria,values){if(preview){filter(data[table],criteria).forEach(r=>Object.assign(r,values));return}return unwrap(await query((await api()).from(table).update(values),criteria))},
 async remove(table,criteria){if(preview){data[table]=data[table].filter(r=>!filter([r],criteria).length);return}return unwrap(await query((await api()).from(table).delete(),criteria))},
 async upsert(table,values,keys){if(preview){const row=filter(data[table],Object.fromEntries(keys.split(',').map(k=>[k,values[k]])))[0];if(row)Object.assign(row,values);else data[table].push(values);return}return unwrap(await (await api()).from(table).upsert(values,{onConflict:keys}))},
 async rpc(name,args={}){if(!preview)return unwrap(await (await api()).rpc(name,args));if(name==='portal_start')return {profile:structuredClone(data.profiles[0]),preferences:structuredClone(data.preferences.find(p=>p.member_id===id)),home:await this.rpc('portal_home')};
 if(name==='portal_profile'){
  const uid=args.person_key,own=r=>r.member_id===uid;
  return {profile:data.profiles.find(p=>p.id===uid),wishes:data.wishlist.filter(own),shelf:data.personal_books.filter(own),
   badges:data.badges.filter(a=>data.member_badges.some(b=>own(b)&&b.badge_id===a.id)),
   books:data.readings.filter(r=>data.completions.some(c=>own(c)&&c.reading_id===r.id))};
 }
 if(name==='portal_event'){
  const rows=data.registrations.filter(r=>r.event_id===args.event_key);
  return {event:data.events.find(x=>x.id===args.event_key),mine:rows.some(r=>r.member_id===id),
   names:data.profiles[0].role==='admin'?rows.map(r=>data.profiles.find(p=>p.id===r.member_id)?.name||'Integrante'):null};
 }
 if(name==='portal_secret_treat'){const h=data.portal_secret_hunts.find(x=>x.active&&x.placement===(args.p_placement||'home')&&(args.p_target_member_id==null||x.target_member_id===args.p_target_member_id));return h?[{id:h.id,title:h.title,emoji:h.emoji,message:h.message,claimed:!!h.winner_id}]:[]}
 if(name==='claim_secret_treat'){const h=data.portal_secret_hunts.find(x=>x.id===args.p_hunt_id);if(!h||!h.active)return [{status:'unavailable',winner_name:null,message:null}];if(!h.winner_id){h.winner_id=id;return [{status:'claimed',winner_name:data.profiles[0]?.name||null,message:h.message}]}return [{status:h.winner_id===id?'already_claimed':'taken',winner_name:data.profiles.find(p=>p.id===h.winner_id)?.name||null,message:h.message}]}
 if(name==='portal_secret_hunts_report')return data.portal_secret_hunts.map(h=>({id:h.id,title:h.title,emoji:h.emoji,placement:h.placement,active:h.active,winner_name:data.profiles.find(p=>p.id===h.winner_id)?.name||null,winner_at:h.winner_at||null}));
 if(name==='portal_home')return {
 readings:data.readings.length,completed:data.completions.filter(x=>x.member_id===id).length,
 badges:data.member_badges.filter(x=>x.member_id===id).length,notices:[...data.notices],
 events:data.events.filter(x=>eventDay(x.starts_at).startsWith(monthNow())&&Date.parse(x.ends_at||x.starts_at)>=Date.now()).sort((a,b)=>Date.parse(a.starts_at)-Date.parse(b.starts_at)),
 people:data.profiles.filter(x=>x.access==='active')
 };if(name==='club_activity')return data.completions.map(x=>({...x,reader:x.member_id}));if(name==='shipments')return [];if(name==='join_birthdays'){if(!data.birthday_members.length)data.birthday_members.push({member_id:id,joined_month:'2027-01-01',active:true});return}if(name==='birthday_calendar')return data.birthday_members.map(b=>data.profiles.find(p=>p.id===b.member_id)).filter(p=>p?.birthday_day).map(p=>({...p,member_id:p.id}));if(name==='birthday_due')return dueDate(args.month_start.slice(0,7),data.club_holidays.map(x=>x.day));if(name==='submit_payment')return this.upsert('birthday_payments',{member_id:id,month:args.pay_month,amount:10,status:'submitted',receipt_path:args.proof},'member_id,month');if(name==='set_member_access')return this.edit('profiles',{id:args.target},{access:args.new_access});if(name==='review_payment')return this.edit('birthday_payments',{member_id:args.target,month:args.pay_month},{status:args.decision,admin_note:args.note});if(name==='set_birthday_access')return this.edit('birthday_members',{member_id:args.target},{active:args.enabled,ended_month:args.enabled?null:monthNow()+'-01'});},
 async upload(bucket,uid,file){if(preview){const path=uid+'/'+crypto.randomUUID();if(file instanceof Blob)localFiles.set(path,URL.createObjectURL(file));return path}const suffix=({ 'image/jpeg':'jpg','image/png':'png','image/webp':'webp','application/pdf':'pdf'})[file.type];if(!suffix)throw new Error('Formato inválido.');const path=uid+'/'+crypto.randomUUID()+'.'+suffix;unwrap(await (await api()).storage.from(bucket).upload(path,file,{contentType:file.type,upsert:false}));return path},
 async signBatch(bucket,paths){
   if(preview)return paths.map(path=>({path,signedUrl:localFiles.get(path)}));
   return unwrap(await (await api()).storage.from(bucket).createSignedUrls(paths,600));
 },
 async download(bucket,path){if(preview)throw new Error('Comprovantes não são armazenados na prévia.');return unwrap(await (await api()).storage.from(bucket).download(path))}
};
// Scope reads to one login and never persist member data on disk.
export function readCache(ttl=30000,now=Date.now){
 const entries=new Map();
 function clear(){entries.clear()}
 async function read(key,load){
  const existing=entries.get(key);
  if(existing && existing.until>now())return structuredClone(await existing.promise);
  for(const [k,item] of entries)if(item.until<=now())entries.delete(k);
  if(entries.size>=40)entries.delete(entries.keys().next().value);
  const item={until:now()+ttl,promise:Promise.resolve().then(load)};
  entries.set(key,item);
  try{return structuredClone(await item.promise)}
  catch(error){if(entries.get(key)===item)entries.delete(key);throw error}
 }
 function seed(key,data){entries.set(key,{promise:Promise.resolve(data),until:now()+ttl})}
 return {clear,read,seed};
}
const recent=readCache();
export const clearReads=recent.clear;
db.seedHome=data=>recent.seed(JSON.stringify(['portal_home',{}]),data);
const publicLists=new Set(['readings','events','badges','member_badges','categories','birthday_comments']);
const baseList=db.list.bind(db),baseRPC=db.rpc.bind(db);
db.list=(table,criteria={},fields='*')=>{
 const load=()=>baseList(table,criteria,fields);
 const shared=publicLists.has(table)||(table==='profiles'&&fields!=='*'&&!Object.keys(criteria).length);
 return shared&&!Object.keys(criteria).length?recent.read(JSON.stringify([table,fields]),load):load();
};
db.rpc=(name,args={})=>{
 const load=()=>baseRPC(name,args);
 if(['portal_home','club_activity','portal_profile','portal_rankings'].includes(name))
  return recent.read(JSON.stringify([name,args]),load);
 if(['portal_start','portal_event','shipments','birthday_calendar','birthday_due'].includes(name))return load();
 return load().finally(clearReads);
};
for(const op of ['edit','upsert','add','remove','logout','login','password','signup']){
 const run=db[op].bind(db);
 db[op]=(...args)=>run(...args).finally(clearReads);
}

