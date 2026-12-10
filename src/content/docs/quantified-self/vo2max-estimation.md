---
title: "VO2max estimation by wearables"
titleZh: "可穿戴设备估算最大摄氧量"
description: "Why cardiorespiratory fitness is a strong mortality marker, how watches estimate VO2max without a mask, and how large the error is against lab testing."
entityType: "topic"
domain: "quantified-self"
domains:
  - "quantified-self"
aliases:
  - "VO2max"
  - "VO₂max"
  - "Cardio fitness"
  - "Cardiorespiratory fitness"
  - "CRF"
evidenceLevel: "B"
layer: "observe"
goals:
  - enhance
  - extend
maturity: "commercial"
regulatoryStatus: "In the US, wearable VO2max estimates are wellness features. No FDA clearance for a wearable VO2max feature was found in openFDA."
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/27881567/"
    title: "Ross R et al. (2016). Importance of Assessing Cardiorespiratory Fitness in Clinical Practice: A Case for Fitness as a Clinical Vital Sign. AHA Scientific Statement. Circulation 134:e653-99"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/19454641/"
    title: "Kodama S et al. (2009). Cardiorespiratory fitness as a quantitative predictor of all-cause mortality and cardiovascular events: a meta-analysis. JAMA 301(19):2024-35"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/30646252/"
    title: "Mandsager K et al. (2018). Association of Cardiorespiratory Fitness With Long-term Mortality Among Adults Undergoing Exercise Treadmill Testing. JAMA Netw Open 1(6):e183605"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/35926933/"
    title: "Kokkinos P et al. (2022). Cardiorespiratory Fitness and Mortality Risk Across the Spectra of Age, Race, and Sex. J Am Coll Cardiol 80(6):598-609"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/34809986/"
    title: "Kaminsky LA et al. (2022). Updated Reference Standards for Cardiorespiratory Fitness Measured with CPX Testing: FRIEND. Mayo Clin Proc 97(2):285-93"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/14624296/"
    title: "Uth N et al. (2004). Estimation of VO2max from the ratio between HRmax and HRrest: the Heart Rate Ratio Method. Eur J Appl Physiol 91:111-5"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/35072942/"
    title: "Molina-Garcia P et al. (2022). Validity of Estimating VO2max by Consumer Wearables: Systematic Review with Meta-analysis and INTERLIVE Expert Statement. Sports Med 52:1577-97"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/31443347/"
    title: "Passler S et al. (2019). Validity of Wrist-Worn Activity Trackers for Estimating VO2max and Energy Expenditure. Int J Environ Res Public Health 16(17):3037"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/39083800/"
    title: "Caserman P et al. (2024). Accuracy of Smartwatch-Based Estimation of VO2max Using the Apple Watch Series 7: Validation Study. JMIR Biomed Eng 9:e59459"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.apple.com/healthcare/docs/site/Using_Apple_Watch_to_Estimate_Cardio_Fitness_with_VO2_max.pdf"
    title: "Apple (May 2021). Using Apple Watch to Estimate Cardio Fitness with VO2 max (vendor white paper)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/28538708/"
    title: "Shcherbina A et al. (2017). Accuracy in Wrist-Worn, Sensor-Based Measurements of Heart Rate and Energy Expenditure in a Diverse Cohort. J Pers Med 7(2):3"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/39797066/"
    title: "Carrier B et al. (2025). Validation of Aerobic Capacity (VO2max) and Pulse Oximetry in Wearable Technology. Sensors (Basel) 25:"
    accessed: "2026-12-10"
    type: "primary"
sidebar:
  order: 6
---

VO2max is the highest rate at which the body can take up and use oxygen, usually written in millilitres per kilogram of body weight per minute. It is the standard measure of cardiorespiratory fitness (CRF). Many watches now display an estimated VO2max or "cardio fitness" number. This page covers why the measure matters, how it is measured in a lab, how watches estimate it, and how far off the estimates are. It gives no training plan.

