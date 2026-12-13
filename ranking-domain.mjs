export const LIGAS=['Mortal','Ascendido','Trascendido','Guardián','Ángel Guardián','Serafín'];
export const INFERNALES=['Mortal','Ascendido','Trascendido','Arcángel','Archidemonio','Demonio Infernal'];
export const DIVISIONES=['IV','III','II','I'];
export const FACCIONES=['alfa','beta','gamma','delta','omega','sigma'];
export function player(uid,d){
 if(!d||typeof d.nick!=='string'||d.nick.length<2||d.nick.length>20||!FACCIONES.includes(d.faction))return null;
 for(const k of ['liga','division','ladder','puntos','victorias','derrotas'])if(!Number.isSafeInteger(d[k])||d[k]<0)return null;
 if(d.liga>5||d.division>3||d.ladder!==d.liga*4+d.division||d.puntos>1e9||d.victorias>1e9||d.derrotas>1e9||(d.ladder<23&&d.puntos>=100))return null;
 if(d.camino!==undefined&&!['','celestial','infernal'].includes(d.camino))return null;
 return {uid,...d,camino:d.camino||''};
}
export const rankName=p=>`${(p.camino==='infernal'?INFERNALES:LIGAS)[p.liga]} ${DIVISIONES[p.division]}`;
export const numberTag=n=>Number.isInteger(n)&&n>=0&&n<=9999999?'#'+String(n).padStart(7,'0').replace(/^(\d)(\d{3})(\d{3})$/,'$1.$2.$3'):'Número pendiente';
export function parseNumber(s){const t=s.trim();return /^#?(?:\d{1,7}|\d\.\d{3}\.\d{3})$/.test(t)?Number(t.replace(/[.#]/g,'')):null;}
export const winRate=p=>p.victorias+p.derrotas?new Intl.NumberFormat('es-CL',{maximumFractionDigits:1}).format(p.victorias/(p.victorias+p.derrotas)*100)+' %':'—';
