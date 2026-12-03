'use strict';
const FIGURES = [
 {id:'arquero', name:'El Arquero', title:'EL BOSQUE GUARDA SU PULSO', tone:'#b0b876', lore:'Silencio, precisión y una voluntad que no tiembla. Descubre al Arquero desde cada ángulo.'},
 {id:'monje', name:'El Monje', title:'EL PODER NACE DEL EQUILIBRIO', tone:'#d9b17e', lore:'La calma precede al impacto. Una figura que conserva la disciplina del Monje en cada detalle.'},
 {id:'ogro', name:'El Ogro', title:'LA TIERRA RECUERDA SU PASO', tone:'#a4b47e', lore:'Una presencia imposible de ignorar. Explora la fuerza del Ogro y la contundencia de su diseño.'},
 {id:'patriarca', name:'El Patriarca', title:'EL PESO DE LA AUTORIDAD', tone:'#dec576', lore:'Solemne e imponente. Lleva a tu colección la presencia del Patriarca.'},
 {id:'profesor', name:'El Profesor', title:'CADA MOVIMIENTO ES UNA LECCIÓN', tone:'#91abb7', lore:'La estrategia también deja huella. Descubre los detalles del Profesor y su particular presencia.'},
 {id:'templario', name:'El Templario', title:'LA VOLUNTAD SE VUELVE ARMADURA', tone:'#d4ba7b', lore:'Disciplina y determinación. Una figura que representa la fuerza del Templario.'},
 {id:'umbral', name:'El Umbral', title:'DONDE LOS LÍMITES SE DESDIBUJAN', tone:'#8eb3bd', lore:'Una presencia entre fronteras. Gira al Umbral y explora su forma desde todos sus lados.'},
 {id:'faker', name:'Faker', title:'NO TODO ES LO QUE PARECE', tone:'#a28bad', lore:'El engaño toma forma. Descubre cada detalle de Faker más allá de la primera impresión.'},
 {id:'tejedora', name:'La Tejedora', title:'EL DESTINO ENTRE SUS MANOS', tone:'#b29aca', lore:'Cada hilo puede cambiar el rumbo. Explora a la Tejedora en tres dimensiones.'},
 {id:'verdad', name:'La Verdad', title:'UNA PRESENCIA ABSOLUTA', tone:'#e1cd89', lore:'Una presencia que trasciende el tablero. Descubre la figura de la Verdad en tu acabado favorito.'},
 {id:'licanray', name:'Licanray', title:'EL INSTINTO MARCA EL CAMINO', tone:'#9cb6b6', lore:'Instinto y determinación. Acerca la vista y conoce cada detalle de Licanray.'},
 {id:'oneforpubi', name:'One For Pubi', title:'LA ESPERANZA TAMBIÉN RESISTE', tone:'#b3cb9a', lore:'Una pequeña presencia con un gran lugar en NINGEN. Explora la figura de One For Pubi.'}
];
const viewer = document.querySelector('#figure-viewer');
// El componente controla el desplazamiento con clic derecho y dos dedos.
viewer.removeAttribute('disable-pan');
viewer.setAttribute('disable-tap','');
viewer.addEventListener('contextmenu', event => event.preventDefault());
const stage = document.querySelector('#stage');
const collection = document.querySelector('#characters');
const finishInputs = [...document.querySelectorAll('[name="finish"]')];
const errorPanel = document.querySelector('#viewer-error');
const loadingMessage = document.querySelector('#load-message');
let selected = FIGURES[0];
let finish = 'blanco';
let loadTimer;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function updateContact() {
 const text = `Hola, quiero consultar por la figura ${selected.name} de NINGEN, de 12 cm, en color ${finish}. Valor: $10.000 CLP más envío. Mi comuna de destino es: `;
 document.querySelector('#contact-seller').href = `https://wa.me/56932332276?text=${encodeURIComponent(text)}`;
}
function resetCamera() { viewer.setAttribute('camera-target','auto auto auto'); viewer.setAttribute('camera-orbit', '0deg 75deg 110%'); viewer.setAttribute('field-of-view', '32deg'); }
function setAutomaticRotation(enabled) {
 viewer.toggleAttribute('auto-rotate', enabled);
 const button = document.querySelector('#rotate');
 button.setAttribute('aria-pressed', String(enabled));
 button.textContent = enabled ? 'Detener giro' : 'Giro automático';
}
function applyFinish() {
 if (!viewer.model) return;
 for (const material of viewer.model.materials) {
  const pbr = material.pbrMetallicRoughness;
  pbr.baseColorTexture?.setTexture(null);
  pbr.setBaseColorFactor(finish === 'blanco' ? [0.88, 0.86, 0.82, 1] : [0.025, 0.028, 0.033, 1]);
  pbr.setMetallicFactor(0); pbr.setRoughnessFactor(0.68);
  material.emissiveTexture?.setTexture(null);
  material.setEmissiveFactor([0, 0, 0]);
 }
}
function showError(message = 'No pudimos cargar la figura 3D. Revisa tu conexión e inténtalo otra vez.') {
 clearTimeout(loadTimer); loadingMessage.hidden = true;
 errorPanel.querySelector('p').textContent = message;
 errorPanel.hidden = false;
}
function loadFigure() {
 clearTimeout(loadTimer);
 errorPanel.hidden = true; loadingMessage.hidden = false;
 loadingMessage.textContent = 'Preparando tu figura…';
 viewer.removeAttribute('src');
 viewer.setAttribute('src', `figura-${selected.id}.glb?v=bases-lisas-3`);
 loadTimer = setTimeout(() => {
  if (!viewer.loaded) showError('La carga está tardando. Puedes reintentar o consultar por WhatsApp.');
 }, 45000);
}
function selectFigure(figure, scroll = false) {
 selected = figure;
 stage.style.setProperty('--art', `url("${figure.id}.webp")`);
 stage.style.setProperty('--tone', figure.tone);
 for (const selector of ['#stage-name', '#product-name']) document.querySelector(selector).textContent = figure.name;
 document.querySelector('#stage-subtitle').textContent = figure.title;
 document.querySelector('#product-lore').textContent = figure.lore;
 viewer.setAttribute('alt', `Figura 3D de ${figure.name}. Arrastra para girar; clic derecho y arrastre para mover; rueda para acercar. En celular, dos dedos para mover y pellizco para acercar.`);
 for (const card of collection.children) card.setAttribute('aria-pressed', String(card.dataset.figure === figure.id));
 document.querySelector('#selection-status').textContent = `${figure.name}, acabado ${finish}, 12 centímetros, diez mil pesos más envío.`;
 setAutomaticRotation(false); resetCamera(); updateContact(); loadFigure();
 const url = new URL(location.href); url.searchParams.set('figura', figure.id); history.replaceState(null, '', url);
 if (scroll) document.querySelector('.showcase').scrollIntoView({behavior: reduceMotion.matches ? 'instant' : 'smooth', block:'start'});
}
for (const figure of FIGURES) {
 const card = document.createElement('button'); card.type = 'button'; card.className = 'character-card'; card.dataset.figure = figure.id;
 card.setAttribute('aria-label', `Explorar figura 3D de ${figure.name}`); card.setAttribute('aria-pressed', 'false');
 const image = document.createElement('img'); image.src = `${figure.id}.webp`; image.alt = ''; image.loading = 'lazy'; image.width = 240; image.height = 280;
 const label = document.createElement('span'); label.textContent = figure.name;
 const small = document.createElement('small'); small.textContent = 'EXPLORAR FIGURA'; label.append(small);
 card.append(image,label); card.addEventListener('click', () => selectFigure(figure, true)); collection.append(card);
}
viewer.addEventListener('load', () => {
 // The component discards cancelled requests; color is always read from current state.
 clearTimeout(loadTimer); errorPanel.hidden = true; loadingMessage.hidden = true;
 try {applyFinish();} catch (error) {console.error('No se pudo aplicar el acabado', error); showError('El visor no pudo aplicar el acabado. Puedes consultar por WhatsApp.');}
});
viewer.addEventListener('error', () => showError());
viewer.addEventListener('progress', event => {
 const progress = event.detail?.totalProgress;
 if (Number.isFinite(progress) && progress < 1) loadingMessage.textContent = `Preparando tu figura… ${Math.round(progress*100)}%`;
});
finishInputs.forEach(input => input.addEventListener('change', () => {
 if (!input.checked) return;
 finish = input.value; applyFinish(); updateContact();
 document.querySelector('#selection-status').textContent = `${selected.name}: acabado ${finish}.`;
}));
document.querySelector('#retry').addEventListener('click', loadFigure);
document.querySelector('#reset').addEventListener('click', () => {setAutomaticRotation(false);resetCamera();});
document.querySelector('#rotate').addEventListener('click', () => setAutomaticRotation(!viewer.hasAttribute('auto-rotate')));
for (const button of document.querySelectorAll('[data-view]')) button.addEventListener('click', () => {
 setAutomaticRotation(false);
 viewer.setAttribute('camera-orbit', {front:'0deg 75deg 110%',back:'180deg 75deg 110%',top:'0deg 5deg 115%',bottom:'0deg 175deg 115%'}[button.dataset.view]);
});
const wrap = document.querySelector('.stage-wrap');
const fullscreenButton = document.querySelector('#fullscreen');
function updateExpanded() {
 const expanded = document.fullscreenElement === wrap || wrap.classList.contains('expanded');
 fullscreenButton.textContent = expanded ? 'Cerrar vista' : 'Ampliar';
 fullscreenButton.setAttribute('aria-expanded', String(expanded));
 document.body.classList.toggle('viewer-open',expanded);
 if(expanded){wrap.setAttribute('role','dialog');wrap.setAttribute('aria-modal','true');wrap.setAttribute('aria-label','Vista ampliada de '+selected.name);fullscreenButton.focus();}
 else{wrap.removeAttribute('role');wrap.removeAttribute('aria-modal');wrap.removeAttribute('aria-label');}
}
fullscreenButton.addEventListener('click', async () => {
 if (document.fullscreenElement === wrap) await document.exitFullscreen();
 else if (wrap.classList.contains('expanded')) wrap.classList.remove('expanded');
 else {
  try {if (!wrap.requestFullscreen) throw new Error('fullscreen unavailable'); await wrap.requestFullscreen();}
  catch {wrap.classList.add('expanded');}
 }
 updateExpanded();
});
document.addEventListener('fullscreenchange',updateExpanded);
document.addEventListener('keydown', event => {
 if(event.key==='Tab' && (wrap.classList.contains('expanded') || document.fullscreenElement===wrap)){
  const controls=[viewer,...wrap.querySelectorAll('button:not([disabled])')];
  const first=controls[0],last=controls[controls.length-1];
  if(event.shiftKey && (document.activeElement===first || !wrap.contains(document.activeElement))){event.preventDefault();last.focus();}
  else if(!event.shiftKey && (document.activeElement===last || !wrap.contains(document.activeElement))){event.preventDefault();first.focus();}
 }
 if (event.key === 'Escape' && wrap.classList.contains('expanded')) {wrap.classList.remove('expanded');updateExpanded();fullscreenButton.focus();}
});
reduceMotion.addEventListener('change', () => {if (reduceMotion.matches) setAutomaticRotation(false);});
window.addEventListener('pagehide',()=>clearTimeout(loadTimer));
const initialId = new URL(location.href).searchParams.get('figura');
selectFigure(FIGURES.find(figure=>figure.id===initialId)||FIGURES[0]);
// Give a readable fallback if the module cannot initialize (e.g. unsupported browser).
setTimeout(()=>{if(!customElements.get('model-viewer'))showError('Este navegador no pudo iniciar el visor 3D. Prueba con un navegador actualizado o contáctanos.');},15000);
