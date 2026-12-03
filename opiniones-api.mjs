// Historial compartido en Firestore. No guarda comentarios en el navegador.
export class OpinionesError extends Error {
 constructor(code,message){super(message);this.name='OpinionesError';this.code=code;}
}
export function validarOpinion(opinion){
 const datos={nombre:String(opinion.nombre||'').trim(),apellido:String(opinion.apellido||'').trim(),tipo:opinion.tipo,texto:String(opinion.texto||'').trim()};
 if(!datos.nombre||datos.nombre.length>60||!datos.apellido||datos.apellido.length>60)throw new OpinionesError('VALIDACION','Escribe tu nombre y apellido (máximo 60 caracteres cada uno).');
 if(!['positivo','negativo'].includes(datos.tipo))throw new OpinionesError('VALIDACION','Elige una opinión positiva o negativa.');
 if(datos.texto.length<10||datos.texto.length>1500)throw new OpinionesError('VALIDACION','El comentario debe tener entre 10 y 1500 caracteres.');
 return datos;
}
export function crearCliente(config,{fetchFn=globalThis.fetch,storage,now=()=>Date.now(),uuid=()=>globalThis.crypto.randomUUID()}={}){
 if(storage===undefined){try{storage=globalThis.localStorage;}catch{storage=null;}}
 const proyecto=config?.projectId;
 if(!/^[a-z][a-z0-9-]+$/.test(proyecto||'')||!config?.apiKey)throw new OpinionesError('CONFIGURACION','Falta configurar la conexión de opiniones.');
 const coleccion=config.collection||'opiniones_web',limites=config.cooldownCollection||'opiniones_web_limites';
 for(const valor of [coleccion,limites])if(!/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(valor))throw new OpinionesError('CONFIGURACION','Colección inválida.');
 const raiz=`projects/${proyecto}/databases/(default)/documents`;
 const base=`https://firestore.googleapis.com/v1/${raiz}`;
 const clave=encodeURIComponent(config.apiKey),cache='ningen_opiniones_auth_v1';
 let sesion=null;let pendiente=null;
 try{sesion=JSON.parse(storage?.getItem(cache)||'null');}catch{}
 function guardarSesion(s){sesion=s;try{storage?.setItem(cache,JSON.stringify(s));}catch{}}
 async function pedir(url,init){
  const abort=new AbortController();const temporizador=setTimeout(()=>abort.abort(),15000);
  let respuesta;
  try{respuesta=await fetchFn(url,{...init,signal:abort.signal});}catch{throw new OpinionesError('RED','No se pudo conectar. Revisa tu conexión e inténtalo de nuevo.');}finally{clearTimeout(temporizador);}
  let datos;try{datos=await respuesta.json();}catch{throw new OpinionesError('RESPUESTA','El servidor no devolvió una respuesta válida.');}
  if(!respuesta.ok){const code=datos?.error?.status||datos?.error?.message||`HTTP_${respuesta.status}`;throw new OpinionesError(code,'No se pudo completar la solicitud.');}
  return datos;
 }
 async function autenticar(){
  if(sesion?.token&&sesion?.uid&&sesion?.vence>now()+60000)return sesion;
  if(sesion?.refresh){
   try{
    const r=await pedir(`https://securetoken.googleapis.com/v1/token?key=${clave}`,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({grant_type:'refresh_token',refresh_token:sesion.refresh}).toString()});
    guardarSesion({uid:r.user_id,token:r.id_token,refresh:r.refresh_token,vence:now()+Number(r.expires_in)*1000});return sesion;
   }catch(e){if(!['INVALID_REFRESH_TOKEN','TOKEN_EXPIRED','USER_NOT_FOUND','INVALID_ID_TOKEN'].includes(e.code))throw e;sesion=null;try{storage?.removeItem(cache);}catch{}}
  }
  const r=await pedir(`https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${clave}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({returnSecureToken:true})});
  if(!r.localId||!r.idToken)throw new OpinionesError('AUTENTICACION','No se pudo iniciar la sesión de publicación.');
  guardarSesion({uid:r.localId,token:r.idToken,refresh:r.refreshToken,vence:now()+Number(r.expiresIn||3600)*1000});return sesion;
 }
 function stringValue(value){return {stringValue:value};}
 return {
  async listar(){
   const datos=await pedir(`${base}:runQuery?key=${clave}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({structuredQuery:{from:[{collectionId:coleccion}],orderBy:[{field:{fieldPath:'createdAt'},direction:'DESCENDING'}],limit:15}})});
   if(!Array.isArray(datos))throw new OpinionesError('RESPUESTA','No se pudo leer el historial.');
   return datos.filter(x=>x.document).slice(0,15).map(({document:d})=>({id:d.name.split('/').pop(),nombre:d.fields?.nombre?.stringValue||'',apellido:d.fields?.apellido?.stringValue||'',tipo:d.fields?.tipo?.stringValue||'',texto:d.fields?.texto?.stringValue||'',createdAt:d.fields?.createdAt?.timestampValue||''}));
  },
  async publicar(opinion){
   const datos=validarOpinion(opinion);const firma=JSON.stringify(datos);const auth=await autenticar();
   if(!pendiente||pendiente.firma!==firma||pendiente.uid!==auth.uid)pendiente={id:uuid(),firma,uid:auth.uid,intentos:0};
   const reintento=pendiente.intentos++>0;
   const id=pendiente.id;const nombre=`${raiz}/${coleccion}/${id}`;
   const fields=Object.fromEntries(Object.entries({...datos,autor:auth.uid}).map(([k,v])=>[k,stringValue(v)]));
   const body={writes:[{update:{name:nombre,fields},currentDocument:{exists:false},updateTransforms:[{fieldPath:'createdAt',setToServerValue:'REQUEST_TIME'}]},{update:{name:`${raiz}/${limites}/${auth.uid}`,fields:{lastId:stringValue(id)}},updateTransforms:[{fieldPath:'lastAt',setToServerValue:'REQUEST_TIME'}]}]};
   try{await pedir(`${base}:commit?key=${clave}`,{method:'POST',headers:{'Content-Type':'application/json',Authorization:`Bearer ${auth.token}`},body:JSON.stringify(body)});}
   catch(e){
    // Si el servidor publicó pero se perdió la respuesta, el reintento usa el mismo ID.
    if(!reintento||!['ALREADY_EXISTS','FAILED_PRECONDITION','PERMISSION_DENIED'].includes(e.code))throw e;
    const existente=await pedir(`${base}/${coleccion}/${id}?key=${clave}`,{headers:{Authorization:`Bearer ${auth.token}`}});
    if(existente.fields?.autor?.stringValue!==auth.uid||Object.entries(datos).some(([k,v])=>existente.fields?.[k]?.stringValue!==v))throw e;
   }
   pendiente=null;return {id,...datos};
  }
 };
}
