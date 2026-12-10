---
title: "Personalized nutrition and glycemic response"
titleZh: "个性化营养与血糖反应"
description: "The idea that your gut microbiome shapes how you respond to the same meal, the landmark glycemic-prediction studies, and how well the approach replicates."
entityType: "topic"
domain: "microbiome"
domains:
  - "microbiome"
aliases:
  - "Personalized nutrition"
  - "Glycemic response"
  - "Postprandial glucose"
evidenceLevel: "B"
layer: "intervene"
goals:
  - restore
  - enhance
maturity: "early-clinical"
regulatoryStatus: "Personalized-nutrition apps and continuous glucose monitors are sold as wellness or, for CGMs, medical devices; microbiome-based diet algorithms are not approved disease treatments."
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/26590418/"
    title: "Zeevi D et al. (2015). Personalized nutrition by prediction of glycemic responses. Cell 163(5):1079-94. doi:10.1016/j.cell.2015.11.001"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/30735238/"
    title: "Mendes-Soares H et al. (2019). Assessment of a personalized approach to predicting postprandial glycemic responses to food among individuals without diabetes. JAMA Netw Open 2(2):e188102. doi:10.1001/jamanetworkopen.2018.8102"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/31095300/"
    title: "Mendes-Soares H et al. (2019). Model of personalized postprandial glycemic response to food developed for an Israeli cohort predicts responses in Midwestern American individuals. Am J Clin Nutr 110(1):63-75. doi:10.1093/ajcn/nqz028"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/35418674/"
    title: "Gacesa R et al. (2022). Environmental factors shaping the gut microbiome in a Dutch population. Nature 604:732-9. doi:10.1038/s41586-022-04567-7"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/34256014/"
    title: "Wastyk HC et al. (2021). Gut-microbiota-targeted diets modulate human immune status. Cell 184(16):4137-53. doi:10.1016/j.cell.2021.06.019"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/29634682/"
    title: "Gilbert JA et al. (2018). Current understanding of the human microbiome. Nat Med 24:392-400. doi:10.1038/nm.4517"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/32528151/"
    title: "Berry SE et al. (2020). Human postprandial responses to food and potential for precision nutrition. Nat Med 26:964-973"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/28591632/"
    title: "Korem T et al. (2017). Bread affects clinical parameters and induces gut microbiome-associated personal glycemic responses. Cell Metab 25:1243-1253"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/34301736/"
    title: "Ben-Yacov O et al. (2021). Personalized postprandial glucose response-targeting diet versus Mediterranean diet for glycemic control in prediabetes. Diabetes Care 44:1980-1991"
    accessed: "2026-12-10"
    type: "primary"
sidebar:
  order: 8
---

Personalized nutrition is the idea that the "best" diet differs from person to person, and that the gut microbiome helps explain why two people eating the same food can have different blood-sugar responses. This page covers the landmark studies and how well they replicate. It gives no diet or product advice.

## At a glance

| Question | Short answer | Evidence |
| --- | --- | --- |
| Core claim | People vary a lot in blood-sugar response to the same meal. | B |
| Does the microbiome help predict this? | It is one of many inputs to prediction algorithms. | B |
| Did it replicate? | Partly — a US study reproduced the main finding; a full algorithm transfer was weaker. | B |
| Is it a proven way to prevent disease? | Not yet; long-term outcome trials are limited. | — |

## The landmark study

Zeevi et al. (2015) continuously monitored blood glucose in 800 people eating standardized and real meals, and found large person-to-person differences in post-meal glucose to the *same* food. They built a machine-learning model using diet, clinical data, physical activity and gut microbiome features that predicted individual responses better than counting carbohydrates, and showed in a small follow-up that personalized "good" vs "bad" diets changed glucose responses. This launched the microbiome-based personalized-nutrition field.

## Replication

- Mendes-Soares et al. (2019, JAMA Netw Open) studied a US cohort without diabetes and confirmed the core observation: large interpersonal variation in glycemic response, with a personalized model outperforming simple carbohydrate counting.
- Mendes-Soares et al. (2019, AJCN) tested whether the *Israeli* algorithm transferred directly to Midwestern Americans; it predicted reasonably but less well than a locally trained model, showing algorithms may not port across populations.
- Gacesa et al. (2022) is a reminder that measured factors explain only a minority of microbiome variation, limiting how much any single readout can personalize.

## Large cohorts and randomized trials

