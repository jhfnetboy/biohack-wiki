---
title: "Body composition: DEXA vs BIA"
titleZh: "身体成分：DEXA 与 BIA"
description: "How DXA scans, bioimpedance scales and MRI estimate fat and lean mass, how well BIA agrees with DXA, and why BMI alone is being replaced in obesity definitions."
entityType: "comparison"
domain: "quantified-self"
domains:
  - "quantified-self"
aliases:
  - "DEXA"
  - "DXA"
  - "BIA"
  - "Bioelectrical impedance"
  - "Body fat percentage"
  - "Visceral fat"
evidenceLevel: "B"
layer: "observe"
goals:
  - restore
  - extend
maturity: "commercial"
regulatoryStatus: "US: body composition analyzers are Class II devices under 21 CFR 870.2770 (codes MNW, PUH exempt, OAC, OMV) per FDA's classification database."
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/28625918/"
    title: "Shepherd JA et al. (2017). Body composition by DXA. Bone 104:101-5"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/15380917/"
    title: "Kyle UG et al. (2004). Bioelectrical impedance analysis, part I: review of principles and methods. Clin Nutr 23:1226-43"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/28987018/"
    title: "Ramírez-Vélez R et al. (2018). Validation of multi-frequency BIA versus DXA to measure body fat percentage in overweight/obese Colombian adults. Am J Hum Biol 30"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/42105645/"
    title: "Tang HK et al. (2026). The agreement between body composition indices measured by DXA and BIA in adults. J Clin Densitom 29:101713"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/29581385/"
    title: "Borga M et al. (2018). Advanced body composition assessment: from body mass index to body composition profiling. J Investig Med 66:1-9"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/28238606/"
    title: "Schousboe JT et al. (2017). Comparison of associations of DXA and CT visceral adipose tissue measures with insulin resistance, lipid levels, and inflammatory markers. J Clin Densitom 20:256-64"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/39824205/"
    title: "Rubino F et al. (2025). Definition and diagnostic criteria of clinical obesity (Lancet Commission). Lancet Diabetes Endocrinol 13:221-62"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/30312372/"
    title: "Cruz-Jentoft AJ et al. (2019). Sarcopenia: revised European consensus on definition and diagnosis (EWGSOP2). Age Ageing 48:16-31"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://api.fda.gov/device/classification.json?search=device_name:%22body+composition%22"
    title: "openFDA device classification API: body composition analyzers (21 CFR 870.2770)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/20054195/"
    title: "Bosy-Westphal A et al. (2008). Accuracy of bioelectrical impedance consumer devices for measurement of body composition in comparison to whole body magnetic resonance imaging and dual X-ray absorptiometry. Obes Facts 1:319-24"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/36853902/"
    title: "Dzator S et al. (2023). Agreement Between Dual-Energy X-ray Absorptiometry and Bioelectric Impedance Analysis for Assessing Body Composition in Athletes: A Systematic Review and Meta-Analysis. Clin J Sport Med 33:557-568"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/30297760/"
    title: "Ward LC (2019). Bioelectrical impedance analysis for body composition assessment: reflections on accuracy, clinical utility, and standardisation. Eur J Clin Nutr 73:194-199"
    accessed: "2026-12-10"
    type: "primary"
sidebar:
  order: 8
---

Body weight and BMI do not say how much of a person is fat, muscle, bone or water. Body-composition methods try to. This page compares the main ones, dual-energy X-ray absorptiometry (DXA or DEXA), bioelectrical impedance analysis (BIA) used in clinic devices and home scales, and quantitative MRI, and covers how well they agree. It gives no target body-fat value and ranks no device.

## At a glance

| Question | Short answer | Evidence |
| --- | --- | --- |
| What is the usual reference method? | DXA in most clinical and research settings; MRI and CT for fat inside the abdomen and organs. | Reviews |
| Does BIA agree with DXA? | It correlates strongly in groups, but individual results can differ by several percentage points of body fat, and the bias varies by device, body region and population. | Method-comparison studies |
| Is BMI enough? | A 2025 Lancet Commission said BMI should be used only as a population-level surrogate or screening tool, and that excess adiposity should be confirmed by another measure. | Expert consensus |
| Is a home scale a medical device? | Body-composition analyzers are Class II devices under 21 CFR 870.2770 in FDA's classification; some codes are exempt from 510(k). | FDA classification database |

