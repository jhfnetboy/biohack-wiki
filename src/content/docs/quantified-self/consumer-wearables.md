---
title: "Consumer wearables: Oura, WHOOP, Apple Watch"
titleZh: "消费级可穿戴设备：Oura、WHOOP、Apple Watch"
description: "Typical consumer health wearables, which of their features are FDA-authorized and which are wellness only, and what independent validation studies report."
entityType: "comparison"
domain: "quantified-self"
domains:
  - "quantified-self"
aliases:
  - "Oura Ring"
  - "WHOOP"
  - "Apple Watch"
  - "Smart ring"
  - "Fitness tracker"
evidenceLevel: "B"
layer: "observe"
goals:
  - restore
  - enhance
maturity: "commercial"
regulatoryStatus: "US: most metrics are wellness features. Specific features (ECG, irregular rhythm, sleep apnea, hypertension notification) hold FDA De Novo or 510(k) authorizations; FDA warned WHOOP over blood pressure in July 2025."
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/36016077/"
    title: "Miller DJ, Sargent C, Roach GD (2022). A Validation of Six Wearable Devices for Estimating Sleep, Heart Rate and HRV in Healthy Adults. Sensors 22:6317"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/40834291/"
    title: "Dial MB et al. (2025). Validation of nocturnal resting heart rate and heart rate variability in consumer wearables. Physiol Rep 13:e70527"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/32897239/"
    title: "Fuller D et al. (2020). Reliability and Validity of Commercially Available Wearable Devices for Measuring Steps, Energy Expenditure, and Heart Rate: Systematic Review. JMIR Mhealth Uhealth 8:e18694"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/28538708/"
    title: "Shcherbina A et al. (2017). Accuracy in Wrist-Worn, Sensor-Based Measurements of Heart Rate and Energy Expenditure in a Diverse Cohort. J Pers Med 7:3"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/32047863/"
    title: "Bent B et al. (2020). Investigating sources of inaccuracy in wearable optical heart rate sensors. NPJ Digit Med 3:18"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/33208926/"
    title: "Mishra T et al. (2020). Pre-symptomatic detection of COVID-19 from smartwatch data. Nat Biomed Eng 4:1208-20"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/39889300/"
    title: "Thigpen N et al. (2025). Oura Ring as a Tool for Ovulation Detection: Validation Analysis. J Med Internet Res 27:e60667 (Oura-affiliated data)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/31722151/"
    title: "Perez MV et al. (2019). Large-Scale Assessment of a Smartwatch to Identify Atrial Fibrillation. N Engl J Med 381:1909-17"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K250507"
    title: "FDA 510(k) K250507: Apple Hypertension Notification Feature, cleared 11 Sep 2025 (product code SFR)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K243236"
    title: "FDA 510(k) K243236: WHOOP ECG Feature (1.0), cleared 4 Apr 2025"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/whoop-inc-709755-07142025"
    title: "FDA warning letter to WHOOP, Inc., CMS 709755, 14 July 2025 (Blood Pressure Insights)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.cnbc.com/2025/10/14/oura-ringmaker-valuation-fundraise.html"
    title: "CNBC (14 Oct 2025). Oura reaches $11 billion valuation with new $900 million fundraise"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://api.fda.gov/device/510k.json?search=applicant:apple&limit=100"
    title: "openFDA 510(k)/De Novo API: Apple, Inc. records (checked 10 Dec 2026)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/39080098/"
    title: "Doherty C et al. (2024). Keeping Pace with Wearables: A Living Umbrella Review of Systematic Reviews Evaluating the Accuracy of Consumer Wearable Technologies in Health Measurement. Sports Med 54:2907-2926"
    accessed: "2026-12-10"
    type: "primary"
sidebar:
  order: 4
---

