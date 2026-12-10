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
regulatoryStatus: "No continuous cuffless device is FDA-cleared for diagnosis in the US. Some require regular cuff calibration. The 2023 ESH statement says they are not validated for clinical use."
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
| Are they cleared for diagnosis? | No continuous cuffless device is FDA-cleared for US diagnosis; the 2023 ESH statement says none is validated for clinical use. | Regulatory/expert |
| Useful for anything? | Possibly for trends in research, not for diagnosing or managing hypertension. | B |

## How cuffless methods work

Most cuffless devices use photoplethysmography (PPG) — the same optical sensor used for heart rate and [pulse oximetry](/quantified-self/pulse-oximetry/) — sometimes combined with an ECG, to measure features of the pulse such as its shape or the time it takes to travel (pulse transit or arrival time). An algorithm converts these into an estimated systolic and diastolic pressure. Because the relationship between pulse timing and pressure differs between people and drifts over time, most systems need periodic calibration against a real cuff.

## The accuracy problem

- **Expert view (Mukkamala 2021; ESH 2023).** A 2021 review and the 2023 European Society of Hypertension statement both conclude that cuffless devices have special validation problems and are not recommended for clinical use. The standard 2018 validation protocol for ordinary cuff monitors is not adequate for them, so ESH proposed six new tests (static accuracy, position, treatment-induced change, awake/asleep, exercise and recalibration).
- **Smartwatch test (Falter 2022).** A CE-marked Samsung Galaxy Watch Active 2 was compared with 24-hour ambulatory monitoring in 40 patients. It showed proportional bias — overestimating low pressures and underestimating high ones — and under-reported blood-pressure variability. Sensitivity for detecting systolic hypertension was 83% but specificity only 41%.
- **Smartphone app (Schoettker 2020; Degott 2021).** The OptiBP app met the ISO standard in validation studies, with mean differences near zero and standard deviations around 7–8 mmHg for systolic and 4–5 mmHg for diastolic pressure in selected populations. These are single-app, manufacturer-linked validations, not evidence that cuffless methods work in general.

The recurring finding is that cuffless estimates can look good on average while missing the extremes and the variability that matter for diagnosis.

## Regulation

- **United States.** No continuous cuffless blood-pressure device is FDA-cleared for diagnosing hypertension. Some watch BP features are not sold for medical use in the US at all.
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
