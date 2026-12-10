---
title: "Sleep tracking"
titleZh: "睡眠追踪"
description: "How well rings, watches and bedside sensors measure sleep against polysomnography, what sleep-apnea features FDA has cleared, and the limits of sleep scores."
entityType: "topic"
domain: "quantified-self"
domains:
  - "quantified-self"
aliases:
  - "Sleep staging"
  - "Consumer sleep technology"
  - "CST"
evidenceLevel: "B"
layer: "observe"
goals:
  - restore
  - enhance
maturity: "commercial"
regulatoryStatus: "In the US, sleep staging and sleep scores are sold as wellness features. Separate sleep-apnea risk features from Samsung (De Novo, 2024) and Apple (510(k), 2024) are FDA-authorized OTC devices."
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/13089671/"
    title: "Aserinsky E, Kleitman N (1953). Regularly occurring periods of eye motility, and concomitant phenomena, during sleep. Science 118(3062):273-4"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/29734997/"
    title: "Khosla S et al. (2018). Consumer Sleep Technology: An American Academy of Sleep Medicine Position Statement. J Clin Sleep Med 14(5):877-80"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/30789439/"
    title: "de Zambotti M et al. (2019). Wearable Sleep Technology in Clinical and Research Settings. Med Sci Sports Exerc 51(7):1538-57"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/33378539/"
    title: "Chinoy ED et al. (2021). Performance of seven consumer sleep-tracking devices compared with polysomnography. Sleep 44(5):zsaa291"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/36016077/"
    title: "Miller DJ, Sargent C, Roach GD (2022). A Validation of Six Wearable Devices for Estimating Sleep, Heart Rate and HRV in Healthy Adults. Sensors 22(16):6317"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/31778122/"
    title: "Haghayegh S et al. (2019). Accuracy of Wristband Fitbit Models in Assessing Sleep: Systematic Review and Meta-Analysis. J Med Internet Res 21(11):e16273"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/34201861/"
    title: "Altini M, Kinnunen H (2021). The Promise of Sleep: A Multi-Sensor Approach for Accurate Sleep Stage Detection Using the Oura Ring. Sensors 21(13):4302 (authors affiliated with Oura)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/35767600/"
    title: "Grandner MA et al. (2023). Performance of a multisensor smart ring to evaluate sleep: in-lab and home-based evaluation. Sleep 46(2):zsac152"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/27855740/"
    title: "Baron KG et al. (2017). Orthosomnia: Are Some Patients Taking the Quantified Self Too Far? J Clin Sleep Med 13(2):351-4"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/denovo.cfm?id=DEN230041"
    title: "FDA De Novo DEN230041: Samsung Sleep Apnea Feature, granted 6 Feb 2024 (product code QZW, 21 CFR 868.2378)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K240929"
    title: "FDA 510(k) K240929: Apple Sleep Apnea Notification Feature, cleared 13 Sep 2024"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K231667"
    title: "FDA 510(k) K231667: Withings Sleep Rx, cleared 6 Sep 2024"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K261011"
    title: "FDA 510(k) K261011: Samsung Sleep Apnea Feature (v2.0), cleared 20 Jul 2026"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/general-wellness-policy-low-risk-devices"
    title: "FDA. General Wellness: Policy for Low Risk Devices (final guidance, January 2026)"
    accessed: "2026-12-10"
    type: "primary"
sidebar:
  order: 3
---

Sleep tracking means estimating when a person is asleep, and in which stage, from sensors worn on the body or placed by the bed. This page covers where the reference method came from, how close consumer devices get to it, the narrow set of sleep features that are FDA-authorized medical devices, and the known pitfalls. It gives no sleep plan and ranks no device for purchase.

## At a glance

