---
title: "Epigenetic clocks"
titleZh: "表观遗传时钟"
description: "DNA-methylation age predictors from Horvath to GrimAge and DunedinPACE: what they measure, how well they predict death, and why a single reading means little."
entityType: "topic"
domain: "cellular"
domains:
  - "cellular"
  - "genetic"
aliases:
  - "DNA methylation age"
  - "DNAm age"
  - "Horvath clock"
  - "GrimAge"
  - "DunedinPACE"
  - "PhenoAge"
  - "biological age"
evidenceLevel: "B"
layer: "observe"
goals:
  - extend
maturity: "research"
regulatoryStatus: "Research and consumer-wellness use. No epigenetic-clock test was found cleared by the FDA as a diagnostic on 10 December 2026; consumer tests are sold without a disease claim."
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/24138928/"
    title: "Horvath S (2013). DNA methylation age of human tissues and cell types. Genome Biol 14(10):R115. doi:10.1186/gb-2013-14-10-r115"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/23177740/"
    title: "Hannum G et al. (2013). Genome-wide methylation profiles reveal quantitative views of human aging rates. Mol Cell 49(2):359-67. doi:10.1016/j.molcel.2012.10.016"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/29676998/"
    title: "Levine ME et al. (2018). An epigenetic biomarker of aging for lifespan and healthspan (PhenoAge). Aging (Albany NY) 10(4):573-91. doi:10.18632/aging.101414"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/30669119/"
    title: "Lu AT et al. (2019). DNA methylation GrimAge strongly predicts lifespan and healthspan. Aging (Albany NY) 11(2):303-27. doi:10.18632/aging.101684"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/35029144/"
    title: "Belsky DW et al. (2022). DunedinPACE, a DNA methylation biomarker of the pace of aging. eLife 11:e73420. doi:10.7554/eLife.73420"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/25633388/"
    title: "Marioni RE et al. (2015). DNA methylation age of blood predicts all-cause mortality in later life. Genome Biol 16:25. doi:10.1186/s13059-015-0584-6"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/29643443/"
    title: "Horvath S, Raj K (2018). DNA methylation-based biomarkers and the epigenetic clock theory of ageing. Nat Rev Genet 19(6):371-84. doi:10.1038/s41576-018-0004-3"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/36277076/"
    title: "Higgins-Chen AT et al. (2022). A computational solution for bolstering reliability of epigenetic clocks. Nat Aging 2:644-61. doi:10.1038/s43587-022-00248-2"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/36855161/"
    title: "Bernabeu E et al. (2023). Refining epigenetic prediction of chronological and biological age. Genome Med 15:12. doi:10.1186/s13073-023-01161-y"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/37118425/"
    title: "Waziry R et al. (2023). Effect of long-term caloric restriction on DNA methylation measures of biological aging (CALERIE). Nat Aging 3:248-57. doi:10.1038/s43587-022-00357-y"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/31496122/"
    title: "Fahy GM et al. (2019). Reversal of epigenetic aging and immunosenescent trends in humans (TRIIM). Aging Cell 18(6):e13028. doi:10.1111/acel.13028"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://clinicaltrials.gov/search?term=epigenetic%20clock%20aging"
    title: "ClinicalTrials.gov search: epigenetic clock aging"
    accessed: "2026-12-10"
    type: "primary"
sidebar:
  order: 3
---

An epigenetic clock is a statistical model that estimates age from DNA-methylation levels at many sites in the genome. "Biological age" from such a clock is often sold as a longevity readout. This page covers what the main clocks measure, how well they predict disease and death, and why a single reading is weak evidence. It does not endorse any test or interpret a personal result.

## At a glance

| Question | Short answer | Evidence |
| --- | --- | --- |
| Can DNA methylation estimate age? | Yes. The 2013 Horvath clock estimates age across tissues from 353 methylation sites. | Model, widely replicated |
| Does "accelerated" epigenetic age predict death? | Yes, as an association. A 5-year gap above chronological age was linked to a 16–21% higher mortality risk. | B (cohort meta-analysis) |
| Which clocks predict best? | Second-generation clocks (GrimAge, DunedinPACE, PhenoAge) outpredict the first for health outcomes. | B |
| Is one reading reliable? | No. Early clocks were noisy on repeat testing; reliability is an active fix. | Methods studies |
| Can you lower your clock? | A few trials move clock measures a little; none yet shows this lengthens human life. | A for small changes, no outcome proof |

## Generations of clocks

**First generation (trained on chronological age).**

- **Horvath (2013)** built a multi-tissue predictor from about 8,000 samples across 51 tissues, using 353 CpG sites. It reads near zero for embryonic and induced pluripotent stem cells, and all 20 cancer types examined showed accelerated methylation age (average +36 years). Horvath proposed it measures "the cumulative effect of an epigenetic maintenance system".
- **Hannum (2013)** built a blood-based model from more than 450,000 CpG markers in 656 people aged 19–101, and showed the aging rate is affected by sex and genetic variants.

**Second generation (trained on health and mortality).**

- **PhenoAge (Levine 2018)** was trained on a composite clinical measure of "phenotypic age" and predicts lifespan and healthspan better than age-trained clocks.
- **GrimAge (Lu 2019)** combines DNAm surrogates of seven plasma proteins and of smoking pack-years. The authors report it "stands out among existing epigenetic clocks" for predicting time-to-death (Cox P = 2.0×10⁻⁷⁵), time-to-coronary-heart-disease and time-to-cancer.
- **DunedinPACE (Belsky 2022)** estimates the *pace* of aging (biological years per calendar year) from a single blood sample, trained on 20 years of change in 19 organ-system biomarkers in the Dunedin cohort. It is highly reliable on repeat testing and is associated with morbidity, disability and mortality, adding prediction beyond GrimAge.