Rings, wrist bands and smartwatches are the main hardware of the quantified-self movement. This page uses three widely studied products, the Oura ring, the WHOOP band and the Apple Watch, as typical examples. It sorts their features into FDA-authorized medical functions and wellness estimates, and summarises independent validation. It is not a buying guide and ranks no device for purchase.

## At a glance

| Question | Short answer | Evidence |
| --- | --- | --- |
| Are these medical devices? | Mostly not. A few features are FDA-authorized; most metrics are wellness estimates. | FDA databases |
| Is resting heart rate accurate? | Generally yes at rest and during sleep, with differences between devices. | Validation studies |
| Is energy expenditure (calories) accurate? | No. No device reached under 20% error in one lab study; a systematic review found no brand accurate. | Shcherbina 2017, Fuller 2020 |
| Are readiness or recovery scores validated? | No outcome validation was found. | — |

## Feature map

| Feature type | Examples | US status (as found in FDA records, 10 Dec 2026) |
| --- | --- | --- |
| On-demand single-lead ECG | Apple ECG App (De Novo DEN180044, 2018); WHOOP ECG Feature (K243236, Apr 2025) | FDA-authorized OTC software (see [wearable ECG and AFib](/quantified-self/wearable-ecg-afib/)) |
| Irregular-rhythm notification | Apple (DEN180042, 2018; AFib History K213971, 2022) | FDA-authorized |
| Sleep-apnea notification | Apple (K240929, Sep 2024) | FDA-authorized (see [sleep tracking](/quantified-self/sleep-tracking/)) |
| Hypertension notification | Apple Hypertension Notification Feature (K250507, Sep 2025, code SFR, "hypertension machine learning-based notification software") | FDA-authorized |
| Blood-pressure estimates | WHOOP Blood Pressure Insights | FDA warning letter, July 2025 (below) |
| Sleep stages, HRV, readiness, strain, stress, temperature trends, VO2max | All three brands | Wellness features |

No FDA 510(k) or De Novo record under the applicant name "Oura" was found in openFDA on 10 December 2026.

## What independent studies show

- **Heart rate and HRV at night.** Dial et al. (2025) compared five devices with ECG over 536 nights in 13 adults. For resting heart rate, Oura Gen 3 and Gen 4 had concordance 0.97–0.98 and errors under 2%; WHOOP 4.0 had 0.91 (3.0%). For HRV, Oura Gen 4 had 0.99 (5.96%), Oura Gen 3 0.97 (7.15%) and WHOOP 0.94 (8.17%). Miller et al. (2022), in 53 adults over one lab night, found WHOOP 3.0 closest to ECG for HRV (ICC 0.99) and Apple Watch S6 and Oura Gen 2 lower (0.67 and 0.63). Both are small samples of healthy adults; device generations differ between studies. Details are on the [HRV page](/quantified-self/hrv/).
- **Sleep.** Multi-stage agreement with polysomnography was 53% for Apple Watch S6, 61% for Oura Gen 2 and 60% for WHOOP 3.0 in Miller 2022. See [sleep tracking](/quantified-self/sleep-tracking/).
- **Heart rate during activity and energy use.** Shcherbina et al. (2017) tested seven wrist devices in 60 people. Apple Watch had the lowest overall error, but no device estimated energy expenditure within 20%. Fuller et al. (2020) reviewed 158 publications on nine brands and concluded that "for energy expenditure, no brand was accurate". Bent et al. (2020) found no significant difference in heart-rate accuracy across skin tones in their sample, but absolute error during activity was on average 30% higher than at rest.
- **Illness signals.** Mishra et al. (2020) analysed smartwatch data from 32 people with COVID-19 in a cohort of about 5,300; 26 (81%) showed changes in heart rate, steps or sleep, often before symptoms. This was retrospective and small.
- **Cycle tracking.** An Oura-affiliated analysis of 1,155 cycles reported ovulation detection in 96.4% with an average error of 1.26 days against ovulation test kits (Thigpen 2025). Independent replication was not found.
- **Accuracy across reviews.** Doherty et al. (2024), a living umbrella review of 24 systematic reviews covering 249 validation studies and 430,465 participants, found that about 11% of commercially available wearable devices had been validated for at least one biometric outcome, and that validation studies covered only about 3.5% of those needed. Heart rate had a mean bias of ±3%; VO2max was overestimated by about 15% at rest and 10% during exercise; step counts were mostly underestimated (mean absolute percentage errors −9% to 12%); sleep measurement tended to overestimate total sleep time.[Doherty 2024, *Sports Med*]

