const P=require("./dose-planner.js");
const d=(drug,conc,epi,amount=0)=>({route:"dental",drug,conc,epi,amount,levo:0,cart:1.8}),n=(route,drug,conc,amount=0)=>({route,drug,conc,amount,epi:0,levo:0,cart:1});
const cases=[["articaine 560 mg / 7.5 cartridges",()=>{const x=P.calculate([d("articaine",4,200000)],80,"adult",false,0);return x.items[0].ref.max===560&&x.result.units===7.5}],
["36 mg articaine leaves 54 mg bupi",()=>P.calculate([d("articaine",4,100000,.5),d("bupivacaine",.5,200000)],80,"adult",false,1).result.units===6],
["cardiac epi",()=>P.calculate([d("articaine",4,100000)],80,"adult",true,0).result.units===2],
["plain bupi",()=>P.calculate([n("infiltration","bupivacaine",.25)],70,"adult",false,0).items[0].ref.max===175],
["combo lower bupi",()=>P.calculate([n("perineural","bupivacaine",.5),n("perineural","lidocaine",1.5)],70,"adult",false,1).items[0].ref.max===140],
["peds withheld",()=>P.calculate([d("articaine",4,200000)],20,"pediatric",false,0).result===null],
["fascial withheld",()=>P.calculate([n("fascial","bupivacaine",.25)],70,"adult",false,0).result===null],
["spinal separate",()=>P.calculate([{...n("intrathecal","bupivacaine",.75),form:"hyperbaric",proc:"lower"}],70,"adult",false,0).items[0].proc.a[1]===7.5],
["mcg to mg/mL",()=>P.draw(50,"mcg",.1,"mg")===.5],
["mg to mg/mL",()=>P.draw(4,"mg",4,"mg")===1],
["invalid stock",()=>P.draw(1,"mg",0,"mg")===null]];
for(const [n,f] of cases){if(!f())throw Error(n);console.log("PASS "+n)}
