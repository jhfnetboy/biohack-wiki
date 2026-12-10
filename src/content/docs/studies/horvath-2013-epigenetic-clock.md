---
title: "Horvath 2013 and the epigenetic clocks"
titleZh: "Horvath 2013 与表观遗传时钟"
description: "How DNA-methylation age was built in 2013, how later clocks (PhenoAge, GrimAge, DunedinPACE) changed the target, what they predict, and why a single test can mislead."
entityType: "study"
domain: "quantified-self"
domains:
  - "quantified-self"
  - "cellular"
aliases:
  - "epigenetic clock"
  - "DNA methylation age"
  - "DNAm age"
  - "GrimAge"
  - "PhenoAge"
  - "DunedinPACE"
evidenceLevel: "B"
layer: "observe"
goals:
  - extend
maturity: "research"
regulatoryStatus: "Epigenetic clocks are research tools. This page does not cover any specific test's regulatory status."
pmid: "24138928"
doi: "10.1186/gb-2013-14-10-r115"
design: "Model development and validation on pooled public methylation datasets"
species: "Human (and chimpanzee tissues)"
sampleSize: "8,000 samples from 82 datasets (training)"
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/24138928/"
    title: "Horvath S (2013). DNA methylation age of human tissues and cell types. Genome Biol"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/23177740/"
    title: "Hannum G et al. (2013). Genome-wide methylation profiles reveal quantitative views of human aging rates. Mol Cell"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/29676998/"
    title: "Levine ME et al. (2018). An epigenetic biomarker of aging for lifespan and healthspan. Aging (Albany NY)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/30669119/"
    title: "Lu AT et al. (2019). DNA methylation GrimAge strongly predicts lifespan and healthspan. Aging (Albany NY)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/35029144/"
    title: "Belsky DW et al. (2022). DunedinPACE, a DNA methylation biomarker of the pace of aging. Elife"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/25633388/"
    title: "Marioni RE et al. (2015). DNA methylation age of blood predicts all-cause mortality in later life. Genome Biol"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/36277076/"
    title: "Higgins-Chen AT et al. (2022). A computational solution for bolstering reliability of epigenetic clocks: Implications for clinical trials and longitudinal tracking. Nat Aging"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/31767039/"
    title: "Bell CG et al. (2019). DNA methylation aging clocks: challenges and recommendations. Genome Biol"
    accessed: "2026-12-10"
    type: "primary"
sidebar:
  order: 25
---

An epigenetic clock estimates age from DNA methylation at selected sites. Horvath's 2013 paper made a single clock that works across many tissues; later clocks changed the target from chronological age to mortality risk and to the pace of ageing. This page summarises what they show and what they cannot yet show. It is not a recommendation to buy a test.

## At a glance

| Question | Short answer | Evidence |
| --- | --- | --- |
| What did Horvath 2013 build? | A multi-tissue age predictor using 353 CpG sites, trained on 8,000 samples from 82 datasets covering 51 tissues and cell types | B |
| Do clocks predict death? | Yes, in cohorts: a 5-year higher Δage was associated with a 21% higher mortality risk | B |
| Are they reliable? | Technical noise produced deviations up to 9 years between replicates for six clocks | B |
| Do they show an intervention works? | Not on their own; the authors call for longitudinal and diverse studies | — |

## Background