## Regulation

**United States.** FDA's general wellness policy (updated January 2026) covers non-diagnostic estimates. The boundary is enforced: on 14 July 2025 FDA's device centre sent WHOOP a warning letter saying its Blood Pressure Insights feature was a device marketed without clearance, because it was intended to estimate systolic and diastolic blood pressure. The [HRV page](/quantified-self/hrv/) reports that FDA closed the letter in June 2026 after changes to the feature.

**Other jurisdictions.** No EU, TGA or Thai FDA record was opened for this page.

## Industry and commercial picture

- **Business model.** Hardware plus an app subscription is common for rings and bands; smartwatches bundle health features into a general-purpose device.
- **Oura.** In October 2025 Oura said it had raised over $900 million in a Series E at an $11 billion valuation. It reported revenue of over $500 million in 2024, more than double the year before, and expected $1 billion in 2025. It said in September 2025 that it had sold over 5.5 million rings since launching in 2015, up from 2.5 million announced in June 2024 (CNBC).
- **Competition.** CNBC names Samsung and RingConn as ring competitors and WHOOP and Garmin as fitness-focused rivals. Smart-ring market-share estimates are on the [HRV page](/quantified-self/hrv/).

No prices are listed.

## Controversies and risks

- **Scores without validation.** Readiness, recovery, strain and stress scores are proprietary composites with no published outcome validation found.
- **Medical-looking numbers.** The WHOOP letter shows that FDA treats values that mimic clinical measurements, such as blood pressure, as device claims.
- **Vendor-funded evidence.** Many validation studies are written or funded by the makers (for example Thigpen 2025; Miller 2022 discloses WHOOP support to the lab).
- **Model churn.** Devices and algorithms change faster than studies are published (Fuller 2020).
- **Privacy.** Continuous physiological data is sensitive; this wiki does not review company privacy policies.

## Evidence summary

| Claim | Grade | Basis |
| --- | --- | --- |
| Leading rings and bands measure night-time heart rate and HRV close to ECG in healthy adults | Validation evidence, small samples | Dial 2025, Miller 2022 |
| Wrist devices estimate energy expenditure accurately | Not supported | Shcherbina 2017, Fuller 2020 |
| Wearable signals can flag infection early | B/E (small retrospective cohort) | Mishra 2020 |
| Composite readiness scores predict health outcomes | No evidence found | — |

Grades follow this wiki's [evidence scale](/overview/evidence-and-safety/).

## Limits

This page does not give doses, titration schedules, injection or implantation technique, preparation steps, or places to purchase a product. It is not a buying guide and gives no device ranking.

## See also

- [Quantified self overview](/quantified-self/)
- [Heart-rate variability](/quantified-self/hrv/)
- [Sleep tracking](/quantified-self/sleep-tracking/)
- [Wearable ECG and AFib detection](/quantified-self/wearable-ecg-afib/)
- [VO2max estimation](/quantified-self/vo2max-estimation/)
- [Evidence and safety](/overview/evidence-and-safety/)
- [Smart rings versus smartwatches](/quantified-self/smart-rings-vs-smartwatches/)
- [Stress and cortisol tracking](/quantified-self/stress-cortisol-tracking/)
- [Wearable illness detection](/quantified-self/wearable-illness-detection/)
- [Wearable activity-tracker interventions](/quantified-self/wearable-activity-interventions/)