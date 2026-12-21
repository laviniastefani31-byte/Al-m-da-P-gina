import {db,preview} from './data.js?v=9';
import {esc,safeUrl} from './core.js?v=9';

const MEDIA_CACHE_KEY='portal-media-signed-v1';
const cache=new Map();
try{
 const saved=JSON.parse(sessionStorage.getItem(MEDIA_CACHE_KEY)||'{}');
 for(const [key,item] of Object.entries(saved))
  if(item?.url&&item.until>Date.now())cache.set(key,item);
}catch{}
function persistCache(){
 try{
  const saved={};
  for(const [key,item] of cache)
   if(item?.url&&item.until>Date.now())saved[key]=item;
  sessionStorage.setItem(MEDIA_CACHE_KEY,JSON.stringify(saved));
 }catch{}
}
let generation=0;
export function clearMedia(){
 generation++;
 cache.clear();
 try{sessionStorage.removeItem(MEDIA_CACHE_KEY)}catch{}
}
export function cover(value,alt='Capa do livro'){
 if(!value)return '';
 const url=safeUrl(value);
 if(!url&&!value.startsWith('storage:'))return '';
 const source=url?'src="'+esc(url)+'"':'data-cover="'+esc(value.slice(8))+'"';
 return '<img '+source+' alt="'+esc(alt)+'" loading="lazy" decoding="async" referrerpolicy="no-referrer">';
}
export function photoInput(profile,required=false){
 const field='<label>'+(profile.avatar_path?'Escolher outra foto':'Foto de perfil')+
  '<input type="file" name="avatar" accept="image/jpeg,image/png,image/webp" '+(required&&!profile.avatar_path?'required':'')+'></label>';
 if(!profile.avatar_path)return field;
 return '<div class="person"><span class="avatar" data-avatar="'+esc(profile.avatar_path)+'">🦊</span><strong>Foto atual</strong></div><details><summary>Trocar foto (opcional)</summary>'+field+'</details>';
}
export async function hydrateMedia(){
 const current=generation;
 async function hydrate(attr,bucket){
  const elements=[...document.querySelectorAll('[data-'+attr+']')].filter(el=>{const r=el.getBoundingClientRect();return r.width>0&&r.height>0&&r.bottom>=-400&&r.top<=window.innerHeight+400});
  const paths=[...new Set(elements.map(el=>el.dataset[attr]).filter(Boolean))];
  const missing=paths.filter(path=>!(cache.get(bucket+path)?.until>Date.now()));
  for(let i=0;i<missing.length;i+=80){
   const batch=missing.slice(i,i+80);
   try{
    const rows=await db.signBatch(bucket,batch);
    if(current!==generation)return;
    for(const row of rows)if(row?.signedUrl&&row.path)
     cache.set(bucket+row.path,{url:row.signedUrl,until:Date.now()+480000});
     persistCache();
   }catch{ /* Keep initials visible if storage is temporarily unavailable. */ }
  }
  for(const el of elements){
   const item=cache.get(bucket+el.dataset[attr]);
   if(!el.isConnected||!item||item.until<=Date.now())continue;
   if(attr==='avatar'){
    const img=document.createElement('img');
    img.alt='Foto de perfil';img.className=el.className;
    img.loading='eager';img.decoding='async';
    img.onerror=()=>img.replaceWith(el);
    img.src=item.url;el.replaceWith(img);
   }else{el.src=item.url;el.removeAttribute('data-cover')}
  }
 }
 await Promise.all([hydrate('avatar','club-avatars'),hydrate('cover','club-covers')]);
}
let scheduled=false;
if(typeof window!=='undefined'){
 const refresh=()=>{if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;hydrateMedia().catch(()=>{})})};
 window.addEventListener('scroll',refresh,{passive:true,capture:true});
 window.addEventListener('resize',refresh,{passive:true});
 document.addEventListener('toggle',refresh,true);
}
export async function prepareImage(file,avatar=false){
 if(!['image/jpeg','image/png','image/webp'].includes(file.type))throw new Error('Escolha uma foto JPG, PNG ou WebP.');
 if(file.size>20*1024*1024)throw new Error('Escolha uma foto de até 20 MB.');
 if(preview&&typeof document.createElement!=='function')return file;
 const image=new Image(),url=URL.createObjectURL(file);
 try{
  image.src=url;
  await image.decode();
  const scale=Math.min(1,(avatar?256:960)/Math.max(image.naturalWidth,image.naturalHeight));
  const canvas=document.createElement('canvas');
  canvas.width=Math.max(1,Math.round(image.naturalWidth*scale));
  canvas.height=Math.max(1,Math.round(image.naturalHeight*scale));
  const ctx=canvas.getContext('2d');
  ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.drawImage(image,0,0,canvas.width,canvas.height);
  const result=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',avatar ? .72 : .78));
  if(!result||result.size>2097152)throw new Error();
  return result;
 }catch{throw new Error('Não foi possível preparar a foto. Tente uma imagem menor em JPG.')}
 finally{URL.revokeObjectURL(url)}
}
