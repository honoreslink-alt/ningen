(() => {
 "use strict";
 const HEROES=window.NINGEN_HEROES, ROOT="assets/habilidades/", LETTERS=["Q","W","E"];
 const $=id=>document.getElementById(id);
 const animation=$("animation"), game=$("game-video"), screen=$("screen");
 let hero=HEROES[0], selected=-1, gameIndex=0, revision=0, clips=[], variantIndex=0;
 const el=(tag,cl,txt)=>{const e=document.createElement(tag);if(cl)e.className=cl;if(txt!=null)e.textContent=txt;return e};
 function currentClip(){const s=hero.skills[selected];return s&&(s.variants?.[variantIndex]||s)}
 function cost(h,i){return h.id==="faker"&&i===2?"Variable":h.id==="ogro"&&i===2?"1–4 FE":h.cost[i]+" FE"}
 function range(h,i){return h.ranges[i]===99?"Alcance ∞":h.ranges[i]===0?"Sobre ti":typeof h.ranges[i]==="number"?"Alcance "+h.ranges[i]:"Variable"}
 function clock(seconds){const n=Number.isFinite(seconds)?seconds:0;return n.toFixed(1).replace(".",",")+" s"}
 function safeLocal(path){return typeof path==="string"&&/^[A-Za-z0-9_.\/ -]+\.mp4$/i.test(path)&&!path.includes("..")&&!path.startsWith("/")&&!path.includes(":")}
 function resetMedia(v){v.pause();v.removeAttribute("src");v.load()}
 function updateProgress(){
  const duration=Number.isFinite(animation.duration)?animation.duration:0, t=animation.currentTime||0;
  const percent=duration?Math.min(100,t/duration*100):0;
  $("progress").style.width=percent+"%";$("progress").parentElement.setAttribute("aria-valuenow",String(Math.round(percent)));
  $("time").textContent=clock(t)+(duration?" / "+clock(duration):"");
 }
 function splashImage(){
  const img=$("splash"),id=hero.id,paths=["assets/splashes/"+id+".webp",ROOT+"splashes/"+id+".webp",ROOT+"retratos/"+hero.portrait];let n=0;
  img.alt="Splash art original de "+hero.name;
  const use=()=>{if(hero.id!==id)return;img.src=paths[n];$("splash-wrap").style.setProperty("--splash-bg",'url("'+paths[n]+'")')};
  img.onerror=()=>{if(n<paths.length-1){n++;use()}};use();
 }
 function showSplash(){animation.hidden=true;$("splash-wrap").hidden=false;$("stage-key").textContent="SPLASH ART"}
 function showAnimation(){animation.hidden=false;$("splash-wrap").hidden=true;$("stage-key").textContent="HABILIDAD "+LETTERS[selected]}
 const roster=$("roster");
 for(const h of HEROES){
  const b=el("button","hero-btn");b.type="button";b.dataset.hero=h.id;b.setAttribute("aria-pressed","false");
  const img=el("img");img.src=ROOT+"retratos/"+h.portrait;img.alt="";img.decoding="async";
  const label=el("span");label.append(el("strong","",h.name),el("small","",h.role));
  b.append(img,label,el("span","arrow","›")); b.addEventListener("click",()=>chooseHero(h));roster.append(b)
 }
 function drawSkills(){
  $("skills").replaceChildren(...hero.skills.map((s,i)=>{
   const b=el("button","skill-btn");b.type="button";b.dataset.skill=String(i);b.setAttribute("aria-pressed",String(i===selected));b.setAttribute("aria-label",LETTERS[i]+" · "+s.name+" · "+cost(hero,i));
   const label=el("span");label.append(el("strong","",s.name),el("small","",range(hero,i)));b.append(el("span","",LETTERS[i]),label,el("span","skill-cost",cost(hero,i)));
   b.addEventListener("click",()=>chooseSkill(i));return b;
  }))
 }
 function resetGame(){resetMedia(game);game.hidden=true;$("game-placeholder").hidden=false;$("game-list").hidden=true;$("game-list").replaceChildren();clips=[]}
 function chooseHero(h){
  hero=h;selected=-1;variantIndex=0;revision++;
  resetMedia(animation);resetGame();splashImage();showSplash();updateProgress();
  roster.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.hero===hero.id)));
  document.documentElement.style.setProperty("--hero",hero.color);drawSkills();
  $("hero-name").textContent=hero.name;$("hero-role").textContent=hero.role;
  $("passive-name").textContent=hero.passive.name;$("passive-detail").textContent=hero.passive.detail;$("passive-description").textContent=hero.passive.description;
  $("detail-letter").textContent="✦";$("detail-key").textContent="LISTO PARA COMENZAR";$("skill-name").textContent="Elige Q, W o E";$("skill-summary").textContent="Pulsa una habilidad para ver cómo se ejecuta."; 
  $("skill-description").textContent="Selecciona una habilidad con el teclado o los botones de la izquierda.";
  $("skill-fe").hidden=true;$("variants").hidden=true;$("variants").replaceChildren();$("replay").disabled=true;
  $("stage-status").textContent="";$("game-skill").textContent=hero.name;$("game-status").textContent="Selecciona Q, W o E para ver la habilidad en combate.";
 }
 function chooseSkill(i){
  selected=i;variantIndex=0;revision++;const token=revision,s=hero.skills[i],key=LETTERS[i];
  drawSkills();$("detail-letter").textContent=key;$("detail-key").textContent="HABILIDAD "+key;$("skill-name").textContent=s.name;
  $("skill-summary").textContent=s.detail.replace(/^⚡\s*/,"");$("skill-fe").textContent=cost(hero,i);$("skill-fe").hidden=false;$("skill-description").textContent=s.description;
  $("variants").hidden=!s.variants?.length;$("variants").replaceChildren();
  if(s.variants?.length){$("variants").append(el("span","","VARIANTE"));for(const [index,v] of s.variants.entries()){const b=el("button","",v.title);b.type="button";b.dataset.variant=String(index);b.setAttribute("aria-pressed",String(index===0));b.addEventListener("click",()=>{variantIndex=index;revision++;$("variants").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(Number(x.dataset.variant)===variantIndex)));setupGameplay(s,revision);playAnimation(revision)});$("variants").append(b)}}
  setupGameplay(s,token);playAnimation(token);
 }
 function setupGameplay(s,token){
  resetGame();$("game-skill").textContent=hero.name+" · "+LETTERS[selected];
  const source=currentClip()?.gameplay??s.gameplay;
  clips=Array.isArray(source)?source.filter(c=>c&&safeLocal(c.file)):[];gameIndex=0;
  $("game-list").hidden=clips.length===0;
  if(clips.length){
   $("game-status").textContent="Ejemplos de esta habilidad en el combate real.";
   for(const [index,c] of clips.entries()){
    const b=el("button","",c.title||"Jugada "+(index+1));b.type="button";b.dataset.clip=String(index);b.setAttribute("aria-pressed","false");
    b.addEventListener("click",()=>loadGameplay(index,true,revision));$("game-list").append(b);
   }
   loadGameplay(0,true,token);
  }else $("game-status").textContent="No hay grabación de esta variante; elige la otra para ver un ejemplo real.";
 }
 function playAnimation(token=revision){
  const s=currentClip();resetMedia(animation);updateProgress();
  $("replay").disabled=!s?.clip;$("stage-status").textContent="";
  if(!s?.clip){showSplash();$("stage-status").textContent="Animación 2D pendiente de recuperar";return}
  animation.src=ROOT+"clips/"+s.clip;animation.poster=ROOT+"posters/"+s.poster;
  showAnimation();animation.play().catch(()=>{if(token===revision){showSplash();$("stage-status").textContent="Vuelve a pulsar "+LETTERS[selected]+" para reproducir."}});
 }
 function loadGameplay(index,play,token){
  const c=clips[index];if(!c)return;
  gameIndex=index;resetMedia(game);game.hidden=false;$("game-placeholder").hidden=true;
  game.src=ROOT+"jugabilidad/"+c.file;game.muted=true;
  $("game-list").querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(Number(b.dataset.clip)===gameIndex)));
  if(play)game.play().catch(()=>{if(token===revision)$("game-status").textContent="Pulsa reproducir en el video de jugabilidad."});
 }
 animation.addEventListener("timeupdate",updateProgress);animation.addEventListener("loadedmetadata",updateProgress);
 animation.addEventListener("playing",()=>{$("stage-status").textContent=""});
 animation.addEventListener("ended",()=>{updateProgress();showSplash()});
 animation.addEventListener("error",()=>{if(animation.getAttribute("src")){showSplash();$("stage-status").textContent="No se pudo cargar el clip. Vuelve a intentarlo."}});
 game.addEventListener("error",()=>{if(game.getAttribute("src"))$("game-status").textContent="No se pudo cargar este video de jugabilidad."});
 $("replay").addEventListener("click",()=>{if(selected>=0){revision++;setupGameplay(hero.skills[selected],revision);playAnimation(revision)}});
 $("fullscreen").addEventListener("click",async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if(screen.requestFullscreen)await screen.requestFullscreen();else if(!animation.hidden&&animation.webkitEnterFullscreen)animation.webkitEnterFullscreen();else $("stage-status").textContent="Tu navegador no permite pantalla completa."}catch(e){$("stage-status").textContent="No se pudo ampliar la pantalla."}});
 document.addEventListener("keydown",e=>{if(e.ctrlKey||e.altKey||e.metaKey||e.repeat||["INPUT","TEXTAREA","SELECT","VIDEO"].includes(e.target.tagName))return;const i=LETTERS.indexOf(e.key.toUpperCase());if(i>=0){e.preventDefault();chooseSkill(i)}});
 const requested=new URLSearchParams(location.search).get("personaje");
 chooseHero(HEROES.find(h=>h.id===requested)||hero);
})();
