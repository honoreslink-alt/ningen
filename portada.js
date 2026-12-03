(() => {
 'use strict';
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
