# MAPS RegionalRx — public beta

Version 0.2.0. Standalone research prototype for synthetic testing and professional feedback only. **Not for patient care or medication dosing.** No patient identifiers, credentials, backend service or MAPS Hub integration are included. Only theme preference is saved locally. The MAPS logo links to the main Hub.

Open index.html or serve the repository root with a static web server. Run `node test.js` for engine tests. Use fictional scenarios only. Evidence and Verification tabs list candidate references and open clinical requirements. Unsupported route and population calculations are withheld. No safe remaining dose is calculated.

Feedback: https://github.com/MAPSKC/mapsregionalrx/issues — no patient details, actual case information, medical records or credentials. Include browser, device, version and synthetic steps to reproduce.

GitHub Pages: Settings → Pages → Deploy from a branch → main → / (root). Proposed address https://mapskc.github.io/mapsregionalrx/. Clinical approval and device testing remain pending.

## v0.2.0
Native-style responsive dashboard and persistent emergency navigation. In-app LAST simulation includes recognition, initial response checklist, timer, 20% lipid emulsion reference math, manual delivered volume tracking, modified resuscitation, observation guidance and original ASRA graphic. Original graphic requires internet; native reference and calculation code are bundled. Not a validated clinical aid. ASRA review expected early 2027. Run `node test.js` and `node last-test.js`. Real-browser/device validation and independent clinical review are still required. ASRA source depicts over/under 70 kg without equality; simulation uses fixed dosing at exactly 70 kg and flags this design choice. No unverified seizure-drug or bicarbonate dosing defaults.
