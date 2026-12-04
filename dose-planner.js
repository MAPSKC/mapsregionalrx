"use strict";
const DoseSources={
 iowa:["Iowa maximum dose compilation","https://iowaprotocols.medicine.uiowa.edu/protocols/maximum-recommended-doses-and-duration-local-anesthetics"],
 art:["Articaine label 2.2","https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=905cade1-9b37-486a-ac12-21f3262ab4e2"],
 db:["Dental bupivacaine label 2.5","https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=02a845c3-4521-4926-e397-25ab536e7cf6"],
 dent:["Comparative dental reference","https://www.ncbi.nlm.nih.gov/books/NBK580480/table/article-131876.table2/"],
 ada:["ADA epinephrine caution","https://www.ada.org/resources/ada-library/oral-health-topics/hypertension"],
 epi:["Dental epinephrine review 2025","https://pmc.ncbi.nlm.nih.gov/articles/PMC12643428/"],
 bupi:["Bupivacaine label Table 3","https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=08990ac8-3215-4b84-b2be-23298edbddf4"],
 lido:["Lidocaine label","https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=7567ffb5-953a-4be9-9a02-c5a50dcd9306"],
 ropi:["Ropivacaine label Table 1","https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3d465e02-fd09-41b8-847f-bfe99cb4a712"],
 spinal:["Marcaine Spinal label 2.2","https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9679cc05-2f8a-4e88-53b5-6e9122c8b8c0"],
 dex:["Dexmedetomidine meta-analysis 2021","https://pubmed.ncbi.nlm.nih.gov/34583650/"],
 steroid:["Dexamethasone meta-analysis 2018","https://pubmed.ncbi.nlm.nih.gov/28922230/"],
 adj:["BJA Education perineural adjuncts","https://pmc.ncbi.nlm.nih.gov/articles/PMC7808086/"],
 it:["Intrathecal adjuvants review 2026","https://pmc.ncbi.nlm.nih.gov/articles/PMC13020923/"],
 morph:["Duramorph label","https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ebb18761-e5c4-4238-bb84-f9549f500210"],
 eras:["ERAS cesarean guideline 2025","https://www.sciencedirect.com/science/article/pii/S0002937825001218"],
 soap:["SOAP monitoring consensus","https://doi.org/10.1213/ANE.0000000000004195"],
 opioid:["ASA/ASRA opioid monitoring","https://doi.org/10.1097/ALN.0000000000000975"]
};
const AdjunctReferences=[
 ["Dexamethasone","perineural","adult",1,4,"mg","Adult brachial plexus studies; possible 4 mg efficacy ceiling, very low certainty. Off-label; crystallization risk; consider IV alternative.",["steroid","adj"]],
 ["Dexmedetomidine","perineural","adult",30,50,"mcg","Adult brachial plexus studies; off-label; bradycardia, hypotension and sedation.",["dex","adj"]],
 ["Fentanyl","intrathecal","adult",10,25,"mcg","Published spinal adjunct range; off-label; preservative-free formulation and respiratory monitoring.",["it","opioid"]],
 ["Sufentanil","intrathecal","adult",2.5,10,"mcg","Published spinal adjunct range; off-label; respiratory monitoring.",["it","opioid"]],
 ["Dexmedetomidine","intrathecal","adult",3,5,"mcg","Lower studied adult spinal range, off-label; hemodynamic risks.",["it"]],
 ["Clonidine","intrathecal","adult",15,30,"mcg","Lower studied spinal range, off-label; hypotension and sedation.",["it"]],
 ["Morphine","intrathecal","adult",50,300,"mcg","Perioperative literature, not the label maximum. Label 200–1000 mcg single injection; staffed monitoring at least 24 hours per label.",["it","morph","opioid"]],
 ["Morphine","epidural","adult",5,5,"mg","Labeled initial lumbar epidural dose; not a general maximum. Label 10 mg/24 hours; staffed monitoring at least 24 hours.",["morph","opioid"]],
 ["Morphine","intrathecal","obstetric",50,150,"mcg","Post-cesarean guideline, risk-stratified monitoring; verify label and site capability.",["eras","soap","morph"]],
 ["Morphine","epidural","obstetric",1,3,"mg","Post-cesarean guideline, risk-stratified monitoring.",["eras","soap","morph"]],
 ["Epinephrine","dental","adult",0,200,"mcg","Healthy adult appointment reference. Common cardiovascular caution reference 40 mcg; product-specific limits may be lower.",["epi","ada","art"]]
];
const DosePlanner=(()=>{
const pos=x=>Number.isFinite(x)&&x>0, non=x=>Number.isFinite(x)&&x>=0;
function ref(r,w,multi){
 if(!pos(w)||!pos(r.conc)||!non(r.epi)||!non(r.levo))return null;
 let v=null,ids=[],note="";const d=r.drug,c=r.conc,e=r.epi;
 if(r.route==="dental"){
  const t={articaine:[7,7,null,500,"art"],lidocaine:[7,7,500,500,"dent"],mepivacaine:[6.6,6.6,400,400,"dent"],prilocaine:[8,8,500,500,"dent"],bupivacaine:[2,null,90,90,"db"]}[d];
  if(!t||!pos(r.cart))return null;
  v=[multi?t[0]:t[1],multi?t[3]:t[2]];ids=[t[4],"dent"];
  note=d==="articaine"?"Product label specifies 7 mg/kg without separate mass cap; comparative 500 mg cap used in combinations. Articaine epinephrine label reference 1.7 mcg/kg.":d==="bupivacaine"?"90 mg label limit for healthy adult dental sitting; combination also uses 2 mg/kg comparative reference.":"Comparative reference; exact dental label verification pending.";
 }else if(["infiltration","perineural"].includes(r.route)&&[0,200000].includes(e)&&r.levo===0){
  if(d==="bupivacaine"&&(r.route==="infiltration"?c===.25:[.25,.5].includes(c))){v=e?[multi?2.5:3,225]:[multi?2:2.5,175];ids=["iowa","bupi"]}
  else if(d==="lidocaine"&&[.5,1,1.5,2].includes(c)){v=e?[multi?6:7,500]:[4.5,300];ids=["iowa","lido"]}
  else if(d==="ropivacaine"&&!e){let cap=r.route==="infiltration"&&c===.5?200:r.route==="perineural"&&c===.5?250:r.route==="perineural"&&c===.75?300:null;if(cap!==null){v=[multi?2:3,cap];ids=["iowa","ropi"];note="Perineural label refers to major nerve blocks; technique-specific review required."}}
  else if(r.route==="infiltration"&&!e&&d==="mepivacaine"){v=[multi?4.5:5,400];ids=["iowa"]}
  else if(r.route==="infiltration"&&d==="chloroprocaine"){v=e?[14,1000]:[multi?10:12,800];ids=["iowa"]}
  else if(r.route==="infiltration"&&!e&&d==="procaine"){v=[multi?7:10,1000];ids=["iowa"]}
 }
 if(!v)return null;let max=Math.min(v[0]===null?Infinity:w*v[0],v[1]===null?Infinity:v[1]);return pos(max)?{max,rate:v[0],cap:v[1],ids,note}:null
}
function procedure(r){
 if(r.epi!==0)return null;let a=null,ids=[],note="";
 if(r.route==="intrathecal"&&r.drug==="bupivacaine"&&r.conc===.75&&r.form==="hyperbaric"){a={lower:[7.5,7.5],abdomen:[12,12],cesarean:[7.5,10.5],vaginal:[6,6]}[r.proc];ids=["spinal"];note="Labeled hyperbaric product and procedure reference, not a systemic maximum."}
 if(r.route==="epidural"&&r.drug==="bupivacaine"){a={0.25:[25,50],0.5:[50,100],0.75:[75,150]}[r.conc];ids=["bupi"];note="Adult lumbar surgical reference. 0.75% single-dose only; not obstetric."}
 if(r.route==="caudal"&&r.drug==="bupivacaine"){a={0.25:[37.5,75],0.5:[75,150]}[r.conc];ids=["bupi"];note="Adult caudal reference."}
 if(r.route==="epidural"&&r.drug==="ropivacaine"){a={0.5:[75,150],0.75:[113,188],1:[150,200]}[r.conc];ids=["ropi"];note="Adult lumbar surgical reference, not labor or infusion."}
 return a?{a,ids,note}:null
}
function calculate(rows,w,profile,sensitive,target){
 if(!rows.length||rows.length>4)return null;
 const adult=profile==="adult",dental=rows.every(r=>r.route==="dental"),multi=rows.length>1,epiCap=dental&&adult&&pos(w)?sensitive?40:200:null;
 const items=rows.map(r=>{let u=r.route==="dental"?r.cart:1;return {r,mg:pos(u)&&pos(r.conc)&&r.route!=="topical"?u*r.conc*10:null,epi:pos(u)&&non(r.epi)?r.epi?u*1e6/r.epi:0:null,levo:pos(u)&&non(r.levo)?r.levo?u*1e6/r.levo:0:null,amt:non(r.amount)?r.amount:null,ref:adult?ref(r,w,multi):null,proc:adult||profile==="obstetric"&&r.route==="intrathecal"&&["cesarean","vaginal"].includes(r.proc)?procedure(r):null,productEpi:r.route==="dental"&&r.drug==="articaine"&&pos(w)?1.7*w:null}});
 const unique=new Set(rows.map(r=>r.drug==="liposomal"?"bupivacaine":r.drug)).size===rows.length;
 const ready=adult&&pos(w)&&unique&&items.every(i=>i.ref&&pos(i.mg)&&non(i.epi)&&non(i.levo)&&non(i.amt));
 let result=null;
 if(ready&&items[target]){
  const it=items[target],others=items.filter((_,i)=>i!==target),frac=others.reduce((s,x)=>s+x.mg*x.amt/x.ref.max,0),otherMg=others.reduce((s,x)=>s+x.mg*x.amt,0),otherEpi=others.reduce((s,x)=>s+x.epi*x.amt,0);
  const common=dental&&multi?Math.min(...items.map(x=>x.ref.max)):null,la=Math.max(0,Math.min((1-frac)*it.ref.max,common===null?Infinity:common-otherMg));
  let ep=it.epi>0&&epiCap!==null?Math.max(0,epiCap-otherEpi)/it.epi:null;
  if(it.productEpi!==null&&it.epi>0)ep=Math.min(ep??Infinity,it.productEpi/it.epi);
  const unsupported=items.some(x=>x.levo>0)||!dental&&rows.some(r=>r.route==="dental")||!dental&&items.some(x=>x.epi>0);
  const over=epiCap!==null&&otherEpi>epiCap||others.some(x=>x.productEpi!==null&&x.epi*x.amt>x.productEpi);
  const laUnits=la/it.mg,units=unsupported||over?null:Math.min(laUnits,ep??Infinity),step=dental?.5:.1;
  result={common,frac,otherMg,otherEpi,la,laUnits,ep,units:units===null?null:Math.max(0,Math.floor((units+1e-9)/step)*step),limiting:units===null?"Vasoconstrictor / route review required":ep!==null&&ep<laUnits?"Epinephrine reference":"Local anesthetic reference"};
 }
 return {items,dental,multi,epiCap,result};
}
function draw(dose,unit,stock,stockUnit){return non(dose)&&pos(stock)&&["mg","mcg"].includes(unit)&&["mg","mcg"].includes(stockUnit)?dose*(unit==="mg"?1000:1)/(stock*(stockUnit==="mg"?1000:1)):null}
return {calculate,draw,ref,procedure};
})();
if(typeof module!=="undefined")module.exports=DosePlanner;
