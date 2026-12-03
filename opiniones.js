import {crearCliente} from './opiniones-api.mjs?v=8';
const dialog=document.getElementById('opiniones-dialog');
const form=document.getElementById('opiniones-form');
const estado=document.getElementById('opiniones-estado');
const estadoHistorial=document.getElementById('historial-estado');
const lista=document.getElementById('opiniones-lista');
const publicar=document.getElementById('opiniones-publicar');
const actualizar=document.getElementById('opiniones-recargar');
const tabs=[document.getElementById('tab-escribir'),document.getElementById('tab-historial')];
const paneles=[document.getElementById('panel-escribir'),document.getElementById('panel-historial')];
let cliente,origen,overflow='',cargando=false,enviando=false,ultimaCarga=0;
try{cliente=crearCliente(window.NINGEN_OPINIONES);}catch(e){console.error('Configuración de opiniones:',e.code);}
function ponerEstado(elemento,texto,error=false){elemento.textContent=texto;elemento.classList.toggle('es-error',error);}
function elegir(indice){
 tabs.forEach((tab,i)=>{tab.setAttribute('aria-selected',String(i===indice));tab.tabIndex=i===indice?0:-1;paneles[i].hidden=i!==indice;});
 if(indice===1&&Date.now()-ultimaCarga>30000)cargarHistorial();
}
function abrir(tipo,boton){
 origen=boton;overflow=document.body.style.overflow;
 if(typeof dialog.showModal!=='function'){dialog.setAttribute('open','');dialog.scrollIntoView({block:'center'});}else dialog.showModal();
 document.body.style.overflow='hidden';elegir(tipo==='historial'?1:0);tabs[tipo==='historial'?1:0].focus();
}
function cerrar(){if(typeof dialog.close==='function')dialog.close();else {dialog.removeAttribute('open');restaurar();}}
function restaurar(){document.body.style.overflow=overflow;origen?.focus();}
document.querySelectorAll('[data-opiniones-abrir]').forEach(b=>b.addEventListener('click',()=>abrir(b.dataset.opinionesAbrir,b)));
dialog.querySelector('.opiniones-cerrar').addEventListener('click',cerrar);dialog.addEventListener('close',restaurar);
dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)cerrar();});
tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>elegir(i));tab.addEventListener('keydown',e=>{let destino;if(['ArrowLeft','ArrowRight'].includes(e.key))destino=1-i;else if(e.key==='Home')destino=0;else if(e.key==='End')destino=1;if(destino!==undefined){e.preventDefault();elegir(destino);tabs[destino].focus();}});});
function actualizarPregunta(){const negativo=form.elements.tipo.value==='negativo';document.getElementById('opiniones-pregunta').textContent=negativo?'¿Qué no te gustó y cómo lo mejorarías?':'¿Qué te gustó y qué consejo nos darías?';}
form.querySelectorAll('[name="tipo"]').forEach(r=>r.addEventListener('change',actualizarPregunta));
form.elements.texto.addEventListener('input',()=>{document.getElementById('opiniones-contador').textContent=`${form.elements.texto.value.length} / 1500`;});
function dibujarOpiniones(items){
 lista.replaceChildren();
 for(const item of items){
  const li=document.createElement('li'),article=document.createElement('article'),cabecera=document.createElement('div'),nombre=document.createElement('h3'),tipo=document.createElement('span'),texto=document.createElement('p'),fecha=document.createElement('time');
  cabecera.className='opinion-autor';nombre.textContent=`${item.nombre} ${item.apellido}`.trim();tipo.className='opinion-tipo';tipo.textContent=item.tipo==='positivo'?'Algo positivo':'Algo negativo';cabecera.append(nombre,tipo);
  texto.textContent=item.texto;const date=new Date(item.createdAt);
  if(!Number.isNaN(date.getTime())){fecha.dateTime=date.toISOString();fecha.textContent=new Intl.DateTimeFormat('es-CL',{dateStyle:'medium',timeStyle:'short'}).format(date);}
  article.append(cabecera,texto,fecha);li.append(article);lista.append(li);
 }
}
async function cargarHistorial(){
 if(cargando)return;cargando=true;actualizar.disabled=true;lista.setAttribute('aria-busy','true');ponerEstado(estadoHistorial,'Cargando las últimas opiniones…');
 try{
  if(!cliente)throw Error();const items=await cliente.listar();dibujarOpiniones(items);ultimaCarga=Date.now();ponerEstado(estadoHistorial,items.length?'':'Todavía no hay opiniones. Puedes ser la primera persona en compartir una.');
 }catch(e){ponerEstado(estadoHistorial,'No pudimos cargar el historial. Pulsa Actualizar para reintentar.',true);console.error('Historial de opiniones:',e.code||'RED');}
 finally{cargando=false;actualizar.disabled=false;lista.removeAttribute('aria-busy');}
}
actualizar.addEventListener('click',cargarHistorial);
form.addEventListener('submit',async e=>{
 e.preventDefault();if(enviando||!form.reportValidity())return;
 enviando=true;publicar.disabled=true;publicar.textContent='Publicando…';ponerEstado(estado,'');
 try{
  if(!cliente)throw Error();
  await cliente.publicar({nombre:form.elements.nombre.value,apellido:form.elements.apellido.value,tipo:form.elements.tipo.value,texto:form.elements.texto.value});
  form.reset();actualizarPregunta();document.getElementById('opiniones-contador').textContent='0 / 1500';ultimaCarga=0;ponerEstado(estado,'Tu opinión ya está publicada. Gracias por ayudarnos a mejorar NINGEN.');
 }catch(e){
  const mensaje=e.code==='VALIDACION'?e.message:e.code==='PERMISSION_DENIED'?'No pudimos publicar tu opinión. Espera un minuto e inténtalo de nuevo.':'No pudimos confirmar la publicación. Revisa el historial antes de volver a intentar.';
  ponerEstado(estado,mensaje,true);console.error('Publicación de opinión:',e.code||'RED');
 }finally{enviando=false;publicar.disabled=false;publicar.textContent='Publicar opinión';}
});