| Question | Short answer | Evidence |
| --- | --- | --- |
| What is the reference method? | Laboratory polysomnography (PSG): EEG, eye movement, muscle tone and more, scored by trained staff. | Clinical standard |
| Do devices tell sleep from wake? | They detect sleep well (epoch sensitivity ≥0.93 in Chinoy 2021) but detect wake poorly (specificity 0.18–0.54). | Validation studies |
| Do devices get sleep stages right? | Partly. Four-stage agreement with PSG ranged from 50% to 65% across six devices in Miller 2022. | Validation studies |
| Can a consumer device diagnose a sleep disorder? | The AASM said in 2018 that consumer sleep technology cannot be used to diagnose or treat sleep disorders. A few sleep-apnea risk features have since been FDA-authorized. | Position statement, FDA records |
| Does a sleep score predict health outcomes? | No validation of composite sleep scores against clinical outcomes was found. | — |

## Where the reference method came from

In 1953 Eugene Aserinsky and Nathaniel Kleitman at the University of Chicago reported "regularly occurring periods of eye motility" during sleep in *Science*. That paper is the origin of the term REM sleep and of the idea that sleep has distinct, measurable stages. Modern PSG, which records brain, eye, muscle, breathing and heart signals overnight, grew from that work and remains the reference against which every consumer device is judged.

Consumer devices do not record brain activity. Rings and watches infer sleep from movement (accelerometry), heart rate and heart-rate variability from an optical sensor, skin temperature and, in some products, breathing rate. Bedside devices use radar, sonar or a pressure pad under the mattress. All of them convert these signals into sleep stages with proprietary algorithms (de Zambotti 2019).

## How accurate are consumer devices?

| Study | Design | Main findings |
| --- | --- | --- |
| Chinoy et al. 2021, *Sleep* | 34 healthy young adults, three nights in a lab with PSG, including a disrupted-sleep night; four wearables, three bedside devices, plus research actigraphy | Epoch-by-epoch sensitivity (detecting sleep) was high for all devices (≥0.93). Specificity (detecting wake) was low to medium (0.18–0.54). Most devices matched or beat actigraphy; the two Garmin devices did worse. Stage results were mixed, and devices did worse on nights of disrupted sleep. |
| Miller, Sargent and Roach 2022, *Sensors* | 53 healthy adults, one lab night with PSG; Apple Watch S6, Garmin Forerunner 245, Polar Vantage V, Oura Gen 2, WHOOP 3.0, Somfit | Sleep/wake agreement was 86–89% for all six, but Cohen's kappa was only 0.30–0.51. Multi-stage agreement was 53% (κ 0.20) for Apple Watch, 50% (0.25) Garmin, 51% (0.28) Polar, 61% (0.43) Oura, 60% (0.44) WHOOP and 65% (0.52) Somfit. The authors concluded that all six were valid for sleep timing and duration but "require improvement" for stages. The lab receives research support from WHOOP, which the paper discloses. |
| Haghayegh et al. 2019, *J Med Internet Res* | Meta-analysis of Fitbit studies (22 in the review, 8 pooled) | Older movement-only Fitbits overestimated total sleep time (by about 7–67 minutes) and underestimated wake after sleep onset. Newer models that also use heart-rate data showed no significant difference from PSG for total sleep time and wake, with specificity of 0.58–0.69. The authors call them "not a substitute for PSG". |
| Altini and Kinnunen 2021, *Sensors* | 440 nights from 106 people with PSG and an Oura ring; authors work for Oura | Accuracy was 94% (movement only) to 96% (with heart and temperature features) for sleep/wake, and 57% to 79% for four stages. Vendor-authored. |
| Grandner et al. 2023, *Sleep* | 36 healthy adults, 77 nights in the lab and at home | A new smart ring reached 94% sensitivity and 70% specificity with its general algorithm, and 93% and 83% with a personalised one. |

What the studies have in common:

- **Wake is the weak point.** Devices tend to call quiet wakefulness "sleep", so they overestimate total sleep and underestimate time awake. This is the error most relevant to people with insomnia.
- **Stages are an estimate.** Even the better devices disagree with PSG on stage for roughly a third to a half of the night.
- **Small, healthy samples.** Most validation studies tested healthy, mostly young adults for one to three nights. They say little about older people, sleep disorders, shift workers or children.
- **Moving targets.** de Zambotti and colleagues warn that firmware and algorithm updates can change performance after a study is published, and that algorithms are proprietary.

## Regulation

