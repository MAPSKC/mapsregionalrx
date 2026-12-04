# MAPS RegionalRx — public beta

Version 0.4.1. Standalone research prototype for synthetic testing and professional feedback only. **Not for patient care or medication dosing.** No patient identifiers, credentials, backend service or MAPS Hub integration are included. Only theme preference is saved locally. The MAPS logo links to the main Hub.

Open index.html or serve the repository root with a static web server. Run `node test.js` for engine tests. Use fictional scenarios only. Evidence and Verification tabs list candidate references and open clinical requirements. Unsupported route and population calculations are withheld. No safe remaining dose is calculated.

Feedback: https://github.com/MAPSKC/mapsregionalrx/issues — no patient details, actual case information, medical records or credentials. Include browser, device, version and synthetic steps to reproduce.

GitHub Pages: Settings → Pages → Deploy from a branch → main → / (root). Proposed address https://mapskc.github.io/mapsregionalrx/. Clinical approval and device testing remain pending.

## v0.2.0
Native-style responsive dashboard and persistent emergency navigation. In-app LAST simulation includes recognition, initial response checklist, timer, 20% lipid emulsion reference math, manual delivered volume tracking, modified resuscitation, observation guidance and original ASRA graphic. Original graphic requires internet; native reference and calculation code are bundled. Not a validated clinical aid. ASRA review expected early 2027. Run `node test.js` and `node last-test.js`. Real-browser/device validation and independent clinical review are still required. ASRA source depicts over/under 70 kg without equality; simulation uses fixed dosing at exactly 70 kg and flags this design choice. No unverified seizure-drug or bicarbonate dosing defaults.

## v0.3.0
Ten two-column dashboard tiles in the approved monochrome/blue iOS style, with genuine MAPS header logo. Calculator, dental, neuraxial and regional tiles open a route-focused view of the shared case; existing entered administrations are not removed when switching tiles. Dilution and infusion open separate views. Compatibility and log screens show current entries. LAST opens an in-app ASRA reference and calculator, original official graphic and separate AHA 2025 section 21.9 summary. The graphic still requires internet; native content is bundled. No clinical approval, full compatibility database or device-browser verification claimed. The displayed clinical-tools heading avoids implying that v1.0 is released.

## v0.4.0
Maximum-first reference dashboard above shared administration ledger; independent simulated prior-dose sliders and explicit record-to-log. Adult dental and selected infiltration/perineural references, selected spinal/epidural/caudal procedure references. Unsupported dose rules fail closed. Non-dental epinephrine and levonordefrin lack a complete effective estimate. Adjunct calculator shows cited studied ranges and selected dose-to-volume arithmetic, with planned/administered log connection. No clinical approval; real browser and device verification remain open. Run `node planner-test.js` (11 persisted pure-engine checks). Existing LAST module retained.

## v0.4.1
Epidural dexmedetomidine (Precedex) research cards distinguish adult surgical bolus, postoperative infusion and labor studies. Linked primary trials, reviews and US labeling; no validated ceiling, automatic dose selection or extrapolation to pediatric/post-cesarean populations. Manual microgram draw-up arithmetic and planned/administered ledger remain available for synthetic testing only. Neuraxial shortcut opens the route-specific adjunct research card; MAPS logo returns to https://maps-hub.pplx.app. Cache-busted assets. Clinical and real-device review remain open.
