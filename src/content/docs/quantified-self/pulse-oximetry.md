---
title: "Pulse oximetry"
titleZh: "脉搏血氧测量"
description: "Pulse oximeters and the SpO2 reading on your watch: how they work, why they overestimate oxygen in people with darker skin, and the 2020-2025 evidence and FDA action on that bias."
entityType: "device"
domain: "quantified-self"
domains:
  - "quantified-self"
aliases:
  - "SpO2"
  - "Blood oxygen"
  - "Oximeter"
  - "Occult hypoxemia"
evidenceLevel: "B"
layer: "observe"
goals:
  - restore
maturity: "commercial"
regulatoryStatus: "Medical pulse oximeters are FDA-cleared (Class II); watch SpO2 features are often general-wellness. FDA issued draft guidance in Jan 2025 to improve accuracy across skin tones."
deviceClass: "II"
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/18048890/"
    title: "Severinghaus JW (2007). Takuo Aoyagi: discovery of pulse oximetry. Anesth Analg 105:S1-S4"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/26179876/"
    title: "Jubran A (2015). Pulse oximetry. Crit Care 19:272"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/33326721/"
    title: "Sjoding MW et al. (2020). Racial bias in pulse oximetry measurement. N Engl J Med 383:2477-8"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/35793817/"
    title: "Valbuena VSM et al. (2022). Racial bias and reproducibility in pulse oximetry among medical and surgical inpatients in general care in the Veterans Health Administration 2013-19. BMJ 378:e069775"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/35639368/"
    title: "Fawzy A et al. (2022). Racial and ethnic discrepancy in pulse oximetry and delayed identification of treatment eligibility among patients with COVID-19. JAMA Intern Med 182:730-8"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/32521167/"
    title: "Luks AM, Swenson ER (2020). Pulse oximetry for monitoring patients with COVID-19 at home: potential pitfalls and practical guidance. Ann Am Thorac Soc 17:1040-6"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.fda.gov/news-events/press-announcements/fda-proposes-updated-recommendations-help-improve-performance-pulse-oximeters-across-skin-tones"
    title: "FDA (6 Jan 2025). FDA proposes updated recommendations to help improve performance of pulse oximeters across skin tones"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/34510915/"
    title: "Mukkamala R et al. (2021). Evaluation of the accuracy of cuffless blood pressure measurement devices: challenges and proposals. Hypertension 78:1161-7"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/35100193/"
    title: "Henry NR et al. (2022). Disparities in Hypoxemia Detection by Pulse Oximetry Across Self-Identified Racial Groups and Associations With Clinical Outcomes. Crit Care Med 50:204-211"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/39020232/"
    title: "Parr NJ et al. (2024). Racial and Ethnic Disparities in Occult Hypoxemia Prevalence and Clinical Outcomes Among Hospitalized Patients: A Systematic Review and Meta-analysis. J Gen Intern Med 39:2543-2553"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/41534914/"
    title: "Martin DS et al. (2026). The impact of skin tone on performance of pulse oximeters used by NHS England COVID Oximetry @home scheme: measurement and diagnostic accuracy study. BMJ 392:e085535"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/40096012/"
    title: "Browne SH et al. (2025). Evaluation of Pulse Oximetry Accuracy in a Commercial Smartphone and Smartwatch Device During Human Hypoxia Laboratory Testing. Sensors (Basel) 25:"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.cnn.com/2025/01/06/health/fda-pulse-oximeters-draft-guidance"
    title: "Howard J. FDA issues draft guidance to improve accuracy of pulse oximeters for people with darker skin tones. CNN 6 Jan 2025"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://arstechnica.com/gadgets/2025/08/redesigned-blood-oxygen-monitoring-returns-to-apple-watch-following-patent-dispute/"
    title: "Cunningham A. Redesigned blood oxygen monitoring returns to Apple Watch following patent dispute. Ars Technica 14 Aug 2025"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.theverge.com/news/759158/apple-watch-blood-oxygen-redesign-import-ban-wearables-smartwatch"
    title: "The Verge (14 Aug 2025). Apple returns blood oxygen monitoring to the latest Apple Watches"
    accessed: "2026-12-10"
    type: "secondary"
sidebar:
  order: 9
---

A pulse oximeter clips on a finger or sits on the back of a watch and reports blood-oxygen saturation (SpO2) as a percentage. It is one of the most useful bedside measurements in medicine, but it has a well-documented flaw: it tends to overestimate oxygen in people with darker skin, which can hide dangerously low levels. This page covers how the device works and what the evidence says about that bias. It gives no instructions for diagnosing or treating low oxygen.

## At a glance