## At a glance

| Question | Short answer | Evidence |
| --- | --- | --- |
| Does fitness predict survival? | Yes, strongly. Low fitness is associated with higher all-cause mortality in large cohorts and meta-analyses. | B (observational) |
| How is VO2max measured properly? | Cardiopulmonary exercise testing (CPET or CPX) with a face mask and gas analysis during a graded test to exhaustion. | Clinical standard |
| How do watches estimate it? | From heart rate against pace or power during exercise, or from resting data plus age, sex and body size. | Methods papers, vendor white paper |
| How accurate are watch estimates? | Exercise-based estimates averaged near zero bias but with limits of agreement of about ±10 ml/kg/min; resting-based estimates overestimated by about 2 ml/kg/min with wider limits. | Meta-analysis of 14 validation studies |

## Origins

The case for VO2max as a health marker rests on cohort studies. In 2016 the American Heart Association issued a scientific statement arguing that CRF should be treated as a "clinical vital sign" because it is "potentially a stronger predictor of mortality than established risk factors such as smoking, hypertension, high cholesterol, and type 2 diabetes" (Ross et al. 2016).

US reference values come from the FRIEND registry. Its 2022 update pooled 22,379 lab tests from 34 US laboratories, collected between 1968 and 2021, from apparently healthy adults aged 20 to 89. Median VO2max fell on average 13.5% per decade on the treadmill (Kaminsky et al. 2022).

## Fitness and mortality

| Study | Design | Main findings |
| --- | --- | --- |
| Kodama et al. 2009, *JAMA* | Meta-analysis of 33 cohort studies; 102,980 participants for mortality | Each 1-MET higher fitness was associated with 13% lower all-cause mortality (RR 0.87, 95% CI 0.84–0.90) and 15% fewer heart events. Low fitness (under 7.9 METs) versus high: RR 1.70 for death. |
| Mandsager et al. 2018, *JAMA Netw Open* | 122,007 patients referred for treadmill testing at one US academic medical centre, 1991–2014, median follow-up 8.4 years | Lowest fitness quartile versus "elite" (top 2.3%): adjusted HR for death 5.04. The authors saw "no observed upper limit of benefit". |
| Kokkinos et al. 2022, *JACC* | 750,302 US veterans aged 30–95, median follow-up 10.2 years | The association was graded across age, sex and race. Least fit (20th percentile) versus extremely fit: HR 4.09. No increased risk at extremely high fitness. |

These are associations. Fitness is partly genetic and tracks with health in general, so these studies do not show how much changing one's VO2max changes one's own risk. All three used treadmill-derived fitness, not wearable estimates.

## How wearables estimate VO2max

A watch cannot measure oxygen. It estimates VO2max from signals it does have:

- **Exercise-based methods** relate heart rate to measured work (running pace from GPS, or cycling power) during a workout and extrapolate to a predicted maximum.
- **Resting or non-exercise methods** use resting heart rate, age, sex, body size and activity history. Uth and colleagues (2004) showed in 46 well-trained men that VO2max can be approximated as about 15 times the ratio of maximal to resting heart rate, with an error of about 2.7 ml/kg/min when maximal heart rate was measured, and 4.7 when it was age-predicted. They cautioned that other groups needed separate validation.

Apple's 2021 white paper describes an algorithm that estimates VO2max from outdoor walks, runs and hikes. In its own validation set of 221 people it reports a mean error of 1.4 ml/kg/min (SD 4.7) against a submaximal-test projection, not against maximal CPET. This is a vendor document.

## How accurate are the estimates?

