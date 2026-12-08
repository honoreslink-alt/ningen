export const LIGAS=['Mortal','Ascendido','Trascendido','Guardián','Ángel Guardián','Serafín'];
export const DIVISIONES=['IV','III','II','I'];
export const FACCIONES=['alfa','beta','gamma','delta','omega','sigma'];
export function player(uid,d){
 if(!d||typeof d.nick!=='string'||d.nick.length<2||d.nick.length>20||!FACCIONES.includes(d.faction))return null;
 for(const k of ['liga','division','ladder','puntos','victorias','derrotas'])if(!Number.isSafeInteger(d[k])||d[k]<0)return null;
 if(d.liga>5||d.division>3||d.ladder!==d.liga*4+d.division||d.puntos>1e9||d.victorias>1e9||d.derrotas>1e9||(d.ladder<23&&d.puntos>=100))return null;
 return {uid,...d};
}
export const rankName=p=>`${LIGAS[p.liga]} ${DIVISIONES[p.division]}`;
