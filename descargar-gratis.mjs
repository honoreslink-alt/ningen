import {LATEST, publicRelease} from './descarga-version.mjs?v=1';
const $=id=>document.getElementById(id);
const status=$('download-status'),main=$('download-main'),hero=$('download-hero'),details=$('download-details'),retry=$('download-retry');
let busy=false,checkedAt=0;
function ready(v){
 status.textContent='La versión gratuita está disponible.';
 $('download-version').textContent=`Versión ${v.version} · ${new Intl.NumberFormat('es-CL',{maximumFractionDigits:1}).format(v.bytes/1048576)} MiB · Windows`;
 $('download-sha').textContent=v.sha;details.hidden=false;
 main.href=v.url;main.hidden=false;hero.href=v.url;hero.setAttribute('aria-label','Descargar NINGEN gratis para Windows');retry.hidden=true;
}
function pending(message){status.textContent=message;details.hidden=true;main.hidden=true;main.removeAttribute('href');hero.href='#estado';hero.setAttribute('aria-label','Consultar descarga gratuita');retry.hidden=false;}
async function check(){
 if(busy||Date.now()-checkedAt<20000)return;
 busy=true;checkedAt=Date.now();retry.disabled=true;
 try{
  const resp=await fetch(LATEST,{headers:{Accept:'application/vnd.github+json'},signal:AbortSignal.timeout(10000)});
  if(resp.status===404){pending('La nueva versión pública todavía no se ha publicado. Vuelve pronto.');return;}
  if(!resp.ok)throw Error('GitHub no disponible');
  const v=publicRelease(await resp.json());
  if(v)ready(v);else pending('La versión gratuita actual todavía no está disponible o no ha terminado de verificarse. No ofrecemos una versión antigua.');
 }catch{pending('No pudimos verificar la descarga. Reintenta en unos momentos; no descargaremos archivos sin verificar.');}
 finally{retry.disabled=false;busy=false;}
}
retry.addEventListener('click',()=>{if(Date.now()-checkedAt<20000){status.textContent='Espera unos segundos antes de volver a comprobar la versión.';return;}check()});
check();
