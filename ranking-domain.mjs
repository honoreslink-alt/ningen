export const FACTIONS = ['alfa','beta','gamma','delta','omega','sigma'];
export const RANKS = ['MORTAL','ASCENDIDO','TRASCENDIDO','GUARDIÁN','ÁNGEL GUARDIÁN','SERAFÍN'];
export const DIVISIONS = ['IV','III','II','I'];
export const PENALTIES = [0,0,5,5,10,30];
export function numberTag(n) {
 if (!Number.isSafeInteger(n) || n<0 || n>9999999) throw Error('Número inválido');
 return '#'+String(n).padStart(7,'0').replace(/(\d)(?=(\d{3})+$)/g,'$1.');
}
export const normalizeNick = s => s.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('es').trim();
export const matrix = () => Object.fromEntries(FACTIONS.map(f=>[f,Object.fromEntries(FACTIONS.map(r=>[r,0]))]));
export const league = () => ({liga:0,division:0,puntos:0,victorias:0,derrotas:0});
export function applyResult(before, won) {
 const n={...before};
 if(won){n.victorias++;n.puntos+=15;while(!(n.liga===5&&n.division===3)&&n.puntos>=100){n.puntos-=100;n.division++;if(n.division>3){n.division=0;n.liga++;}}}
 else {n.derrotas++;n.puntos=Math.max(0,n.puntos-PENALTIES[n.liga]);}
 return n;
}
export function validateProfile(body) {
 if(!body||typeof body.nick!=='string'||!FACTIONS.includes(body.faction))throw Error('Perfil inválido');
 const nick=body.nick.trim();
 if([...nick].length<2||[...nick].length>20||/[\u0000-\u001f\u007f]/.test(nick))throw Error('El nick debe tener entre 2 y 20 caracteres sin saltos de línea');
 return {nick,nickKey:normalizeNick(nick),faction:body.faction};
}
export function validateMatch(m) {
 if(!m||m.mode!=='online_pvp'||!Array.isArray(m.players)||m.players.length!==2)throw Error('Solo PvP real');
 for(const p of m.players)if(!p||typeof p.uid!=='string'||!p.uid||p.uid.length>128||!FACTIONS.includes(p.faction))throw Error('Participantes inválidos');
 if(m.players[0].uid===m.players[1].uid||!m.players.some(p=>p.uid===m.winnerUid))throw Error('Resultado inválido');
 return m;
}
export function publicProfile(number, identity, timestamp) {
 const l=league();return {...identity,number,tag:numberTag(number),...l,ladder:0,hasPlayed:false,matrix:matrix(),createdAt:timestamp,updatedAt:timestamp};
}
export const rankName = p => `${RANKS[p.liga]} · ${DIVISIONS[p.division]}`;
