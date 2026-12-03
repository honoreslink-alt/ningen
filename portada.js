(() => {
 'use strict';
 // Mide el menú real para encajar la portada bajo él, incluso al cambiar el zoom.
 const cabecera=document.querySelector('body > header');
 const ajustarCabecera=()=>{
  if(cabecera)document.documentElement.style.setProperty('--alto-menu',`${Math.ceil(cabecera.getBoundingClientRect().height)}px`);
 };
 ajustarCabecera();
 if(cabecera&&typeof ResizeObserver!=='undefined')new ResizeObserver(ajustarCabecera).observe(cabecera);
 window.addEventListener('resize',ajustarCabecera,{passive:true});
 // Rol integrado a cada tarjeta del carrusel existente.
 const roles={"arquero": "Distancia", "monje": "Duelista", "la-tejedora": "Protectora", "la-verdad": "Control", "umbral": "Táctico", "ogro": "Tanque", "patriarca": "Apoyo", "profesor": "Estratega", "templario": "Vanguardia", "faker": "Ilusionista", "lican-ray": "Asesino", "one-for-pubi": "Sanador"};
 document.querySelectorAll('#cards .character').forEach(tarjeta=>{
  const nombre=tarjeta.querySelector('span');
  if(!nombre||nombre.querySelector('.personaje-rol'))return;
  const id=(tarjeta.querySelector('img')?.getAttribute('src')||'').split('v4-')[1]?.replace('.webp','');
  const rol=roles[id];if(!rol)return;
  const etiqueta=document.createElement('small');etiqueta.className='personaje-rol';etiqueta.textContent=rol;
  tarjeta.setAttribute('aria-label',`${nombre.textContent.trim()} · ${rol}`);nombre.append(etiqueta);
 });
 const abrir=document.getElementById('ver-jugada');
 const modal=document.getElementById('jugada-modal');
 const cerrar=document.getElementById('cerrar-jugada');
 const video=document.getElementById('jugada-video');
 const error=document.getElementById('jugada-error');
 if(!abrir||!modal||!cerrar||!video)return;
 let desbordamiento='';
 abrir.addEventListener('click',()=>{
  if(typeof modal.showModal!=='function'){window.location.href='assets/video/arquero-q.mp4';return;}
  desbordamiento=document.body.style.overflow;
  modal.showModal();document.body.style.overflow='hidden';cerrar.focus();
  video.play().catch(()=>{ /* Los controles nativos permiten iniciar si el navegador bloquea la reproducción. */ });
 });
 cerrar.addEventListener('click',()=>modal.close());
 modal.addEventListener('click',e=>{
  if(e.target!==modal)return;
  const r=modal.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();
 });
 modal.addEventListener('close',()=>{video.pause();document.body.style.overflow=desbordamiento;abrir.focus();});
 video.addEventListener('error',()=>{error.hidden=false;});
 video.querySelector('source')?.addEventListener('error',()=>{error.hidden=false;});
})();
