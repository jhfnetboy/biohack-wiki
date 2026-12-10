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
