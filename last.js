"use strict";
function lastMath(weight,unit,given){
 if(typeof weight!=="number"||!Number.isFinite(weight)||weight<=0||!["kg","lb"].includes(unit))return null;
 const w=unit==="lb"?weight/2.20462262185:weight;if(w<=0||!Number.isFinite(w*12))return null;
 const boundary=Math.abs(w-70)<1e-8, fixed=w>70||boundary;
 const max=w*12;
 const validGiven=typeof given==="number"&&Number.isFinite(given)&&given>=0;
 return {weight:w,boundary,fixed,bolus:fixed?100:1.5*w,rateLow:fixed?750:15*w,rateHigh:fixed?1000:15*w,doubleLow:fixed?1500:30*w,doubleHigh:fixed?2000:30*w,max,epi:w,percent:validGiven?given/max*100:null};
}
if(typeof module!=="undefined")module.exports=lastMath;
if(typeof document!=="undefined")(function(){
const $=id=>document.getElementById(id),num=x=>x===""?null:Number(x),fmt=x=>Number.isFinite(x)?Number(x.toFixed(2)).toLocaleString("en-US"):"—";
function render(){const r=lastMath(num($("lastWeight").value),$("lastUnit").value,num($("lastGiven").value));
for(const id of ["lastBolus","lastInfusion","lastDouble","lastMax","lastEpi"])$(id).textContent="—";
$("lastInfusionNote").textContent="Enter test weight";$("lastBoundary").textContent="";
$("lastUsageBar").style.width="0%";$("lastUsageBar").parentElement.classList.remove("over");$("lastUsage").textContent="Record all bolus and infusion volumes manually.";
if(!r)return;const rate=(lo,hi)=>fmt(lo)+(lo===hi?"":"–"+fmt(hi))+" mL/hr";
$("lastBolus").textContent=fmt(r.bolus)+" mL";$("lastInfusion").textContent=rate(r.rateLow,r.rateHigh);$("lastInfusionNote").textContent=r.fixed?"~250 mL over 15–20 min":"0.25 mL/kg/min";
$("lastDouble").textContent=rate(r.doubleLow,r.doubleHigh);$("lastMax").textContent=fmt(r.max)+" mL";$("lastEpi").textContent="≤ "+fmt(r.epi)+" mcg";
$("lastBoundary").textContent=r.boundary?"ASRA graphic omits exactly 70 kg. Trial convention uses fixed-dose branch at 70 kg; verify local protocol.":r.weight<40?"ASRA suggests considering a pump below 40 kg.":"";
if(r.percent!==null){$("lastUsageBar").style.width=Math.min(r.percent,100)+"%";$("lastUsageBar").parentElement.classList.toggle("over",r.percent>=100);$("lastUsage").textContent=fmt(r.percent)+"% of published cumulative reference"+(r.percent>=100?" — reference reached or exceeded.":". Not proof of safety.")}
}
for(const id of ["lastWeight","lastUnit","lastGiven"])$(id).addEventListener("input",render);
$("lastUseWeight").addEventListener("click",()=>{$("lastWeight").value=$("weight").value;$("lastUnit").value=$("unit").value;render()});
const checks=[...document.querySelectorAll("#lastChecks input")];checks.forEach(c=>c.addEventListener("change",()=>{$("lastCheckCount").textContent=checks.filter(x=>x.checked).length+" / "+checks.length}));
let start=null,paused=0,interval=null;function tick(){const seconds=Math.floor((paused+(start===null?0:Date.now()-start))/1000);$("lastTimer").textContent=String(Math.floor(seconds/60)).padStart(2,"0")+":"+String(seconds%60).padStart(2,"0")}
$("lastStart").addEventListener("click",()=>{if(start===null){start=Date.now();interval=setInterval(tick,250);$("lastStart").textContent="Pause timer"}else{paused+=Date.now()-start;start=null;clearInterval(interval);interval=null;$("lastStart").textContent="Resume timer"}tick()});
$("lastReset").addEventListener("click",()=>{if(!confirm("Reset the simulation timer?"))return;clearInterval(interval);interval=null;start=null;paused=0;$("lastStart").textContent="Start timer";tick()});render();
})();
