---
title: "RNA therapeutics"
titleZh: "RNA 治疗"
description: "Antisense oligonucleotides and RNAi medicines that change RNA handling without cutting DNA: nusinersen, patisiran, and how they differ from CRISPR."
entityType: "topic"
domain: "genetic"
domains:
  - "genetic"
aliases:
  - "antisense oligonucleotide"
  - "ASO"
  - "RNAi"
  - "siRNA"
  - "nusinersen"
  - "patisiran"
  - "Spinraza"
  - "Onpattro"
evidenceLevel: "A"
layer: "intervene"
goals:
  - restore
maturity: "commercial"
regulatoryStatus: "Multiple approved ASO/RNAi products (e.g. nusinersen/Spinraza; patisiran/Onpattro). They are regulated drugs/biologics, not DIY reagents."
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/29091570/"
    title: "Finkel RS et al. (2017). Nusinersen versus Sham Control in Infantile-Onset SMA. N Engl J Med 377(18):1723-1732"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.ema.europa.eu/en/medicines/human/EPAR/spinraza"
    title: "EMA EPAR: Spinraza (nusinersen)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/29972753/"
    title: "Adams D et al. (2018). Patisiran, an RNAi Therapeutic, for Hereditary ATTR. N Engl J Med 379(1):11-21"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.ema.europa.eu/en/medicines/human/EPAR/onpattro"
    title: "EMA EPAR: Onpattro (patisiran)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/33212063/"
    title: "Adams D et al. (2021). Long-term safety and efficacy of patisiran… Lancet Neurol 20(1):49-59"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/34215024/"
    title: "Gillmore JD et al. (2021). CRISPR-Cas9 In Vivo Gene Editing for TTR… (contrast modality)"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://clinicaltrials.gov/api/v2/studies?query.term=antisense%20oligonucleotide&countTotal=true&pageSize=1"
    title: "ClinicalTrials.gov API totalCount antisense oligonucleotide (10 Dec 2026)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.fda.gov/vaccines-blood-biologics/cellular-gene-therapy-products/information-about-self-administration-gene-therapy"
    title: "FDA self-administration gene therapy page (contrast: approved RNA drugs ≠ DIY kits)"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/32187462/"
    title: "Ray KK et al. (2020). Two Phase 3 Trials of Inclisiran (ORION-10/11). N Engl J Med 382(16):1507-1519"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.ema.europa.eu/en/medicines/human/EPAR/leqvio"
    title: "EMA EPAR: Leqvio (inclisiran)"
    accessed: "2026-12-10"
    type: "primary"
sidebar:
  order: 19
---
RNA therapeutics change how cells handle messenger RNA—via antisense oligonucleotides (ASOs) or RNA interference (RNAi)—usually **without permanently cutting genomic DNA**. They are among the most successful nucleic-acid medicines and a useful contrast to one-time CRISPR editors. No dosing instructions here.

## At a glance

| Question | Short answer | Evidence |
| --- | --- | --- |
| Nusinersen (Spinraza) | Infantile-onset SMA: motor-milestone response 51% (37/73) vs 0% sham; better event-free survival (HR 0.53). | Finkel 2017; EMA EPAR |
| Patisiran (Onpattro) | hATTR: 18-mo mNIS+7 LS-mean change −6.0 vs +28.0 placebo (diff −34.0; P&lt;0.001). | Adams 2018; EMA EPAR |
| Inclisiran (Leqvio) | ORION-10/11: day-510 LDL-C ↓52.3% / 49.9% vs placebo. | Ray 2020; EMA EPAR |
| vs CRISPR | Effects usually reverse when dosing stops; no intentional DNA DSB. | Mechanism |
| Trial volume | **224** ClinicalTrials.gov studies for “antisense oligonucleotide” on 10 Dec 2026. | API |

## What they are

ASOs bind transcripts to modulate splicing or promote degradation. siRNA (RNAi) uses the RISC complex to cleave complementary mRNA. Delivery chemistries matter: lipid nanoparticles (patisiran) and GalNAc conjugates (inclisiran) enabled liver targeting. Unlike [Casgevy](/genetic/casgevy/) or [in-vivo CRISPR](/genetic/in-vivo-editing/), approved RNA drugs are typically chronic or intermittently redosed regimens under drug labels—not one-time genomic edits.

## Key trials table

