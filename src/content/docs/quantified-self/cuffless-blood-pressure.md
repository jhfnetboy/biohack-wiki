---
title: "Cuffless blood pressure"
titleZh: "无袖带血压"
description: "Smartwatch and smartphone blood pressure without a cuff: how optical and pulse-timing methods work, why experts say they are not yet accurate enough, and the cuff-calibration problem."
entityType: "device"
domain: "quantified-self"
domains:
  - "quantified-self"
aliases:
  - "Cuffless BP"
  - "Wearable blood pressure"
  - "PPG blood pressure"
  - "Pulse transit time"
evidenceLevel: "B"
layer: "observe"
goals:
  - restore
maturity: "early-clinical"
regulatoryStatus: "FDA cleared Aktiia's G0 wrist band (K250415, 2 Jul 2025; needs regular cuff calibration; not a diagnostic) and Apple's Hypertension Notification Feature (K250507, 11 Sep 2025; a notification only). No cuffless device was found cleared as a stand-alone diagnostic; the 2023 ESH statement says none is validated for clinical decisions."
deviceClass: "II"
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/34510915/"
    title: "Mukkamala R et al. (2021). Evaluation of the accuracy of cuffless blood pressure measurement devices: challenges and proposals. Hypertension 78:1161-7"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/37303198/"
    title: "Stergiou GS et al. (2023). European Society of Hypertension recommendations for the validation of cuffless blood pressure measuring devices. J Hypertens 41:2074-87"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/35898281/"
    title: "Falter M et al. (2022). Smartwatch-based blood pressure measurement demonstrates insufficient accuracy. Front Cardiovasc Med 9:958212"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/33082436/"
    title: "Schoettker P et al. (2020). Blood pressure measurements with the OptiBP smartphone app validated against reference auscultatory measurements. Sci Rep 10:17827"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/34139747/"
    title: "Degott J et al. (2021). Smartphone based blood pressure measurement: accuracy of the OptiBP mobile application according to the AAMI/ESH/ISO universal validation protocol. Blood Press Monit 26:441-8"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/26179876/"
    title: "Jubran A (2015). Pulse oximetry. Crit Care 19:272"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/33675592/"
    title: "Vybornova A et al. (2021). Blood pressure from the optical Aktiia Bracelet: a 1-month validation study using an extended ISO81060-2 protocol adapted for a cuffless wrist device. Blood Press Monit 26:305-311"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/36713001/"
    title: "Islam SMS et al. (2022). Wearable cuffless blood pressure monitoring devices: a systematic review and meta-analysis. Eur Heart J Digit Health 3:323-337"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/41321467/"
    title: "Lee I et al. (2025). Comparing the accuracy of continuous blood pressure monitoring using wearable cuffless devices with conventional 24-hour ambulatory blood pressure monitoring: A systematic review and meta-analysis. Am J Prev Cardiol 24:101342"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/41602947/"
    title: "Walzel S et al. (2026). Long-term accuracy and stability of blood pressure measurements from a smartwatch: Prospective validation study. Digit Health 12:20552076261415923"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.accessdata.fda.gov/cdrh_docs/pdf25/K250507.pdf"
    title: "FDA 510(k) summary K250507: Apple Hypertension Notification Feature (decision 11 Sep 2025)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.accessdata.fda.gov/cdrh_docs/pdf25/K250415.pdf"
    title: "FDA 510(k) K250415: Aktiia G0 Blood Pressure Monitoring System (decision 2 Jul 2025)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.medtechdive.com/news/aktiia-josep-sola-otc-blood-pressure/758162/"
    title: "Reuter E. How Aktiia built the first over-the-counter cuffless blood pressure monitor. MedTech Dive 20 Aug 2025"
    accessed: "2026-12-10"
    type: "secondary"
sidebar:
  order: 10
---

High blood pressure is common, usually symptomless, and a leading cause of stroke and heart disease, so a watch or phone that could track it without an inflating cuff is an attractive idea. Several devices and apps now claim to do this. The problem is accuracy: the leading hypertension societies say cuffless devices are not yet validated for clinical use, and many quietly rely on a traditional cuff for calibration. This page explains the methods and the evidence. It gives no blood-pressure targets or treatment advice.

## At a glance