- **PREDICT 1 (Berry et al., 2020, *Nature Medicine*).** In 1,002 twins and unrelated adults in the UK, identical meals produced very different responses: population coefficients of variation were 103% for blood triglyceride, 68% for glucose and 59% for insulin. The gut microbiome explained a larger share of variance in post-meal blood fat (7.1%) than meal macronutrients did (3.6%), but for glucose the macronutrients mattered more (15.4% versus 6.0%); genetic variants had a modest effect. The findings were validated in a US cohort. Several authors are consultants to or employees of Zoe Global Ltd, which sells personalized nutrition products.
- **Bread crossover trial (Korem et al., 2017, *Cell Metabolism*).** In a randomized crossover trial of two one-week diets, sourdough whole-grain bread versus industrial white bread, there was no significant average difference in clinical measures, but each person's glycemic response varied, and which bread gave the lower response could be predicted from the baseline microbiome. The microbiome itself stayed largely person-specific and resilient.
- **Randomized diet trial in prediabetes (Ben-Yacov et al., 2021, *Diabetes Care*).** In 225 randomized adults with prediabetes, a diet tailored to predicted post-meal glucose responses reduced daily time above 140 mg/dL by 1.3 hours versus 0.3 hours with a Mediterranean diet over six months, and lowered HbA1c slightly more (-0.16% versus -0.08%). The differences persisted at 12 months. Effects were modest and in a prediabetes group, with glucose control, not diabetes prevention, as the outcome.

## Diet-intervention evidence

Wastyk et al. (2021) ran a randomized diet trial (high-fiber vs high-fermented-food) and found a fermented-food diet increased microbiome diversity and reduced inflammatory markers, while high-fiber effects depended on each person's starting microbiome — direct evidence that diet responses are personalized, though this was a short mechanistic study, not an outcome trial.

## Key studies

| Study | Design | Finding | Limits |
| --- | --- | --- | --- |
| Zeevi 2015 | 800 adults with continuous glucose monitoring; small diet follow-up | Large person-to-person glucose differences; model with microbiome features predicted them | Israeli cohort; follow-up small |
| Korem 2017 | Randomized crossover, two one-week bread diets | No average difference; personal responses predicted by baseline microbiome | Short, small |
| Mendes-Soares 2019 (two papers) | US cohorts | Variation replicated; Israeli model transferred less well than a local model | Surrogate outcome |
| Berry 2020 | PREDICT 1, 1,002 UK adults | Large variability; microbiome mattered more for blood fat than glucose | Company ties |
| Wastyk 2021 | Randomized, 17-week study, 18 adults per arm, fiber versus fermented-food diets | Fermented foods raised diversity and lowered inflammation markers | Small, mechanistic |
| Ben-Yacov 2021 | Randomized, 225 adults with prediabetes, 6 months | Personalized diet lowered time above 140 mg/dL and HbA1c more than Mediterranean diet | Modest effect, surrogate outcomes |

## Controversies and open questions

- **Commercial hype.** Apps sell microbiome- or CGM-based "personalized" diets whose long-term health benefits are not established.
- **CGMs in non-diabetics.** Continuous glucose monitors drive much of this field; their value for healthy people's long-term outcomes is unproven.
- **Reproducibility and portability.** Models may not transfer between populations or labs.
- **Outcomes vs. surrogates.** Most studies measure short-term glucose, not hard endpoints like diabetes or cardiovascular events.

## Evidence summary

| Claim | Grade | Basis |
| --- | --- | --- |
| People vary widely in glycemic response to the same meal | B | Zeevi 2015; Mendes-Soares 2019 |
| Microbiome features help predict individual responses | B | Zeevi 2015; Korem 2017; Berry 2020 (more for blood fat than glucose) |
| A personalized diet improves glucose control in prediabetes more than a Mediterranean diet | A, modest surrogate effect | Ben-Yacov 2021 |
| Diet effects on the microbiome are personalized | B | Wastyk 2021 |
| Personalized-nutrition apps prevent disease long-term | Unproven | — |

Grades follow this wiki's [evidence scale](/overview/evidence-and-safety/).

## Limits

This page gives no diet, app or device recommendation.

## See also

- [Microbiome overview](/microbiome/)
- [Consumer microbiome tests](/microbiome/microbiome-testing/)
- [Artificial sweeteners and the microbiome](/microbiome/artificial-sweeteners/)
- [Prebiotics, fiber and short-chain fatty acids](/microbiome/prebiotics-fiber/)
- [Evidence and safety](/overview/evidence-and-safety/)
- [Personalised glucose responses and CGM in people without diabetes](/studies/personalized-glycemic-responses/)
