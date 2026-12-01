(() => {
  'use strict';
  const chapters = window.NINGEN_CAPITULOS || [];
  const list = document.getElementById('chapters');
  const reader = document.getElementById('reader');
  const scroll = document.getElementById('reader-scroll');
  const pages = document.getElementById('pages');
  const title = document.getElementById('reader-title');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let active = null, zoom = 100, animation = null;
  const buttons = [];
  function zoomTo(value) {
    zoom = Math.max(75, Math.min(180, value));
    pages.style.width = `${zoom}%`;
    document.getElementById('zoom-out').disabled = zoom <= 75;
    document.getElementById('zoom-in').disabled = zoom >= 180;
  }
  function close() {
    if (active === null) return;
    const button = buttons[active];
    if (animation) animation.cancel();
    reader.hidden = true;
    button.setAttribute('aria-expanded', 'false');
    active = null;
    button.focus({preventScroll:true});
  }
  function open(index) {
    if (active === index) { close(); return; }
    if (animation) animation.cancel();
    buttons.forEach((button, i) => button.setAttribute('aria-expanded', String(i === index)));
    active = index;
    const chapter = chapters[index];
    title.textContent = chapter.title;
    document.getElementById('reader-number').textContent = `CAPÍTULO ${String(chapter.number).padStart(2,'0')}`;
    pages.replaceChildren(...chapter.pages.map((src, i) => {
      const image = document.createElement('img');
      image.src = src;
      image.alt = `${chapter.title}, página ${i + 1}`;
      image.loading = i ? 'lazy' : 'eager';
      image.decoding = 'async';
      image.addEventListener('error', () => {
        const error = document.createElement('p');
        error.className = 'reader-error';
        error.textContent = `No se pudo cargar la página ${i+1}. Revisa que la carpeta assets/historia se haya subido completa.`;
        image.replaceWith(error);
      }, {once:true});
      return image;
    }));
    zoomTo(100);
    reader.hidden = false;
    scroll.scrollTop = 0;
    scroll.scrollLeft = 0;
    // Start at the selected thumbnail, then unfold into the LEFT landscape.
    const from = buttons[index].getBoundingClientRect();
    const to = reader.getBoundingClientRect();
    if (!reduceMotion.matches && reader.animate) {
      animation = reader.animate([
        {transform:`translate(${from.left-to.left}px, ${from.top-to.top}px) scale(${from.width/to.width}, ${from.height/to.height})`,opacity:0.2},
        {transform:'translate(0,0) scale(1,1)',opacity:1}
      ], {duration:440,easing:'cubic-bezier(.2,.75,.2,1)'});
    }
    title.focus({preventScroll:true});
    if (window.innerWidth <= 850) reader.scrollIntoView({behavior:reduceMotion.matches?'instant':'smooth',block:'start'});
  }
  chapters.forEach((chapter,index) => {
    const button = document.createElement('button');
    button.className = 'chapter';
    button.type = 'button';
    button.setAttribute('aria-controls','reader');
    button.setAttribute('aria-expanded','false');
    const number = document.createElement('span');
    number.textContent = `CAPÍTULO ${String(chapter.number).padStart(2,'0')}`;
    const name = document.createElement('strong');
    name.textContent = chapter.title;
    button.append(number,name);
    button.addEventListener('click', () => open(index));
    buttons.push(button);
    list.append(button);
  });
  document.getElementById('close-reader').addEventListener('click', close);
  document.getElementById('zoom-in').addEventListener('click', () => zoomTo(zoom+10));
  document.getElementById('zoom-out').addEventListener('click', () => zoomTo(zoom-10));
  document.addEventListener('keydown', event => {if(event.key === 'Escape') close();});
})();
