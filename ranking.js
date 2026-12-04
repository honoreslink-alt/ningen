import {FACTIONS,matrix,numberTag,parseNumber,winRate,matrixTotal,sanitizePlayer} from './ranking-data.mjs';
import {rankName,normalizeNick} from './ranking-domain.mjs';
import {firebaseConfig,pageSize} from './ranking-config.mjs';
const $=id=>document.getElementById(id);const fmt=new Intl.NumberFormat('es-CL');
const title=f=>f.charAt(0).toUpperCase()+f.slice(1);
const node=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
const badge=f=>{const n=node('img');n.src=`assets/ranking/facciones/${f}.png`;n.alt=`Facción ${title(f)}`;n.className='badge';n.width=45;n.height=48;return n;};
let sdk,db,unsubscribe=()=>{},unsubscribePlayer=()=>{},unsubscribeGlobal=()=>{};
let selected=null,rows=[],globalData=matrix(),globalDate=null,scope='player',page=0,cursors=[null],last=null,search='',searchGeneration=0;
let lastUpdate=0;
function timestamp(t){return t?.toMillis?.()||Date.parse(t)||0;}
function updated(t){lastUpdate=Math.max(lastUpdate,timestamp(t));$('updated').textContent='Última actualización: '+(lastUpdate?new Intl.DateTimeFormat('es-CL',{dateStyle:'medium',timeStyle:'medium',timeZone:'America/Santiago'}).format(lastUpdate)+' · Chile':'sin resultados registrados');}
function connection(ok,text){$('connection').textContent=text;$('connection').className=ok?'live':'';}
function failure(e){console.error('NINGEN ranking',e.code||e.message);connection(false,navigator.onLine?'No se pudo conectar. Reintenta recargando la página.':'Sin conexión · se conservan los datos visibles.');$('table-status').textContent=e.code==='permission-denied'?'El ranking aún no está habilitado en Firebase.':e.code==='failed-precondition'?'La clasificación se está preparando. Falta activar su índice en Firebase.':'No se pudieron actualizar los datos. No se muestran resultados inventados.';}
function renderRows(){
 const body=$('players');body.replaceChildren();
 for(let i=0;i<rows.length;i++){
  const p=rows[i],tr=node('tr');tr.classList.toggle('selected',selected?.uid===p.uid);
  tr.append(node('td',search?'—':String(page*pageSize+i+1)));
  const cell=node('td'),wrap=node('div',undefined,'player-cell'),text=node('div'),btn=node('button',p.nick);btn.type='button';btn.setAttribute('aria-label',`Ver trayectoria de ${p.nick}, ${p.tag}`);btn.onclick=()=>select(p);
  text.append(btn,node('small',p.tag,'tag'),node('small',title(p.faction)));wrap.append(badge(p.faction),text);cell.append(wrap);tr.append(cell,node('td',fmt.format(p.victorias)),node('td',fmt.format(p.derrotas)),node('td',winRate(p)));
  const rank=node('td');rank.append(node('span',rankName(p),`rank level-${p.liga}`));tr.append(rank,node('td',fmt.format(p.puntos)));body.append(tr);
 }
 $('table-status').textContent=rows.length?(search?`${rows.length} coincidencia${rows.length===1?'':'s'}${rows.length===100?' · escribe un nick más preciso para afinar la búsqueda':''}.`:''):(search?'No encontramos ese jugador. Comprueba el nick o el número.':'Todavía no hay partidas PvP confirmadas. Los perfiles aparecerán al completar su primer combate online contra otra persona.');
 $('prev-page').disabled=Boolean(search)||page===0;$('next-page').disabled=Boolean(search)||rows.length<pageSize||!last;
 $('page-label').textContent=search?'Búsqueda por identidad':`Página ${page+1}`;
}
function renderMatrix(){
 const personal=scope==='player'&&selected;const m=personal?selected.matrix||matrix():globalData;
 $('scope-global').setAttribute('aria-pressed',String(scope==='global'));
 $('scope-player').setAttribute('aria-pressed',String(scope==='player'));
 $('scope-player').disabled=false;
 document.body.dataset.scope=scope;
 $('clasificacion').hidden=scope!=='player';
 document.querySelector('.player-detail').hidden=scope!=='player'||!selected;
 document.querySelector('.faction-matrix').hidden=scope==='player'&&!selected;
 document.querySelector('.ranking-hero').hidden=scope==='global';
 document.querySelector('.factions-heading h2').textContent=scope==='global'?'Quién le gana a quién':'Jugadores y trayectorias';
 $('matrix-title').textContent=personal?`Victorias de ${selected.nick}`:'Victorias entre facciones';
 $('matrix-description').textContent=personal?`${selected.tag} · A la izquierda, la facción con la que ganó; arriba, la facción a la que venció.`:'A la izquierda, la facción ganadora; arriba, la facción rival a la que venció.';
 const total=matrixTotal(m);$('matrix-total').textContent=fmt.format(total)+' victorias';
 const hr=node('tr'),corner=node('th','Ganadora / rival');corner.scope='col';hr.append(corner);
 for(const f of FACTIONS){const th=node('th');th.scope='col';th.append(badge(f),node('small',title(f)));hr.append(th);}
 $('matrix-head').replaceChildren(hr);const body=$('matrix-body');body.replaceChildren();
 for(const f of FACTIONS){const tr=node('tr'),th=node('th');th.scope='row';const label=node('span',undefined,'faction-label');label.append(badge(f),node('span',title(f)));th.append(label);tr.append(th);
  for(const r of FACTIONS){const v=Number(m[f]?.[r]||0),td=node('td',fmt.format(v));if(v)td.className='has-wins';td.setAttribute('aria-label',`${title(f)} ganó ${v} veces contra ${title(r)}`);tr.append(td);}body.append(tr);
 }
 $('matrix-status').textContent=total?'Cada número es una victoria confirmada; no es un porcentaje. Las partidas entre miembros de la misma facción también cuentan.':personal?'Este jugador aún no registra victorias PvP confirmadas.':'Todavía no hay victorias PvP confirmadas. Los ceros no incluyen la práctica contra bots.';
}
function renderDetail(){
 const box=$('player-detail');if(!selected)return;box.replaceChildren();const p=selected;
 $('detail-title').textContent='Trayectoria del jugador';const info=node('div',undefined,'detail-player'),text=node('div');text.append(node('strong',p.nick),node('p',p.tag),node('p',title(p.faction)));info.append(badge(p.faction),text);
 box.append(info,node('p',rankName(p)+' · '+fmt.format(p.puntos)+' puntos del rango','detail-rank'));
 const dl=node('dl',undefined,'detail-stats');for(const [label,value]of [['Victorias',fmt.format(p.victorias)],['Derrotas',fmt.format(p.derrotas)],['Win rate',winRate(p)],['Partidas',fmt.format(p.victorias+p.derrotas)]]){const div=node('div');div.append(node('dt',label),node('dd',value));dl.append(div);}box.append(dl,node('p','La tabla de abajo desglosa sus victorias con cada facción. Cambiar de facción conserva el historial anterior.','detail-hint'));
 if(!p.hasPlayed)box.append(node('p','Aún sin posición: no ha completado un combate PvP confirmado.','detail-hint'));
}
function select(p){
 selected=p;scope='player';renderRows();renderDetail();renderMatrix();unsubscribePlayer();document.querySelector('.player-detail').scrollIntoView({block:'start',behavior:'auto'});
 if(!db)return;
 unsubscribePlayer=sdk.onSnapshot(sdk.doc(db,'pvp_players',p.uid),{includeMetadataChanges:true},snap=>{
  if(!snap.exists()){selected=null;scope='player';$('detail-title').textContent='Jugador no disponible';$('player-detail').replaceChildren(node('p','Este perfil ya no está disponible.'));renderMatrix();renderRows();return;}
  const fresh=sanitizePlayer(snap.id,snap.data());if(!fresh)return;selected=fresh;updated(fresh.updatedAt);renderDetail();renderMatrix();renderRows();
 },e=>{console.error(e.code);$('player-detail').append(node('p','No se pudo actualizar este perfil.','detail-hint'));});
}
async function queryPlayers(){
 const generation=++searchGeneration;unsubscribe();unsubscribe=()=>{};last=null;
 $('table-status').textContent='Consultando jugadores…';$('next-page').disabled=true;$('prev-page').disabled=true;
 const collection=sdk.collection(db,'pvp_players');
 if(search){
  const number=parseNumber(search);
  if(search.startsWith('#')&&/^#[\d.]+$/.test(search)&&number===null){rows=[];renderRows();$('table-status').textContent='Número inválido. Usa un formato como #0.000.001.';return;}
  const key=normalizeNick(search);
  if(number===null&&key.length<2){rows=[];renderRows();$('table-status').textContent='Escribe al menos dos caracteres del nick.';return;}
  const q=number!==null?sdk.query(collection,sdk.where('number','==',number),sdk.limit(1)):sdk.query(collection,sdk.orderBy('nickKey'),sdk.startAt(key),sdk.endAt(key+'\uf8ff'),sdk.limit(100));
  try{
   const snapshots=[await sdk.getDocs(q)];
   if(number!==null&&!search.startsWith('#')&&key.length>=2)snapshots.push(await sdk.getDocs(sdk.query(collection,sdk.orderBy('nickKey'),sdk.startAt(key),sdk.endAt(key+'\uf8ff'),sdk.limit(100))));
   if(generation!==searchGeneration)return;
   const unique=new Map();for(const snap of snapshots)for(const d of snap.docs){const p=sanitizePlayer(d.id,d.data());if(p)unique.set(p.uid,p);}
   rows=[...unique.values()].slice(0,100);renderRows();
  }catch(e){if(generation===searchGeneration)failure(e);}return;
 }
 const clauses=[sdk.where('hasPlayed','==',true),sdk.orderBy('ladder','desc'),sdk.orderBy('puntos','desc'),sdk.orderBy('number','asc')];
 if(cursors[page])clauses.push(sdk.startAfter(cursors[page]));clauses.push(sdk.limit(pageSize));
 unsubscribe=sdk.onSnapshot(sdk.query(collection,...clauses),{includeMetadataChanges:true},snap=>{
  if(generation!==searchGeneration)return;last=snap.docs.at(-1)||null;rows=snap.docs.map(d=>sanitizePlayer(d.id,d.data())).filter(Boolean);rows.forEach(p=>updated(p.updatedAt));renderRows();
  connection(!snap.metadata.fromCache&&navigator.onLine,snap.metadata.fromCache?'Sincronizando · datos guardados en este navegador.':'Datos consultados · actualización manual');
 },failure);
}
let debounce;
function searchNow(){clearTimeout(debounce);search=$('search').value.trim();page=0;cursors=[null];if(db)queryPlayers();}
$('search-form').onsubmit=e=>{e.preventDefault();searchNow();};$('search').oninput=()=>{clearTimeout(debounce);debounce=setTimeout(searchNow,400);};
$('next-page').onclick=()=>{if(!last)return;cursors[page+1]=last;page++;queryPlayers();};$('prev-page').onclick=()=>{if(page===0)return;page--;queryPlayers();};
$('scope-global').onclick=()=>{scope='global';renderMatrix();};$('scope-player').onclick=()=>{scope='player';renderMatrix();};
$('choose-player').onclick=()=>{unsubscribePlayer();selected=null;renderRows();renderMatrix();$('search').focus();};
for(const id of ['scope-global','scope-player']) $(id).addEventListener('keydown',e=>{
 if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){
 e.preventDefault();const target=e.key==='Home'?'scope-global':e.key==='End'?'scope-player':id==='scope-global'?'scope-player':'scope-global';$(target).click();$(target).focus();
 }
});
window.addEventListener('offline',()=>connection(false,'Sin conexión · la última actualización queda visible.'));
window.addEventListener('pagehide',()=>{unsubscribe();unsubscribePlayer();unsubscribeGlobal();});
const refresh=document.createElement('button');refresh.type='button';refresh.textContent='Actualizar ranking';
refresh.style.fontSize='.875rem';document.querySelector('.connection-row').append(refresh);
let nextRefresh=0;
refresh.onclick=async()=>{
 if(!db||Date.now()<nextRefresh)return;
 nextRefresh=Date.now()+60000;refresh.disabled=true;refresh.textContent='Espera 60 segundos';
 await queryPlayers();
 try{const global=await sdk.getDoc(sdk.doc(db,'pvp_public','global'));if(global.exists()){globalData=global.data().matrix||matrix();updated(global.data().updatedAt);renderMatrix();}}catch(e){failure(e);}
 if(selected)select(selected);
 setTimeout(()=>{refresh.disabled=false;refresh.textContent='Actualizar ranking';},60000);
};
renderMatrix();
async function start(){
 try{
  const app=await import('https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js');const native=await import('https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js');
  // Spark: consulta puntual. No deja listeners ni sondeos abiertos.
  sdk={...native,onSnapshot(ref,options,callback,onError){
   let active=true;
   const request=ref.type==='document'?native.getDoc(ref):native.getDocs(ref);
   request.then(snap=>{if(active)callback(snap);}).catch(e=>{if(active&&onError)onError(e);});
   return()=>{active=false;};
  }};
  db=sdk.getFirestore(app.initializeApp(firebaseConfig,'ningen-ranking'));queryPlayers();
  unsubscribeGlobal=sdk.onSnapshot(sdk.doc(db,'pvp_public','global'),{includeMetadataChanges:true},snap=>{if(snap.exists()){globalData=snap.data().matrix||matrix();globalDate=snap.data().updatedAt;updated(globalDate);}renderMatrix();},e=>{$('matrix-status').textContent='No se pudo actualizar la matriz de facciones.';console.error(e.code);});
 }catch(e){failure(e);}
}
start();
