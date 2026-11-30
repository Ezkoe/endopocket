'use strict';
module.exports=async(root)=>{
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');const source=fs.readFileSync(path.join(root,'sw.js'),'utf8');
const results=[];const assert=(x,msg='Asserzione non soddisfatta')=>{if(!x)throw Error(msg)};
async function test(name,fn){try{await fn();results.push({name,pass:true});}catch(e){results.push({name,pass:false,error:e.message});}}
const scope='https://ezkoe.github.io/endopocket/', handlers={}, stores=new Map();let skipped=0,claimed=0,failInstall=false,networkCalls=0;
const key=req=>typeof req==='string'?req:req.url;
const caches={open:async name=>{if(!stores.has(name))stores.set(name,new Map());const map=stores.get(name);return {addAll:async requests=>{for(const req of requests){if(failInstall)throw Error('rete assente');const url=new URL(key(req));const rel=url.pathname.replace('/endopocket/','')||'index.html';assert(fs.existsSync(path.join(root,rel)),'Asset mancante: '+rel);map.set(url.href,new Response(fs.readFileSync(path.join(root,rel))));}},match:async(req,opts)=>{const url=new URL(key(req));if(opts?.ignoreSearch)url.search='';return map.get(url.href)?.clone();},delete:async req=>map.delete(key(req))};},keys:async()=>[...stores.keys()],delete:async name=>stores.delete(name)};
const self={registration:{scope},location:new URL(scope),clients:{claim:async()=>claimed++},skipWaiting:()=>skipped++,addEventListener:(name,fn)=>handlers[name]=fn};
const ctx=vm.createContext({self,caches,URL,Request,Response,fetch:async()=>{networkCalls++;throw Error('OFFLINE');}});vm.runInContext(source,ctx,{filename:'sw.js'});
async function lifecycle(name,extra={}){let pending;handlers[name]({...extra,waitUntil:p=>pending=p});await pending;}
async function request(url,mode='same-origin',method='GET'){let pending;handlers.fetch({request:{url,mode,method},respondWith:p=>pending=p});return pending?await pending:null;}
await test('SW: installazione atomica, tutti gli asset reali precached sotto /endopocket/',async()=>{await lifecycle('install');assert(stores.size===1);assert([...stores.values()][0].size===12);assert(skipped===0,'Non aggiornare forzatamente la prima versione');});
await test('SW: navigazione offline e percorso GitHub Pages',async()=>{const r=await request(scope+'una-pagina','navigate');assert(r.status===200);assert((await r.text()).includes('EndoPocket'));assert(networkCalls===0);});
await test('SW: catalogo, JS, CSS e icone realmente recuperati offline',async()=>{for(const rel of ['drug-data.js','core.js','app.js','styles.css','icons/icon-192.png','icons/apple-touch-icon.png','manifest.webmanifest']){const response=await request(scope+rel);assert(response?.status===200,rel);assert((await response.arrayBuffer()).byteLength>0,rel);}assert(networkCalls===0);});
await test('SW: query string asset non rompe il recupero offline',async()=>{assert((await request(scope+'app.js?v=1')).status===200);assert(networkCalls===0);});
await test('SW: fonti esterne, POST e altri repository non intercettati',async()=>{assert(await request('https://www.aifa.gov.it/nota-100')===null);assert(await request(scope+'index.html','same-origin','POST')===null);assert(await request('https://ezkoe.github.io/altro/index.html')===null);});
await test('SW: status pronto solo con cache completa',async()=>{let reply;await lifecycle('message',{data:{type:'CACHE_STATUS'},ports:[{postMessage:v=>reply=v}]});assert(reply.ready);const map=[...stores.values()][0];const saved=map.get(scope+'core.js');map.delete(scope+'core.js');await lifecycle('message',{data:{type:'CACHE_STATUS'},ports:[{postMessage:v=>reply=v}]});assert(!reply.ready);map.set(scope+'core.js',saved);});
await test('SW: attivazione conserva cache di altre applicazioni',async()=>{stores.set('another-app',new Map());stores.set('endopocket:/endopocket/:old',new Map());stores.set('endopocket:/altro/:old',new Map());await lifecycle('activate');assert(claimed===1);assert(stores.has('another-app'));assert(stores.has('endopocket:/altro/:old'));assert(!stores.has('endopocket:/endopocket/:old'));});
await test('SW: aggiornamento attivato con messaggio esplicito',async()=>{await lifecycle('message',{data:{type:'SKIP_WAITING'},ports:[]});assert(skipped===1);});
await test('SW: installazione fallita non lascia cache parziale',async()=>{failInstall=true;let failed=false;try{await lifecycle('install');}catch{failed=true;}assert(failed);assert(![...stores.keys()].some(k=>k.startsWith('endopocket:/endopocket/:')));assert(stores.has('another-app'));});
for(const r of results)console.log(`${r.pass?'PASS':'FAIL'} ${r.name}${r.error?' — '+r.error:''}`);
return results;
};
