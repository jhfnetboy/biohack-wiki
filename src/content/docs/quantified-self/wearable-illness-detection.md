---
title: "Wearable illness detection (infection early warning)"
titleZh: "可穿戴设备疾病检测（感染早期预警）"
description: "Can smartwatches and rings warn of infection before symptoms? Studies found early signals in heart rate and temperature, but detection rates vary widely and alerts have other triggers."
entityType: "topic"
domain: "quantified-self"
domains:
  - "quantified-self"
aliases:
  - "illness detection"
  - "infection early warning"
  - "wearable infection detection"
evidenceLevel: "C"
layer: "observe"
goals:
  - restore
maturity: "research"
regulatoryStatus: "This page found no regulatory clearance source for consumer illness-detection features; it does not assess device authorisation."
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/33208926/"
    title: "Mishra T et al. (2020). Pre-symptomatic detection of COVID-19 from smartwatch data. Nat Biomed Eng 4:1208-1220"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/34845389/"
    title: "Alavi A et al. (2022). Real-time alerting system for COVID-19 and other stress events using wearable data. Nat Med 28:175-184"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/35461692/"
    title: "Mitratza M et al. (2022). The performance of wearable sensors in the detection of SARS-CoV-2 infection: a systematic review. Lancet Digit Health 4:e370-e383"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/38783001/"
    title: "Phipps J et al. (2024). Early adverse physiological event detection using commercial wearables: challenges and opportunities. NPJ Digit Med 7:136"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/35759279/"
    title: "Temple DS et al. (2023). Wearable Sensor-Based Detection of Influenza in Presymptomatic and Asymptomatic Individuals. J Infect Dis 227:864-872"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/40471995/"
    title: "Zwiers LC et al. (2025). Remote early detection of SARS-CoV-2 infections using a wearable-based algorithm: Results from the COVID-RED study, a prospective randomised single-blinded crossover trial. PLoS One 20:e0325116"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/42621225/"
    title: "Cacheda F et al. (2026). Early detection of infectious diseases using wearable sensor data through personalized baseline deviation modelling. Digit Health 12:20552076261477919"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/39018555/"
    title: "Esmaeilpour Z et al. (2024). Detection of Common Respiratory Infections, Including COVID-19, Using Consumer Wearable Devices in Health Care Workers: Prospective Model Validation Study. JMIR Form Res 8:e53716"
    accessed: "2026-12-10"
    type: "primary"
---

Some smartwatches and smart rings offer "illness" or "readiness" alerts based on changes in resting heart rate, heart rate variability, skin temperature and activity. The idea is that infections change these signals before symptoms appear. This page summarises studies of wearable-based early detection of respiratory infections. It is not medical advice, and a wearable alert is not a diagnosis.

## At a glance

| Question | Short answer | Source basis |
| --- | --- | --- |
| Can wearables detect infection before symptoms? | Often, in research settings: in one prospective study, alerts were generated for 67 of 84 infected participants (80%), with pre-symptomatic signals a median of 3 days before symptom onset. | Alavi 2022 |
| How consistent are results? | Not very: a systematic review found detection accuracy (AUC) from 0.52 to 0.92, and pre-symptomatic detection from 20% to 88% of cases. | Mitratza 2022 |
| Which signals change? | Increased heart rate most frequently, along with increased skin temperature and respiratory rate. | Mitratza 2022 |
| Are alerts specific to infection? | No: stress, alcohol consumption and travel could also trigger alerts, at a lower mean frequency. | Alavi 2022 |

## Key studies