| Question | Short answer | Evidence |
| --- | --- | --- |
| How do they work? | Mostly optical (PPG) sensors and the timing of the pulse, turned into a BP estimate by an algorithm. | Established signal processing |
| Are they accurate? | Not reliably. They tend to read high BPs too low and low BPs too high, and drift between calibrations. | B |
| Do they need a cuff? | Many need regular cuff calibration, so they are not truly cuff-free. | Documented |
| Are they cleared for diagnosis? | Not for diagnosis. Two limited clearances exist: Aktiia's calibrated wrist band (2025) and Apple's hypertension notification (2025). The 2023 ESH statement says none is validated for clinical decisions. | Regulatory/expert |
| Useful for anything? | Possibly for trends in research, not for diagnosing or managing hypertension. | B |

## How cuffless methods work

Most cuffless devices use photoplethysmography (PPG) — the same optical sensor used for heart rate and [pulse oximetry](/quantified-self/pulse-oximetry/) — sometimes combined with an ECG, to measure features of the pulse such as its shape or the time it takes to travel (pulse transit or arrival time). An algorithm converts these into an estimated systolic and diastolic pressure. Because the relationship between pulse timing and pressure differs between people and drifts over time, most systems need periodic calibration against a real cuff.

## The accuracy problem

- **Expert view (Mukkamala 2021; ESH 2023).** A 2021 review and the 2023 European Society of Hypertension statement both conclude that cuffless devices have special validation problems and are not recommended for clinical use. The standard 2018 validation protocol for ordinary cuff monitors is not adequate for them, so ESH proposed six new tests (static accuracy, position, treatment-induced change, awake/asleep, exercise and recalibration).
- **Smartwatch test (Falter 2022).** A CE-marked Samsung Galaxy Watch Active 2 was compared with 24-hour ambulatory monitoring in 40 patients. It showed proportional bias — overestimating low pressures and underestimating high ones — and under-reported blood-pressure variability. Sensitivity for detecting systolic hypertension was 83% but specificity only 41%.
- **Smartphone app (Schoettker 2020; Degott 2021).** The OptiBP app met the ISO standard in validation studies, with mean differences near zero and standard deviations around 7–8 mmHg for systolic and 4–5 mmHg for diastolic pressure in selected populations. These are single-app, manufacturer-linked validations, not evidence that cuffless methods work in general.

The recurring finding is that cuffless estimates can look good on average while missing the extremes and the variability that matter for diagnosis.

## Key studies

| Study | Design | Result as reported | Main limits |
| --- | --- | --- | --- |
| Vybornova 2021 | 86 adults aged 21–65; optical wrist bracelet (Aktiia) versus double-blinded auscultation, over one month, after calibration with two reference readings | Met ISO 81060-2 criteria 1 and 2 in the sitting position (mean difference 0.46 ± 7.75 mmHg systolic, 0.39 ± 6.86 diastolic).[^vyb] | Manufacturer-employed authors; sitting position only; adults to 65; a calibrated device. |
| Islam 2022 | Systematic review and meta-analysis, 16 studies, 15 devices, 974 participants | Eight devices had mean biases under 5 mmHg; pooled differences from reference were not statistically significant but heterogeneity was very high (I² 95% for systolic); authors say validation standards varied too much to name the most accurate device.[^isl] | Bias alone does not capture precision; protocols differed. |
| Falter 2022 | 40 patients; smartwatch versus 24-hour ambulatory monitoring | Proportional bias, under-reported variability, sensitivity 83% but specificity 41% for systolic hypertension.[^fal] | Single device and small sample. |
| Stergiou 2023 (ESH) | Expert recommendations | Six proposed validation tests; no current device recommended for clinical decisions.[^erg] | A consensus statement, written before the 2025 clearances below. |
| Lee 2025 | Systematic review and meta-analysis of wearable cuffless devices versus 24-hour ambulatory monitoring | Daytime accuracy was comparable to ambulatory monitoring, but nighttime readings differed significantly (about 4.5 mmHg systolic); authors conclude the devices are not yet reliable for night-time assessment.[^lee25] | Heterogeneous devices; subgroup findings exploratory. |
| Walzel 2026 | 37 participants; 28-day protocol with a Samsung Galaxy Watch 5 against a validated reference | Met the ISO and IEEE accuracy criteria in all but one measure, with minimal drift, but accuracy declined as blood pressure moved away from the calibration point; the authors advise cuff confirmation when pressure changes or decisions are planned.[^wal] | Small, single-arm study; one device. |
| Apple Hypertension Notification Feature, FDA K250507 (11 Sep 2025) | 2,229 adults without a hypertension diagnosis wore the watch for 30 days with a home cuff as reference; 1,863 had at least 15 days of usable data | FDA summary reports overall sensitivity 41.2% and specificity 92.3%; for stage 2 hypertension sensitivity was 53.7%.[^k250507] | A notification of possible hypertension, not a blood pressure reading; most people with hypertension are not flagged. |

