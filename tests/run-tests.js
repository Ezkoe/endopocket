/* Eseguibile con Node >=18: node tests/node-runner.cjs, oppure aprire tests/index.html. */
(async function(){
'use strict';
const C=EndoCore, D=ENDO_DB.drugs, results=[];
function test(name,fn){try{fn();results.push({name,pass:true});}catch(e){results.push({name,pass:false,error:e.message});}}
const assert=(x,msg='Asserzione non soddisfatta')=>{if(!x)throw Error(msg);};
const eq=(a,b)=>assert(JSON.stringify(a)===JSON.stringify(b),JSON.stringify(a)+' ≠ '+JSON.stringify(b));
const drug=id=>{const d=D.find(d=>d.id===id);assert(d,'Scheda mancante: '+id);return d;};
const level=(id,n,dialysis=false,cont=false)=>C.renal(drug(id),n,dialysis,cont).level;
test('Catalogo: ID unici e campi clinici completi',()=>{assert(D.length>=45);eq(new Set(D.map(d=>d.id)).size,D.length);for(const d of D){for(const k of ['id','brand','active','group','dose','timing','titration','preview','verification','strengths'])assert(typeof d[k]==='string'&&d[k].length>2,d.id+':'+k);for(const k of ['baseline','followup','ci','precautions','sources'])assert(Array.isArray(d[k])&&d[k].length,d.id+':'+k);assert(d.renal.text.length);for(const id of d.components)assert(D.some(x=>x.id===id),id);}});
test('Fonti: ogni scheda ha URL HTTPS di fonte primaria',()=>{for(const d of D)for(const s of d.sources){const url=new URL(s.url);assert(url.protocol==='https:');assert(/(^|\.)(ema.europa.eu|aifa.gov.it|abiogen.it|bayer.it|aemps.es|hpra.ie)$/.test(url.hostname),'Fonte inattesa '+url.hostname);}});
test('Fasce renali ordinate',()=>{for(const d of D){let n=-1;for(const b of d.renal.bands){assert(b.below>n,d.id);n=b.below;}}});
test('Ricerca nome commerciale, alias e principio attivo',()=>{for(const [q,id] of [['trajenta','linagliptin'],['LINAGLIPTIN','linagliptin'],['metformina','metformina-ir'],['glucophage','metformina-ir'],['semaglutide orale','semaglutide-orale'],['DIESMIT','sitagliptin-metformina-rm']])assert(C.filter(D,{query:q}).some(x=>x.id===id),q);});
test('Ricerca combinazione: parole in ordine libero',()=>assert(C.filter(D,{query:'metformina dapagliflozin'}).some(x=>x.id==='dapagliflozin-metformina')));
test('Ricerca: accenti, punteggiatura e input vuoto',()=>{eq(C.normalize('  più-GRàNDE  '),'piu grande');assert(C.filter(D,{query:''}).length>0);eq(C.filter(D,{query:'inesistente1234'}).length,0);});
test('Preferiti: filtraggio e persistenza',()=>{eq(C.filter(D,{favorites:['linagliptin']}).map(d=>d.id),['linagliptin']);const obj={};const s={getItem:k=>obj[k]??null,setItem:(k,v)=>obj[k]=v};assert(C.save(s,'f',['a']));eq(C.load(s,'f',[]),['a']);});
test('Storage assente/corrotto: nessun blocco dell’app',()=>{eq(C.load(null,'f',[]),[]);eq(C.load({getItem:()=>'{bad'},'f',[]),[]);assert(!C.save({setItem:()=>{throw Error();}},'f',[]));});
test('Filtro per classe e archivio',()=>{assert(C.filter(D,{group:'DPP4'}).every(d=>d.group==='DPP4'));assert(!C.filter(D,{}).some(d=>d.status==='historic'));assert(C.filter(D,{historic:true}).some(d=>d.id==='qtrilmet'));});
test('Parsing eGFR: virgola, zero, vuoto, limiti',()=>{eq(C.parseRenal('45,5').value,45.5);eq(C.parseRenal('0').value,0);eq(C.parseRenal('').value,null);assert(C.parseRenal('-1').error);assert(C.parseRenal('201').error);assert(C.parseRenal('x').error);});
test('Sitagliptin: confini30/45 e dialisi',()=>{eq(level('sitagliptin',29.9),'adjust');assert(C.renal(drug('sitagliptin'),29.9).text.includes('25'));assert(C.renal(drug('sitagliptin'),30).text.includes('50'));eq(level('sitagliptin',45),'standard');assert(C.renal(drug('sitagliptin'),null,true).text.includes('25'));});
test('Metformina: confini30/45/60',()=>{eq(level('metformina-ir',29.9),'contraindicated');eq(level('metformina-ir',30),'adjust');eq(level('metformina-ir',45),'adjust');eq(level('metformina-ir',60),'standard');eq(level('metformina-ir',null,true),'contraindicated');});
test('SGLT2: diversi limiti per nuovo inizio',()=>{eq(level('empagliflozin',19.9),'avoid');eq(level('empagliflozin',20),'caution');eq(level('dapagliflozin',24.9),'avoid');eq(level('dapagliflozin',25),'caution');eq(level('canagliflozin',29.9),'avoid');eq(level('ertugliflozin',44.9),'avoid');});
test('Inizio/continuazione distinti negli SGLT2',()=>{eq(level('canagliflozin',25,false,true),'caution');assert(C.renal(drug('canagliflozin'),25,false,true).text.includes('300'));eq(level('ertugliflozin',35,false,true),'caution');eq(level('ertugliflozin',29,false,true),'avoid');});
test('Associazioni: Vokanamet più restrittivo di Invokana',()=>{eq(level('canagliflozin-metformina',50),'avoid');eq(level('canagliflozin-metformina',50,false,true),'adjust');eq(level('canagliflozin-metformina',40,false,true),'avoid');eq(level('canagliflozin',40),'adjust');});
test('Eucreas/Vipdomet: rapporto fisso da adattare sotto60',()=>{eq(level('vildagliptin-metformina',59),'adjust');eq(level('alogliptin-metformina',59),'adjust');});
test('Komboglyze: nuovo inizio contro continuazione selezionata',()=>{eq(level('saxagliptin-metformina',35),'avoid');eq(level('saxagliptin-metformina',35,false,true),'adjust');assert(C.renal(drug('saxagliptin-metformina'),35,false,true).text.includes('una volta'));});
test('Segluromet/Qtern/Steglujan: interruzione sotto45',()=>{for(const id of ['ertugliflozin-metformina','saxagliptin-dapagliflozin','ertugliflozin-sitagliptin']){eq(level(id,44,false,true),'avoid');eq(level(id,45),'standard');}});
test('CrCl: nessun falso via libera usando eGFR',()=>{for(const id of ['alogliptin','vildagliptin','acarbosio','pioglitazone','alogliptin-pioglitazone','pioglitazone-glimepiride'])eq(level(id,60),'unknown');});
test('Sulfoniluree: limite qualitativo preservato',()=>{for(const id of ['gliclazide-ir','gliclazide-mr','glimepiride','glipizide','gliquidone','glibenclamide'])eq(level(id,30),'unknown');});
test('Filtro renale: nasconde divieti, mantiene incertezze',()=>{const ids=C.filter(D,{egfr:25,renalOnly:true}).map(d=>d.id);assert(!ids.includes('metformina-ir'));assert(!ids.includes('canagliflozin-metformina'));assert(ids.includes('alogliptin'));assert(ids.includes('linagliptin'));});
test('Schede ritirate riconoscibili',()=>{for(const id of ['exenatide-ir','exenatide-lar','lixisenatide','nateglinide','qtrilmet'])eq(drug(id).status,'historic');eq(drug('liraglutide').status,'ending');});
test('Rybelsus: nuova formulazione e limite di disponibilità',()=>{assert(drug('semaglutide-orale').dose.includes('50'));assert(drug('semaglutide-orale').dose.includes('non verificata'));assert(drug('semaglutide-orale').titration.includes('non mg-per-mg'));});
test('Nessuna scheda insulinica nel catalogo corrente',()=>{assert(!D.some(d=>['xultophy','suliqua'].includes(d.id)));});
// Contratto service-worker verificato in tests/sw-tests.cjs con runtime Node.
globalThis.EndoTestResults=results;
if(typeof document!=='undefined'){
 const out=document.getElementById('test-output');if(out){out.textContent=results.map(r=>(r.pass?'✓ ':'✗ ')+r.name+(r.error?' — '+r.error:'')).join('\n');document.getElementById('test-summary').textContent=`${results.filter(r=>r.pass).length}/${results.length} test superati`;}
}
})();