## What the clocks predict

Marioni et al. (2015) pooled four longitudinal cohorts of older people and found that a 5-year gap between methylation age and chronological age ("Δage") was associated with a 21% higher mortality risk adjusted for age and sex, and 16% after further adjustment for IQ, education, social class, hypertension, diabetes, cardiovascular disease and APOE status. These are associations, not proof that the methylation change causes death.

The Horvath and Raj (2018) review frames clocks as linking developmental and maintenance processes to aging, while cautioning that the clocks are predictive models, not a validated mechanism of aging.

## Can an intervention move the clock?

- **Caloric restriction (CALERIE, 2023).** Waziry et al. re-analysed the randomized CALERIE trial (n = 220, 25% calorie restriction vs. ad libitum for 2 years) and found CR slowed DunedinPACE, but did not significantly change the Horvath or PhenoAge clocks. This is the strongest randomized signal so far, and it is small.
- **Thymus-regeneration pilot (TRIIM, 2019).** Fahy et al. gave nine men a one-year protocol and reported a mean epigenetic age about 2.5 years lower than a no-treatment comparison, with GrimAge still about 2 years lower six months after stopping. This was a small, uncontrolled pilot of combined drugs and is not a validated anti-aging treatment; its protocol is not described here.

On 10 December 2026 a ClinicalTrials.gov search for "epigenetic clock aging" returned registered studies that mostly use clocks as outcome measures rather than testing clock-lowering products.

## Regulation and the consumer market

- Consumer "biological age" tests measure methylation from blood or saliva and report a clock estimate. No epigenetic-clock test was found cleared by the FDA as a diagnostic for this page; such tests are sold as wellness products without a disease claim.
- Several clocks (GrimAge, DunedinPACE, PhenoAge) are licensed to commercial entities, and some academic authors disclose related interests (noted in their papers).
- This page lists no test, brand or price.

## Controversies and risks

- **Reliability.** Higgins-Chen et al. (2022) showed early clocks could change meaningfully on re-testing of the same sample, which matters for tracking an individual over time; they offer a principal-component method to improve this. A single reading can be noisy.
- **Chronological vs. biological.** Age-trained clocks (Horvath, Hannum) measure how well methylation tracks calendar age; they are not the best at predicting health. Second-generation clocks were built for that and still only predict risk at the group level.
- **Correlation, not cause.** Lowering a clock number has not been shown to lengthen human life.
- **Interpretation for individuals.** Bernabeu et al. (2023) note prediction improves with better models, but group-level accuracy does not translate into a precise personal "age".
- **Marketing ahead of evidence.** Selling a clock reading as actionable "biological age" runs ahead of what the outcome data support.

## Key studies

| Study | Design | Finding | Limits |
| --- | --- | --- | --- |
| Horvath 2013 | 8,000 samples, 82 datasets, 51 tissues | Multi-tissue DNA-methylation age predictor; near zero in embryonic and iPS cells | Predicts chronological age |
| Hannum 2013 | Whole blood, 656 people aged 19-101 | Quantitative model of aging rate from methylation | Blood only |
| Marioni 2015 | Four longitudinal cohorts of older people | 5-year higher methylation-age difference: 21% higher mortality risk | Observational |
| Levine 2018 (PhenoAge) | Blood-based | DNAm PhenoAge outperforms earlier measures for mortality and healthspan outcomes | Blood-trained |
| Lu 2019 (GrimAge) | Large validation sets | GrimAge strongly predicts time-to-death, coronary heart disease and cancer | Observational |
| Belsky 2022 (DunedinPACE) | Dunedin cohort, two decades | Single-time-point blood test of pace of aging; high test-retest reliability | Biomarker |
| Higgins-Chen 2022 | Computational re-analysis | Technical noise causes deviations up to 9 years between replicates; principal-component versions agree within 1.5 years | Method |
| Fahy 2019 (TRIIM) | Small trial, thymus-regeneration protocol | Mean epigenetic age about 1.5 years below baseline after 1 year (about 2.5 years lower than a no-treatment comparison at the end) | Small (9 men); uncontrolled |
| Waziry 2023 (CALERIE) | Post hoc analysis of RCT, 220 adults, 2 years | Caloric restriction slowed pace of aging (DunedinPACE) | Post hoc |
## Evidence summary

| Claim | Grade | Basis |
| --- | --- | --- |
| DNA methylation estimates chronological age across tissues | Model, replicated | Horvath 2013; Hannum 2013 |
| Accelerated epigenetic age is associated with higher mortality | B | Marioni 2015 (4 cohorts) |
| GrimAge/DunedinPACE predict mortality and disease better than age-trained clocks | B | Lu 2019; Belsky 2022 |
| Caloric restriction slows an epigenetic pace-of-aging measure | A, small effect | CALERIE re-analysis (Waziry 2023) |
| Lowering a clock extends human lifespan | No evidence found | — |

Grades follow this wiki's [evidence scale](/overview/evidence-and-safety/). The page's `B` reflects the observational mortality link.

## Limits

This page gives no test recommendation, no interpretation of a personal result, and no protocol to change a clock reading. It names no product and lists no price.

## See also

- [Cellular & Regenerative overview](/cellular/)
- [Partial epigenetic reprogramming](/cellular/partial-reprogramming/)
- [Hallmarks of aging](/goals/longevity/hallmarks-of-aging/)
- [Telomeres and telomere testing](/cellular/telomeres/)
- [Evidence and safety](/overview/evidence-and-safety/)
- [Horvath 2013 and the epigenetic clocks](/studies/horvath-2013-epigenetic-clock/)