| Study | Design | Result as reported | Main limits |
| --- | --- | --- | --- |
| Mishra 2020 (*Nat Biomed Eng*) | Retrospective analysis of smartwatch data; 32 individuals infected with COVID-19 from a cohort of nearly 5,300 | 26 of 32 (81%) had alterations in heart rate, daily steps or time asleep; of 25 with symptom information, 22 were detected before or at symptom onset; a two-tiered warning system could have detected 63% of cases before symptom onset in real time.[^mis] | Retrospective; few infected cases. |
| Alavi 2022 (*Nat Med*) | Prospective real-time smartwatch alerting system, 3,318 participants, 84 infected with SARS-CoV-2 | Alerts for pre-symptomatic and asymptomatic infection in 67 of 84 (80%); pre-symptomatic signals median 3 days before symptom onset; other infections, stress, alcohol and travel also triggered alerts.[^ala] | Alerts not specific; self-reported events. |
| Mitratza 2022 (*Lancet Digit Health*) | Systematic review of wearable sensors for detecting SARS-CoV-2 infection | Accuracy of algorithmic models AUC 0.52–0.92; pre-symptomatic detection 20% to 88% of cases, from 14 days to 1 day before symptom onset; evidence still at an early stage.[^mit] | Limited number of studies; several authors employed by a wearable company. |
| Temple 2023 (*J Infect Dis*) | Controlled influenza A (H3N2) challenge, 20 healthy adults, wearable ECG and activity sensors | Algorithm correctly identified 16 of 17 (94%) positive pre-symptomatic and asymptomatic individuals, on average 23 hours before symptom onset.[^tem] | Small, controlled challenge; needs validation in real-world cohorts. |
| Phipps 2024 (*npj Digit Med*) | Algorithm study on Oura smart-ring data, 8,000+ participants, 1.3+ million hours | Pre-symptomatic COVID-19 detection ROC AUC 0.725 to 0.777 depending on correction techniques; detection of self-reported fever AUC 0.919 to 0.994; shortness of breath 0.574 to 0.635; early detection improved from an average of 3.5 to 4.1 days before a reported positive test.[^phi] | Self-reported labels; algorithm development study. |
| Zwiers 2025, COVID-RED (*PLoS One*) | Prospective, single-blinded, two-period randomised crossover trial; 17,825 participants wore an Ava bracelet and reported symptoms; the experimental period used an algorithm combining bracelet and symptom data, the control period daily symptom reports only | The experimental algorithm alerted earlier than symptom reporting (the abstract reports a median of 0 versus 7 days before a positive SARS-CoV-2 test). Over a specified period it had high sensitivity (93.8–99.2%) but very low specificity (0.8–4.2%); on a given day sensitivity was 45–52% with specificity 38–50%. The experimental algorithm overestimated infections.[^zwi] | Crossover design; several authors employed by companies involved in the study; COVID-19 only. |
| Cacheda 2026 (*Digit Health*) | Retrospective observational cohort using Evidation 2019–2020 Fitbit data; 435 participants; machine-learning models using short-term deviations from each person's own baseline | Personalised baseline-deviation features outperformed basic wearable features; the best configuration had an episode-level F1-score of 0.784, with alerts on average about 5.5 days before diagnosis; combining step and sleep features gave a trade-off between earliness and accuracy.[^cac] | Retrospective; one dataset; not tested prospectively as a live alert system. |
| Esmaeilpour 2024 (*JMIR Form Res*) | Prospective validation of a previously developed smartwatch-based respiratory-infection detection algorithm in health care workers; 577 enrolled, 470 completed the 16-week study; alerts followed by viral testing | 665 positive alerts; of 512 alerts followed by a respiratory viral panel test, 63 had a confirmed respiratory infection; estimated false-positive rate about 2% of predictions per day, positive predictive value 4–10% in this population.[^esm] | Many alerts not followed by testing; one health system; incidence affects predictive value. |

[^mis]: Mishra T et al., Nat Biomed Eng 2020;4:1208–1220.
[^ala]: Alavi A et al., Nat Med 2022;28:175–184.
[^mit]: Mitratza M et al., Lancet Digit Health 2022;4:e370–e383.
[^tem]: Temple DS et al., J Infect Dis 2023;227:864–872.
[^phi]: Phipps J et al., npj Digit Med 2024;7:136.
[^zwi]: Zwiers LC et al., PLoS One 2025;20:e0325116.
[^cac]: Cacheda F et al., Digit Health 2026;12:20552076261477919.
[^esm]: Esmaeilpour Z et al., JMIR Form Res 2024;8:e53716.

## Controversies and open questions

- **Non-specific alerts.** Alerts can be triggered by stress, alcohol and travel, so an alert does not mean infection.
- **Wide range of accuracy.** Reported accuracy varies from near chance to high, depending on study, algorithm and population.
- **Few controlled studies.** Mitratza 2022 noted that all 12 protocols described prospective studies not yet completed or published, including two randomised trials.
- **Sensitivity versus specificity.** In the randomised COVID-RED trial (Zwiers 2025), the wearable-based algorithm caught most infections but also flagged many periods without infection, so alerting more often is not the same as detecting better.
- **Industry involvement.** Some review authors are employed by wearable companies; device-maker claims should be read with that in mind.
- **Not a diagnosis.** These studies evaluate detection of physiological change, not clinical diagnosis.

## Evidence summary

| Claim | Grade | Basis |
| --- | --- | --- |
| Wearables can flag physiological changes around infection onset | C | Several observational and prospective studies |
| Wearables detect infection before symptoms reliably | D | Detection rates vary widely (20% to 88%) |
| Alerts are specific to infection | Not supported | Non-infection triggers reported |

Grades follow the wiki's [evidence levels](/overview/evidence-and-safety/).

## See also

- [HRV](/quantified-self/hrv/)
- [Consumer wearables: Oura, WHOOP, Apple Watch](/quantified-self/consumer-wearables/)
- [Sleep tracking](/quantified-self/sleep-tracking/)
- [Smart rings versus smartwatches](/quantified-self/smart-rings-vs-smartwatches/)
