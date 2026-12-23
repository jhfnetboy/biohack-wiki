---
title: "Implantable sensors"
titleZh: "植入式传感器"
description: "Regulated implantable monitors such as Eversense CGM and cardiac rhythm/pressure sensors—accuracy data, approvals, and how they differ from grinder gadgets."
entityType: "topic"
domain: "cyborg"
domains:
  - "cyborg"
aliases:
  - "Eversense"
  - "implantable CGM"
  - "implantable cardiac monitor"
  - "CardioMEMS"
evidenceLevel: "A"
layer: "observe"
goals:
  - restore
maturity: "commercial"
regulatoryStatus: "Eversense CGM FDA approved 21 Jun 2018 (90-day sensor). Implantable cardiac monitors and PA pressure sensors are regulated Class II/III medical devices with labelled indications—not DIY."
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://www.fda.gov/news-events/press-announcements/fda-approves-first-continuous-glucose-monitoring-system-fully-implantable-glucose-sensor-and"
    title: "FDA (21 Jun 2018). Approves Eversense CGM with fully implantable sensor"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/29381090/"
    title: "Christiansen MP et al. (2018). PRECISE II Eversense accuracy. Diabetes Technol Ther 20(3):197-206"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/30925083/"
    title: "Christiansen MP et al. (2019). PRECISION Eversense study. Diabetes Technol Ther 21(5):231-237"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/34515521/"
    title: "Garg SK et al. (2022). PROMISE 180-day Eversense. Diabetes Technol Ther 24(2):84-92"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/24963567/"
    title: "Sanna T et al. (2014). Cryptogenic stroke and underlying atrial fibrillation (CRYSTAL-AF). N Engl J Med 370(26):2478-86"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/21315441/"
    title: "Abraham WT et al. (2011). Wireless pulmonary artery haemodynamic monitoring (CHAMPION). Lancet 377(9766):658-66"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://clinicaltrials.gov/api/v2/studies?query.term=implantable%20cardiac%20monitor&countTotal=true&pageSize=1"
    title: "ClinicalTrials.gov totalCount implantable cardiac monitor (10 Dec 2026)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://clinicaltrials.gov/api/v2/studies?query.term=Eversense&countTotal=true&pageSize=1"
    title: "ClinicalTrials.gov totalCount Eversense (10 Dec 2026)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://collection.powerhouse.com.au/object/562714"
    title: "Powerhouse Collection. Circadia 1.0 DIY biosensor contrast case"
    accessed: "2026-12-10"
    type: "secondary"
sidebar:
  order: 5
---

Implantable sensors in medicine measure glucose, heart rhythm, or haemodynamics under regulatory approval. They illustrate mature “hardware under the skin” that is categorically different from unregulated grinder gadgets. Consumer wearables and [CGM overview](/quantified-self/cgm/) cover skin-adhered sensors; this page focuses on fully or long-term implanted devices.

## At a glance

| Question | Short answer | Evidence |
| --- | --- | --- |
| Eversense FDA | First fully implantable CGM sensor approved 21 Jun 2018 (up to 90 days). | FDA |
| PRECISE II accuracy | MARD 8.8% vs YSI; 91% sensors functional to day 90. | Christiansen 2018 |
| PROMISE 180-day | Primary sensor MARD 9.1%; 65% survived to 180 days; no device/procedure SAEs in report. | Garg 2022 |
| ICM for AF after stroke | CRYSTAL-AF used insertable cardiac monitors. | Sanna 2014 |
| PA pressure sensor | CHAMPION RCT of wireless PA haemodynamic monitoring. | Abraham 2011 |
| Trial counts (10 Dec 2026) | 433 “implantable cardiac monitor”; 13 “Eversense”. | ClinicalTrials.gov |

## Implantable CGM (Eversense)

FDA (2018) approved Senseonics’ Eversense for adults, with a clinician-inserted subcutaneous sensor, fluorescence-based glucose measurement, and smartphone app alerts. Safety evaluation cited &lt;1% serious adverse events related to the implanted sensor in studied individuals, plus an advisory committee 8–0 benefit-risk vote.

