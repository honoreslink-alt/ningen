(()=>{
 const links=[['Inicio','index.html'],['Personajes','index.html#personajes'],['Jugar','jugar.html'],['Ranking','ranking.html'],['Historia','historia.html'],['Tienda','tienda.html'],['Descargar','descargar.html']];
 const current=location.pathname.split('/').pop()||'index.html';
 for(const nav of document.querySelectorAll('header nav')){
  nav.classList.add('ningen-main-nav');nav.setAttribute('aria-label','Navegación principal');nav.replaceChildren(...links.map(([name,url])=>{const a=document.createElement('a');a.textContent=name;a.href=url;if(url===current){a.setAttribute('aria-current','page');a.className='active';}return a;}));
 }
})();
