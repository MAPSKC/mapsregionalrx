"use strict";
function makeEngine(){
 const finite=(v)=>typeof v==="number"&&Number.isFinite(v);
 const positive=(v)=>finite(v)&&v>0;
 const nonnegative=(v)=>finite(v)&&v>=0;
 const active=(id)=>id==="liposomal"?"bupivacaine":id;
 const kg=(weight,unit)=>positive(weight)?unit==="lb"?weight/2.20462262185:unit==="kg"?weight:null:null;
 function dose(c,v){return positive(c)&&nonnegative(v)&&Number.isFinite(c*10*v)?c*10*v:null}
 function dilution(stock,target,final){if(!positive(stock)||!positive(target)||!positive(final)||target>stock)return null;let draw=target/stock*final;return {draw,diluent:final-draw}}
 function infusion(conc,rate,hours,weight){if(!positive(conc)||!nonnegative(rate)||!nonnegative(hours)||!positive(weight))return null;let mgph=conc*rate; if(!Number.isFinite(mgph*hours))return null;return {mgph,mgkgph:mgph/weight,total:mgph*hours}}
 function analyze(rows,weight,profile,rules){
  const ids=new Set(rows.map(r=>active(r.drug)));
  const combo=ids.size>1, results=[],warnings=[];
  if(ids.size>4)warnings.push("Outside MAPS four-drug scope. No reference calculation.");
  let complete=rows.length>0&&positive(weight)&&ids.size<=4&&profile==="adult";
  let fraction=0,epi=0,levo=0;
  for(const r of rows){
   const mg=r.route==="topical"?null:dose(r.conc,r.ml), item={...r,mg,mgkg:positive(weight)&&mg!==null?mg/weight:null,ref:null,fraction:null};
   const e=r.epi===0?0:positive(r.epi)&&nonnegative(r.ml)?1e6/r.epi*r.ml:null;
   const l=r.levo===0?0:positive(r.levo)&&nonnegative(r.ml)?1e6/r.levo*r.ml:null;
   item.epiMcg=e;item.levoMcg=l;
   if(e!==null)epi+=e;else epi=null;
   if(l!==null)levo+=l;else levo=null;
   const v=rules[r.drug]?.[r.epi?"epi":"plain"];
   // Epi data applies only to the specifically tested concentration in this synthetic trial.
   const eligible=positive(weight)&&profile==="adult"&&r.route==="infiltration"&&r.levo===0&&(r.epi===0||r.epi===200000)&&v&&mg!==null&&ids.size<=4;
   if(eligible){item.ref={mgkg:v[combo?0:1],cap:v[2],sources:v[3],limit:Math.min(weight*v[combo?0:1],v[2])};item.fraction=mg/item.ref.limit;fraction+=item.fraction}
   else complete=false;
   results.push(item);
  }
  if(rows.some(r=>r.drug==="liposomal")){complete=false;warnings.push("Liposomal bupivacaine: independent formulation, timing and compatibility review required.")}
  if(rows.some(r=>r.route==="topical")){complete=false;warnings.push("Topical formulations may be weight/weight, spray or solution. Dose arithmetic is withheld until applied mass and formulation are verified.")}
  if(rows.some(r=>r.route==="iv")){complete=false;warnings.push("IV local anesthetic exposure: independent indication and timing review required.")}
  if(!complete)warnings.push("Reference calculation incomplete or unsupported. No combined percentage or remaining dose shown.");
  return {ids:ids.size,combo,results,complete,fraction:complete?fraction:null,epi:results.every(r=>r.epiMcg!==null)?results.reduce((s,r)=>s+r.epiMcg,0):null,levo:results.every(r=>r.levoMcg!==null)?results.reduce((s,r)=>s+r.levoMcg,0):null,warnings};
 }
 return {kg,dose,dilution,infusion,analyze,active};
}
const RegionalEngine=makeEngine();
if(typeof module!=="undefined")module.exports=RegionalEngine;
