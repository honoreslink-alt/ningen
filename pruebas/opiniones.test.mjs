import test from 'node:test';
import assert from 'node:assert/strict';
import {crearCliente,validarOpinion} from '../opiniones-api.mjs';
const config={projectId:'ningen-prueba',apiKey:'clave-de-prueba'};
const valido={nombre:'Ana',apellido:'Pérez',tipo:'positivo',texto:'Me gustó la estrategia del juego.'};
const respuesta=(data,ok=true,status=200)=>({ok,status,json:async()=>data});
const storage=()=>{const m=new Map();return{getItem:k=>m.get(k)||null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)}};
test('el historial consulta solo 15, ordenados por fecha descendente, sin crear usuarios',async()=>{
 let llamadas=0;
 const c=crearCliente(config,{storage:storage(),fetchFn:async(url,init)=>{llamadas++;assert.ok(url.includes(':runQuery'));const q=JSON.parse(init.body).structuredQuery;assert.equal(q.limit,15);assert.equal(q.orderBy[0].direction,'DESCENDING');return respuesta(Array.from({length:20},(_,i)=>({document:{name:`opiniones/${i}`,fields:{nombre:{stringValue:'Ana'},texto:{stringValue:'<script>texto visible</script>'}}}})));}});
 const lista=await c.listar();assert.equal(lista.length,15);assert.equal(llamadas,1);assert.equal(lista[0].texto,'<script>texto visible</script>');
});
test('rechaza datos inválidos antes de cualquier solicitud',async()=>{
 let llamadas=0;const c=crearCliente(config,{storage:storage(),fetchFn:async()=>{llamadas++;}});
 await assert.rejects(c.publicar({...valido,nombre:'   '}),e=>e.code==='VALIDACION');
 await assert.rejects(c.publicar({...valido,tipo:'otro'}),e=>e.code==='VALIDACION');
 await assert.rejects(c.publicar({...valido,texto:'corto'}),e=>e.code==='VALIDACION');assert.equal(llamadas,0);
 assert.equal(validarOpinion({...valido,nombre:' Ana '}).nombre,'Ana');
});
test('publicar envía comentario y límite en un solo commit con fechas del servidor',async()=>{
 const calls=[];const c=crearCliente(config,{storage:storage(),uuid:()=> 'comentario-1',fetchFn:async(url,init)=>{calls.push({url,init});if(url.includes('signUp'))return respuesta({localId:'autor-1',idToken:'token-prueba',refreshToken:'refresh-prueba',expiresIn:'3600'});return respuesta({writeResults:[]});}});
 const r=await c.publicar(valido);assert.equal(r.id,'comentario-1');assert.equal(calls.length,2);
 const commit=JSON.parse(calls[1].init.body);assert.equal(commit.writes.length,2);assert.equal(commit.writes[0].currentDocument.exists,false);
 assert.equal(commit.writes[0].update.fields.autor.stringValue,'autor-1');assert.equal(commit.writes[1].update.fields.lastId.stringValue,'comentario-1');
 assert.equal(commit.writes[0].updateTransforms[0].setToServerValue,'REQUEST_TIME');assert.equal(commit.writes[1].updateTransforms[0].setToServerValue,'REQUEST_TIME');
 assert.ok(calls[1].init.headers.Authorization.startsWith('Bearer '));
});
test('un rechazo del servidor no se presenta como publicación exitosa',async()=>{
 const c=crearCliente(config,{storage:storage(),uuid:()=> 'comentario-1',fetchFn:async(url)=>url.includes('signUp')?respuesta({localId:'autor',idToken:'t',expiresIn:'3600'}):respuesta({error:{status:'PERMISSION_DENIED'}},false,403)});
 await assert.rejects(c.publicar(valido),e=>e.code==='PERMISSION_DENIED');
});
test('tras una respuesta perdida, reutiliza el ID y confirma la publicación existente',async()=>{
 let n=0;let ids=0;const c=crearCliente(config,{storage:storage(),uuid:()=>{ids++;return 'mismo-id';},fetchFn:async(url)=>{
 if(url.includes('signUp'))return respuesta({localId:'autor',idToken:'t',expiresIn:'3600'});
 if(url.includes(':commit')){n++;if(n===1)throw Error('sin red');return respuesta({error:{status:'ALREADY_EXISTS'}},false,409);}
 return respuesta({fields:Object.fromEntries(Object.entries({...valido,autor:'autor'}).map(([k,v])=>[k,{stringValue:v}]))});
 }});
 await assert.rejects(c.publicar(valido),e=>e.code==='RED');const r=await c.publicar(valido);assert.equal(r.id,'mismo-id');assert.equal(ids,1);
});
test('autenticación anónima desactivada produce error y no intenta publicar',async()=>{
 let n=0;const c=crearCliente(config,{storage:storage(),fetchFn:async()=>{n++;return respuesta({error:{message:'OPERATION_NOT_ALLOWED'}},false,400);}});
 await assert.rejects(c.publicar(valido),e=>e.code==='OPERATION_NOT_ALLOWED');assert.equal(n,1);
});
test('el historial no inventa comentarios si falla la conexión',async()=>{
 const c=crearCliente(config,{storage:storage(),fetchFn:async()=>{throw Error('sin conexión');}});
 await assert.rejects(c.listar(),e=>e.code==='RED');
});
