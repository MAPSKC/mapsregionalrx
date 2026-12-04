"use strict";
(()=>{
const D=RegionalData,P=DosePlanner,E=RegionalEngine,$=id=>document.getElementById(id);
const el=(tag,text,cls)=>{const x=document.createElement(tag);if(text!==undefined)x.textContent=text;if(cls)x.className=cls;return x};
const number=x=>x===""?null:Number(x),fmt=x=>Number.isFinite(x)?Number(x.toFixed(2)).toLocaleString("en-US"):"—";
function button(text,fn){let x=el("button",text);x.type="button";x.onclick=fn;return x}
function select(opts,value,fn){let x=el("select");for(const [v,t] of opts){let o=el("option",t);o.value=v;x.append(o)}x.value=String(value);x.onchange=()=>fn(x.value);return x}
function input(value,fn){let x=el("input");x.type="number";x.min=0;x.step="any";x.inputMode="decimal";x.value=value??"";x.oninput=()=>fn(number(x.value));return x}
function field(root,label,c){let l=el("label",label);l.append(c);root.append(l);return c}
function sources(root,ids){let p=el("p",undefined,"hint");for(const [i,k] of [...new Set(ids)].entries()){let s=DoseSources[k]||D.refs[k];if(!s)continue;if(i)p.append(" · ");let a=el("a",s[0]);a.href=s[1];a.target="_blank";a.rel="noopener noreferrer";p.append(a)}root.append(p)}
function metric(root,label,v,unit,kind=""){let c=el("div",undefined,"planner-metric "+kind);c.append(el("small",label),el("strong",v),el("span",unit));root.append(c)}
const panel=el("section",undefined,"panel planner-panel");
panel.id="maximumPlanner";panel.innerHTML='<div class="heading"><div><h2 id="pTitle">1 Drug Calculator</h2><p class="hint">Maximum-dose reference before entering administrations.</p></div><span class="step-count">Research beta</span></div><p class="planner-warning">Simulation only — published references are not an approved dose or guarantee of safety.</p><label id="pSensitiveLabel">Dental patient type<select id="pSensitive"><option value="healthy">Healthy adult</option><option value="cardiac">Cardiac / epi-sensitive</option></select></label><div id="pRows" class="stack"></div><button id="pAdd" class="primary" type="button">+ Add local anesthetic</button><div id="pResults" aria-live="polite"></div><details><summary>Calculation policy</summary><p class="hint">Single drug uses the selected published reference, with route and product restrictions. Multiple drugs use conservative per-agent fractions and, in dental mode, the lowest shared mass budget shown in MaxDose as an additional MAPS research policy. The top scenario is independent of the administration log; it does not subtract existing case entries. No time-based dose credit.</p></details>';
const layout=$("calculator").querySelector(".layout"),patient=$("weight").closest(".panel");
patient.classList.add("patient-panel");layout.before(patient,panel,el("h2","Planned & administered","administration-heading"));
$("research").hidden=true;let h=$("research").previousElementSibling;if(h)h.hidden=true;if(h&&h.previousElementSibling)h.previousElementSibling.hidden=true;
const sets={all:["infiltration","perineural","fascial","dental","intrathecal","epidural","caudal","iv","topical"],dental:["dental"],neuraxial:["intrathecal","epidural","caudal"],regional:["perineural","fascial"]};
let mode="all",states={},rows=[],target=0,message="";
const active=d=>d==="liposomal"?"bupivacaine":d;
function available(r,k){return Object.keys(D.routes[k]).filter(d=>!rows.some(x=>x!==r&&active(x.drug)===active(d)))}
function chooseDental(r,i){let p=D.dental[i];Object.assign(r,{product:i,drug:p[0],conc:p[1],epi:p[2],levo:p[3],cart:1.8,amount:0})}
function chooseRoute(r,k,prefer){
 const a=available(r,k);if(!a.length)return false;
 Object.assign(r,{route:k,drug:a.includes(prefer)?prefer:a[0],epi:0,levo:0,amount:0,cart:1.8,form:"",proc:"lower"});
 if(k==="dental"){chooseDental(r,D.dental.findIndex(p=>p[0]===r.drug&&(r.drug!=="articaine"||p[2]===200000)))}
 else{r.conc=D.routes[k][r.drug][0];r.preset=String(r.conc)}
 return true;
}
function add(){
 if(rows.length>=4)return;
 let k=rows[0]?.route||sets[mode][0];if(!available(null,k).length)k=sets[mode].find(k=>available(null,k).length);if(!k)return;
 let r={};if(!chooseRoute(r,k,!rows.length&&k==="dental"?"articaine":undefined))return;
 rows.push(r);target=rows.length-1;render();
}
function changeMode(m){mode=sets[m]?m:"all";if(!states[mode])states[mode]={rows:[],target:0};rows=states[mode].rows;target=states[mode].target;if(!rows.length)add();else render()}
function render(){
 states[mode]={rows,target};$("pTitle").textContent=rows.length+" Drug Calculator";$("pSensitiveLabel").hidden=!rows.every(r=>r.route==="dental");
 const root=$("pRows");root.replaceChildren();
 for(const [i,r] of rows.entries()){
  const c=el("div",undefined,"planner-drug"),h=el("div",undefined,"heading"),g=el("div",undefined,"grid");
  h.append(el("strong","Drug "+(i+1)+(rows.length>1&&i===target?" · Estimate target":"")));
  if(rows.length>1){if(i!==target)h.append(button("Estimate this drug",()=>{target=i;render()}));h.append(button("Remove",()=>{rows.splice(i,1);target=Math.min(target,rows.length-1);render()}))}
  c.append(h,g);
  if(mode!=="dental")field(g,"Route",select(sets[mode].filter(k=>available(r,k).length).map(k=>[k,D.routeNames[k]]),r.route,k=>{chooseRoute(r,k);render()}));
  if(r.route==="dental"){
   const products=D.dental.map((p,j)=>[j,p[4]]).filter(([j])=>available(r,"dental").includes(D.dental[j][0]));
   field(g,"Local anesthetic",select(products,r.product,j=>{chooseDental(r,+j);render()}));
   field(g,"Cartridge size · verify label",select([[1.7,"1.7 mL"],[1.8,"1.8 mL"],[2.2,"2.2 mL"]],r.cart,v=>{r.cart=+v;update()}));
  }else{
   field(g,"Local anesthetic",select(available(r,r.route).map(d=>[d,D.drugs[d]]),r.drug,d=>{r.drug=d;r.conc=D.routes[r.route][d][0];r.preset=String(r.conc);r.form="";r.amount=0;render()}));
   const opts=D.routes[r.route][r.drug].map(x=>[x,x+"%"]);opts.push(["custom","Custom %"]);
   field(g,"Concentration",select(opts,r.preset,v=>{r.preset=v;r.conc=v==="custom"?null:+v;render()}));
   if(r.preset==="custom")field(g,"Custom concentration %",input(r.conc,v=>{r.conc=v;update()}));
   field(g,"Epinephrine",select([[0,"Plain"],[50000,"1:50,000"],[100000,"1:100,000"],[200000,"1:200,000"],[400000,"1:400,000"],[1000000,"1:1,000,000"]],r.epi,v=>{r.epi=+v;update()}));
   if(r.route==="intrathecal"&&r.drug==="bupivacaine"){
    field(g,"Formulation",select([["","Select formulation"],["hyperbaric","0.75% hyperbaric spinal product"]],r.form,v=>{r.form=v;update()}));
    field(g,"Procedure",select([["lower","Lower extremity / perineal"],["abdomen","Lower abdominal"],["cesarean","Cesarean"],["vaginal","Vaginal delivery"]],r.proc,v=>{r.proc=v;update()}));
   }
  }
  root.append(c);
 }
 $("pAdd").disabled=rows.length>=4||!sets[mode].some(k=>available(null,k).length);update();
}
function calc(){return P.calculate(rows,E.kg(number($("weight").value),$("unit").value),$("profile").value,$("pSensitive").value==="cardiac",target)}
function paint(root,a){
 root.replaceChildren();if(!a)return;const it=a.items[target],z=a.result,u=it.r.route==="dental"?"cartridges":"mL";
 root.append(el("p",z?z.limiting:"Enter weight; unsupported route, formulation or population may have no systemic maximum.","planner-limiter"));
 root.append(el("h3","Local anesthetic dose","planner-section"));
 let g=el("div",undefined,"planner-metrics");
 metric(g,"Max LA reference",fmt(it.ref?.max),"mg","blue");metric(g,"Max by LA",fmt(z?.laUnits),u,"blue");metric(g,it.r.route==="dental"?"mg per cartridge":"Concentration",fmt(it.mg),it.r.route==="dental"?"mg":"mg/mL");metric(g,"MRD rate",fmt(it.ref?.rate),"mg/kg");root.append(g);
 if(it.ref){root.append(el("p",it.ref.note||"Adult research reference; confirm product, route and patient factors.","hint"));sources(root,it.ref.ids)}
 if(it.proc){const p=it.proc.a;g=el("div",undefined,"planner-metrics two");metric(g,"Procedure-specific dose",fmt(p[0])+(p[0]===p[1]?"":"–"+fmt(p[1])),"mg","blue");metric(g,"Volume reference",fmt(p[0]/(it.r.conc*10))+(p[0]===p[1]?"":"–"+fmt(p[1]/(it.r.conc*10))),"mL","blue");root.append(g,el("p",it.proc.note,"hint"));sources(root,it.proc.ids)}
 if(a.multi&&z){g=el("div",undefined,"planner-metrics two");metric(g,"Other modeled local dose",fmt(z.otherMg),"mg","blue");metric(g,"Target LA budget",fmt(z.la),"mg","blue");root.append(g);let bar=el("div",undefined,"planner-track"),fill=el("div");fill.style.width=Math.min(100,100*(z.common!==null?z.otherMg/z.common:z.frac))+"%";bar.append(fill);root.append(bar,el("p",z.common!==null?"Shared lowest MRD budget: "+fmt(z.common)+" mg":"Additive fraction modeled: "+fmt(z.frac*100)+"%","hint"))}
 root.append(el("h3","Epinephrine & vasoconstrictors","planner-section"));g=el("div",undefined,"planner-metrics");metric(g,"Dental appointment reference",fmt(a.epiCap),"mcg","red");metric(g,"Epi per "+(it.r.route==="dental"?"cartridge":"mL"),fmt(it.epi),"mcg","red");metric(g,"Max by epinephrine",fmt(z?.ep),u,"blue");metric(g,"Epi from other modeled doses",fmt(z?.otherEpi),"mcg","blue");root.append(g);
 if(a.dental)sources(root,["ada","epi",...(it.productEpi!==null?["art"]:[])]);
 if(a.items.some(x=>x.levo>0))root.append(el("p","Levonordefrin is not interchangeable with epinephrine. Effective estimate withheld.","warning"));
 if(it.r.route!=="dental"&&a.items.some(x=>x.epi>0))root.append(el("p","No general non-dental epinephrine ceiling is assumed; LA-only reference shown separately.","hint"));
 const final=el("div",undefined,"planner-final");final.append(el("small","EFFECTIVE REFERENCE ESTIMATE · SIMULATION ONLY"),el("strong",fmt(z?.units)),el("span",u+" · "+(z?.limiting||"Reference not established")));root.append(final);
 if(z&&z.units!==null&&it.epi!==null)root.append(el("p","Modeled epinephrine including target estimate: "+fmt(z.otherEpi+z.units*it.epi)+" mcg. Rounded down to "+(a.dental?"half cartridge":"0.1 mL")+".","hint"));
}
function update(){
 const root=$("pResults");root.replaceChildren();const a=calc();if(!a)return;
 const display=el("div");root.append(display);paint(display,a);
 if(a.multi){root.append(el("h3","Model prior administrations","planner-section"));for(const [i,x] of a.items.entries()){
  if(i===target)continue;const line=el("div",undefined,"scenario-row"),value=el("strong",fmt(x.amt)+" "+(x.r.route==="dental"?"cartridges":"mL")),slider=el("input");slider.type="range";slider.min=0;slider.step=x.r.route==="dental"?"0.5":"1";slider.max=String(Math.max(1,x.amt||0,x.ref&&x.mg?x.ref.max/x.mg:100));slider.value=x.amt||0;slider.setAttribute("aria-label",D.drugs[x.r.drug]+" modeled amount");slider.oninput=()=>{x.r.amount=+slider.value;value.textContent=fmt(x.r.amount)+" "+(x.r.route==="dental"?"cartridges":"mL");paint(display,calc())};line.append(el("label",D.drugs[x.r.drug]),value,slider);root.append(line);
 }}
 const it=a.items[target],u=it.r.route==="dental"?"cartridges":"mL",record=el("div",undefined,"planner-record"),rg=el("div",undefined,"grid"),amt=input(null,()=>{}),status=select([["Planned","Planned"],["Administered","Administered"]],"Planned",()=>{}),msg=el("p",message,"hint");
 field(rg,"Selected "+u+" to record",amt);field(rg,"Record as",status);
 const addButton=button("Add selected dose to log",()=>{
  const v=number(amt.value);if(!Number.isFinite(v)||v<=0||!Number.isFinite(it.r.conc)||it.r.conc<=0){msg.textContent="Enter a positive amount and concentration.";return}
  window.dispatchEvent(new CustomEvent("planner-record-local",{detail:{...it.r,amount:v,status:status.value}}));msg.textContent=message;
 });
 record.append(el("h3","Record your selected amount"),rg,addButton,msg,el("p","Explicit entry only. Hypothetical sliders do not create administrations.","hint"));root.append(record);
}
window.addEventListener("planner-record-result",e=>{message=e.detail?"Added to shared administration log below.":"Could not add: check medication and four-drug limit."});
window.addEventListener("planner-mode",e=>changeMode(e.detail));window.addEventListener("planner-reset",()=>{states={};message="";changeMode(mode)});
for(const id of ["weight","unit","profile","pSensitive"])$(id).addEventListener("input",update);
$("pAdd").onclick=add;changeMode("all");
const adjPanel=el("div",undefined,"panel planner-panel");
adjPanel.innerHTML='<div class="heading"><h2>Adjunct Dose Calculator</h2><span class="step-count">Research beta</span></div><p class="hint">Select drug, route and population to view the published reference. Enter a dose and vial concentration to calculate volume. No dose is preselected.</p><div class="grid"><label>Population<select id="adjPop"><option value="adult">Adult</option><option value="obstetric">Post-cesarean</option><option value="labor">Labor epidural (research)</option><option value="pediatric">Pediatric</option></select></label><label>Route<select id="adjRoute"></select></label><label>Adjunct<select id="adjDrug"></select></label></div><div id="adjReference"></div><div class="grid"><label>Selected dose<input id="adjDose" type="number" min="0" step="any" inputmode="decimal"></label><label>Dose unit<select id="adjDoseUnit"><option value="mcg">mcg</option><option value="mg">mg</option></select></label><label>Vial concentration<input id="adjStock" type="number" min="0" step="any" inputmode="decimal"></label><label>Vial concentration unit<select id="adjStockUnit"><option value="mcg">mcg/mL</option><option value="mg">mg/mL</option></select></label></div><div id="adjCalculated" aria-live="polite"></div><div class="grid"><label>Record as<select id="adjRecordStatus"><option>Planned</option><option>Administered</option></select></label><button type="button" class="primary" id="adjRecord">Add to administration log</button></div><p id="adjRecordNote" class="hint" aria-live="polite"></p>';
$("adjrows").before(adjPanel,el("h3","Planned & administered adjuncts","administration-heading"));
const ar=$("adjRoute"),ad=$("adjDrug");for(const [k,v] of Object.entries(D.routeNames)){let o=el("option",v);o.value=k;ar.append(o)}ar.value="perineural";
for(const d of D.adjuncts){let o=el("option",d);o.value=d;ad.append(o)}ad.value="Dexmedetomidine";
function adjUpdate(reset=false){
 const drug=ad.value,pop=$("adjPop").value,ref=AdjunctReferences.find(x=>x[0]===drug&&x[1]===ar.value&&x[2]===pop),a=$("adjReference"),epDex=drug==="Dexmedetomidine"&&ar.value==="epidural";
 $("adjDoseUnit").querySelector('option[value="mg"]').disabled=epDex;
 if(epDex){$("adjDoseUnit").value="mcg";if(reset)$("adjStockUnit").value="mcg";}
 a.replaceChildren();
 if(epDex){
   a.append(el("h3","Epidural Precedex · off-label research"),el("p","No validated epidural maximum. Study regimens are not prescribing instructions. Enter only a manually selected total microgram amount for synthetic arithmetic; the app does not select a dose or calculate an infusion regimen.","warning"));
   const study=D.epiduralDexResearch,entries=study[pop]||[];
   if(!entries.length)a.append(el("p","No verified epidural dexmedetomidine reference for this selected population. Labor and adult surgical studies must not be extrapolated.","warning"));
   for(const entry of entries){let item=el("div",undefined,"item");item.append(el("strong",entry.title),el("p",entry.value,"dose"),el("p",entry.detail,"hint"));sources(item,entry.sources);a.append(item)}
   a.append(el("p",study.warning,"warning"));sources(a,study.warningSources);
 }
 else if(ref){let g=el("div",undefined,"planner-metrics two");metric(g,"Published studied reference",fmt(ref[3])+(ref[3]===ref[4]?"":"–"+fmt(ref[4])),ref[5],"blue");metric(g,"Effect on LA maximum",drug==="Epinephrine"?"Product-specific":"No increase","","blue");a.append(g,el("p",ref[6],"hint"));sources(a,ref[7]);if(reset)$("adjDoseUnit").value=ref[5]}
 else a.append(el("p","No verified studied range for this route and population in the beta. Manual dose arithmetic only; this does not establish route suitability.","warning"));
 const dose=number($("adjDose").value),stock=number($("adjStock").value),du=$("adjDoseUnit").value,su=$("adjStockUnit").value,vol=P.draw(dose,du,stock,su),out=$("adjCalculated");
 out.replaceChildren();let g=el("div",undefined,"planner-metrics two");metric(g,"Selected dose",fmt(dose),du,"blue");metric(g,"Calculated draw-up",epDex&&Number.isFinite(vol)?Number(vol.toFixed(4)).toLocaleString("en-US",{maximumFractionDigits:4}):fmt(vol),"mL","blue");out.append(g);if(epDex&&Number.isFinite(vol)&&vol>0&&vol<0.1)out.append(el("p","Small calculated volume: measurement accuracy and pharmacy-validated formulation/dilution require review. Arithmetic only.","warning"));
 if(ref&&Number.isFinite(dose)){const v=dose*(du==="mg"?1000:1)/(ref[5]==="mg"?1000:1);if(v<ref[3]||v>ref[4])out.append(el("p","Selected amount outside the displayed reference range. This is not a safety determination.","warning"))}
 $("adjRecord").disabled=!Number.isFinite(dose)||dose<=0;
}
for(const id of ["adjPop","adjRoute","adjDrug"])$(id).onchange=()=>{$("adjDose").value="";$("adjStock").value="";$("adjRecordNote").textContent="";adjUpdate(true)};
for(const id of ["adjDose","adjDoseUnit","adjStock","adjStockUnit"])$(id).oninput=()=>adjUpdate();
$("adjRecord").onclick=()=>{const dose=number($("adjDose").value);if(!Number.isFinite(dose)||dose<=0)return;window.dispatchEvent(new CustomEvent("planner-record-adjunct",{detail:{drug:ad.value,route:ar.value,dose,unit:$("adjDoseUnit").value,status:$("adjRecordStatus").value}}));$("adjRecordNote").textContent="Added "+ad.value+" to the shared administration log.";};
window.addEventListener("planner-reset",()=>{$("adjDose").value="";$("adjStock").value="";$("adjRecordNote").textContent="";adjUpdate()});
window.addEventListener("open-epidural-dex",()=>{ar.value="epidural";ad.value="Dexmedetomidine";$("adjPop").value="adult";$("adjDose").value="";$("adjStock").value="";$("adjRecordNote").textContent="";adjUpdate(true);});
adjUpdate(true);
})();
