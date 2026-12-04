"use strict";
const RegionalData={
  "version": "0.4.0-beta",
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
    "Verify adjunct studied range, units, stock concentration, route approval, monitoring, explicit transfer to ledger and duplicate vasoconstrictor prevention. Complete additional pediatric, epidural, perineural, fascial-plane and infiltration rules."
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
  ]
};
if(typeof module!=="undefined")module.exports=RegionalData;