Hannum et al. (2013) built a quantitative model from more than 450,000 CpG markers in whole blood of 656 people aged 19 to 101, showing that the rate at which the methylome ages is affected by sex and genetic variants and reflected in the transcriptome ([Hannum 2013](https://pubmed.ncbi.nlm.nih.gov/23177740/)).

## Design

Horvath (2013) developed a multi-tissue predictor using 8,000 samples from 82 Illumina methylation array datasets, covering 51 healthy tissues and cell types, and tested it on 6,000 cancer samples from 32 datasets ([Horvath 2013](https://pubmed.ncbi.nlm.nih.gov/24138928/)).

## Results as published

- **Horvath 2013.** DNA methylation age was close to zero for embryonic and induced pluripotent stem cells, correlated with cell passage number, gave a highly heritable measure of age acceleration, and was applicable to chimpanzee tissues. All 20 cancer types examined showed significant age acceleration, averaging 36 years. The 353 CpG sites that form the clock were characterised by chromatin state and tissue variance. The author proposed that DNA methylation age measures the cumulative effect of an epigenetic maintenance system ([Horvath 2013](https://pubmed.ncbi.nlm.nih.gov/24138928/)).
- **Mortality.** In four longitudinal cohorts of older people, a 5-year higher Δage (methylation age minus chronological age) was associated with a 21% higher mortality risk adjusting for age and sex, and 16% after adjusting for childhood IQ, education, social class, hypertension, diabetes, cardiovascular disease and APOE e4 status. The heritability of Δage was 0.43 ([Marioni 2015](https://pubmed.ncbi.nlm.nih.gov/25633388/)).
- **PhenoAge (2018).** Built using composite clinical measures of phenotypic age, it outperformed previous measures for all-cause mortality, cancers, healthspan, physical functioning and Alzheimer's disease; higher epigenetic age relative to chronological age was associated with more pro-inflammatory and interferon pathway activation ([Levine 2018](https://pubmed.ncbi.nlm.nih.gov/29676998/)).
- **GrimAge (2019).** Built from seven DNAm surrogates of plasma proteins plus a smoking pack-year estimator. It predicted time-to-death (Cox P=2.0E-75), time-to-coronary heart disease (P=6.2E-24) and time-to-cancer (P=1.3E-12) better than existing clocks ([Lu 2019](https://pubmed.ncbi.nlm.nih.gov/30669119/)).
- **DunedinPACE (2022).** A blood biomarker of the pace of ageing with high test-retest reliability, associated with morbidity, disability and mortality, indicating faster ageing in young adults with childhood adversity. Effect sizes were similar to GrimAge and added incremental prediction beyond it ([Belsky 2022](https://pubmed.ncbi.nlm.nih.gov/35029144/)).

## Limitations

- **Reliability.** Technical noise produced deviations up to 9 years between replicates for six prominent clocks; principal-component versions brought most replicates within 1.5 years ([Higgins-Chen 2022](https://pubmed.ncbi.nlm.nih.gov/36277076/)).
- **Mechanism is unclear.** A review lists key challenges in understanding clock mechanisms and biomarker utility, and ethical issues in predicting an individual's ageing trajectory ([Bell 2019](https://pubmed.ncbi.nlm.nih.gov/31767039/)).
- **Association, not intervention.** The mortality results are from observational cohorts, and the clocks have not been shown to be reliable surrogates for outcomes of an intervention.
- **Different clocks, different questions.** Horvath estimates age; GrimAge estimates mortality-related risk; DunedinPACE estimates pace. Numbers are not interchangeable.

## Follow-ups

The CALERIE trial measured ageing biomarkers under calorie restriction (see the [CALERIE page](/trials/calerie/)). The wiki's [Quantified self section](/quantified-self/) covers other biomarkers.

## What it means for biohackers

- A single "biological age" number from a consumer test can move by years because of noise. Repeat testing and the test's reported reliability matter more than the headline.
- Do not treat a change in clock score as proof that an intervention worked or that your lifespan changed.
- Prefer clinical measures you can act on (blood pressure, glucose, lipids) alongside any clock.

## Evidence summary

| Claim | Grade | Basis |
| --- | --- | --- |
| Methylation clocks track chronological age across tissues | B | Horvath 2013; Hannum 2013 |
| Clock acceleration is associated with mortality | B | Marioni 2015; Lu 2019 |
| A clock change shows an intervention extends life | none found | — |

## Limits

No product comparisons, prices, protocols or dosing are given.

## See also

- [CALERIE](/trials/calerie/)
- [Rapamycin and the ITP](/studies/itp-rapamycin-2009/)
- [Studies library](/studies/)
- [Quantified self overview](/quantified-self/)
- [Evidence and safety](/overview/evidence-and-safety/)
- [Epigenetic clocks](/cellular/epigenetic-clocks/)
