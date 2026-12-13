import {firebaseConfig} from './ranking-config.mjs';
import {player,rankName,numberTag,parseNumber,winRate} from './ranking-domain.mjs?v=20261213r20';
const $=id=>document.getElementById(id),fmt=new Intl.NumberFormat('es-CL'),SIZE=20;
let searchText="",selected=null;
let sdk,db,page=0,cursors=[null],last=null,busy=false,more=false;
const make=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
function render(rows){
 const body=$('players');body.replaceChildren();
 rows.forEach((p,i)=>{
  const position=page*SIZE+i+1,tr=make('tr');if(position<=3)tr.className='podium';
  const name=make('td',undefined,'nick'),button=make('button',p.nick);button.type='button';button.onclick=()=>showProfile(p);name.append(button);
  tr.append(make('td',searchText?'—':String(position)),name);
  const faction=make('td'),wrap=make('span',undefined,'faction'),img=make('img');
  img.src=`assets/ranking/facciones/${p.faction}.png`;img.alt='';img.width=30;img.height=34;img.onerror=()=>img.hidden=true;
  wrap.append(img,make('span',p.faction[0].toUpperCase()+p.faction.slice(1)));faction.append(wrap);
  tr.append(faction,make('td',rankName(p),`rank level-${p.liga}`),make('td',fmt.format(p.victorias),'num'),make('td',fmt.format(p.derrotas),'num'),make('td',fmt.format(p.puntos),'num points'));
  ['Posición','Nick','Facción','Rango','Victorias','Derrotas','Puntos'].forEach((label,j)=>tr.children[j].dataset.label=label);body.append(tr);
 });
 $('status').textContent=rows.length?'':'Todavía no hay jugadores publicados. Conecta tu cuenta Google desde el juego para compartir tu clasificatoria.';
 $('page').textContent=searchText?'Resultados de búsqueda':`Página ${page+1}`;
}
function controls(){ $('prev').disabled=busy||(Boolean(searchText)||page===0);$('next').disabled=busy||Boolean(searchText)||!more;$('refresh').disabled=busy;document.querySelector('#search-form button[type=submit]').disabled=busy;$('clear-search').disabled=busy; }
async function load(){
 if(busy)return;busy=true;controls();$('status').textContent='Actualizando la clasificación…';
 try{
  let docs;
  if(searchText){
   const number=parseNumber(searchText);
   if(number!==null){
    const identity=await sdk.getDocFromServer(sdk.doc(db,'sequential_numbers',String(number).padStart(7,'0')));
    const profile=identity.exists()?await sdk.getDocFromServer(sdk.doc(db,'competitive_players',identity.data().uid)):null;
    docs=profile?.exists()?[profile]:[];
   }else{
    const q=sdk.query(sdk.collection(db,'competitive_players'),sdk.where('nickKey','==',searchText.trim().toLowerCase()),sdk.limit(SIZE));
    docs=(await sdk.getDocsFromServer(q)).docs;
   }
   more=false;last=null;
  }else{
   const parts=[sdk.collection(db,'competitive_players'),sdk.orderBy('ladder','desc'),sdk.orderBy('puntos','desc')];
   if(cursors[page])parts.push(sdk.startAfter(cursors[page]));parts.push(sdk.limit(SIZE+1));
   const snapshot=await sdk.getDocsFromServer(sdk.query(...parts));
   docs=snapshot.docs.slice(0,SIZE);last=docs.at(-1)||null;more=snapshot.size>SIZE;
  }
  const rows=docs.map(d=>player(d.id,d.data()));
  if(rows.some(p=>!p))throw new Error('invalid-data');
  render(rows);
  if(searchText&&!rows.length)$('status').textContent='No encontramos ese jugador. Revisa el nick completo o su número.';
  $('updated').textContent='Consultado: '+new Intl.DateTimeFormat('es-CL',{dateStyle:'short',timeStyle:'short',timeZone:'America/Santiago'}).format(new Date());
  return true;
 }catch(e){
  console.error('NINGEN ranking:',e.code||e.message);
  $('status').textContent=e.code==='failed-precondition'?'El ranking está pendiente de activar su índice en Firebase.':e.code==='permission-denied'?'Falta habilitar la lectura del ranking en Firebase.':'No pudimos actualizar el ranking. Reintenta en unos momentos.';
  return false;
 }finally{busy=false;controls();}
}
async function turn(delta){
 const previous=page;
 if(delta>0){if(!more||!last)return;cursors[page+1]=last;page++;}else page=Math.max(0,page-1);
 if(!await load()){page=previous;controls();}
}
function showProfile(p){
 selected=p;$('profile').hidden=false;$('profile-title').textContent=p.nick;
 const box=$('profile-data');box.replaceChildren();
 box.append(make('p',`${numberTag(p.number)} · ${p.faction[0].toUpperCase()+p.faction.slice(1)}`,'identity'),make('p',rankName(p),'rank'));
 const dl=make('dl');
 for(const [label,value] of [['Victorias',fmt.format(p.victorias)],['Derrotas',fmt.format(p.derrotas)],['Win rate',winRate(p)],['Puntos',fmt.format(p.puntos)]]){const d=make('div');d.append(make('dt',label),make('dd',value));dl.append(d);}
 box.append(dl);$('profile').scrollIntoView({block:'nearest',behavior:'smooth'});
}
$('close-profile').onclick=()=>{$('profile').hidden=true;selected=null;};
$('search-form').onsubmit=async e=>{e.preventDefault();if(busy||!sdk)return;const previous=searchText;searchText=$('search').value.trim();if(!await load())searchText=previous;$('clear-search').hidden=!searchText;controls();};
$('clear-search').onclick=async()=>{if(busy)return;const previous=searchText;searchText='';if(await load()){$('search').value='';$('clear-search').hidden=true;}else searchText=previous;controls();};
$('prev').onclick=()=>turn(-1);$('next').onclick=()=>turn(1);
$('refresh').onclick=async()=>{const previous=page;page=0;if(await load())cursors=[null];else{page=previous;controls();}};
try{
 const [app,firestore]=await Promise.all([import('https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js'),import('https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js')]);
 sdk=firestore;db=sdk.getFirestore(app.initializeApp(firebaseConfig));await load();
}catch(e){$('status').textContent='No se pudo conectar. Comprueba tu conexión y recarga la página.';console.error('NINGEN ranking:',e.code||e.message);}
