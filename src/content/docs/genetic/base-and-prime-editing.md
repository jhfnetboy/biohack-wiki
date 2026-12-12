---
title: "Base and prime editing"
titleZh: "碱基编辑与先导编辑"
description: "How base editors and prime editors rewrite DNA without relying on double-strand breaks, what the founding papers showed, and where clinical programmes stood as of late 2026."
entityType: "topic"
domain: "genetic"
domains:
  - "genetic"
aliases:
  - "base editing"
  - "prime editing"
  - "ABE"
  - "CBE"
  - "pegRNA"
evidenceLevel: "A"
layer: "intervene"
goals:
  - restore
maturity: "early-clinical"
regulatoryStatus: "No FDA-approved base- or prime-editing product was found as of 10 Dec 2026. Human use requires IND-regulated trials. Prime Medicine PM359 reported early clinical data in CGD."
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/27096365/"
    title: "Komor AC et al. (2016). Programmable editing of a target base… Nature 533(7603):420-4"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/29160308/"
    title: "Gaudelli NM et al. (2017). Programmable base editing of A•T to G•C… Nature 551(7681):464-471"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/31634902/"
    title: "Anzalone AV et al. (2019). Search-and-replace genome editing without double-strand breaks or donor DNA. Nature 576(7785):149-157"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/41358590/"
    title: "Gori JL et al. (2026). Prime Editing for p47phox-Deficient Chronic Granulomatous Disease. N Engl J Med 394(12):1195-1203"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/40373211/"
    title: "Musunuru K et al. (2025). Patient-Specific In Vivo Gene Editing to Treat a Rare Genetic Disease. N Engl J Med 392(22):2235-2243"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://finance.yahoo.com/news/lilly-acquire-verve-therapeutics-advance-104500731.html"
    title: "Eli Lilly / Verve (17 Jun 2025). Lilly to acquire Verve Therapeutics (company PR via Yahoo Finance); ~$1.0B plus CVR"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://clinicaltrials.gov/api/v2/studies?query.term=base%20editing&countTotal=true&pageSize=1"
    title: "ClinicalTrials.gov API v2 totalCount for base editing (10 Dec 2026)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://clinicaltrials.gov/api/v2/studies?query.term=prime%20editing&countTotal=true&pageSize=1"
    title: "ClinicalTrials.gov API v2 totalCount for prime editing (10 Dec 2026)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.fda.gov/vaccines-blood-biologics/cellular-gene-therapy-products/information-about-self-administration-gene-therapy"
    title: "FDA. Information About Self-Administration of Gene Therapy"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/29813047/"
    title: "Koblan LW et al. (2018). Improving cytidine and adenine base editors… Nat Biotechnol 36(9):843-846"
    accessed: "2026-12-10"
    type: "primary"
sidebar:
  order: 11
---

Base editors and prime editors are CRISPR-derived tools that change DNA without requiring a double-strand break and a donor template in the classical Cas9 sense. They expand what can be corrected in principle, and they are moving into early human trials. This page summarises founding papers, clinical snapshots, and limits. It is not a protocol.

## At a glance

| Question | Short answer | Evidence |
| --- | --- | --- |
| What did the first cytosine base editor do? | Convert C→T (G→A) in a narrow window without dsDNA cleavage, fused to impaired Cas9. | Komor 2016 |
| What did adenine base editors add? | Evolved deaminase fusions converting A•T to G•C at ~50% efficiency in human cells with high product purity in the paper’s assays. | Gaudelli 2017 |
| What is prime editing? | Catalytically impaired Cas9 fused to reverse transcriptase, programmed by a pegRNA that encodes the edit. | Anzalone 2019 |
| Clinical signal for prime editing? | Gori et al. (2026) reported PM359 in two p47-CGD patients with NADPH oxidase activity by 1 month. | *NEJM* |
| Registered trials (10 Dec 2026)? | ClinicalTrials.gov: 195 “base editing”, 6 “prime editing”. | API totals |

## What they are

**Cytosine base editors (CBEs).** Komor et al. (2016) fused a cytidine deaminase to CRISPR/Cas9 variants that do not make dsDNA breaks, converting cytidine to uridine and thereby C•G to T•A within an approximately five-nucleotide window.

**Adenine base editors (ABEs).** Gaudelli et al. (2017) evolved a tRNA adenosine deaminase to work on DNA when fused to impaired Cas9, converting A•T to G•C (~50% efficiency in human cells; product purity typically ≥99.9% and indels typically ≤0.1% in that report).

**Prime editors.** Anzalone et al. (2019) combined a nickase-like Cas9 with an engineered reverse transcriptase and a prime editing guide RNA (pegRNA). They performed more than 175 edits in human cells (insertions, deletions, all 12 point-mutation types) without dsDNA breaks or donor DNA, and wrote that prime editing could in principle correct up to **89%** of known human pathogenic variants. Efficiency varies by cell type; primary neurons were among the tested systems.

## Human evidence (selected)

