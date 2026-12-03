(() => {
 'use strict';
 const chapters = window.NINGEN_CAPITULOS || [];
 const $ = id => document.getElementById(id);
 const safeGet = key => {try{return localStorage.getItem(key);}catch{return null;}};
 const safeSet = (key,value) => {try{localStorage.setItem(key,String(value));}catch{}};
 const motion = matchMedia('(prefers-reduced-motion: reduce)');
 let active = -1, frame = 0, saveTimer, resumeRatio = 0;
 let font = Math.max(16,Math.min(28,Number(safeGet('ningen:font')) || (innerWidth <=760 ?18:20)));
 const links = [];
 let backgroundVisible=safeGet('ningen:background')!=='off';
 function setBackground(){
  document.body.classList.toggle('no-background',!backgroundVisible);
  $('toggle-background').setAttribute('aria-pressed',String(backgroundVisible));
  $('toggle-background').textContent=backgroundVisible?'Ocultar fondo':'Mostrar fondo';
  safeSet('ningen:background',backgroundVisible?'on':'off');
 }
 $('toggle-background').addEventListener('click',()=>{backgroundVisible=!backgroundVisible;setBackground();});
 setBackground();

 function paragraphs(text) {
  // Reflow without rewriting any words or punctuation. Break only between sentences.
  const sentences = text.match(/[^.!?…]+(?:[.!?…]+[”»"]*|$)/gu) || [text];
  const result=[]; let current='';
  for(const sentence of sentences){current+=sentence;if(current.trim().length>=340){result.push(current.trim());current='';}}
  if(current.trim())result.push(current.trim());
  return result;
 }
 function setFont(value){
  font=Math.max(16,Math.min(28,value));document.documentElement.style.setProperty('--reading-size',`${font/16}rem`);
  $('font-value').textContent=`${font} px`;
  for(const id of ['font-down','mobile-font-down'])$(id).disabled=font<=16;
  for(const id of ['font-up','mobile-font-up'])$(id).disabled=font>=28;
  safeSet('ningen:font',font);updateProgress();
 }
 function ratio(){const box=$('chapter-text').getBoundingClientRect();const start=scrollY+box.top-70;const span=Math.max(1,box.height-innerHeight+110);return Math.max(0,Math.min(1,(scrollY-start)/span));}
 function updateProgress(){const value=Math.round(ratio()*100);$('reading-progress').value=value;$('progress-value').textContent=`${value} %`;}
 function save(){if(active<0)return;safeSet('ningen:chapter',chapters[active].number);safeSet(`ningen:position:${chapters[active].number}`,ratio());}
 const dialogs=[...document.querySelectorAll('dialog')];
 function closeDialog(d){if(d.open)d.close();}
 function openDialog(id){$(id).showModal();document.body.classList.add('dialog-open');if(id==='chapters-dialog')setTimeout(()=>$(id).querySelector('[aria-current="page"]')?.scrollIntoView({block:'nearest'}),0);}
 dialogs.forEach(d=>{
  d.querySelector('[data-close]').addEventListener('click',()=>closeDialog(d));
  d.addEventListener('close',()=>{if(!dialogs.some(x=>x.open))document.body.classList.remove('dialog-open');});
  d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDialog(d);}});
 });
 function open(index,{initial=false,historyMode='push'}={}){
  if(index<0||index>=chapters.length)return;
  if(!initial)save();active=index;const chapter=chapters[index];
  resumeRatio=Math.max(0,Math.min(1,Number(safeGet(`ningen:position:${chapter.number}`))||0));
  $('resume-position').hidden=resumeRatio<.025||resumeRatio>.98;
  $('chapter-title').textContent=chapter.title;document.title=`${chapter.title} | NINGEN`;
  const num=String(chapter.number).padStart(2,'0');$('chapter-number').textContent=`CAPÍTULO ${num}`;$('mobile-number').textContent=`Capítulo ${num}`;
  $('reading-time').textContent=`${Math.max(1,Math.ceil(chapter.text.trim().split(/\s+/).length/200))} min de lectura`;
  $('chapter-text').replaceChildren(...paragraphs(chapter.text).map(t=>{const p=document.createElement('p');p.textContent=t;return p;}));
  links.forEach(({button,i})=>{if(i===index)button.setAttribute('aria-current','page');else button.removeAttribute('aria-current');});
  for(const [id,i] of [['previous',index-1],['next',index+1]]){$(id).hidden=!chapters[i];$(id).querySelector('span').textContent=chapters[i]?.title||'';}
  $('book-end').hidden=index!==chapters.length-1;
  if(historyMode){const u=new URL(location.href);u.hash=`capitulo-${chapter.number}`;history[historyMode==='replace'?'replaceState':'pushState']({chapter:chapter.number},'',u);}
  safeSet('ningen:chapter',chapter.number);
  dialogs.forEach(closeDialog);
  window.scrollTo({top:0,behavior:'instant'});updateProgress();
  if(!initial)$('chapter-title').focus({preventScroll:true});
 }
 chapters.forEach((chapter,i)=>{
  for(const target of ['desktop-chapters','mobile-chapters']){
   const button=document.createElement('button');button.type='button';button.className='chapter-link';
   const number=document.createElement('span');number.className='number';number.textContent=String(chapter.number).padStart(2,'0');number.setAttribute('aria-hidden','true');
   const name=document.createElement('span');name.textContent=chapter.title;
   button.setAttribute('aria-label',`Capítulo ${chapter.number}: ${chapter.title}`);button.append(number,name);button.addEventListener('click',()=>open(i));$(target).append(button);links.push({button,i});
  }
 });
 $('open-chapters').addEventListener('click',()=>openDialog('chapters-dialog'));
 $('open-settings').addEventListener('click',()=>openDialog('settings-dialog'));
 $('open-navigation').addEventListener('click',()=>openDialog('navigation-dialog'));
 for(const id of ['font-up','mobile-font-up'])$(id).addEventListener('click',()=>setFont(font+2));
 for(const id of ['font-down','mobile-font-down'])$(id).addEventListener('click',()=>setFont(font-2));
 $('previous').addEventListener('click',()=>open(active-1));$('next').addEventListener('click',()=>open(active+1));
 $('back-top').addEventListener('click',()=>{window.scrollTo({top:0,behavior:motion.matches?'instant':'smooth'});$('chapter-title').focus({preventScroll:true});});
 $('resume-position').addEventListener('click',()=>{const box=$('chapter-text').getBoundingClientRect();const start=scrollY+box.top-70;const span=Math.max(1,box.height-innerHeight+110);scrollTo({top:start+resumeRatio*span,behavior:motion.matches?'instant':'smooth'});$('resume-position').hidden=true;});
 addEventListener('scroll',()=>{if(!frame)frame=requestAnimationFrame(()=>{updateProgress();frame=0;});clearTimeout(saveTimer);saveTimer=setTimeout(save,350);},{passive:true});
 addEventListener('resize',updateProgress);addEventListener('pagehide',save);
 function hashIndex(){const n=Number(location.hash.match(/^#capitulo-(\d+)$/)?.[1]);return chapters.findIndex(c=>c.number===n);}
 addEventListener('popstate',()=>{const i=hashIndex();if(i>=0)open(i,{historyMode:null});});
 let i=hashIndex();if(i<0)i=chapters.findIndex(c=>c.number===Number(safeGet('ningen:chapter')));if(i<0)i=0;
 if(chapters.length){open(i,{initial:true,historyMode:'replace'});setFont(font);}
})();