PRECISE II (n=90; NCT02647905): overall MARD **8.8%** (95% CI 8.1–9.3) vs YSI reference (40–400 mg/dL), significantly below the prespecified **20%** performance goal; **93%** of CGM values within 20/20% of reference; Clarke Error Grid **99.3%** in clinically acceptable zones A (**92.8%**) + B (**6.5%**); **91%** of sensors functional through day 90; one related SAE (**1.1%**) during sensor removal (Christiansen 2018). PRECISION confirmed accuracy (MARD **9.6%**). PROMISE evaluated up to **180 days**: primary sensor MARD **9.1%**, confirmed alert detection 93% at 70 mg/dL and 99% at 180 mg/dL; 65% of primary sensors survived to 180 days (90% for SBA-modified sensors in that arm).

## Cardiac implantable monitors

Sanna et al. (*NEJM* 2014; PMID 24963567, CRYSTAL-AF; NCT00924638) randomised **441** patients ≥40 years with cryptogenic stroke (no AF on ≥24 h ECG) to insertable cardiac monitor (ICM) vs conventional follow-up. AF >30 s by **6 months**: **8.9%** ICM (19/…) vs **1.4%** control (HR **6.4**, 95% CI 1.9–21.7; P<0.001); by **12 months**: **12.4%** vs **2.0%** (HR **7.3**, 95% CI 2.6–20.8; P<0.001). Abraham et al. (*Lancet* 2011; PMID 21315441, CHAMPION) randomised NYHA III heart-failure patients with prior HF admission across 64 US centres to wireless implantable PA pressure monitoring (n=270) vs control (n=280). At **6 months**, HF hospitalisations **83** vs **120** (rate 0.31 vs 0.44; HR **0.70**, 95% CI 0.60–0.84; P<0.0001); over mean **15** months follow-up, **39%** reduction in HF hospitalisations (HR **0.64**). Freedom from device/system-related complications **98.6%** and from pressure-sensor failures **100%** at 6 months in that report. These are physician-implanted, indication-bound devices—not lifestyle chips.

## DIY contrast

Grindhouse’s Circadia 1.0 (2013) was an open-source temperature/Bluetooth experiment, not an FDA-cleared monitor. It belongs to [grinder](/cyborg/grinder-implants/) history, not diabetes standard of care.

## Controversies and risks

- Insertion/removal complications (infection, scarring, adhesive allergy for on-body transmitters).
- Calibration burden and missed alerts if phones are elsewhere.
- Cost and clinic access (prices not listed here).
- Confusing medical sensors with RFID lifestyle implants.


## Regulated vs DIY sensors

| Dimension | Eversense-class CGM | DIY “grinder” sensor experiments |
| --- | --- | --- |
| Evidence | Prospective accuracy trials (e.g. PRECISE II) | Anecdote / demos |
| Oversight | FDA device pathway | Often none |
| MRI / imaging | Labelled conditions where applicable | Usually unknown |
| Wiki stance | Clinical contrast case | Risk/culture only, no how-to |




## Boundary with sensory augmentation

Regulated implantable sensors (for example continuous glucose monitors) aim at **clinical measurement**. North Sense / Eyeborg-class devices aim at **new perceptual channels**, with a different evidence base. See [Sensory augmentation](/cyborg/sensory-augmentation/) and the [cochlear implants](/cyborg/cochlear-implants/) boundary page so art/consumer devices are not misread as medical sensors.

## Evidence summary

| Claim | Grade | Basis |
| --- | --- | --- |
| Implantable CGM can meet predefined accuracy goals for 90–180 days | A | PRECISE II; PROMISE |
| Insertable monitors detect AF after cryptogenic stroke better than short monitoring strategies in CRYSTAL-AF framing | A | Sanna 2014 |
| DIY biosensors match medical CGM accuracy | No evidence found | — |

## Open questions

- Will fully implantable CGM accuracy at day 90+ continue to match outpatient fingerstick/reference performance in broader populations?
- How should radiology workflows flag fluorescence/electronics implants differently from passive NFC glass tags?
- Can post-market registries quantify explant rates for Eversense-class sensors without becoming marketing?


## Limits

This page does not give doses, titration schedules, injection or implantation technique, preparation steps, or places to purchase a product.

## See also

- [Senseonics](/companies/senseonics/)
- [Continuous glucose monitors](/quantified-self/cgm/)
- [Smart contact lenses](/cyborg/smart-contact-lenses/)
- [Grinder implants](/cyborg/grinder-implants/)
- [Cyborg overview](/cyborg/)
- [Medical disclaimer](/disclaimer/)
