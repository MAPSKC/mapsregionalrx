"use strict";
const RegionalData={
  "version": "0.4.1-beta",
  "status": "unreviewed",
  "refs": {
    "asra": [
      "ASRA LAST prevention advisory, 2018",
      "https://pubmed.ncbi.nlm.nih.gov/29356773/"
    ],
    "last": [
      "ASRA LAST checklist, 2020",
      "https://doi.org/10.1136/rapm-2020-101986"
    ],
    "iowa": [
      "University of Iowa maximum-dose reference",
      "https://iowaprotocols.medicine.uiowa.edu/protocols/maximum-recommended-doses-and-duration-local-anesthetics"
    ],
    "ipsis": [
      "International Pain and Spine Intervention Society LAST protocol, 2026",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC13276539/"
    ],
    "labelB": [
      "DailyMed Marcaine prescribing information",
      "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=67578b56-7540-487e-1fba-481255620e78"
    ],
    "labelL": [
      "DailyMed plain lidocaine injection — product label",
      "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=cddb2b22-fce3-8967-6e54-dca3df5ac4b3"
    ],
    "peds": [
      "ASRA/ESRA pediatric advisory, 2018",
      "https://pubmed.ncbi.nlm.nih.gov/29319604/"
    ],
    "dental": [
      "AAPD local anesthesia best practice, revised 2023",
      "https://www.aapd.org/research/oral-health-policies--recommendations/use-of-local-anesthesia-for-pediatric-dental-patients/"
    ],
    "penn": [
      "Penn Dental pediatric local anesthetic dosing",
      "https://mss.apps.dental.upenn.edu/pediatric-patients/local-anesthetic-dosing/"
    ],
    "iv": [
      "IV lidocaine international consensus, 2021",
      "https://pubmed.ncbi.nlm.nih.gov/33141959/"
    ],
    "adjunct": [
      "BJA Education perineural adjuncts, 2019",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC7808086/"
    ],
    "dex": [
      "Perineural dexmedetomidine dose meta-analysis, 2021",
      "https://pubmed.ncbi.nlm.nih.gov/34583650/"
    ],
    "steroid": [
      "Perineural dexamethasone dose meta-analysis, 2018",
      "https://doi.org/10.1213/ane.0000000000002488"
    ],
    "opioid": [
      "ASA/ASRA neuraxial opioid monitoring, 2016",
      "https://doi.org/10.1097/ALN.0000000000000975"
    ],
    "soap": [
      "SOAP neuraxial morphine monitoring, 2019",
      "https://doi.org/10.1213/ANE.0000000000004195"
    ],
    "exparel": [
      "DailyMed EXPAREL — product label",
      "https://dailymed.awsprod.nlm.nih.gov/dailymed/drugInfo.cfm?setid=bb5a9e59-0f51-11df-8a39-0800200c9a66"
    ],
    "review": [
      "Local anesthetic systemic toxicity: current perspectives, 2018",
      "https://pubmed.ncbi.nlm.nih.gov/30122981/"
    ],
    "spinal": [
      "DailyMed spinal bupivacaine — verify exact product",
      "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=MARCAINE+SPINAL"
    ],
    "ropi": [
      "DailyMed ropivacaine — verify exact product",
      "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=ropivacaine"
    ],
    "clonidine": [
      "DailyMed DURACLON — verify boxed warning",
      "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8c126bb8-732a-4949-8754-2f50b5543638"
    ],
    "steroid2024": [
      "Dexamethasone route dose-response network meta-analysis, 2024",
      "https://pubmed.ncbi.nlm.nih.gov/38281844/"
    ],
    "interscalene2024": [
      "Interscalene IV versus perineural dexamethasone systematic review, 2024",
      "https://pubmed.ncbi.nlm.nih.gov/38782616/"
    ],
    "dexEpiLabel": [
      "Precedex US prescribing information, May 2026 (IV only)",
      "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=548a88c0-afda-427e-75ac-5af0cfa2224c"
    ],
    "dexEpiMeta": [
      "Epidural dexmedetomidine systematic review (12 RCTs), 2017",
      "https://pubmed.ncbi.nlm.nih.gov/27812971/"
    ],
    "dexEpiFent": [
      "Epidural dexmedetomidine versus fentanyl (9 RCTs, 672 patients), 2021",
      "https://pubmed.ncbi.nlm.nih.gov/33078536/"
    ],
    "dexEpiBolus": [
      "Adult postoperative spine surgery epidural RCT, 2013",
      "https://pubmed.ncbi.nlm.nih.gov/24163451/"
    ],
    "dexEpiInfusion": [
      "Continuous postoperative epidural infusion RCT, 2024",
      "https://pubmed.ncbi.nlm.nih.gov/39391652/"
    ],
    "dexEpiLaborMeta": [
      "Labor epidural systematic review (8 RCTs, 846 parturients), 2024",
      "https://pubmed.ncbi.nlm.nih.gov/37855310/"
    ],
    "dexEpiLaborDose": [
      "Labor epidural dose-response RCT, 2022",
      "https://pubmed.ncbi.nlm.nih.gov/35281318/"
    ],
    "dexEpiDpe": [
      "Dural puncture epidural dose-response study, 2026",
      "https://pubmed.ncbi.nlm.nih.gov/41884467/"
    ],
    "dexEpiNeuro": [
      "Rabbit epidural neurotoxicity study, 2008",
      "https://pubmed.ncbi.nlm.nih.gov/18088445/"
    ],
    "dexEpiReview": [
      "Neuraxial drug administration review, 2022",
      "https://doi.org/10.1007/s40263-022-00936-y"
    ],
    "dexEpiRecent": [
      "Labor epidural narrative review, 2026",
      "https://pubmed.ncbi.nlm.nih.gov/41892860/"
    ]
  },
  "drugs": {
    "bupivacaine": "Bupivacaine",
    "ropivacaine": "Ropivacaine",
    "lidocaine": "Lidocaine",
    "mepivacaine": "Mepivacaine",
    "chloroprocaine": "Chloroprocaine",
    "prilocaine": "Prilocaine",
    "articaine": "Articaine",
    "levobupivacaine": "Levobupivacaine",
    "procaine": "Procaine",
    "tetracaine": "Tetracaine",
    "benzocaine": "Benzocaine",
    "liposomal": "Liposomal bupivacaine"
  },
  "routes": {
    "infiltration": {
      "bupivacaine": [
        0.25,
        0.5
      ],
      "lidocaine": [
        0.5,
        1,
        2
      ],
      "ropivacaine": [
        0.2,
        0.5
      ],
      "mepivacaine": [
        1,
        2
      ],
      "chloroprocaine": [
        1,
        2,
        3
      ],
      "prilocaine": [
        0.5,
        1,
        2
      ],
      "procaine": [
        0.5,
        1,
        2
      ],
      "levobupivacaine": [
        0.25,
        0.5
      ],
      "liposomal": [
        1.33
      ]
    },
    "perineural": {
      "bupivacaine": [
        0.25,
        0.5
      ],
      "ropivacaine": [
        0.2,
        0.5,
        0.75
      ],
      "lidocaine": [
        1,
        1.5,
        2
      ],
      "mepivacaine": [
        1,
        1.5,
        2
      ],
      "chloroprocaine": [
        2,
        3
      ],
      "levobupivacaine": [
        0.25,
        0.5
      ],
      "liposomal": [
        1.33
      ]
    },
    "fascial": {
      "bupivacaine": [
        0.125,
        0.25,
        0.5
      ],
      "ropivacaine": [
        0.2,
        0.375,
        0.5
      ],
      "lidocaine": [
        0.5,
        1
      ],
      "liposomal": [
        1.33
      ]
    },
    "intrathecal": {
      "bupivacaine": [
        0.5,
        0.75
      ],
      "chloroprocaine": [
        1
      ],
      "tetracaine": [
        0.5,
        1
      ],
      "lidocaine": [
        5
      ]
    },
    "epidural": {
      "bupivacaine": [
        0.0625,
        0.125,
        0.25,
        0.5,
        0.75
      ],
      "ropivacaine": [
        0.1,
        0.2,
        0.5,
        0.75,
        1
      ],
      "lidocaine": [
        1,
        1.5,
        2
      ],
      "chloroprocaine": [
        2,
        3
      ],
      "levobupivacaine": [
        0.125,
        0.25,
        0.5
      ]
    },
    "caudal": {
      "bupivacaine": [
        0.125,
        0.25,
        0.5
      ],
      "ropivacaine": [
        0.1,
        0.2,
        0.5
      ],
      "lidocaine": [
        1,
        1.5
      ],
      "chloroprocaine": [
        2,
        3
      ]
    },
    "dental": {
      "lidocaine": [
        2
      ],
      "articaine": [
        4
      ],
      "mepivacaine": [
        2,
        3
      ],
      "prilocaine": [
        4
      ],
      "bupivacaine": [
        0.5
      ]
    },
    "iv": {
      "lidocaine": [
        1,
        2
      ]
    },
    "topical": {
      "lidocaine": [
        2,
        4,
        5,
        10
      ],
      "benzocaine": [
        20
      ],
      "tetracaine": [
        0.5,
        1,
        2
      ]
    }
  },
  "routeNames": {
    "infiltration": "Infiltration",
    "perineural": "Perineural",
    "fascial": "Fascial plane",
    "intrathecal": "Intrathecal",
    "epidural": "Epidural",
    "caudal": "Caudal",
    "dental": "Dental",
    "iv": "Intravenous",
    "topical": "Topical"
  },
  "dental": [
    [
      "lidocaine",
      2,
      100000,
      0,
      "2% lidocaine + epi 1:100,000"
    ],
    [
      "lidocaine",
      2,
      50000,
      0,
      "2% lidocaine + epi 1:50,000"
    ],
    [
      "articaine",
      4,
      100000,
      0,
      "4% articaine + epi 1:100,000"
    ],
    [
      "articaine",
      4,
      200000,
      0,
      "4% articaine + epi 1:200,000"
    ],
    [
      "mepivacaine",
      3,
      0,
      0,
      "3% mepivacaine plain"
    ],
    [
      "mepivacaine",
      2,
      0,
      20000,
      "2% mepivacaine + levonordefrin 1:20,000"
    ],
    [
      "prilocaine",
      4,
      0,
      0,
      "4% prilocaine plain"
    ],
    [
      "prilocaine",
      4,
      200000,
      0,
      "4% prilocaine + epi 1:200,000"
    ],
    [
      "bupivacaine",
      0.5,
      200000,
      0,
      "0.5% bupivacaine + epi 1:200,000"
    ]
  ],
  "candidates": {
    "bupivacaine": {
      "plain": [
        2,
        2.5,
        175,
        [
          "iowa",
          "ipsis",
          "labelB"
        ]
      ],
      "epi": [
        2.5,
        3,
        225,
        [
          "iowa",
          "labelB"
        ]
      ]
    },
    "lidocaine": {
      "plain": [
        4.5,
        5,
        300,
        [
          "iowa",
          "ipsis",
          "labelL"
        ]
      ],
      "epi": [
        6,
        7,
        500,
        [
          "iowa",
          "labelL"
        ]
      ]
    },
    "ropivacaine": {
      "plain": [
        2,
        3,
        225,
        [
          "iowa",
          "ipsis",
          "ropi"
        ]
      ],
      "epi": [
        3,
        4,
        225,
        [
          "iowa",
          "ipsis",
          "ropi"
        ]
      ]
    },
    "mepivacaine": {
      "plain": [
        4.5,
        5,
        400,
        [
          "iowa",
          "ipsis"
        ]
      ],
      "epi": [
        6.6,
        6.6,
        500,
        [
          "iowa"
        ]
      ]
    }
  },
  "checks": [
    "Verify every maximum-dose rule against the exact U.S. formulation, route, patient population, weight basis, epinephrine concentration and absolute ceiling; record independent clinical approval before enabling any clinical output.",
    "Resolve adult plain bupivacaine 2–2.5 versus published higher values and plain lidocaine 4.5 versus 5 mg/kg; never silently override a product-label restriction. Confirm perineural and infiltration limits separately.",
    "Resolve ropivacaine field-block versus major nerve-block label ranges and conflicting epinephrine limits; do not extrapolate an infiltration range to a fascial-plane block.",
    "Confirm all dental product labels, cartridge volumes, vasoconstrictor ratios, age restrictions, AAPD pediatric dental limits, and separate epinephrine/levonordefrin accounting. No adult defaults for children.",
    "Validate the four-active-ingredient cap, repeated doses, mixed plain/epinephrine entries, cross-route exposure, unsupported fifth drug, elapsed time and 24-hour cumulative limits. No automatic dose credit with time.",
    "Confirm obesity/lean versus ideal versus actual weight, infants, elderly/frail patients, pregnancy, organ dysfunction, and high-absorption injection sites. No universal reduction factor.",
    "Verify intrathecal formulation, baricity, preservative-free status, procedure and age-specific therapeutic range; epidural bolus, test dose, infusion and caudal dosing separately.",
    "Verify IV lidocaine indication, ideal-weight formula, infusion cap and timing restrictions with other local anesthetic techniques; never treat it as plain infiltration.",
    "Verify liposomal bupivacaine labeled block sites, age groups, mixing ratio, timing and 96-hour restrictions; conventional and liposomal bupivacaine count as the same active ingredient but remain distinct formulations.",
    "Verify adjunct-specific dosing for perineural, intrathecal, epidural, caudal, infiltration and IV routes; include preservative status, off-label status, neurotoxicity, sedation, hemodynamics and neuraxial opioid monitoring.",
    "Verify physical and chemical compatibility for each exact concentration, pH, manufacturer and admixture; absence of a warning is not proof of compatibility.",
    "Verify native LAST simulation against official ASRA 2020 and AHA 2025; approve dosing-weight and 70 kg boundary policy, cumulative accounting and all rescue medications. Check ASRA update expected early 2027; review reproduction terms before commercial use.",
    "Test actual iPhone Safari, Android Chrome, iPad Safari, macOS Safari/Chrome, Windows Edge/Chrome, keyboard accessibility, 320 px width, landscape, dark/light, print and logo navigation.",
    "Clinical sign-off, browser tests, separate integration testing and explicit approval are required before clinical release.",
    "For topical anesthetics verify whether the product is weight/weight, weight/volume, metered spray or patch; derive dose from verified delivered mass rather than assuming a percentage is mg/mL.",
    "Confirm 13.3 mg/mL liposomal strength rather than rounded 1.3% product designation; do not substitute conventional bupivacaine.",
    "Verify maximum-first planner against exact product, route, age, dosing weight and procedure. Confirm actual cartridge size, 200/40 mcg appointment references and articaine product limits, conservative additive fraction and shared dental mass policies, and separate ledger accounting.",
    "Verify adjunct studied range, units, stock concentration, route approval, monitoring, explicit transfer to ledger and duplicate vasoconstrictor prevention. Complete additional pediatric, epidural, perineural, fascial-plane and infiltration rules.",
    "Independently validate epidural dexmedetomidine by population and indication; review off-label consent, exact product and sterile compatibility, hemodynamic/respiratory monitoring, cumulative exposure and unresolved neuraxial neurotoxicity. No clinical max or automated epidural regimen is approved."
  ],
  "evidence": [
    {
      "title": "Systemic toxicity and maximums",
      "body": "ASRA is the prevention authority; a published maximum is not a toxic threshold. Iowa and IPSIS disagree on several weight-based values. These draft ranges are not validated across all routes. Use lowest effective dose, retain product ceilings and identify conflicts. Combination fraction is MAPS policy, not an ASRA mandate. Plain lidocaine labeling states 4.5 mg/kg and 300 mg, whereas some literature lists 5 mg/kg. The higher value is retained only as a research candidate and must not override labeling without explicit governance review.",
      "sources": [
        "asra",
        "review",
        "iowa",
        "ipsis",
        "labelB"
      ]
    },
    {
      "title": "Pediatric and dental",
      "body": "ASRA/ESRA provides technique-specific pediatric recommendations rather than scaled adult limits. AAPD explicitly favors lower pediatric dental limits than some manufacturers. Articaine age and bupivacaine age restrictions require product verification. Cartridge arithmetic does not establish eligibility.",
      "sources": [
        "peds",
        "dental",
        "penn"
      ]
    },
    {
      "title": "Perineural adjuncts",
      "body": "Dexamethasone, dexmedetomidine and clonidine can extend block duration. The dexmedetomidine meta-analysis suggests 30–50 micrograms for adult brachial plexus blocks, not other routes or populations. Dexamethasone has a possible 4 mg ceiling in brachial plexus evidence. Off-label route and compatibility require review; neither increases the local anesthetic maximum. Newer 2024 evidence found that systemic dexamethasone may provide comparable duration and that the modest perineural advantage for interscalene blocks may not justify off-label use and crystallization risk. No routine perineural steroid preset.",
      "sources": [
        "adjunct",
        "dex",
        "steroid",
        "steroid2024",
        "interscalene2024"
      ]
    },
    {
      "title": "Neuraxial and obstetric",
      "body": "Intrathecal dose ranges are not systemic ceilings. Formulation, baricity and procedure are critical. Epidural clonidine has restricted labeled use and a boxed warning. Neuraxial opioids require route- and risk-specific respiratory monitoring, particularly morphine. Review each exact product and SOAP context.",
      "sources": [
        "spinal",
        "labelB",
        "ropi",
        "clonidine",
        "opioid",
        "soap"
      ]
    },
    {
      "title": "IV lidocaine and liposomal bupivacaine",
      "body": "IV lidocaine analgesia has its own ideal-weight, rate, duration and separation rules. Liposomal bupivacaine has distinct labeling, mixing and timing restrictions. Neither should be folded into an unqualified fractional calculation. EXPAREL label specifies 13.3 mg/mL despite rounded 1.3% label designation; track that formulation separately. Verify 96-hour avoidance, at least 20 minutes after local lidocaine and the bupivacaine HCl to EXPAREL mass ratio not exceeding 1:2 under labeled admixture conditions.",
      "sources": [
        "iv",
        "exparel"
      ]
    },
    {
      "title": "LAST",
      "body": "Use the official ASRA checklist; clinical rescue differs from ordinary resuscitation. Keep the original cognitive aid available at the point of care. Offline embedding and calculator require review.",
      "sources": [
        "last",
        "asra"
      ]
    },
    {
      "title": "Epidural dexmedetomidine (Precedex) — adult surgical research",
      "body": "Epidural-only meta-analyses suggest earlier sensory block, prolonged analgesia, less rescue medication and greater sedation, with lower heart rate. A surgical bolus study used 1 mcg/kg; a separate 2024 postoperative infusion trial compared 0.5 and 1 mcg/kg per 24 hours, not per hour. The latter found better pain relief at the higher dose with more hypotension and bradycardia events. These are separate research regimens, not validated limits or dose defaults.",
      "sources": [
        "dexEpiMeta",
        "dexEpiFent",
        "dexEpiBolus",
        "dexEpiInfusion"
      ]
    },
    {
      "title": "Epidural dexmedetomidine — labor research",
      "body": "A 2024 meta-analysis of 846 parturients found lower early pain scores but more maternal bradycardia. A 2022 dose-response study with 0.075% ropivacaine estimated an ED95 of 0.357 mcg/mL. A 2026 dural puncture epidural study identified 0.3 mcg/mL as a study-specific balance. Concentration is not a total dose or safety ceiling; labor findings do not establish post-cesarean or pediatric dosing.",
      "sources": [
        "dexEpiLaborMeta",
        "dexEpiLaborDose",
        "dexEpiDpe",
        "dexEpiRecent"
      ]
    },
    {
      "title": "Epidural dexmedetomidine — safety and formulation",
      "body": "Off-label neuraxial route: US Precedex labeling is IV only. No validated epidural maximum, standard repeat dose or infusion ceiling. Bradycardia, hypotension, sedation and possible additive effects with other alpha-2 agonists, anesthetics and opioids. Long-term human neuraxial safety is unresolved; a rabbit epidural study reported white-matter demyelination. Preservative-free status alone does not establish neuraxial suitability or admixture compatibility. Exact formulation, sterility, consent, pharmacy and institutional review, ECG/BP/oxygenation/ventilation monitoring and rescue capability are required before any clinical protocol consideration. Simulation only.",
      "sources": [
        "dexEpiLabel",
        "dexEpiNeuro",
        "dexEpiReview",
        "dexEpiRecent"
      ]
    }
  ],
  "adjuncts": [
    "Epinephrine",
    "Levonordefrin",
    "Dexamethasone",
    "Dexmedetomidine",
    "Clonidine",
    "Fentanyl",
    "Morphine",
    "Sufentanil",
    "Buprenorphine",
    "Hydromorphone",
    "Sodium bicarbonate",
    "Magnesium",
    "Nalbuphine",
    "Ketamine"
  ],
  "epiduralDexResearch": {
    "adult": [
      {
        "title": "Single epidural bolus · adult surgical study",
        "value": "1 mcg/kg",
        "detail": "A 60-participant spine surgery trial compared dexmedetomidine with clonidine in epidural ropivacaine. Earlier onset and longer analgesia were reported. This was a study dose, not an established ceiling or repeat-dose schedule.",
        "sources": [
          "dexEpiBolus"
        ]
      },
      {
        "title": "Continuous postoperative epidural infusion",
        "value": "0.5 vs 1 mcg/kg per 24 hours",
        "detail": "A 72-participant lower-limb surgery study compared these two total daily amounts with 0.1% ropivacaine over 48 hours. The higher group had better analgesia but more hypotension and two bradycardia events. These are daily amounts, NOT mcg/kg/hour. No validated maximum.",
        "sources": [
          "dexEpiInfusion"
        ]
      },
      {
        "title": "Comparative effectiveness",
        "value": "About 99 min longer to rescue analgesia",
        "detail": "A meta-analysis of nine trials (672 patients) comparing epidural dexmedetomidine with fentanyl in ropivacaine found longer time to rescue analgesia (mean difference 99.13 min, 95% CI 82.89–115.37). Earlier sensory block and less nausea/vomiting and shivering were reported.",
        "sources": [
          "dexEpiFent",
          "dexEpiMeta"
        ]
      }
    ],
    "labor": [
      {
        "title": "Labor epidural dose-response study",
        "value": "0.1–0.5 mcg/mL studied",
        "detail": "In 120 term parturients with 0.075% ropivacaine, estimated ED95 was 0.357 mcg/mL (95% CI 0.287–0.493). This is an efficacy estimate under that study's conditions, not a maximum or dose recommendation.",
        "sources": [
          "dexEpiLaborDose"
        ]
      },
      {
        "title": "Dural puncture epidural labor study (2026)",
        "value": "0.3 mcg/mL",
        "detail": "The study authors identified this concentration as a balance of local-anesthetic sparing and sedation; higher concentrations did not show additional significant sparing. Do not extrapolate to intrathecal, post-cesarean, adult surgical or pediatric dosing.",
        "sources": [
          "dexEpiDpe"
        ]
      },
      {
        "title": "Labor systematic review",
        "value": "8 RCTs · 846 parturients",
        "detail": "Early labor pain scores and pruritus were lower, but maternal bradycardia increased. No significant differences in the other pooled outcomes, including short-term neonatal outcomes; studies cannot exclude rare or delayed harms.",
        "sources": [
          "dexEpiLaborMeta",
          "dexEpiRecent"
        ]
      }
    ],
    "warning": "Off-label neuraxial route: US Precedex labeling is IV only. No validated epidural maximum, standard repeat dose or infusion ceiling. Bradycardia, hypotension, sedation and possible additive effects with other alpha-2 agonists, anesthetics and opioids. Long-term human neuraxial safety is unresolved; a rabbit epidural study reported white-matter demyelination. Preservative-free status alone does not establish neuraxial suitability or admixture compatibility. Exact formulation, sterility, consent, pharmacy and institutional review, ECG/BP/oxygenation/ventilation monitoring and rescue capability are required before any clinical protocol consideration. Simulation only.",
    "warningSources": [
      "dexEpiLabel",
      "dexEpiNeuro",
      "dexEpiReview",
      "dexEpiRecent"
    ]
  }
};
if(typeof module!=="undefined")module.exports=RegionalData;
