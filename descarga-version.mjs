// Contrato de actualizaciones_modelo.gd del juego.
export const REPO='honoreslink-alt/ningen';
export const EXE='NINGEN_Windows.exe';
export const MAX_BYTES=1610612736;
export const LATEST='https://api.github.com/repos/'+REPO+'/releases/latest';
// La edición anterior (0.6.5) no corresponde al lanzamiento aprobado.
// Primer release público nuevo debe publicarse después de esta fecha.
const RELEASE_NOT_BEFORE=Date.parse('2026-12-31T06:00:00Z');
const OLD=[0,0,6,5];
function version(t){const m=typeof t==='string'&&t.match(/^v?(\d{1,8})\.(\d{1,8})\.(\d{1,8})$/);return m?[m[2].length===3&&m[3].length===3?1:0,+m[1],+m[2],+m[3]]:null;}
function newer(a,b){for(let i=0;i<4;i++){if(a[i]!==b[i])return a[i]>b[i];}return false;}
export function publicRelease(d){
 if(!d||typeof d.draft!=='boolean'||typeof d.prerelease!=='boolean'||d.draft||d.prerelease)return null;
 const tag=d.tag_name,v=version(tag);
 if(!v||!newer(v,OLD)||!(Date.parse(d.published_at)>=RELEASE_NOT_BEFORE)||!Array.isArray(d.assets))return null;
 const a=d.assets.find(a=>a?.name===EXE);
 const expected='https://github.com/'+REPO+'/releases/download/'+tag+'/'+EXE;
 if(!a||a.state!=='uploaded'||a.browser_download_url!==expected||!Number.isSafeInteger(a.size)||a.size<1024||a.size>MAX_BYTES||!/^sha256:[a-f0-9]{64}$/i.test(a.digest||''))return null;
 return {version:tag.replace(/^v/,''),url:expected,bytes:a.size,sha:a.digest.slice(7).toLowerCase()};
}