| Study | Design | Main findings |
| --- | --- | --- |
| Molina-Garcia et al. 2022, *Sports Med* | Meta-analysis of 14 validation studies, plus INTERLIVE expert recommendations | Resting-based algorithms overestimated VO2max (bias 2.17 ml/kg/min; limits of agreement −13.07 to 17.41). Exercise-based algorithms had near-zero bias (−0.09) but limits of agreement of −9.92 to 9.74. The authors call exercise-based estimates suitable at population level, but say individual error is large. |
| Passler et al. 2019 | 24 healthy adults, five wrist devices, indirect calorimetry reference | All but one VO2max estimate had a mean absolute percentage error over 10%. Garmin Forerunner 920XT was best at 7.3% but underestimated. The authors judged the devices not valid for sport or clinical use. |
| Caserman et al. 2024, *JMIR Biomed Eng* | 19 adults, Apple Watch Series 7 against lab cycle-ergometer CPET | The watch underestimated (41.4 versus 45.9 ml/kg/min). Mean absolute percentage error was 15.8%; ICC 0.47, which the authors rate as poor reliability. Less-fit people tended to be overestimated and very fit people underestimated. |
| Carrier et al. 2025, *Sensors* | 19 healthy adults for VO2max (graded exercise test and outdoor run), Garmin fēnix 6 against a metabolic-system reference | VO2max estimates met the authors' validation criteria (MAPE 7.05%, Lin's concordance correlation 0.73 against 30-second averaged laboratory data), but the same watch failed its criteria for blood-oxygen saturation in any condition (concordance 0.10).[^carr] |

For scale: limits of agreement of about ±10 ml/kg/min are roughly the size of the drop FRIEND reports across two to three decades of ageing. A single watch reading can therefore misplace a person by several fitness categories, while the trend in one person on one device may be more stable.

Heart-rate accuracy also matters, since every method depends on it. Shcherbina et al. (2017) found most wrist devices measured heart rate within about 5% during cycling, but error was higher during walking, in men, with darker skin tone and with higher body mass index.

## Regulation

**United States.** VO2max and cardio-fitness numbers are sold as wellness features. A search of openFDA 510(k) and De Novo records on 10 December 2026 found no clearance for a wearable VO2max feature. Apple's white paper describes a low-cardio-fitness notification, which is not an FDA-authorized feature.

**Other jurisdictions.** No document from the EMA/EU, TGA or Thai FDA was opened for this page.

## Industry and commercial picture

VO2max estimates are a standard feature of running watches and smartwatches and are used inside training-load and "fitness age" features. No market data specific to VO2max features was opened. No prices are listed.

## Controversies and risks

- **Large individual error.** Validation studies show that an individual estimate can be off by about 10 ml/kg/min or more.
- **Bias by fitness level.** Estimates tend to pull toward the average: unfit people look fitter and very fit people look less fit (Caserman 2024).
- **Inputs matter.** Wrong age, weight or maximum heart rate settings, poor GPS or a loose strap change the estimate.
- **Association is not a target.** The mortality data describe people who are fit, not the effect of raising a watch number.

## Evidence summary

| Claim | Grade | Basis |
| --- | --- | --- |
| Higher lab-measured fitness is associated with lower mortality | B (large cohorts and meta-analysis) | Kodama 2009, Mandsager 2018, Kokkinos 2022 |
| Exercise-based wearable VO2max is unbiased on average | Validation evidence | Molina-Garcia 2022 |
| A single wearable VO2max reading is accurate for an individual | Not supported | Molina-Garcia 2022, Passler 2019, Caserman 2024 |
| Improving wearable VO2max lowers mortality | No direct evidence found | — |

Grades follow this wiki's [evidence scale](/overview/evidence-and-safety/).

## Limits

This page does not give doses, titration schedules, injection or implantation technique, preparation steps, or places to purchase a product. It gives no training plan, target heart rate or test protocol, and no device ranking for purchase.

## See also

- [Quantified self overview](/quantified-self/)
- [Zone 2 and VO2max training](/lifestyle/zone-2-training/)
- [Heart-rate variability](/quantified-self/hrv/)
- [Consumer wearables: Oura, WHOOP, Apple Watch](/quantified-self/consumer-wearables/)
- [Evidence and safety](/overview/evidence-and-safety/)

[^carr]: Carrier B et al., Sensors 2025;25:275.