| Question | Short answer | Evidence |
| --- | --- | --- |
| What does it measure? | The percentage of haemoglobin carrying oxygen, estimated from how red and infrared light pass through pulsing blood. | Established physics |
| Is it accurate? | Usually within a few percent, but less reliable below about 90% saturation. | B |
| Does skin tone matter? | Yes. Oximeters overestimate oxygen more often in people with darker skin, hiding low levels ("occult hypoxemia"). | B (cohort studies) |
| Is a watch SpO2 medical-grade? | Often not; many are general-wellness features, not cleared diagnostic devices. | Regulatory |
| What is being done? | FDA issued draft guidance in January 2025 to improve accuracy testing across skin tones. | Regulatory record |

## How it works and where it came from

Pulse oximetry estimates oxygen saturation from the ratio of red to infrared light absorbed by pulsing arterial blood. The principle was discovered in 1972 by Takuo Aoyagi, an engineer at Nihon Kohden in Tokyo, who noticed that pulsations could be used to compute saturation; the first instruments were marketed from about 1978 (Severinghaus 2007). Modern oximeters use multiple wavelengths and signal processing to handle motion and low perfusion (Jubran 2015).

## The skin-tone bias

- **Sjoding et al. 2020 (NEJM).** Among patients whose pulse oximeter read 92–96%, arterial blood gas showed true oxygen below 88% in 11.7% of Black patients but only 3.6% of White patients — roughly a threefold difference in hidden low oxygen.
- **Valbuena et al. 2022 (BMJ).** In more than 30,000 paired readings across the Veterans Health Administration, occult hypoxemia occurred in 19.6% of Black patients versus 15.6% of White patients.
- **Fawzy et al. 2022 (JAMA Intern Med).** In COVID-19 patients, pulse oximetry overestimated true oxygen by an average of 1.7% in Asian, 1.2% in Black and 1.1% in Hispanic patients versus White patients, and this was linked to delayed recognition of eligibility for COVID-19 therapies in Black and Hispanic patients.

The physical cause is that skin pigment absorbs light and can bias the red/infrared ratio. The clinical effect is that low oxygen can be missed in people with darker skin.

## COVID-19 and home use

During the pandemic, home oximeters were promoted to catch "silent hypoxemia". Luks and Swenson (2020) warned that consumer pocket and smartphone oximeters have limited independent validation, become less accurate below 90%, and have many error sources (motion, cold hands, nail polish). A reading should be interpreted alongside symptoms, not alone.

## Regulation

- **Medical devices.** Prescription and over-the-counter medical pulse oximeters are FDA-cleared Class II devices.
- **Wellness features.** The SpO2 feature on many smartwatches is marketed as general wellness and is not a cleared diagnostic device.
- **Skin-tone action.** After advisory-panel meetings in 2022 and 2024, FDA published draft guidance on 6 January 2025 recommending larger, more diverse clinical test groups (150 or more participants, graded with the Monk Skin Tone scale) and clearer labelling about pigmentation effects. The guidance is draft, not final.

## Key studies

| Study | Design | Result as reported | Main limits |
| --- | --- | --- | --- |
| Sjoding 2020 (NEJM) | Retrospective paired pulse-oximeter and arterial-blood-gas readings | Hidden low oxygen in 11.7% of Black versus 3.6% of White patients; see above. | Hospital patients; race self-identified, not measured pigment. |
| Henry 2022 (Crit Care Med) | 128,285 paired readings from 26,603 adults at three US centres | Occult hypoxemia (arterial saturation <88% with oximeter ≥92%) was more likely in Black (6.2%), Asian (6.6%) and American Indian (6.6%) than White (3.6%) patients; adjusted odds ratio for Black patients 1.65; occult hypoxemia was linked to higher mortality in surgical (odds ratio 2.96) and ICU patients (1.36).[^hen] | Observational; the Asian and American Indian differences were not significant after adjustment. |
| Valbuena 2022 (BMJ) | Veterans Health Administration paired readings | Occult hypoxemia 19.6% versus 15.6%; see above. | Single health system. |
| Fawzy 2022 (JAMA Intern Med) | COVID-19 hospital cohorts | Overestimation of 1.1–1.7 points by group and delayed recognition of treatment eligibility; see above. | Retrospective. |
| Parr 2024 (J Gen Intern Med) | Systematic review and meta-analysis, 15 studies, 732,505 paired measurements from 207,464 inpatients | Occult hypoxemia pooled prevalence ratio 1.67 (95% CI 1.47–1.90) in Black versus White patients and 1.39 (1.19–1.64) in patients identifying as Asian, Latinx, Indigenous, multiracial or other; no outpatient evidence was found.[^parr] | Race self-reported, which may hide variability; accuracy can vary within individuals. |
| Martin 2026 (BMJ, EXAKT) | 903 critically ill adults in 24 English ICUs; 11,018 paired readings from five fingertip oximeters of the type used in the NHS COVID Oximetry @home scheme, skin tone measured with a spectrophotometer | Readings were 0.6–1.5 percentage points higher in darker than lighter skin; the share of readings above 94% despite arterial saturation of 92% or less was 7.6–62.2% in darker versus 1.2–26.9% in lighter skin (rate ratio 2.3–7.1), while false positives fell with darker skin.[^mar] | Intensive-care patients, not home users; registered as NCT05481515. |
| Browne 2025 (Sensors) | 24 healthy volunteers, controlled desaturation with arterial blood sampling on a Samsung smartphone and smartwatch | Root-mean-square error of 2.6% (smartphone) and 1.8% (smartwatch), below the 3.0% criterion in force at the time; the authors say testing in darker skin tones is still needed. Participants were 16.7% African American.[^bro] | Healthy volunteers; the devices were not cleared as medical oximeters in this study. |