## Regulatory update: two clearances in 2025

- **Aktiia G0 (Hilo band), FDA K250415, cleared 2 July 2025.** The FDA database lists it as a non-invasive blood-pressure measurement system. MedTech Dive reports that it is described as the first over-the-counter cuffless monitor, that the wrist device must be regularly calibrated against a blood-pressure cuff according to the 510(k) summary, and that the company says it is not a diagnostic device and plans a US launch in 2026.[^k250415][^mtd]
- **Apple Hypertension Notification Feature, FDA K250507, cleared 11 September 2025.** An over-the-counter software feature for adults aged 22 and over not previously diagnosed with hypertension. Its indications say it is not intended to replace diagnosis, to monitor treatment, and it is not for use during pregnancy; the absence of a notification does not mean the absence of hypertension.[^k250507]
- These clearances are for specific, limited uses; neither was found to be cleared as a stand-alone diagnostic of hypertension.

## Regulation

- **United States.** FDA cleared two cuffless-related products in 2025 (see the update above), neither as a stand-alone diagnostic of hypertension. Some watch BP features are not sold for medical use in the US at all.
- **Calibration.** Where a device is available (for example in some markets), it typically requires regular calibration against a validated cuff.
- **Expert guidance.** The 2023 ESH statement sets validation procedures but does not endorse current devices for clinical decisions.

## Controversies and open questions

- **"Cuffless" that needs a cuff.** Calibration dependence undercuts the main selling point and means drift between calibrations.
- **Validation gaming.** Average accuracy in a test population can hide poor performance at high and low pressures.
- **Variability.** Devices tend to smooth out the swings that make 24-hour monitoring useful.
- **Future.** Better sensors and per-user models may change this; the evidence here is a snapshot, not a verdict on the whole field.

## Evidence summary

| Claim | Grade | Basis |
| --- | --- | --- |
| Cuffless devices estimate BP from optical and timing signals | A | Mukkamala 2021 |
| Current cuffless devices are accurate enough for clinical use | Not supported | ESH 2023, Mukkamala 2021 |
| A smartwatch can replace a validated cuff | Not supported | Falter 2022 |
| Some apps meet validation standards in selected studies | B | Schoettker 2020, Degott 2021 |

Grades follow this wiki's [evidence scale](/overview/evidence-and-safety/).

## Limits

This page does not give doses, titration schedules, injection or implantation technique, preparation steps, or places to purchase a product. It gives no blood-pressure targets and is not a substitute for a validated cuff or medical advice. Hypertension should be diagnosed and managed with validated devices under clinical care.

## Open questions

- **Can cuffless devices track real changes, not just a baseline?** Many are validated against a static reference; whether they follow true rises and falls over time is the harder, less-settled question.
- **How often is recalibration needed?** Devices that rely on a cuff calibration can drift; the practical interval is unclear.
- **Will a validation standard settle the market?** Competing protocols make cross-device comparison difficult today.

## See also

- [Quantified self overview](/quantified-self/)
- [Pulse oximetry](/quantified-self/pulse-oximetry/)
- [Consumer wearables](/quantified-self/consumer-wearables/)
- [Wearable ECG and AFib detection](/quantified-self/wearable-ecg-afib/)
- [Evidence and safety](/overview/evidence-and-safety/)

[^vyb]: Vybornova A et al., Blood Press Monit 2021;26:305–311 (ClinicalTrials.gov NCT04027777).
[^isl]: Islam SMS et al., Eur Heart J Digit Health 2022;3:323–337.
[^fal]: Falter M et al., Front Cardiovasc Med 2022;9:958212.
[^erg]: Stergiou GS et al., J Hypertens 2023;41:2074–2087.
[^lee25]: Lee I et al., Am J Prev Cardiol 2025;24:101342.
[^wal]: Walzel S et al., Digit Health 2026;12:20552076261415923 (NCT06098092).
[^k250507]: FDA 510(k) K250507 summary, Apple Inc., Hypertension Notification Feature, decision 11 September 2025.
[^k250415]: FDA 510(k) database record K250415, Aktiia SA, G0 Blood Pressure Monitoring System, decision 2 July 2025 (product code DXN).
[^mtd]: Reuter E, MedTech Dive, 20 August 2025, "How Aktiia built the first over-the-counter cuffless blood pressure monitor".