**United States.** Sleep duration, stages and scores on consumer devices are sold under FDA's general wellness policy (updated January 2026), which covers low-risk products not intended to diagnose or treat disease. The 2018 AASM position statement said consumer sleep technology "cannot be utilized for the diagnosis and/or treatment of sleep disorders" given the lack of validation and FDA clearance, while noting it may help the patient–clinician conversation.

A narrower set of sleep features has since gone through FDA as medical devices. In FDA's public databases:

| Feature | Pathway | Decision date |
| --- | --- | --- |
| Samsung Sleep Apnea Feature | De Novo DEN230041, which created product code QZW, "over-the-counter device to assess risk of sleep apnea" | 6 February 2024 |
| Apple Sleep Apnea Notification Feature | 510(k) K240929 | 13 September 2024 |
| Withings Sleep Rx (under-mattress sensor) | 510(k) K231667 | 6 September 2024 |
| Samsung Sleep Apnea Feature v2.0 | 510(k) K261011 | 20 July 2026 |

These authorizations cover risk notification for sleep apnea. They do not cover sleep staging or sleep scores, and a notification is not a diagnosis; diagnosis still requires a sleep study.

**Other jurisdictions.** No sleep-tracking-specific document from the EMA/EU, the Australian TGA or the Thai FDA was opened for this page.

## Industry and commercial picture

Sleep is a headline feature of smart rings and of fitness bands sold with a subscription, and of bedside and under-mattress sensors. Market-share and revenue figures for smart rings are on the [HRV page](/quantified-self/hrv/) and the [consumer wearables page](/quantified-self/consumer-wearables/). No market-size estimate specific to sleep tracking from a named research firm was opened for this page. No prices are listed.

## Controversies and risks

- **Orthosomnia.** Baron and colleagues (2017) described patients seeking treatment for self-diagnosed sleep problems based on tracker data, in what they called "a perfectionistic quest for the ideal sleep". They note that patients often trusted tracker data more than validated tests.
- **False reassurance and false alarm.** Because devices overestimate sleep, a good score can mask a real problem; a poor stage breakdown can cause worry with no clinical meaning.
- **Composite scores.** Brand sleep scores mix duration, stages, timing and heart data using undisclosed weights. No outcome validation for any of them was found.
- **Privacy.** Overnight physiological data is sensitive. This wiki's [privacy page](/policies/privacy/) covers this site only.

## Evidence summary

| Claim | Grade | Basis |
| --- | --- | --- |
| Modern consumer devices estimate total sleep time reasonably well in healthy adults | Validation evidence | Chinoy 2021, Miller 2022, Haghayegh 2019 |
| Consumer devices identify sleep stages accurately | Not supported; partial agreement only | Miller 2022 (50–65%), Chinoy 2021 |
| FDA-authorized sleep-apnea features can notify users of possible sleep apnea | Regulatory authorization; performance data are in FDA decision summaries, not extracted here | FDA DEN230041, K240929 |
| Using a sleep tracker improves sleep or health outcomes | No RCT evidence opened | — |
| Tracker use can feed sleep anxiety in some patients | E (case reports) | Baron 2017 |

Grades follow this wiki's [evidence scale](/overview/evidence-and-safety/). The page's overall grade of B reflects that the measurement is validated against PSG in observational comparison studies, not in outcome trials.

## Limits

This page does not give doses, titration schedules, injection or implantation technique, preparation steps, or places to purchase a product. It gives no sleep schedule, no sleep-hygiene plan, and no device ranking for purchase.

## See also

- [Quantified self overview](/quantified-self/)
- [Sleep](/lifestyle/sleep/)
- [Heart-rate variability](/quantified-self/hrv/)
- [Consumer wearables: Oura, WHOOP, Apple Watch](/quantified-self/consumer-wearables/)
- [Light and circadian rhythm](/lifestyle/light-circadian/)
- [Evidence and safety](/overview/evidence-and-safety/)
- [Medical disclaimer](/disclaimer/)
- [Sleep apnea and home sleep testing](/quantified-self/sleep-apnea-home-testing/)
- [Smart rings versus smartwatches](/quantified-self/smart-rings-vs-smartwatches/)
- [Alcohol](/lifestyle/alcohol/)
- [Daytime napping](/lifestyle/napping/)