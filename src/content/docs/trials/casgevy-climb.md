---
title: "Exa-cel (Casgevy) and the CLIMB trials"
titleZh: "exa-cel（Casgevy）与 CLIMB 试验"
description: "The CRISPR-edited stem-cell therapy exa-cel: the BCL11A science behind it, CLIMB SCD-121 and THAL-111 results as published, regulatory approvals, and what remains uncertain."
entityType: "trial"
domain: "genetic"
domains:
  - "genetic"
  - "cellular"
aliases:
  - "Casgevy"
  - "exagamglogene autotemcel"
  - "CTX001"
  - "exa-cel"
  - "CLIMB-121"
  - "CLIMB-111"
evidenceLevel: "B"
layer: "intervene"
goals:
  - restore
maturity: "clinical-partial"
regulatoryStatus: "FDA-approved (Casgevy) for sickle cell disease and transfusion-dependent β-thalassemia in patients 12 years and older; authorised by the UK MHRA on 16 November 2023."
nctId: "NCT03745287"
phase: "Phase 2/3 (registry); phase 1/2/3 (official title)"
trialStatus: "Completed (registry, read 2026-12-10)"
sponsor: "Vertex Pharmaceuticals Incorporated"
interventions:
  - "exagamglogene autotemcel (exa-cel), autologous CRISPR-Cas9-edited CD34+ cells"
conditions:
  - "Sickle cell disease"
  - "Transfusion-dependent β-thalassemia"
enrollment: "63 actual (SCD-121); 59 actual (THAL-111)"
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/24115442/"
    title: "Bauer DE et al. (2013). An erythroid enhancer of BCL11A subject to genetic variation determines fetal hemoglobin level. Science"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/26375006/"
    title: "Canver MC et al. (2015). BCL11A enhancer dissection by Cas9-mediated in situ saturating mutagenesis. Nature"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/30911135/"
    title: "Wu Y et al. (2019). Highly efficient therapeutic gene editing of human hematopoietic stem cells. Nat Med"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/33283989/"
    title: "Frangoul H et al. (2021). CRISPR-Cas9 Gene Editing for Sickle Cell Disease and β-Thalassemia. N Engl J Med"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/38661449/"
    title: "Frangoul H et al. (2024). Exagamglogene Autotemcel for Severe Sickle Cell Disease. N Engl J Med"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/38657265/"
    title: "Locatelli F et al. (2024). Exagamglogene Autotemcel for Transfusion-Dependent β-Thalassemia. N Engl J Med"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://clinicaltrials.gov/study/NCT03745287"
    title: "ClinicalTrials.gov NCT03745287: CLIMB SCD-121, CTX001 in severe sickle cell disease"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://clinicaltrials.gov/study/NCT03655678"
    title: "ClinicalTrials.gov NCT03655678: CLIMB THAL-111, CTX001 in transfusion-dependent β-thalassemia"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://clinicaltrials.gov/study/NCT05356195"
    title: "ClinicalTrials.gov NCT05356195: CTX001 in children with transfusion-dependent β-thalassemia"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.fda.gov/vaccines-blood-biologics/casgevy"
    title: "FDA: CASGEVY approval history and indication"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.fda.gov/news-events/press-announcements/fda-approves-first-gene-therapies-treat-patients-sickle-cell-disease"
    title: "FDA press announcement: first gene therapies for sickle cell disease (8 December 2023)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.gov.uk/government/news/mhra-authorises-world-first-gene-therapy-that-aims-to-cure-sickle-cell-disease-and-transfusion-dependent-thalassemia"
    title: "MHRA: authorisation of the first CRISPR gene therapy (16 November 2023)"
    accessed: "2026-12-10"
    type: "primary"
sidebar:
  order: 20
---

Exagamglogene autotemcel (exa-cel, brand name Casgevy) is the first approved medicine based on CRISPR genome editing. Cells are taken from the patient, edited in the laboratory and returned after the patient's own bone marrow has been cleared. This page covers the science, the CLIMB trials as published and registered, and the approvals. It is a summary of a hospital-only treatment, not guidance.

## At a glance

| Question | Short answer | Evidence |
| --- | --- | --- |
| What is edited? | An erythroid-specific enhancer of BCL11A in the patient's own CD34+ blood stem cells, raising fetal haemoglobin | A/B (single-arm trials) |
| Sickle cell disease result | 29 of 30 evaluable patients (97%) free from vaso-occlusive crises for at least 12 consecutive months | B |
| Thalassaemia result | 32 of 35 evaluable patients (91%) reached transfusion independence | B |
| Approved? | FDA: sickle cell disease and transfusion-dependent β-thalassemia, 12 years and older; UK MHRA authorised 16 November 2023 | Regulator |
| Main caveat | Requires myeloablative conditioning; follow-up is short for a permanent edit | — |

## Background