## The methods

| Method | What it measures | Strengths | Limits |
| --- | --- | --- | --- |
| DXA | Two X-ray energies separate bone, fat and lean soft tissue across the whole body and by region | Low-dose, quick, regional results, and DXA also estimates visceral fat | Needs a scanner and a trained operator; small radiation dose |
| BIA (single- or multi-frequency) | A small current's resistance and reactance, converted to body water and fat-free mass by equations | Cheap, fast, available at home | Depends on equations fitted to a reference population, and on hydration |
| Quantitative MRI | Fat and lean tissue volumes by image, including visceral and ectopic fat and muscle | No radiation; measures organ and muscle fat | Expensive; limited access |
| CT | Tissue density by image, often a single abdominal slice for visceral fat | Long-standing reference for visceral fat | Radiation dose higher than DXA |

### DXA

Shepherd and colleagues (2017), marking 30 years of DXA body composition, describe it as historically underused. They point to representative US reference data, official guidance from the International Society for Clinical Densitometry, and regional measures such as visceral fat. In 1,117 older men in the MrOS study, DXA-measured visceral fat was associated with insulin resistance and HDL cholesterol at least as strongly as CT-measured visceral fat (Schousboe et al. 2017).

### BIA

The ESPEN review by Kyle and colleagues (2004) says BIA can estimate fat-free mass and total body water in people without significant fluid or electrolyte abnormalities, but only "when using appropriate population, age or pathology-specific BIA equations and established procedures". It notes a lack of standardised methods and quality control.

### Quantitative MRI

Borga and colleagues (2018) compared fat-referenced MRI with DXA in 4,753 UK Biobank participants. Whole-body fat and lean tissue agreed closely (correlations 0.99 and 0.97), but agreement for visceral fat was much weaker (coefficient of variation over 20%).

## How well does BIA agree with DXA?

| Study | Design | Main findings |
| --- | --- | --- |
| Ramírez-Vélez et al. 2018 | 48 adults with overweight or obesity in Colombia; multi-frequency BIA versus DXA | Mean body fat was 39.0% (DXA) and 38.3% (BIA). Correlation was strong (r = 0.92), but the 95% range of differences was about −5.0 to +3.7 percentage points. The authors recommend BIA only for groups. |
| Tang et al. 2026, *J Clin Densitom* | 456 healthy Vietnamese adults; multi-frequency BIA versus DXA | BIA underestimated body fat by 6.19 percentage points for the whole body and overestimated fat-free mass by 4.26 kg. Correlations for lean mass were 0.95–0.97. Bias was greatest in the trunk and arms. |

The pattern across these studies is strong correlation with systematic, device-specific bias. Consumer bathroom scales were not tested in either study. No independent validation of a specific consumer scale was opened for this page.

## More evidence on agreement

| Study | Design | Result as reported | Main limits |
| --- | --- | --- | --- |
| Bosy-Westphal 2008 (*Obes Facts*) | 106 healthy adults (normal weight to obese); three foot-to-foot and one tetrapolar consumer BIA device versus whole-body MRI and DXA | Two bipolar and one tetrapolar device agreed well with the reference (r² 0.92–0.96; mean bias under 1.5% fat and under 1 kg muscle or lean mass); another bipolar device agreed less well (r² 0.82–0.84; mean bias about 3% fat). The 95% limits of agreement were narrowest for the tetrapolar device (−6.59 to 4.61% fat) and widest for bipolar devices (up to −14.54 to 8.58% fat). All foot-to-foot devices showed systematic bias for percent fat, the tetrapolar one did not.[^bw] | One lab; devices are from 2008. |
| Dzator 2023 (*Clin J Sport Med*) | Systematic review and meta-analysis of BIA versus DXA in athletes: 8 athlete studies (n = 461), 5 in the meta-analysis | BIA overestimated fat-free mass by 2.78 kg (1.38–4.18) versus DXA; correlations were high but limits of agreement wide; the reviewers advise against using BIA interchangeably with DXA in athletes, note that DXA exposes people to low-dose ionising radiation and should be medically justified, and say BIA can be warranted for long-term use.[^dz] | Athletes only; small number of pooled studies. |
| Ward 2019 (*Eur J Clin Nutr*) | Perspective review | Criticisms of BIA focus on absolute accuracy and on different analysers or equations not measuring identically; the author argues the errors are not dissimilar to those of "gold standard" methods, and that statistically significant but small differences can obscure practical equivalence; calls for standard protocols and a consensus on the minimal clinically important difference.[^wa] | Opinion piece, not a systematic review. |

