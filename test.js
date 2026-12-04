"use strict";
const engine=require("./engine.js"),{candidates}=require("./data.js");
const row=(drug,conc,ml,route="infiltration",epi=0)=>({drug,conc,ml,route,epi,levo:0});
const cases=[
["percent to mg",()=>engine.dose(.5,20)===100],
["invalid concentration",()=>engine.dose(-1,20)===null],
["zero dose",()=>engine.dose(.5,0)===0],
["pounds conversion",()=>Math.abs(engine.kg(154.32358353,"lb")-70)<1e-6],
["single high",()=>engine.analyze([row("bupivacaine",.5,20)],70,"adult",candidates).results[0].ref.mgkg===2.5],
["combo low and capped",()=>{let r=engine.analyze([row("bupivacaine",.5,20),row("lidocaine",1,10)],70,"adult",candidates);return r.results[0].ref.mgkg===2&&Math.abs(r.fraction-(100/140+100/300))<1e-9}],
["same drug cumulative",()=>{let r=engine.analyze([row("bupivacaine",.5,20),row("bupivacaine",.25,20)],70,"adult",candidates);return r.ids===1&&Math.abs(r.fraction-150/175)<1e-9}],
["mixed epi separate denominators",()=>{let r=engine.analyze([row("bupivacaine",.5,20),row("bupivacaine",.5,10,"infiltration",200000)],70,"adult",candidates);return Math.abs(r.fraction-(100/175+50/210))<1e-9&&r.epi===50}],
["four distinct",()=>engine.analyze([row("bupivacaine",.5,10),row("lidocaine",1,10),row("ropivacaine",.2,10),row("mepivacaine",1,10)],70,"adult",candidates).ids===4],
["fifth fails",()=>!engine.analyze([row("bupivacaine",.5,10),row("lidocaine",1,10),row("ropivacaine",.2,10),row("mepivacaine",1,10),row("articaine",4,10)],70,"adult",candidates).complete],
["unsupported route fails closed",()=>engine.analyze([row("bupivacaine",.5,20,"perineural"),row("lidocaine",1,10)],70,"adult",candidates).fraction===null],
["pediatric fails closed",()=>!engine.analyze([row("bupivacaine",.5,20)],20,"pediatric",candidates).complete],
["liposomal fails closed",()=>!engine.analyze([row("liposomal",1.33,20)],70,"adult",candidates).complete],
["IV fails closed",()=>!engine.analyze([row("lidocaine",1,20,"iv")],70,"adult",candidates).complete],
["dilution",()=>engine.dilution(10,2,20).draw===4],
["invalid dilution",()=>engine.dilution(2,10,20)===null],
["infusion",()=>engine.infusion(2,5,4,50).total===40],
["missing weight",()=>engine.analyze([row("bupivacaine",.5,20)],null,"adult",candidates).fraction===null],
["unapproved epi ratio",()=>!engine.analyze([row("bupivacaine",.5,20,"infiltration",100000)],70,"adult",candidates).complete]
];
let failed=0;for(const [name,test] of cases){const pass=test();console.log((pass?"PASS ":"FAIL ")+name);if(!pass)failed++}if(failed)process.exitCode=1;
