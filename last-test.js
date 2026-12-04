"use strict";
const lastMath=require("./last.js");
const cases=[["20 kg bolus",()=>lastMath(20,"kg",0).bolus===30],
["20 kg infusion",()=>lastMath(20,"kg",0).rateLow===300],
["20 kg doubled",()=>lastMath(20,"kg",0).doubleLow===600],
["20 kg cap",()=>lastMath(20,"kg",240).percent===100],
["80 kg bolus",()=>lastMath(80,"kg",0).bolus===100],
["80 kg range",()=>lastMath(80,"kg",0).rateHigh===1000&&lastMath(80,"kg",0).rateLow===750],
["70 kg boundary",()=>lastMath(70,"kg",0).boundary],
["pounds equivalent",()=>Math.abs(lastMath(44.092452437,"lb",0).bolus-30)<1e-8],
["negative weight",()=>lastMath(-1,"kg",0)===null],
["missing given",()=>lastMath(70,"kg",null).percent===null],
["over cap",()=>lastMath(20,"kg",300).percent===125],
["epi in mcg",()=>lastMath(20,"kg",0).epi===20]];
let failed=0;for(const [n,t] of cases){const ok=t();console.log((ok?"PASS ":"FAIL ")+n);if(!ok)failed++}if(failed)process.exitCode=1;