| Product / trial | Design snapshot | Primary efficacy signal | Source |
| --- | --- | --- | --- |
| Nusinersen ENDEAR | Infantile-onset SMA vs sham | Final motor-milestone response **37/73 (51%)** vs **0/37**; death/permanent ventilation HR **0.53** (P=0.005); death HR **0.37** (P=0.004) | Finkel *NEJM* 2017 |
| Patisiran APOLLO | hATTR polyneuropathy; n=225 (148/77) | 18-mo mNIS+7 LS-mean **−6.0** vs **+28.0** (diff **−34.0**; P&lt;0.001); Norfolk QOL-DN diff **−21.1** (P&lt;0.001) | Adams *NEJM* 2018 |
| Patisiran global OLE | Ongoing open-label extension; 12-mo interim | APOLLO-patisiran mNIS+7 mean change from parent baseline **−4.0** (95% CI −7.7 to −0.3); infusion reactions common; deaths higher in prior-placebo subgroup with higher burden | Adams *Lancet Neurol* 2021 |
| Inclisiran ORION-10 / 11 | Elevated LDL-C on max statin; n=1561 / 1617 | Day 510 LDL-C ↓ **52.3%** (95% CI 48.8–55.7) / **49.9%** (46.6–53.1) vs placebo | Ray *NEJM* 2020 |

EMA EPARs for Spinraza, Onpattro and Leqvio document European marketing authorisations for these modalities (opened 10 Dec 2026).


Adams et al. (*Lancet Neurol* 2021; PMID 33212063) reported a **12-month** interim of the global open-label extension: among patients continuing patisiran from APOLLO, mean mNIS+7 change from parent-study baseline was **−4.0** (95% CI −7.7 to −0.3); the former placebo arm also showed improvement after crossing to active drug in the OLE. **204/211 (97%)** reported AEs; **82 (39%)** serious AEs; **23 (11%)** deaths—with higher death frequency in the prior-placebo group that entered with greater disease burden. Mild/moderate infusion-related reactions were the most common treatment-related AE. The authors framed the interim as maintaining efficacy with an acceptable safety profile pending longer follow-up—not a DIY RNAi recipe.

## Modality comparison (high level)

| Modality | Typical action | Redosing | Genome change? |
| --- | --- | --- | --- |
| ASO (e.g. nusinersen) | Bind RNA → splicing or knockdown | Chronic | No |
| GalNAc siRNA (e.g. inclisiran, patisiran class) | RISC-mediated mRNA cleavage | Periodic | No |
| AAV gene replacement | Deliver expression cassette | Often once (immunity limits) | Usually episomal payload |
| In-vivo CRISPR / base editors | Edit DNA sequence | Often once | Yes |

Approved oligos are **not** genome editors. Marketing that blurs those rows is a common DIY/consumer confusion—see [DIY gene therapy](/genetic/diy-gene-therapy/).

## Industry picture

Alnylam (RNAi), Ionis (ASO), and partners such as Novartis (inclisiran) dominate franchises. Pipelines increasingly compete with in-vivo gene editors aimed at the same proteins (e.g. TTR, PCSK9)—see [in-vivo editing](/genetic/in-vivo-editing/) and [Verve / Lilly](/companies/verve-therapeutics/). This page lists no prices.

## Controversies and risks

- Injection-site and infusion-related reactions (inclisiran site AEs more frequent than placebo in ORION).
- Lifelong or multi-year redosing versus one-time editor trade-offs (efficacy durability vs irreversibility).
- DIY “gene therapy” marketing falsely conflated with approved oligos—FDA prohibits self-administration gene-therapy kits.

## Evidence summary

| Claim | Grade | Basis |
| --- | --- | --- |
| Nusinersen improves motor milestones and survival vs sham in infantile SMA | A | Finkel 2017 |
| Patisiran improves neuropathy scores vs placebo in hATTR | A | Adams 2018 |
| Patisiran OLE interim sustains mNIS+7 improvement at 12 months | A | Adams 2021 |
| Inclisiran lowers LDL-C ~50% vs placebo at day 510 | A | Ray 2020 |
| Approved RNA drugs equal genome editors | False | Mechanism / labels |

## Open questions

- Will GalNAc RNAi dosing frequency keep improving enough to blunt the “one-and-done” CRISPR value proposition for liver targets?
- How should labels communicate pregnancy/breastfeeding data gaps for chronically dosed oligos?
- When do real-world adherence failures erase Phase 3 LDL or neuropathy gains?


## Limits

This page does not give doses, titration schedules, injection or implantation technique, preparation steps, or places to purchase a product.

## See also

- [Alnylam](/companies/alnylam/)
- [Ionis](/companies/ionis/)
- [Novartis (Leqvio)](/companies/novartis-leqvio/)
- [In-vivo gene editing](/genetic/in-vivo-editing/)
- [AAV gene therapy](/genetic/aav-gene-therapy/)
- [Base and prime editing](/genetic/base-and-prime-editing/)
- [Medical disclaimer](/disclaimer/)
