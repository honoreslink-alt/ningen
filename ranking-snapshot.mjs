import {player} from './ranking-domain.mjs?v=20261213r20';
export const SNAPSHOT_URL='https://raw.githubusercontent.com/honoreslink-alt/ningen/ranking-cache/ranking-top50.json';
export const TOP_SIZE=50, FETCH_INTERVAL=10*60*1000, MIN_REFRESH=60*1000, STALE_TIME=30*60*1000;
export function validateSnapshot(data,now=Date.now()){
 if(data?.schema!==1||!Array.isArray(data.players)||data.players.length>TOP_SIZE)throw Error('Snapshot inválido');
 const timestamp=Date.parse(data.generatedAt);
 if(!Number.isFinite(timestamp)||timestamp>now+5*60*1000)throw Error('Fecha inválida');
 const rows=data.players.map((p,i)=>{
  const r=player(String(i),p);if(!r||('number' in r&&(!Number.isSafeInteger(r.number)||r.number<0||r.number>9999999)))throw Error('Fila inválida');
  // Descartar campos inesperados (la fuente ya publica sólo campos de clasificación).
  const {nick,number,faction,liga,division,ladder,puntos,victorias,derrotas,camino}=r;
  return {nick,number,faction,liga,division,ladder,puntos,victorias,derrotas,camino};
 });
 for(let i=1;i<rows.length;i++){const a=rows[i-1],b=rows[i];if(a.ladder<b.ladder||(a.ladder===b.ladder&&a.puntos<b.puntos))throw Error('Orden inválido');}
 return {timestamp,rows};
}
