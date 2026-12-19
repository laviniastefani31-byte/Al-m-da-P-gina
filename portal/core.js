export const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const safeUrl = value => {try {const u=new URL(value); return ['https:','http:'].includes(u.protocol)?u.href:''} catch{return ''}};
export const today = () => new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
export const monthNow = () => today().slice(0,7);
export const brDate = (value) => value ? (String(value).length===10 ? value.split('-').reverse().join('/') : new Date(value).toLocaleString('pt-BR',{timeZone:'America/Sao_Paulo',dateStyle:'short',timeStyle:'short'})) : '—';
export const monthLabel = m => new Date(m+'-15T12:00:00Z').toLocaleDateString('pt-BR',{month:'long',year:'numeric',timeZone:'America/Sao_Paulo'});
export const eventDay = s => new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(s));
export const money = n => Number(n).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
export const monthsBetween = (start,end) => {const result=[]; if(!start||!end)return result; let d=new Date(start.slice(0,7)+'-01T12:00:00Z');while(d.toISOString().slice(0,7)<=end&&result.length<1200){result.push(d.toISOString().slice(0,7));d.setUTCMonth(d.getUTCMonth()+1)}return result};
export const dueDate=month=>month+'-15';
export function paymentState(payment,due,now=today()){return payment?.status || (due && due<now?'overdue':'unpaid')}
export function csv(rows){return rows.map(row=>row.map(v=>{let s=String(v??'');if(/^[\s]*[=+@-]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"'}).join(';')).join('\r\n')}
export function validateBirth(month,day){if(!month&&!day)return true;if(!month||!day)return false;const d=new Date(Date.UTC(2000,Number(month)-1,Number(day)));return d.getUTCMonth()===Number(month)-1&&d.getUTCDate()===Number(day)}
export function dateTimeInput(iso){if(!iso)return '';return new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date(iso)).replace(' ','T')}
export const toIso = s => s ? new Date(s+'-03:00').toISOString():null;
export function attendance(person,books,records,now=today()){
 const eligible=books.filter(x=>x.end_date&&x.end_date<now&&x.end_date>=(person.club_since||person.joined_at||'').slice(0,10)).sort((a,b)=>b.end_date.localeCompare(a.end_date)||b.id.localeCompare(a.id)).slice(0,4);
 const marks=eligible.map(x=>records.some(c=>c.member_id===person.id&&c.reading_id===x.id));
 const missed=marks.includes(true)?marks.indexOf(true):marks.length;
 return {marks,level:missed===4?'🔴 Revisar saída':missed===3?'🟠 Em alerta':'🟢 Regular'};
}
