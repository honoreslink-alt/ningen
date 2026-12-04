import {FACTIONS,normalizeNick,matrix,numberTag} from './ranking-domain.mjs';
export {FACTIONS,matrix,numberTag};
export function parseNumber(text){const s=text.trim();if(!/^#?[\d.]+$/.test(s))return null;const digits=s.replace(/[#.]/g,'');if(!/^\d{1,7}$/.test(digits))return null;return Number(digits);}
export function winRate(p){const n=p.victorias+p.derrotas;return n?new Intl.NumberFormat('es-CL',{minimumFractionDigits:1,maximumFractionDigits:1}).format(p.victorias*100/n)+' %':'—';}
export function matrixTotal(m){return FACTIONS.reduce((n,f)=>n+FACTIONS.reduce((s,r)=>s+Number(m?.[f]?.[r]||0),0),0);}
export function comparePlayers(a,b){return b.ladder-a.ladder||b.puntos-a.puntos||a.number-b.number;}
export function filterPlayers(players,search){const n=parseNumber(search);if(n!==null)return players.filter(p=>p.number===n||(!search.trim().startsWith('#')&&normalizeNick(p.nick).startsWith(normalizeNick(search))));const s=normalizeNick(search);return players.filter(p=>normalizeNick(p.nick).startsWith(s));}
export function sanitizePlayer(uid,p){
 if(!p||!Number.isSafeInteger(p.number)||p.number<0||p.number>9999999||typeof p.nick!=='string'||!FACTIONS.includes(p.faction))return null;
 for(const k of ['liga','division','puntos','victorias','derrotas','ladder'])if(!Number.isSafeInteger(p[k])||p[k]<0)return null;
 if(p.liga>5||p.division>3||p.ladder!==p.liga*4+p.division)return null;
 return {...p,uid,tag:numberTag(p.number)};
}