- **Why BCL11A.** Bauer et al. (2013) showed that common variation in an erythroid enhancer of BCL11A is associated with fetal haemoglobin (HbF) level and is required in erythroid but not B-lymphoid cells, so the enhancer is an attractive target for β-hemoglobinopathies ([Bauer 2013](https://pubmed.ncbi.nlm.nih.gov/24115442/)).
- **Enhancer map.** Canver et al. (2015) used CRISPR-Cas9 saturating mutagenesis to map the human and mouse enhancers and validated the enhancer as a target for HbF re-induction ([Canver 2015](https://pubmed.ncbi.nlm.nih.gov/26375006/)).
- **Editing patient stem cells.** Wu et al. (2019) showed that cleavage within a GATA1 binding site at the +58 enhancer reduced BCL11A expression and induced γ-globin; edited sickle cell HSC progeny expressed therapeutic levels of HbF and resisted sickling, and β-thalassemia cells showed restored globin chain balance ([Wu 2019](https://pubmed.ncbi.nlm.nih.gov/30911135/)).
- **First two patients (2021).** After editing healthy-donor CD34+ cells (about 80% of alleles modified with no evidence of off-target editing), one patient with transfusion-dependent β-thalassemia and one with sickle cell disease received autologous edited cells; over a year later both had high allelic editing, higher HbF, transfusion independence and, for the sickle cell patient, no vaso-occlusive episodes ([Frangoul 2021](https://pubmed.ncbi.nlm.nih.gov/33283989/)).

## Design

The CLIMB trials are single-arm studies of one infusion of autologous CRISPR-Cas9-modified CD34+ cells after myeloablation. Registry records (read 10 December 2026): CLIMB SCD-121, NCT03745287, sponsor Vertex Pharmaceuticals, start 27 November 2018, status completed, 63 enrolled, results posted; primary outcome the percentage with no severe vaso-occlusive crisis for at least 12 consecutive months, plus engraftment. CLIMB THAL-111, NCT03655678, started 14 September 2018, status completed, 59 enrolled, primary outcome transfusion independence for at least 12 consecutive months (TI12). A paediatric thalassaemia study, NCT05356195, is active not recruiting with 16 enrolled and primary completion estimated for November 2027.

## Results as published

- **CLIMB SCD-121.** 44 patients received exa-cel with a median follow-up of 19.3 months (range 0.8 to 48.1). Neutrophils and platelets engrafted in every patient. Of the 30 evaluable patients, 29 (97%; 95% CI 83 to 100) were free from vaso-occlusive crises for at least 12 consecutive months, and all 30 (100%; 95% CI 88 to 100) were free from hospitalisation for such crises. Safety was generally consistent with myeloablative busulfan conditioning and autologous transplant. No cancers occurred ([Frangoul 2024](https://pubmed.ncbi.nlm.nih.gov/38661449/)).
- **CLIMB THAL-111.** 52 patients received exa-cel (median follow-up 20.4 months, range 2.1 to 48.1). Among 35 evaluable patients, 32 (91%; 95% CI 77 to 98) reached transfusion independence. During independence, mean total haemoglobin was 13.1 g/dL and mean HbF 11.9 g/dL, with pancellular distribution (at least 94% of red cells). Safety was generally consistent with conditioning and transplant; no deaths or cancers occurred ([Locatelli 2024](https://pubmed.ncbi.nlm.nih.gov/38657265/)).

## Regulatory status

- **UK.** The MHRA authorised Casgevy for sickle cell disease and transfusion-dependent β-thalassemia in patients aged 12 and over on 16 November 2023 ([MHRA](https://www.gov.uk/government/news/mhra-authorises-world-first-gene-therapy-that-aims-to-cure-sickle-cell-disease-and-transfusion-dependent-thalassemia)).
- **US.** On 8 December 2023 the FDA approved Casgevy for sickle cell disease in patients 12 and older with recurrent vaso-occlusive crises, the first approved therapy using CRISPR/Cas9 ([FDA announcement](https://www.fda.gov/news-events/press-announcements/fda-approves-first-gene-therapies-treat-patients-sickle-cell-disease)). The FDA product page lists the indication as sickle cell disease and transfusion-dependent β-thalassemia in patients 12 and older, with approval letters from December 2023, January 2024 and 2026 ([FDA CASGEVY](https://www.fda.gov/vaccines-blood-biologics/casgevy)).

## Limitations

- **Single-arm trials,** with efficacy judged against a null response rate of 50% rather than a concurrent control.
- **Partial follow-up.** Efficacy was reported for 30 of 44 (SCD) and 35 of 52 (TDT) patients with sufficient follow-up; the thalassaemia paper is a prespecified interim analysis. Durability beyond the follow-up is unknown.
- **Conditioning toxicity.** Myeloablative busulfan conditioning carries its own risks; the authors describe the safety profile as generally consistent with it.
- **Follow-up.** A permanent edit needs long-term surveillance for off-target and cancer events.
- **Access.** The therapy is delivered only in specialist transplant centres; this page does not cover cost or availability.

## What it means for biohackers

- This is a regulated, hospital-delivered gene therapy for two severe blood diseases. It is not a template for self-experimentation.
- It demonstrates that editing a regulatory element (not a gene's coding sequence) can reactivate a protective gene; the same logic may apply to other targets but each needs its own trials.
- Be cautious with clinics claiming "CRISPR therapies" outside registered trials.

## Evidence summary

| Claim | Grade | Basis |
| --- | --- | --- |
| Exa-cel eliminated vaso-occlusive crises in 97% of evaluable SCD patients | B | CLIMB SCD-121, single arm |
| Exa-cel led to transfusion independence in 91% of evaluable TDT patients | B | CLIMB THAL-111, single arm |
| Long-term safety of the edit | none found | Follow-up still short |

## Limits

No dosing, conditioning regimen details, procedures or product sourcing are given.

## See also

- [Jinek 2012 and CRISPR](/studies/jinek-2012-crispr/)
- [NTLA-2001 for ATTR amyloidosis](/trials/ntla-2001-attr/)
- [Clinical trials library](/trials/)
- [Genetic overview](/genetic/)
- [Evidence and safety](/overview/evidence-and-safety/)
