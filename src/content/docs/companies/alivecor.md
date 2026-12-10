---
title: "AliveCor"
titleZh: "AliveCor"
description: "AliveCor makes the Kardia personal ECG devices, with 21 FDA 510(k) records since 2012. It is a case study in cleared single-lead ECG, accuracy limits, and a long dispute with Apple."
entityType: "company"
domain: "quantified-self"
domains:
  - "quantified-self"
evidenceLevel: "unrated"
maturity: "commercial"
lastReviewed: "2026-12-10"
status: "reviewed"
products:
  - "KardiaMobile (single-lead ECG)"
  - "KardiaMobile 6L (six-lead ECG)"
  - "KardiaMobile Card"
  - "Kardia 12L System"
  - "KardiaAI algorithms"
irUrl: "https://www.alivecor.com"
sources:
  - url: "https://api.fda.gov/device/510k.json?search=applicant:%22AliveCor%22&limit=30"
    title: "openFDA device 510(k) database, applicant AliveCor: 21 records, 2012-2026 (queried 10 Dec 2026)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfPMN/pmn.cfm?ID=K140933"
    title: "FDA 510(k) K140933: AliveCor Heart Monitor (decision 15 Aug 2014, product code DXH)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/36858690/"
    title: "Mannhart D et al. (2023). Clinical validation of 5 direct-to-consumer wearable smart devices to detect atrial fibrillation: BASEL Wearable Study. JACC Clin Electrophysiol 9:232-242"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/31501201/"
    title: "Himmelreich JCL et al. (2019). Diagnostic accuracy of a smartphone-operated, single-lead ECG device for detection of rhythm and conduction abnormalities in primary care. Ann Fam Med 2019"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/38971645/"
    title: "Turnbull S et al. (2024). Accuracy of a single-lead ECG device for diagnosis of cardiac arrhythmias compared against cardiac electrophysiology study. Heart Lung Circ 33:1465-1474"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/35160117/"
    title: "Lenska-Mieciek M et al. (2022). Mobile single-lead ECG technology for atrial fibrillation detection in acute ischemic stroke patients. J Clin Med 11:665"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/32766703/"
    title: "Karregat EPM et al. (2021). Evaluation of general practitioners' single-lead electrocardiogram interpretation skills: a case-vignette study. Fam Pract 38:70-75"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://law.justia.com/cases/federal/appellate-courts/ca9/24-1392/24-1392-2026-01-08.html"
    title: "AliveCor, Inc. v. Apple Inc., No. 24-1392 (9th Cir., 8 Jan 2026)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://9to5mac.com/2025/03/07/apple-alivecor-itc-case-patents/"
    title: "9to5Mac (7 Mar 2025). Apple prevails in AliveCor patent case over Apple Watch"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfPMN/denovo.cfm?ID=DEN180044"
    title: "FDA De Novo DEN180044: Apple ECG app (comparator for consumer ECG authorization)"
    accessed: "2026-12-10"
    type: "primary"
sidebar:
  order: 12
---

AliveCor makes the Kardia family of personal electrocardiogram (ECG) recorders: a pocket pad or card, and a watch band, that capture a 30-second rhythm strip and send it to an app. It is one of the longest FDA clearance records among consumer cardiac devices.

## FDA clearance history

The openFDA database lists 21 AliveCor 510(k) decisions, all "substantially equivalent". Milestones below; the full list is in the cited query.

| Decision date | Record | Device (as named by FDA) |
| --- | --- | --- |
| 19 Nov 2012 | K122356 | AliveCor Heart Monitor for iPhone |
| 6 Sep 2013 | K130409 | AliveCor Heart Monitor |
| 6 Feb 2014 | K130921 | AliveCor Heart Monitor OTC |
| 15 Aug 2014 | K140933 | AliveCor Heart Monitor (product code DXH) |
| 3 Dec 2014 and 27 Jan 2015 | K142672, K142743 | AliveCor Heart Monitor |
| 16 Nov 2017 | K171816 | Kardia Band System |
| 11 Mar 2019 | K181823 | KardiaAI |
| 12 Apr 2019 | K182396 | KardiaMobile, KardiaStation |
| 30 Jun 2021 | K210753 | KardiaMobile 6L |
| 30 Nov 2021 | K211668 | KardiaMobile Card |
| 25 May 2022 | K220350 | KardiaMobile 6L |
| 7 Jun 2024 | K231010, K232035 | Corvair, Impala |
| 9 Jan 2026 | K252589 | Corvair Monza |
| 16 and 18 Nov 2026 | K262139, K262940 | Kardia 1L (AC-037), Kardia 12L System |

A 510(k) clears a device as substantially equivalent to an earlier one. It does not mean the device finds every arrhythmia. For the consumer-watch comparator see Apple's De Novo DEN180044 and [wearable ECG and AFib](/quantified-self/wearable-ecg-afib/).

## Validation evidence

| Study | Setting | Finding |
| --- | --- | --- |
| Himmelreich 2019 | 214 primary-care patients against simultaneous 12-lead ECG | For AF or flutter, cardiologist-read tracings: sensitivity and specificity 100% and 100%. The built-in algorithm: 87.0% and 97.9% |
| Mannhart 2023 (BASEL) | 201 cardiology patients, five consumer devices, against physician-read 12-lead ECG | KardiaMobile AF sensitivity 79%, specificity 69%, with 26% inconclusive tracings (the highest of the five). Manual review resolved the rhythm in 99% of single-lead tracings |
| Turnbull 2024 | 49 patients in an electrophysiology study, 502 recordings | Accuracy 91% for AF, 89% for supraventricular tachycardia, 91% for ventricular tachycardia (reviewers' interpretation of the strip) |
| Lenska-Mieciek 2022 | Acute ischemic stroke patients, three days of on-demand use | Sensitivity 100% and specificity 98.3% for AF in the selected patients who could use it; recruitment rate 26.3% |
| Karregat 2021 | 457 Dutch GPs reading 1,613 single-lead tracings (case vignettes) against a cardiologist panel | AF or flutter sensitivity 92.5%, specificity 89.8%, but positive predictive value only 45.7% at 13% prevalence. Showing the algorithm result did not improve GP accuracy |

The spread between 100% and 79% sensitivity is the central lesson. Accuracy depends on who reads the strip (a cardiologist or the algorithm), the population (primary care or a cardiology clinic with 31% AF prevalence), and how many tracings are inconclusive. See [consumer wearables](/quantified-self/consumer-wearables/).

## Controversies

- **Litigation with Apple.** The two companies have litigated for years. On 8 Jan 2026 the Ninth Circuit decided AliveCor v. Apple (No. 24-1392), affirming Apple's win on AliveCor's antitrust claims, and trade press reported an earlier Apple win on patents in March 2025. This page takes no position on the merits; read the opinion.
- **Screening healthy people.** A cleared recorder is validated for rhythm capture, not for population screening. False positives and inconclusive tracings create follow-up burden; see [wearable ECG and AFib](/quantified-self/wearable-ecg-afib/).
- **Health data.** ECG traces are sensitive health data; see [wearable health-data privacy](/quantified-self/wearable-health-data-privacy/).

## Open questions

- Does consumer AF detection reduce stroke, or only add diagnoses?
- How will clearance of newer 6-lead and 12-lead products change use outside clinics?

## Limits

No prices, purchase advice or personal-use protocols are given. This is not medical advice. Clearance records are quoted from the FDA database as returned on 10 Dec 2026.
