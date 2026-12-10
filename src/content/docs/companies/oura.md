---
title: "Oura"
titleZh: "Oura"
description: "Oura makes a smart ring for sleep, HRV and temperature. Its features are marketed as wellness; no FDA 510(k) record was found, and its hypertension tool is in a study."
entityType: "company"
domain: "quantified-self"
domains:
  - "quantified-self"
evidenceLevel: "unrated"
maturity: "commercial"
lastReviewed: "2026-12-10"
status: "reviewed"
products:
  - "Oura Ring (Gen3, Gen4, Ring 5)"
  - "Blood Pressure Signals (wellness feature)"
  - "Blood Pressure Profile (investigational study feature)"
irUrl: "https://ouraring.com"
sources:
  - url: "https://www.medtechdive.com/news/oura-to-add-blood-pressure-feature-following-fda-policy-change/821427/"
    title: "MedTech Dive (28 May 2026). Ōura to add blood pressure feature following FDA policy change"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.medtechdive.com/news/5-takeaways-from-ouras-ipo-filing/829858/"
    title: "MedTech Dive (8 Sep 2026). 5 takeaways from Oura's IPO filing"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.medtechdive.com/news/oura-cmo-wearables-fda-pathway/808793/"
    title: "MedTech Dive (5 Jan 2026). Ōura's Ricky Bloomfield proposes new regulatory pathway for wearable health features"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://clinicaltrials.gov/study/NCT07267871"
    title: "ClinicalTrials.gov NCT07267871. Oura Blood Pressure Profile Study (sponsor Ouraring Inc.)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://api.fda.gov/device/510k.json?search=applicant:%22Oura%22"
    title: "openFDA device 510(k) database, query applicant = Oura (no matching record returned, 10 Dec 2026)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/36016077/"
    title: "Miller DJ et al. (2022). A validation of six wearable devices for estimating sleep, heart rate and heart rate variability in healthy adults. Sensors 22:6317"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/35040799/"
    title: "Cao R et al. (2022). Accuracy assessment of Oura Ring nocturnal heart rate and HRV in comparison with electrocardiography. J Med Internet Res 24:e27487"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/32217820/"
    title: "Kinnunen H et al. (2020). Feasible assessment of recovery and cardiovascular health: accuracy of nocturnal HR and HRV assessed via ring PPG in comparison to medical grade ECG. Physiol Meas"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/34201861/"
    title: "Altini M, Kinnunen H (2021). The promise of sleep: a multi-sensor approach for accurate sleep stage detection using the Oura Ring. Sensors 21:4302"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/35422659/"
    title: "Alzueta E et al. (2022). Tracking sleep, temperature, heart rate, and daily symptoms across the menstrual cycle with the Oura Ring in healthy women. Int J Womens Health 14:491-503"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/35767600/"
    title: "Grandner MA et al. (2023). Performance of a multisensor smart ring to evaluate sleep (includes Oura Ring V2 as a comparator). Sleep 46:zsac152"
    accessed: "2026-12-10"
    type: "primary"
sidebar:
  order: 10
---

Oura makes a finger-worn smart ring that records pulse (photoplethysmography), skin temperature and movement, and turns them into sleep, readiness and recovery scores. This page separates what the independent record shows from what the company says about itself, as the [companies index](/companies/) asks.

## Regulatory record

| Item | Status | Source |
| --- | --- | --- |
| FDA 510(k) / De Novo clearance | None found. A query of the openFDA 510(k) database for applicant "Oura" returned no match on 10 Dec 2026 | openFDA query |
| Marketing basis for current features | General wellness. MedTech Dive reports that all current features fall under FDA's wellness exemption, and Oura's prospectus warns that future features may be regulated as medical devices | MedTech Dive, 8 Sep 2026 |
| Blood Pressure Signals | Wellness feature that flags nighttime patterns and shows no systolic or diastolic numbers | MedTech Dive, 28 May 2026 |
| Blood Pressure Profile | Separate hypertension-risk feature in a US study (NCT07267871, 382,200 participants, completed 12 Aug 2026). The primary outcome is sensitivity against participant-reported hypertension. Oura says it plans to submit it to FDA | ClinicalTrials.gov; MedTech Dive, 5 Jan 2026 |

A database miss is not proof that no submission exists, and a clearance after 10 Dec 2026 would not appear here. MedTech Dive reports that FDA changed its stance on blood-pressure products in a January 2026 guidance, and the closing letter for [WHOOP](/companies/whoop/) cites the same general-wellness update.

## Validation evidence

| Study | Design | Finding |
| --- | --- | --- |
| Miller 2022 | 53 adults, one lab night, six devices incl. Oura Gen 2, against polysomnography and ECG | Sleep versus wake agreement 89% (kappa 0.51). Agreement on specific sleep stages 61% (kappa 0.43). The authors say all six devices need improvement for staging |
| Cao 2022 | 35 healthy adults, home nights, against a chest ECG | Low mean bias for nocturnal heart rate and RMSSD; error varied with the parameter and the time window |
| Kinnunen 2020 | 49 adults, nightly average against ECG | Nightly average HR r2 0.996 and HRV r2 0.980, mean bias -0.63 bpm and -1.2 ms. Five-minute segments agreed less closely |
| Altini 2021 | 440 nights from 106 people against polysomnography, machine-learning model | Four-stage accuracy 79% with autonomic and circadian features, 57% with movement alone. Cross-validated within one dataset |
| Alzueta 2022 | 26 healthy women over one cycle | Sleep-time skin temperature and heart rate showed a biphasic cycle pattern; sleep stages did not change by phase |

Read these together with [sleep tracking](/quantified-self/sleep-tracking/) and [HRV](/quantified-self/hrv/). Heart rate and HRV at rest agree well with ECG in healthy adults. Sleep staging is moderate. None of these studies shows that acting on a score improves a health outcome.

## Controversies and cautions

- **Wellness label versus health use.** The line between a wellness trend and a medical screen is the same one FDA drew with [WHOOP's blood-pressure feature](/companies/whoop/). Oura's own medical officer has argued for a middle regulatory tier for screening features. That is a proposal, not an established pathway.
- **No peer-reviewed validation of the hypertension feature found.** A PubMed search run for this page (10 Dec 2026) returned no paper validating an Oura blood-pressure or hypertension algorithm, so no accuracy figure is given here.
- **Who funds and writes the validations.** In Altini 2021 one author is employed by Oura Health and another advises it. Miller 2022 discloses that the authors' lab receives support from WHOOP, a competitor, while stating WHOOP did not shape the study. Cao 2022 declares no conflicts. Read each disclosure.
- **Health data.** The ring collects temperature, heart and sleep data continuously; see [wearable health-data privacy](/quantified-self/wearable-health-data-privacy/).
- **Skin tone and motion.** Pulse-based sensors have documented error sources; see [pulse oximetry](/quantified-self/pulse-oximetry/) and [cuffless blood pressure](/quantified-self/cuffless-blood-pressure/).

## Open questions

- Will the hypertension-risk feature be cleared, and on what evidence?
- Do ring-derived readiness scores predict anything beyond what sleep time and resting heart rate already do?
- How well do sleep-time temperature shifts work for [cycle tracking](/quantified-self/cycle-tracking/) outside healthy volunteers? See [Natural Cycles](/companies/natural-cycles/).

## Limits

This page gives no prices, purchase advice or personal-use protocols, and it is not medical advice. Facts about funding, partnerships and the IPO are limited to those in the cited reports.
