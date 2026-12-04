"use strict";
(function(){
const D=RegionalData,E=RegionalEngine,$=id=>document.getElementById(id);
let rows=[],adj=[],seq=0,calcMode="all",preferredRoute="infiltration";
const num=x=>x===""?null:Number(x), f=x=>x===null||!Number.isFinite(x)?"—":Number(x.toFixed(3)).toLocaleString("en-US");
const el=(tag,txt,cls)=>{const n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;if(cls)n.className=cls;return n};
function field(parent,label,control){let l=el("label",label);l.append(control);parent.append(l);return control}
function select(options,value,fn){const n=el("select");for(const [v,t] of options){let o=el("option",t);o.value=v;n.append(o)}n.value=value;n.addEventListener("change",()=>fn(n.value));return n}
function number(value,fn){let n=el("input");n.type="number";n.min="0";n.step="any";n.inputMode="decimal";n.value=value===null?"":value;n.addEventListener("input",()=>fn(num(n.value)));return n}
function button(t,fn){let b=el("button",t);b.type="button";b.addEventListener("click",fn);return b}
function refs(parent,ids){const p=el("p",undefined,"hint");for(const [i,id] of ids.entries()){if(i)p.append(" · ");const s=D.refs[id];if(!s)continue;let a=el("a",s[0]);a.href=s[1];a.target="_blank";a.rel="noopener noreferrer";p.append(a)}parent.append(p)}
const names=Object.entries(D.routeNames), activeIds=()=>new Set(rows.map(r=>E.active(r.drug)));
function allowed(r,d){let others=new Set(rows.filter(x=>x!==r).map(x=>E.active(x.drug)));return others.has(E.active(d))||others.size<4}
function routeChange(r,route){r.route=route;r.epiCustom=false;r.drug=Object.keys(D.routes[route]).find(d=>allowed(r,d));r.conc=D.routes[route][r.drug]?.[0]??null;r.epi=0;r.levo=0;r.product=0;r.amount=null;r.cart=null;r.preset=String(r.conc);if(route==="dental")applyDental(r,D.dental.findIndex(x=>x[0]===r.drug))}
function applyDental(r,i){let p=D.dental[i];if(!p||!allowed(r,p[0]))return;r.product=i;r.drug=p[0];r.conc=p[1];r.epi=p[2];r.levo=p[3]}
function addRow(route=preferredRoute){let r={id:++seq,route:"infiltration",drug:"bupivacaine",conc:.25,preset:"0.25",epi:0,levo:0,amount:null,cart:null,entry:"ml",status:"Planned",provider:"Anesthesia"};if(route!=="infiltration"||!allowed(r,r.drug))routeChange(r,route);if(!r.drug)return;rows.push(r);renderRows()}
function ml(r){return r.route==="dental"&&r.entry==="cartridge"?(r.amount===null||r.cart===null||r.cart<=0?null:r.amount*r.cart):r.amount}
function renderRows(){
 const root=$("rows");root.replaceChildren();
 for(const [i,r] of rows.entries()){
  let card=el("div",undefined,"drug-row"),h=el("div",undefined,"heading");h.append(el("strong","Administration "+(i+1)),button("Remove",()=>{rows=rows.filter(x=>x!==r);renderRows()}));card.append(h);
  let grid=el("div",undefined,"grid");let routeOptions=names.filter(([k])=>Object.keys(D.routes[k]).some(d=>allowed(r,d)));field(grid,"Route",select(routeOptions,r.route,v=>{routeChange(r,v);renderRows()}));
  if(r.route==="dental"){
   field(grid,"Dental formulation",select(D.dental.map((p,i)=>[String(i),p[4]]).filter(([i])=>allowed(r,D.dental[Number(i)][0])),String(r.product),v=>{applyDental(r,Number(v));renderRows()}));
   field(grid,"Volume entry",select([["ml","mL"],["cartridge","Cartridges"]],r.entry,v=>{r.entry=v;r.amount=null;renderRows()}));
   if(r.entry==="cartridge")field(grid,"Actual cartridge mL",number(r.cart,v=>{r.cart=v;update()}));
   field(grid,r.entry==="cartridge"?"Cartridge count":"Volume mL",number(r.amount,v=>{r.amount=v;update()}));
  }else{
   field(grid,"Medication",select(Object.keys(D.routes[r.route]).filter(d=>allowed(r,d)).map(d=>[d,D.drugs[d]]),r.drug,v=>{r.drug=v;r.conc=D.routes[r.route][v][0];r.preset=String(r.conc);r.epi=0;r.epiCustom=false;renderRows()}));
   field(grid,"Concentration preset",select([...D.routes[r.route][r.drug].map(v=>[String(v),v+"%"]),["custom","Custom %"]],r.preset,v=>{r.preset=v;r.conc=v==="custom"?null:Number(v);renderRows()}));
   if(r.preset==="custom")field(grid,"Custom concentration %",number(r.conc,v=>{r.conc=v;update()}));
   field(grid,"Volume mL",number(r.amount,v=>{r.amount=v;update()}));
   field(grid,"Epinephrine",select([["0","None"],["50000","1:50,000"],["100000","1:100,000"],["200000","1:200,000"],["400000","1:400,000"],["1000000","1:1,000,000"],["custom","Custom ratio"]],r.epiCustom?"custom":String(r.epi),v=>{r.epiCustom=v==="custom";r.epi=r.epiCustom?null:Number(v);renderRows()}));
   if(r.epiCustom)field(grid,"Epinephrine ratio denominator",number(r.epi,v=>{r.epi=v;update()}));
  }
  field(grid,"Status",select([["Planned","Planned"],["Administered","Administered"]],r.status,v=>{r.status=v;update()}));
  field(grid,"Provider",select(["Anesthesia","Surgeon","Dentist","Other"].map(x=>[x,x]),r.provider,v=>{r.provider=v;update()}));
  card.append(grid,el("div",undefined,"dose"));card.lastChild.id="dose"+r.id;root.append(card);
 }
 $("count").textContent=activeIds().size+" of 4 distinct locals";
 $("add").disabled=rows.length>=40||!Object.keys(D.routes[preferredRoute]).some(d=>allowed(null,d));
 $("addnote").textContent=activeIds().size>=4?"Four-drug limit reached. Only existing active ingredients can be added. If another has been given, the calculation is outside supported scope.":"Add up to four distinct active ingredients.";
 update();
}
function update(){
 const weight=E.kg(num($("weight").value),$("unit").value),profile=$("profile").value;
 const parsed=rows.map(r=>({...r,ml:ml(r),epi:r.epi,levo:r.levo})),a=E.analyze(parsed,weight,profile,D.candidates);
 let root=$("summary");root.replaceChildren(el("p",weight===null?"Enter test weight":f(weight)+" kg entered weight","hint"));
 const groups=new Map();
 for(const r of a.results){let n=$("dose"+r.id);if(n)n.textContent=r.mg===null?(r.route==="topical"?"Topical mass unavailable until formulation and applied quantity verified":"Enter valid concentration and volume"):f(r.mg)+" mg · "+f(r.mgkg)+" mg/kg";
  let k=r.drug,g=groups.get(k)||{given:0,planned:0,missing:false};if(r.mg===null)g.missing=true;else g[r.status==="Administered"?"given":"planned"]+=r.mg;groups.set(k,g)}
 for(const [k,g] of groups){let item=el("div",undefined,"item");item.append(el("strong",D.drugs[k]),el("div",f(g.given)+" mg administered · "+f(g.planned)+" mg planned"+(g.missing?" · incomplete entry":"")));root.append(item)}
 root.append(el("p","Local-solution epinephrine: "+f(a.epi)+" mcg"),el("p","Local-solution levonordefrin: "+f(a.levo)+" mcg"));
const totalVasc=(drug,key,status)=>{const local=a.results.filter(r=>r.status===status),extra=adj.filter(r=>r.drug===drug&&(r.status||"Planned")===status);if(local.some(r=>!Number.isFinite(r[key]))||extra.some(r=>!Number.isFinite(r.dose)||r.dose<0||!["mg","mcg"].includes(r.unit)))return null;return local.reduce((s,r)=>s+r[key],0)+extra.reduce((s,r)=>s+r.dose*(r.unit==="mg"?1000:1),0)};
for(const [drug,key] of [["Epinephrine","epiMcg"],["Levonordefrin","levoMcg"]])root.append(el("div",drug+": "+f(totalVasc(drug,key,"Administered"))+" mcg administered · "+f(totalVasc(drug,key,"Planned"))+" mcg planned, including separate entries","item"));
if(adj.some(r=>r.drug==="Epinephrine"||r.drug==="Levonordefrin"))root.append(el("p","Only log separate vasoconstrictor doses; do not duplicate medication already included in a local solution.","hint"));
 const rr=$("research");rr.replaceChildren(el("strong",a.combo?"Conservative combination policy":"Single-drug policy"));
 if(a.complete){rr.append(el("p","Synthetic planned + administered reference utilization: "+f(a.fraction*100)+"%","dose"));if(a.fraction>=1)rr.append(el("p","Candidate reference reached or exceeded.","warning"));for(const r of a.results){let item=el("div",undefined,"item");item.append(el("strong",D.drugs[r.drug]),el("div",f(r.ref.mgkg)+" mg/kg candidate; ceiling "+r.ref.cap+" mg; contribution "+f(r.fraction*100)+"%"));refs(item,r.ref.sources);rr.append(item)}}
 for(const w of a.warnings)rr.append(el("p",w,"warning"));
 if(a.results.some(r=>r.route==="intrathecal"||r.route==="epidural"||r.route==="caudal"))rr.append(el("p","Neuraxial: verify exact formulation, preservative status, baricity and route-specific therapeutic dose.","warning"));
 if(a.results.some(r=>r.route==="dental"))rr.append(el("p","Dental: verify actual cartridge size, manufacturer, age restrictions and AAPD guidance.","warning"));
 if(a.results.some(r=>r.drug==="prilocaine"||r.drug==="benzocaine"))rr.append(el("p","Methemoglobinemia risk: review all relevant exposures.","warning"));
 calcMixtures();adjWarnings();renderLog(a);
}
function renderAdj(){let root=$("adjrows");root.replaceChildren();for(const r of adj){let c=el("div",undefined,"drug-row"),h=el("div",undefined,"heading"),g=el("div",undefined,"grid");h.append(el("strong","Adjunct"),button("Remove",()=>{adj=adj.filter(x=>x!==r);renderAdj()}));field(g,"Medication",select(D.adjuncts.map(x=>[x,x]),r.drug,v=>{r.drug=v;update()}));field(g,"Route",select(names,r.route,v=>{r.route=v;update()}));field(g,"Dose",number(r.dose,v=>{r.dose=v;update()}));field(g,"Unit",select([["mcg","mcg"],["mg","mg"],["mEq","mEq"]],r.unit,v=>{r.unit=v;update()}));field(g,"Status",select([["Planned","Planned"],["Administered","Administered"]],r.status||"Planned",v=>{r.status=v;update()}));c.append(h,g);root.append(c)}update()}
function adjWarnings(){let root=$("adjwarnings");root.replaceChildren();const names=adj.map(x=>x.drug);if(names.includes("Dexmedetomidine")&&names.includes("Clonidine"))root.append(el("p","Alpha-2 agonist combination: additive cardiovascular and sedative effects require review.","warning"));if(names.includes("Dexamethasone")&&rows.some(r=>r.drug==="ropivacaine"))root.append(el("p","Ropivacaine and dexamethasone: verify same-syringe compatibility; crystallization has been reported.","warning"));if(adj.some(r=>r.route==="intrathecal"||r.route==="epidural"||r.route==="caudal"))root.append(el("p","Neuraxial adjunct: check exact product, route authorization, preservative status and monitoring.","warning"));if(adj.some(r=>r.drug==="Dexmedetomidine"&&r.route==="epidural"))root.append(el("p","Epidural dexmedetomidine is off-label; no validated maximum. Verify microgram units, formulation and hemodynamic/respiratory monitoring; neuraxial neurotoxicity remains uncertain.","warning"));if(names.includes("Epinephrine")&&rows.some(r=>r.epi))root.append(el("p","Epinephrine logged separately and present in local solutions. Verify whether separate exposure or duplicate; separate log is not included in local-solution total.","warning"));if(adj.length)root.append(el("p","Compatibility screening is incomplete; absence of a warning does not establish compatibility.","hint"));const live=$("compatLive");if(live){live.replaceChildren(...Array.from(root.childNodes).map(n=>n.cloneNode(true)));if(rows.some(r=>r.drug==="liposomal"))live.append(el("p","Liposomal bupivacaine: review specific product timing and admixture restrictions.","warning"));if(rows.some(r=>["intrathecal","epidural","caudal"].includes(r.route)))live.append(el("p","Neuraxial administration: verify preservative-free, route-appropriate formulation and baricity.","warning"));if(!live.childNodes.length)live.append(el("p","No preliminary alert triggered. This does not verify compatibility.","hint"))}}
function calcMixtures(){let n=id=>num($(id).value),d=E.dilution(n("stock"),n("target"),n("finalvol"));$("dilout").textContent=d?f(d.draw)+" mL stock\n"+f(d.diluent)+" mL diluent":"Enter valid values";let i=E.infusion(n("infconc"),n("rate"),n("hours"),E.kg(n("weight"),$("unit").value));$("infout").textContent=i?f(i.mgph)+" mg/hr\n"+f(i.mgkgph)+" mg/kg/hr\n"+f(i.total)+" mg total":"Enter valid concentration, rate, duration and weight"}
function buildLibrary(){for(const e of D.evidence){let c=el("div",undefined,"item");c.append(el("h3",e.title),el("p",e.body));refs(c,e.sources);$("evidence").append(c)}let table=el("table"),h=el("tr");for(const v of ["Drug","Formulation","Low mg/kg","High mg/kg","Ceiling mg","Sources"])h.append(el("th",v));table.append(h);for(const [drug,rules] of Object.entries(D.candidates))for(const [mode,v] of Object.entries(rules)){let tr=el("tr");for(const x of [D.drugs[drug],mode,...v.slice(0,3)])tr.append(el("td",String(x)));let td=el("td");refs(td,v[3]);tr.append(td);table.append(tr)}$("librarytable").append(table);for(const id of Object.keys(D.refs))refs($("refs"),[id]);for(const s of D.checks)$("checklist").append(el("li",s))}
const calcViews={all:["Dose Calculator","Single and multiple locals · Shared administration history",["infiltration","perineural","fascial","dental","intrathecal","epidural","caudal","iv","topical"]],dental:["Dental Calculator","Commercial formulations and cartridge arithmetic · Shared administration history",["dental"]],neuraxial:["Neuraxial","Spinal, epidural and caudal · Shared administration history",["intrathecal","epidural","caudal"]],regional:["Regional Blocks","Perineural and fascial plane · Shared administration history",["perineural","fascial"]]};
function chooseRoute(route){if(!D.routes[route])return;preferredRoute=route;
 const blank=rows.length===1&&rows[0].amount===null&&rows[0].status==="Planned";
 if(blank){routeChange(rows[0],route);if(!rows[0].drug){rows=[];addRow(route)}else renderRows()}else if(!rows.length){addRow(route)}else renderRows();
 document.querySelectorAll("#routeShortcuts button[data-route]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.route===route)));
 $("add").textContent="+ Add "+D.routeNames[route].toLowerCase()+" administration";
}
function setupCalc(mode){calcMode=calcViews[mode]?mode:"all";window.dispatchEvent(new CustomEvent("planner-mode",{detail:calcMode}));const v=calcViews[calcMode];$("calcTitle").textContent=v[0];$("calcSubtitle").textContent=v[1];const root=$("routeShortcuts");root.replaceChildren();root.hidden=false;for(const r of v[2]){const b=button(D.routeNames[r],()=>chooseRoute(r));b.dataset.route=r;root.append(b)}chooseRoute(v[2][0]);if(calcMode==="neuraxial")root.append(button("Epidural Precedex",()=>{openTab("adjuncts");window.dispatchEvent(new Event("open-epidural-dex"))}));}
function openTab(id,mode){if(!$(id)||!$(id).classList.contains("tab"))return;
 if(id==="calculator")setupCalc(mode||"all");
 if(id==="mixtures"){const inf=mode==="infusion";$("mixtureTitle").textContent=inf?"Infusions":"Dilution Builder";$("dilutionPanel").hidden=inf;$("infusionPanel").hidden=!inf;$("infWeight").value=$("weight").value;$("infUnit").value=$("unit").value;calcMixtures()}
 if(id==="compatibility"||id==="log")update();
 if(id==="last"&&!$("lastWeight").value&&$("weight").value){$("lastWeight").value=$("weight").value;$("lastUnit").value=$("unit").value;$("lastWeight").dispatchEvent(new Event("input"))}
 document.querySelectorAll("nav button").forEach(x=>x.setAttribute("aria-selected",String(x.dataset.tab===id)));document.querySelectorAll(".tab").forEach(x=>x.hidden=x.id!==id);document.body.dataset.screen=id;window.scrollTo(0,0)}
function renderLog(a){const totals=$("logTotals"),root=$("logRows"),adjRoot=$("logAdjuncts");if(!totals||!root||!adjRoot)return;totals.replaceChildren(...Array.from($("summary").childNodes).map(n=>n.cloneNode(true)));root.replaceChildren();adjRoot.replaceChildren();if(!a.results.length)root.append(el("p","No local anesthetics entered.","hint"));
for(const r of a.results){let item=el("div",undefined,"item");item.append(el("strong",D.drugs[r.drug]),el("div",D.routeNames[r.route]+" · "+r.provider+" · "+r.status),el("div",r.mg===null?"Incomplete entry":f(r.mg)+" mg · "+f(r.ml)+" mL · "+f(r.conc)+"%"));root.append(item)}
if(!adj.length)adjRoot.append(el("p","No adjuncts entered.","hint"));for(const r of adj){let item=el("div",undefined,"item");item.append(el("strong",r.drug),el("div",D.routeNames[r.route]+" · "+(r.status||"Planned")+" · "+(r.dose===null?"Incomplete":f(r.dose)+" "+r.unit)));adjRoot.append(item)}
}
document.querySelectorAll("nav button").forEach(b=>b.addEventListener("click",()=>openTab(b.dataset.tab)));
document.querySelectorAll("[data-open]").forEach(b=>b.addEventListener("click",()=>openTab(b.dataset.open,b.dataset.mode)));
$("add").addEventListener("click",()=>addRow());$("addadj").addEventListener("click",()=>{adj.push({drug:"Dexamethasone",route:"perineural",dose:null,unit:"mg"});renderAdj()});
$("reset").addEventListener("click",()=>{if(!confirm("Clear all trial entries?"))return;rows=[];adj=[];$("weight").value="";$("unit").value="kg";$("profile").value="adult";for(const id of ["stock","target","finalvol","infconc","rate","hours"])$(id).value="";preferredRoute="infiltration";addRow();renderAdj();window.dispatchEvent(new Event("planner-reset"));setupCalc(calcMode)});
for(const id of ["weight","unit","profile"])$(id).addEventListener("input",update);
for(const id of ["stock","target","finalvol","infconc","rate","hours"])$(id).addEventListener("input",calcMixtures);
for(const id of ["infWeight","infUnit"])$(id).addEventListener("input",()=>{$("weight").value=$("infWeight").value;$("unit").value=$("infUnit").value;update()});
const mq=matchMedia("(prefers-color-scheme: dark)"), saved=()=>{try{return localStorage.getItem("mapsTheme")}catch(e){return null}};
const moon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',sun='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>';
function paint(t){document.documentElement.dataset.theme=t;$("theme").innerHTML=t==="dark"?sun:moon;$("theme").setAttribute("aria-label",t==="dark"?"Switch to light mode":"Switch to dark mode")}
paint(document.documentElement.dataset.theme);$("theme").addEventListener("click",()=>{let t=document.documentElement.dataset.theme==="dark"?"light":"dark";try{localStorage.setItem("mapsTheme",t)}catch(e){}paint(t)});
const follow=()=>{if(!["light","dark"].includes(saved()))paint(mq.matches?"dark":"light")};if(mq.addEventListener)mq.addEventListener("change",follow);else if(mq.addListener)mq.addListener(follow);
document.body.dataset.screen="home";window.addEventListener("planner-record-adjunct",e=>{const r=e.detail;if(!D.adjuncts.includes(r.drug)||!D.routeNames[r.route]||!Number.isFinite(r.dose)||r.dose<=0||!["mg","mcg"].includes(r.unit))return;adj.push({...r});renderAdj()});
window.addEventListener("planner-record-local",e=>{const r=e.detail;if(!D.routes[r.route]?.[r.drug]||!Number.isFinite(r.conc)||r.conc<=0||!Number.isFinite(r.amount)||r.amount<=0||!allowed(null,r.drug)||rows.length>=40){window.dispatchEvent(new CustomEvent("planner-record-result",{detail:false}));return}const blank=rows.length===1&&rows[0].amount===null&&rows[0].status==="Planned";const row={...r,id:++seq,provider:"Anesthesia",preset:D.routes[r.route][r.drug].includes(r.conc)?String(r.conc):"custom",epiCustom:!([0,50000,100000,200000,400000,1000000].includes(r.epi)),entry:r.route==="dental"?"cartridge":"ml"};if(blank)rows=[];rows.push(row);renderRows();window.dispatchEvent(new CustomEvent("planner-record-result",{detail:true}))});
buildLibrary();addRow();renderAdj();
})();