## Regulatory and legal update

- **FDA draft guidance (6 January 2025).** The agency proposed that medical-purpose oximeters be tested with a diversely pigmented group of 150 or more healthy participants, using both the Monk Skin Tone scale and the individual typology angle, and that labels state when performance is comparable across skin pigmentations. It applies to devices for medical purposes, not general-wellness products. The comment period was 60 days; no final version was found as of 10 December 2026.[^fda][^cnn]
- **Apple Watch blood oxygen.** After a US International Trade Commission import ban arising from Masimo's patent case, Apple removed the feature from watches sold in the US from January 2024; on 14 August 2025 it restored a redesigned version on the Series 9, Series 10 and Ultra 2 in which the oxygen figure is calculated on the paired iPhone and shown in the Health app. The patent appeal was reported as ongoing.[^ars][^verge]

## Controversies and open questions

- **Correction factors.** Simply subtracting a fixed amount for darker skin may not fix safety, because not all oximeters show the same bias.
- **Consumer versus clinical.** Watch SpO2 readings are the least validated and should not be used to rule out a problem.
- **Below 90%.** Accuracy falls where it matters most, in genuine hypoxemia.

## Evidence summary

| Claim | Grade | Basis |
| --- | --- | --- |
| Pulse oximetry estimates arterial oxygen non-invasively | A | Established, Jubran 2015 |
| Oximeters overestimate oxygen more often in darker skin | B | Sjoding 2020, Valbuena 2022, Fawzy 2022 |
| The bias delayed care in some patients | B | Fawzy 2022 |
| Consumer/watch SpO2 is diagnostic-grade | Not supported | Luks 2020; regulatory status |

Grades follow this wiki's [evidence scale](/overview/evidence-and-safety/).

## Limits

This page does not give doses, titration schedules, injection or implantation technique, preparation steps, or places to purchase a product. It is not advice on diagnosing or treating low blood oxygen; sustained readings below about 90%, or breathlessness, need urgent medical attention regardless of device.

## Open questions

- **How well is the skin-tone bias being fixed?** FDA issued draft guidance in January 2025 and devices are being re-evaluated, but how much real-world accuracy improves, and how fast, is not yet known.
- **What does a home SpO2 reading mean?** Consumer oximeters are often general-wellness, not diagnostic; the threshold at which a home number should prompt care is not standardised.
- **Does continuous wrist SpO2 add value?** Spot-check accuracy is reasonable, but the clinical usefulness of overnight wrist trends for healthy users is unclear.

## See also

- [Quantified self overview](/quantified-self/)
- [Consumer wearables](/quantified-self/consumer-wearables/)
- [Cuffless blood pressure](/quantified-self/cuffless-blood-pressure/)
- [Evidence and safety](/overview/evidence-and-safety/)

[^hen]: Henry NR et al., Crit Care Med 2022;50:204–211.
[^parr]: Parr NJ et al., J Gen Intern Med 2024;39:2543–2553.
[^mar]: Martin DS et al., BMJ 2026;392:e085535.
[^bro]: Browne SH et al., Sensors (Basel) 2025;25:1286.
[^fda]: FDA press announcement, 6 January 2025, on the draft guidance "Pulse Oximeters for Medical Purposes".
[^cnn]: Howard J, CNN, 6 January 2025, on the 150-participant and Monk Skin Tone recommendations.
[^ars]: Cunningham A, Ars Technica, 14 August 2025.
[^verge]: The Verge, 14 August 2025, on the redesigned Apple Watch blood-oxygen feature and the ITC ban.