## Why it matters: obesity and sarcopenia definitions

- **Obesity.** The 2025 Lancet Commission (58 experts) wrote that BMI-based measures "can both underestimate and overestimate adiposity". It recommended using BMI only as a population-level surrogate, for epidemiology or for screening, and confirming excess adiposity by direct measurement of body fat where available, or by at least one anthropometric criterion such as waist circumference, waist-to-hip or waist-to-height ratio. Above a BMI of 40, it said excess adiposity can be assumed. It defined "clinical obesity" by organ dysfunction rather than by size alone.
- **Sarcopenia.** The European consensus EWGSOP2 (2019) puts low muscle strength first, and uses detection of low muscle quantity or quality to confirm the diagnosis. Body-composition methods are how muscle quantity is measured in practice.

## Regulation

**United States.** In FDA's classification database, body-composition analyzers fall under 21 CFR 870.2770 as Class II devices. Product codes include MNW (analyzer, body composition), PUH (the same, exempt from 510(k)), OAC (air-displacement plethysmograph) and OMV (ultrasonic). DXA scanners are X-ray equipment and also fall under radiation-safety rules, which were not reviewed here.

**Other jurisdictions.** No EU, TGA or Thai FDA document was opened.

## Industry and commercial picture

BIA is built into home scales, some smartwatches and clinic analyzers. DXA body-composition scans are offered by hospitals and by stand-alone scan clinics marketed to fitness and longevity customers. No market data were opened. No prices are listed.

## Controversies and risks

- **Precision is not accuracy.** A scale may give consistent numbers that are consistently wrong for a given person.
- **Hydration.** BIA depends on body water. Kyle and colleagues limit its validity to people without significant fluid abnormalities.
- **Comparing devices.** Values from different BIA devices, or from DXA scanners from different makers, are not interchangeable.
- **Visceral-fat numbers.** Home devices report visceral-fat indices whose validation was not found. Even MRI and DXA disagree substantially on visceral fat (Borga 2018).
- **Electrode arrangement.** In one comparison of consumer devices, foot-to-foot scales showed systematic bias and wider limits of agreement than a tetrapolar device, so the type of device matters (Bosy-Westphal 2008).
- **How bad is the disagreement?** Reviewers disagree: a meta-analysis in athletes advises against using BIA interchangeably with DXA (Dzator 2023), while a perspective review argues BIA errors are not dissimilar to those of reference methods and calls for agreement on what difference matters clinically (Ward 2019).

## Evidence summary

| Claim | Grade | Basis |
| --- | --- | --- |
| DXA and MRI agree closely on whole-body fat and lean mass | Method-comparison evidence | Borga 2018 |
| BIA correlates with DXA at group level but shows device-specific bias | Method-comparison evidence | Ramírez-Vélez 2018, Tang 2026 |
| DXA visceral fat tracks cardiometabolic markers as well as CT | B (cross-sectional) | Schousboe 2017 |
| BMI misclassifies adiposity in individuals | Expert consensus | Lancet Commission 2025 |

Grades follow this wiki's [evidence scale](/overview/evidence-and-safety/).

## Limits

This page does not give doses, titration schedules, injection or implantation technique, preparation steps, or places to purchase a product. It gives no body-fat target, diet or training plan, and no device ranking.

## See also

- [Quantified self overview](/quantified-self/)
- [Resistance training](/lifestyle/resistance-training/)
- [Home blood tests and biomarker panels](/quantified-self/home-blood-tests/)
- [GLP-1 receptor agonists](/peptides/glp-1-agonists/)
- [Whole-body MRI screening](/quantified-self/whole-body-mri/)
- [Evidence and safety](/overview/evidence-and-safety/)

[^bw]: Bosy-Westphal A et al., Obes Facts 2008;1:319–324.
[^dz]: Dzator S et al., Clin J Sport Med 2023;33:557–568.
[^wa]: Ward LC, Eur J Clin Nutr 2019;73:194–199.