- **Prime editing, CGD.** Gori et al. (*NEJM*, 2026) described autologous CD34+ cells corrected with PM359 for the common *NCF1* delGT allele. Two participants received cells after busulfan conditioning; neutrophils and platelets engrafted promptly; adverse events matched conditioning; NADPH oxidase activity appeared within 1 month and persisted to last follow-up (6 and 4 months). NCT06559176.
- **In vivo base editing, neonate.** Musunuru et al. (*NEJM*, 2025) reported a customised LNP base-editing therapy for severe CPS1 deficiency with two infusions at about 7–8 months of age, dietary protein increases, halved nitrogen-scavenger dose, and no serious adverse events in the short reported window—longer follow-up needed.
- **Industry bet on base editing for CVD.** Lilly’s 17 Jun 2025 EX-99.1 announced acquisition of Verve, whose lead VERVE-102 is an in vivo PCSK9 gene-editing medicine in Phase 1b with FDA Fast Track; upfront about **$1.0 billion** plus CVR up to about **$1.3 billion** total potential consideration.

## Key trials / programmes table

| Programme | Editor class | Snapshot | Source |
| --- | --- | --- | --- |
| Founding CBE / ABE / prime | Methods | Komor 2016; Gaudelli 2017; Anzalone 2019 | *Nature* papers |
| BE4 / ABE expression optimisation | Methods | NLS, codon, ancestral reconstruction improve editors | Koblan 2018 |
| PM359 p47-CGD | Prime, ex vivo HSC | n=2; oxidase activity by 1 month (Gori 2026) | *NEJM* |
| Neonatal CPS1 | In-vivo base editor | n-of-1; short-window metabolic gains (Musunuru 2025) | *NEJM* |
| VERVE-102 PCSK9 | In-vivo base editor | Phase 1b; Lilly acquisition PR 17 Jun 2025 | Company PR |
| Registry volume | — | 195 “base editing”; 6 “prime editing” (10 Dec 2026) | CT.gov API |

## Regulation

Human editing remains gene therapy under FDA CBER. No marketed base- or prime-editing product was found on the FDA gene-therapy approval communications reviewed for this page as of 10 Dec 2026. Self-administration kits remain illegal to sell.

## Controversies and risks

- **Bystander edits** within the base-editor window and **pegRNA-dependent inefficiencies** limit clinical design.
- **Delivery** (LNP, AAV, ex vivo HSCs) dominates risk as much as the editor chemistry—see [in-vivo editing](/genetic/in-vivo-editing/) and [AAV gene therapy](/genetic/aav-gene-therapy/).
- Early clinical datasets are tiny; durability and off-target profiles need longer follow-up.

## Evidence summary

| Claim | Grade | Basis |
| --- | --- | --- |
| CBEs and ABEs can install transition mutations without dsDNA breaks in human cells | A (cells) | Komor 2016; Gaudelli 2017 |
| Prime editing can install diverse edits without donor DNA in human cells | A (cells) | Anzalone 2019 |
| Prime-edited autologous HSCs can restore oxidase activity in p47-CGD | A (n=2, early) | Gori 2026 |
| In vivo base editing can be customised for a neonatal metabolic emergency | E→early A | Musunuru 2025 case |


## Early clinical anchors (human)

| Programme | Modality | Snapshot | Source |
| --- | --- | --- | --- |
| BEAM-101 / BEACON | Base edit HSPCs (SCD) | Phase 1/2 registry record, ACTIVE_NOT_RECRUITING, estimated enrollment 15 (NCT05456880, checked 12 Dec 2026); no peer-reviewed efficacy report is cited on this page | CT.gov; [Beam](/companies/beam-therapeutics/) |
| EDIT-101 / BRILLIANCE | In-vivo CRISPR (CEP290) | 14 dosed; 9/14 (64%) meaningful vision-related improvement; no DLT | Pierce 2024; [Editas](/companies/editas-medicine/) |
| PM359 | Prime edit HSPCs (p47-CGD) | n=2; NADPH oxidase by 1 month; NCT06559176 | Gori 2026; [Prime](/companies/prime-medicine/) |

These are not interchangeable with nuclease CRISPR products such as [Casgevy](/genetic/casgevy/).

## Open questions

- Will BEAM-101 and PM359 readouts show durable clinical benefit without myeloablation-dominant toxicity?
- How should IND packages compare guide-independent off-targets for deaminases versus Cas nickases?
- Can prime editing scale manufacturing of pegRNA quality to match nuclease CRISPR HSPC products?
- When should base/prime editors displace AAV gene replacement for the same monogenic diseases?


## Limits

This page does not give doses, titration schedules, injection or implantation technique, preparation steps, guide or pegRNA sequences, or places to purchase a product.

## See also

- [Beam Therapeutics](/companies/beam-therapeutics/)
- [Prime Medicine](/companies/prime-medicine/)
- [CRISPR-Cas9](/genetic/crispr-cas9/)
- [In-vivo gene editing](/genetic/in-vivo-editing/)
- [Casgevy](/genetic/casgevy/)
- [Genetic overview](/genetic/)
- [Medical disclaimer](/disclaimer/)
