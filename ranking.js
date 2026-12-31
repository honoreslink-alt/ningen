import {firebaseConfig} from './ranking-config.mjs';
import {player,rankName,numberTag,parseNumber,winRate} from './ranking-domain.mjs?v=20261213r20';
import {SNAPSHOT_URL,FETCH_INTERVAL,MIN_REFRESH,STALE_TIME,validateSnapshot} from './ranking-snapshot.mjs?v=20261231';
const $=id=>document.getElementById(id),fmt=new Intl.NumberFormat('es-CL');
const make=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
const time=t=>new Intl.DateTimeFormat('es-CL',{dateStyle:'short',timeStyle:'short',timeZone:'America/Santiago'}).format(new Date(t));
const CACHE_KEY='ningen-ranking-top50-v1', SEARCH_TTL=300000, SEARCH_COOLDOWN=15000;
let searchText='',selected=null,sdk,db,busy=false,lastFetch=0,lastSearch=0,snapshot=null,searchRows=null;
const searchCache=new Map();
function readCache(){try{const v=JSON.parse(localStorage.getItem(CACHE_KEY));if(v){snapshot=validateSnapshot(v.snapshot);lastFetch=Math.max(0,Math.min(Date.now(),Number(v.fetchedAt)||0));}}catch{}}
function writeCache(value){try{localStorage.setItem(CACHE_KEY,JSON.stringify({snapshot:value,fetchedAt:lastFetch}));}catch{}}
function snapshotPosition(p){
 if(!snapshot||!Number.isSafeInteger(p.number))return null;
 const i=snapshot.rows.findIndex(r=>r.number===p.number);return i>=0?i+1:null;
}
function render(rows,search=false){
 const body=$('players');body.replaceChildren();
 rows.forEach((p,i)=>{
  const position=search?snapshotPosition(p):i+1,tr=make('tr');if(position!==null&&position<=3)tr.className='podium';
  const name=make('td',undefined,'nick'),button=make('button',p.nick);button.type='button';button.onclick=()=>showProfile(p);name.append(button);
  const pos=make('td',position===null?'—':String(position));
  if(search)pos.title=position!==null?'Posición en el último Top 50 publicado':snapshot?'No figura en el Top 50 publicado':'Posición no disponible';
  tr.append(pos,name);
  const faction=make('td'),wrap=make('span',undefined,'faction'),img=make('img');
  img.src=`assets/ranking/facciones/${p.faction}.png`;img.alt='';img.width=30;img.height=34;img.onerror=()=>img.hidden=true;
  wrap.append(img,make('span',p.faction[0].toUpperCase()+p.faction.slice(1)));faction.append(wrap);
  tr.append(faction,make('td',rankName(p),`rank level-${p.liga}`),make('td',fmt.format(p.victorias),'num'),make('td',fmt.format(p.derrotas),'num'),make('td',fmt.format(p.puntos),'num points'));
  ['Posición','Nick','Facción','Rango','Victorias','Derrotas','Puntos'].forEach((label,j)=>tr.children[j].dataset.label=label);body.append(tr);
 });
 $('page').textContent=search?'Resultados de búsqueda':`Top 50 mundial · ${rows.length}/50 publicados`;
}
function showTop(warning=''){
 if(searchText)return;
 if(!snapshot){render([]);$('updated').textContent='Última actualización: —';$('status').textContent=warning||'Todavía no se ha publicado el ranking Top 50.';return;}
 render(snapshot.rows);
 $('updated').textContent='Actualizado: '+time(snapshot.timestamp);
 const stale=Date.now()-snapshot.timestamp>STALE_TIME;
 $('status').textContent=warning||(stale?'Mostramos la última clasificación disponible; la actualización se ha retrasado.':snapshot.rows.length?'':'Todavía no hay jugadores publicados.');
}
function controls(){
 $('refresh').disabled=busy;
 document.querySelector('#search-form button[type=submit]').disabled=busy;
 $('clear-search').disabled=busy;$('clear-search').hidden=!searchText;
}
async function loadTop(force=false){
 if(busy||searchText||document.visibilityState!=='visible')return;
 const elapsed=Date.now()-lastFetch;
 if(elapsed<(force?MIN_REFRESH:FETCH_INTERVAL)){
  if(force)showTop('Mostramos la clasificación consultada recientemente. Puedes actualizarla de nuevo en un minuto.');
  return;
 }
 busy=true;controls();if(!snapshot)$('status').textContent='Consultando la clasificación…';lastFetch=Date.now();
 try{
  const r=await fetch(SNAPSHOT_URL,{signal:AbortSignal.timeout(12000)});
  if(!r.ok)throw Error('snapshot-no-publicado');
  const data=await r.json(),next=validateSnapshot(data);
  if(!snapshot||next.timestamp>=snapshot.timestamp){snapshot=next;writeCache(data);}
  showTop();
 }catch(e){showTop(snapshot?'No pudimos actualizar. Mostramos la última clasificación disponible.':'El ranking Top 50 todavía no está disponible. No mostramos datos inventados.');}
 finally{busy=false;controls();}
}
async function ensureSdk(){
 if(sdk)return;
 const [app,fs]=await Promise.all([import('https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js'),import('https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js')]);
 db=fs.getFirestore(app.initializeApp(firebaseConfig));sdk=fs;
}
function searchKey(text){const n=parseNumber(text);return n!==null?'n:'+n:'s:'+text.trim().toLowerCase();}
async function lookup(text,force=false){
 if(busy||document.visibilityState!=='visible')return false;
 const key=searchKey(text),cached=searchCache.get(key),now=Date.now();
 const show=result=>{
  searchText=text;searchRows=result.rows;render(result.rows,true);$('status').textContent=result.rows.length?(snapshot?'Posición según el Top 50 publicado el '+time(snapshot.timestamp)+'. Un guion (—) indica que el jugador no figura en ese Top 50.':'Posición no disponible hasta publicar el Top 50; el rango y los puntos sí se consultaron.'):'No encontramos ese jugador. Revisa el nick completo o su número.';
  $('updated').textContent='Consultado: '+time(result.timestamp);$('clear-search').hidden=false;controls();
 };
 if(cached&&now-cached.timestamp<SEARCH_TTL){show(cached);return true;}
 if(now-lastSearch<SEARCH_COOLDOWN){$('status').textContent='Espera unos segundos entre búsquedas para proteger la disponibilidad del servicio.';return false;}
 busy=true;lastSearch=now;controls();$('status').textContent='Buscando jugador…';
 try{
  await ensureSdk();const n=parseNumber(text);let docs;
  if(n!==null){
   const identity=await sdk.getDocFromServer(sdk.doc(db,'sequential_numbers',String(n).padStart(7,'0')));
   const profile=identity.exists()?await sdk.getDocFromServer(sdk.doc(db,'competitive_players',identity.data().uid)):null;
   docs=profile?.exists()?[profile]:[];
  }else{
   const q=sdk.query(sdk.collection(db,'competitive_players'),sdk.where('nickKey','==',text.trim().toLowerCase()),sdk.limit(20));docs=(await sdk.getDocsFromServer(q)).docs;
  }
  const rows=docs.map(d=>player(d.id,d.data()));if(rows.some(p=>!p))throw Error('Datos inválidos');
  const result={rows,timestamp:Date.now()};if(searchCache.size>=25)searchCache.delete(searchCache.keys().next().value);searchCache.set(key,result);show(result);return true;
 }catch(e){$('status').textContent=e.code==='permission-denied'?'Falta habilitar la lectura del ranking en Firebase.':'No pudimos buscar al jugador. Inténtalo en unos momentos.';return false;}
 finally{busy=false;controls();}
}
function showProfile(p){
 selected=p;$('profile').hidden=false;$('profile-title').textContent=p.nick;
 const box=$('profile-data');box.replaceChildren();
 box.append(make('p',`${numberTag(p.number)} · ${p.faction[0].toUpperCase()+p.faction.slice(1)}`,'identity'),make('p',rankName(p),'rank'));
 const dl=make('dl');
 for(const [label,value] of [['Posición Top 50',snapshotPosition(p)!==null?'#'+snapshotPosition(p):snapshot?'No figura':'No disponible'],['Victorias',fmt.format(p.victorias)],['Derrotas',fmt.format(p.derrotas)],['Win rate',winRate(p)],['Puntos',fmt.format(p.puntos)]]){const d=make('div');d.append(make('dt',label),make('dd',value));dl.append(d);}
 box.append(dl);$('profile').scrollIntoView({block:'nearest',behavior:'smooth'});
}
$('close-profile').onclick=()=>{$('profile').hidden=true;selected=null;};
$('search-form').onsubmit=e=>{e.preventDefault();const v=$('search').value.trim();if(v)lookup(v);else $('clear-search').click();};
$('clear-search').onclick=()=>{if(busy)return;searchText='';searchRows=null;$('search').value='';$('profile').hidden=true;showTop();controls();loadTop();};
$('refresh').onclick=()=>searchText?lookup(searchText,true):loadTop(true);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&!searchText)loadTop();});
setInterval(()=>{if(document.visibilityState==='visible'&&!searchText)loadTop();},MIN_REFRESH);
readCache();showTop();controls();loadTop();
