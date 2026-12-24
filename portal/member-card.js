// Personal membership card. All member data comes from the signed-in profile.
const W=1600,H=1000;
const color={ink:'#61382b',muted:'#89665b',gold:'#d8b67d',cream:'#fff9ed',peach:'#fbe2c4',pink:'#f3b0a3',yellow:'#f5df8a',orange:'#d7773a'};
const asset=name=>new URL(name,import.meta.url).href;
function img(src){return new Promise((resolve,reject)=>{const i=new Image();i.onload=()=>resolve(i);i.onerror=()=>reject(new Error('Não foi possível carregar a imagem da carteirinha. Tente novamente.'));i.src=src})}
function round(c,x,y,w,h,r,fill,stroke,line=4){
 c.beginPath();c.roundRect(x,y,w,h,r);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=line;c.stroke()}
}
function cover(c,i,x,y,w,h,r){c.save();c.beginPath();c.roundRect(x,y,w,h,r);c.clip();const s=Math.max(w/i.naturalWidth,h/i.naturalHeight);const dw=i.naturalWidth*s,dh=i.naturalHeight*s;c.drawImage(i,x+(w-dw)/2,y+(h-dh)/2,dw,dh);c.restore()}
function contain(c,i,x,y,w,h){const s=Math.min(w/i.naturalWidth,h/i.naturalHeight);const dw=i.naturalWidth*s,dh=i.naturalHeight*s;c.drawImage(i,x+(w-dw)/2,y+(h-dh)/2,dw,dh)}
function type(c,t,x,y,{size=42,weight=600,face='Fredoka',fill=color.ink,align='left',max=Infinity,min=25}={}){
 c.textAlign=align;c.textBaseline='middle';c.fillStyle=fill;
 do{c.font=weight+' '+size+'px "'+face+'", system-ui, sans-serif';if(c.measureText(t).width<=max||size<=min)break;size-=2}while(true);
 c.fillText(t,x,y,Number.isFinite(max)?max:undefined);
}
function sparkle(c,x,y,r,fill=color.orange){c.save();c.translate(x,y);c.beginPath();c.moveTo(0,-r);c.quadraticCurveTo(r*.15,-r*.15,r,0);c.quadraticCurveTo(r*.15,r*.15,0,r);c.quadraticCurveTo(-r*.15,r*.15,-r,0);c.quadraticCurveTo(-r*.15,-r*.15,0,-r);c.fillStyle=fill;c.fill();c.restore()}
function tape(c,x,y,w,h,angle,fill){c.save();c.translate(x,y);c.rotate(angle);c.fillStyle=fill;c.globalAlpha=.88;c.fillRect(-w/2,-h/2,w,h);c.restore()}
function adminLabel(c){round(c,1310,325,180,70,35,'#f8d9d1','#e5a99d',3);type(c,'ADM',1400,361,{size:42,align:'center',weight:600})}
export function membershipNumber(p){const n=String(p?.card_no??'').trim();return /^\d+$/.test(n)&&Number(n)>0?n.padStart(4,'0'):null}
// The public ADM title controls the badge on the card; panel permissions stay role-based.\nexport function membershipAdmin(p){return p?.access==='active'&&(p?.role==='admin'||p?.display_title==='ADM')}
export async function renderMembershipCard(p,photoUrl){
 const number=membershipNumber(p);if(!number)throw new Error('Sua carteirinha ainda não possui número. Fale com a ADM do clube.');
 if(!p?.name||p.access!=='active')throw new Error('Carteirinha indisponível.');
 const month=String(p.club_since||'').slice(0,7);
 if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(month))throw new Error('Preencha sua data de entrada no clube no perfil.');
 // Existing club artwork, not a replacement mascot.
 const [logo,aura,photo]=await Promise.all([img(asset('aura_selo_oficial.webp')),img(asset('aura_mascote.webp')),photoUrl?img(photoUrl):Promise.resolve(null),document.fonts?.load('600 58px Fredoka').catch(()=>{}),document.fonts?.load('500 40px "Plus Jakarta Sans"').catch(()=>{})]);
 const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;const c=canvas.getContext('2d');
 c.fillStyle='#fbf4e6';c.fillRect(0,0,W,H);
 c.save();c.beginPath();c.roundRect(18,18,W-36,H-36,65);c.clip();c.fillStyle='#fffaf0';c.fillRect(18,18,W-36,H-36);
 for(let y=42;y<H;y+=38)for(let x=42;x<W;x+=38){c.beginPath();c.arc(x,y,3.2,0,2*Math.PI);c.fillStyle='#e9d6b5';c.fill()}
 c.restore();round(c,18,18,W-36,H-36,65,null,color.gold,7);
 contain(c,logo,450,36,136,136);c.strokeStyle=color.ink;c.lineWidth=4;c.beginPath();c.moveTo(604,70);c.lineTo(604,137);c.stroke();
 type(c,'Além da Página',630,104,{size:69,weight:600,max:800});
 round(c,51,182,1498,770,54,'#fff9eddd',color.gold,4);
 tape(c,250,182,280,48,-.085,color.pink);
 round(c,450,215,700,86,43,color.peach);type(c,'Carteirinha de integrante',800,259,{size:53,weight:600,align:'center',max:670});sparkle(c,410,259,21);sparkle(c,1190,259,21);
 round(c,100,361,390,508,42,'#fbe6c8',color.gold,4);
 if(photo){cover(c,photo,117,378,356,474,30)}
 else{round(c,117,378,356,474,30,'#f9d9d4');type(c,'Sua foto',295,610,{size:49,align:'center'})}
 c.save();c.setLineDash([13,11]);round(c,117,378,356,474,30,null,'#dc9c90',3);c.restore();
 tape(c,290,362,164,44,-.105,color.yellow);
 c.strokeStyle='#e7c99e';c.lineWidth=3;c.beginPath();c.moveTo(528,355);c.lineTo(528,872);c.stroke();
 const name=String(p.name).trim();
 // Name is sized to fit; never truncate or substitute an invented number.
 type(c,name,565,405,{size:67,weight:600,max:membershipAdmin(p)?720:900,min:30});
 c.save();c.setLineDash([17,12]);c.strokeStyle='#e4bb83';c.lineWidth=4;c.beginPath();c.moveTo(565,459);c.lineTo(1490,459);c.stroke();c.restore();
 const date=new Intl.DateTimeFormat('pt-BR',{month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(month+'-01T12:00:00Z'));
 type(c,'Integrante desde:',565,545,{size:42,face:'Plus Jakarta Sans',weight:600,fill:color.muted});
 type(c,date,565,607,{size:48,weight:500,max:600});
 round(c,565,695,350,108,54,color.peach,'#efc991',4);
 type(c,'Nº '+number,740,751,{size:60,align:'center',max:320});sparkle(c,945,749,18);
 c.save();c.beginPath();c.roundRect(51,182,1498,770,54);c.clip();
 contain(c,aura,1015,581,510,400);
 sparkle(c,1011,635,26);sparkle(c,1475,636,19);
 c.restore();c.save();c.beginPath();c.rect(0,500,W,H-500);c.clip();round(c,51,182,1498,770,54,null,color.gold,4);c.restore();
 if(membershipAdmin(p))adminLabel(c);
 return canvas.toDataURL('image/png');
}
