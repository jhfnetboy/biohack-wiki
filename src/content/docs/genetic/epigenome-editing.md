---
title: "Epigenome editing"
titleZh: "表观基因组编辑"
description: "Programmable control of gene expression without cutting DNA: dCas9-p300 histone acetylation, CRISPRoff heritable silencing, and why this is not DIY gene therapy."
entityType: "topic"
domain: "genetic"
domains:
  - "genetic"
aliases:
  - "epigenetic editing"
  - "dCas9-p300"
  - "CRISPRoff"
  - "CRISPRa"
  - "CRISPRi"
evidenceLevel: "B"
layer: "intervene"
goals:
  - restore
  - enhance
maturity: "research"
regulatoryStatus: "No FDA-approved human epigenome-editing medicine was identified for this page as of last review. Tools remain largely preclinical/research. Distinct from nuclease CRISPR drug products (e.g. Casgevy) and from illegal DIY gene-therapy kits."
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/23452860/"
    title: "Qi LS et al. (2013). Repurposing CRISPR as an RNA-guided platform for sequence-specific control of gene expression. Cell 152(5):1173-1183"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/23849981/"
    title: "Gilbert LA et al. (2013). CRISPR-mediated modular RNA-guided regulation of transcription in eukaryotes. Cell 154(2):442-451"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/25849900/"
    title: "Hilton IB et al. (2015). Epigenome editing by a CRISPR-Cas9-based acetyltransferase… Nat Biotechnol 33(5):510-517"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://doi.org/10.1038/nbt.3199"
    title: "DOI 10.1038/nbt.3199 — Hilton et al. Nat Biotechnol epigenome editing"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/33838111/"
    title: "Nuñez JK et al. (2021). Genome-wide programmable transcriptional memory by CRISPR-based epigenome editing. Cell 184(9):2503-2519.e17"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/36652535/"
    title: "Qian J et al. (2023). Multiplex epigenome editing of MECP2 to rescue Rett syndrome neurons. Sci Transl Med"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/31273115/"
    title: "Zettler PJ et al. (2019). Regulating genetic biohacking. Science 365(6448):34-36"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.fda.gov/vaccines-blood-biologics/cellular-gene-therapy-products/information-about-self-administration-gene-therapy"
    title: "FDA. Information About Self-Administration of Gene Therapy"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/34048692/"
    title: "Lovell-Badge R et al. (2021). ISSCR Guidelines update — stem-cell / genome research norms context"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://clinicaltrials.gov/api/v2/studies?query.term=epigenome%20editing%20OR%20CRISPRoff%20OR%20dCas9-KRAB&countTotal=true&pageSize=1"
    title: "ClinicalTrials.gov API v2 totalCount=3 for epigenome editing OR CRISPRoff OR dCas9-KRAB (10 Dec 2026)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/28712537/"
    title: "Russell S et al. (2017). Luxturna AAV gene replacement — contrast modality (DNA delivery, not epigenome edit)"
    accessed: "2026-12-10"
    type: "secondary"
sidebar:
  order: 18
---

Epigenome editing uses programmable DNA-binding proteins (usually nuclease-dead Cas9, **dCas9**) fused to chromatin-modifying domains to turn genes up or down **without cutting the DNA double helix**. Foundational **CRISPRi** papers (Qi et al. 2013; Gilbert et al. 2013) showed catalytically dead Cas9 can repress or activate transcription without cutting DNA; Hilton et al. (2015) added dCas9-p300 histone acetylation, and Nuñez et al. (2021) CRISPRoff heritable silencing. **This is research technology—not a consumer kit category.**

## At a glance

| Tool / paper | What it does | Source |
| --- | --- | --- |
| CRISPRi foundation (Qi / Gilbert 2013) | Catalytically dead Cas9 + gRNA blocks transcription (bacterial then eukaryotic); fusions recruit repressors/activators without DSBs; RNA-seq showed high CRISPRi specificity in Gilbert | *Cell* |
| dCas9-p300 (Hilton 2015) | dCas9 fused to p300 acetyltransferase core; deposits H3K27ac; activates from promoters and proximal/distal enhancers; works with a single gRNA | *Nat Biotechnol* |
| CRISPRoff (Nuñez 2021) | Transient dCas9 fusion writer establishes DNA methylation + repressive histone marks; silencing maintained through cell division and stem-cell→neuron differentiation | *Cell* |
| Vs nuclease CRISPR | No intentional DSB; different off-target and durability profile than Cas9 cutting medicines | Tool papers |
| Regulatory contrast | FDA treats human CRISPR gene therapy as IND/BLA-class; sale of DIY gene-therapy kits for self-administration is illegal | FDA self-admin page |
| Clinical approvals | No approved human epigenome-editing drug identified for this page | — |
| Registry volume | **3** ClinicalTrials.gov studies for epigenome editing / CRISPRoff / dCas9-KRAB terms (10 Dec 2026) | API |

## What “epigenome editing” means

Classical CRISPR-Cas9 medicines (for example [Casgevy](/genetic/casgevy/)) create targeted DNA breaks or rely on editing outcomes at the sequence level. Epigenome editors instead recruit writers or erasers of chromatin marks:

- **CRISPRi foundation:** Qi et al. (*Cell* 2013) showed that catalytically dead Cas9 (dCas9) coexpressed with a guide RNA can specifically interfere with transcriptional elongation or factor binding—**CRISPR interference**—efficiently repressing targets in *E. coli* without detectable off-targets in their assays, with reversible multiplex repression and early mammalian evidence. Gilbert et al. (*Cell* 2013) extended the platform in human and yeast cells: fusing dCas9 to effector domains enabled stable repression or activation with locus choice set solely by the sgRNA; coupling to a repressor domain silenced multiple endogenous genes, and RNA-seq indicated **highly specific** CRISPRi repression.
- **Activation (CRISPRa-class):** Hilton’s dCas9-p300 catalyses acetylation of histone H3 lysine 27 at target sites, producing robust transcriptional activation from promoters and enhancers, with high genome-wide specificity in the reported assays. Unlike earlier activator fusions, the acetyltransferase activated from enhancer regions with an individual guide RNA.
- **Repression / memory (CRISPRi / CRISPRoff-class):** Nuñez et al. (*Cell* 2021; PMID 33838111) present **CRISPRoff** as a programmable epigenetic memory writer built from a **single dead Cas9 fusion** that lays down **DNA methylation** and **repressive histone marks**. Transient CRISPRoff expression initiated highly specific methylation and gene repression maintained through cell division and **stem-cell → neuron** differentiation. Genome-wide screens plus chromatin-mark analysis established rules for heritable silencing; sgRNAs could silence the **large majority** of genes, including many **lacking canonical CpG islands (CGIs)**, with a targeting window extending beyond annotated CGIs—expanding the classical CGI-centric silencing model. Authors flag applications including genome-wide screens, multiplexed cell engineering, enhancer silencing, and mechanistic study of epigenetic inheritance. CRISPRoff is an *epigenetic memory* layer on top of reversible CRISPRi (2013)—still a **cell-tool paper**, not a consumer kit.

Neither paper is a clinical trial. They establish **capability in cells**, not approved therapies.



## Preclinical disease model (not a medicine)

Qian et al. (*Sci Transl Med* 2023; PMID 36652535) applied **multiplex epigenome editing** to reactivate the silent wild-type *MECP2* allele from the inactive X chromosome in Rett syndrome (RTT) human embryonic stem cells and derived neurons—using dCas9-Tet1 promoter demethylation among other edits. That is an important **disease-model demonstration** that epigenetic reactivation can restore MECP2 expression in vitro. It is **not** an FDA-approved therapy and does not license DIY epigenome kits.

## Why it matters for biohack readers

Marketing sometimes blurs “CRISPR” into a single DIY promise. Epigenome editing sharpens three distinctions:

1. **Cut vs modulate.** Sequence-preserving control may reduce some genotoxic risks of DSBs—but introduces durable epigenetic off-target and heritability questions of its own (especially CRISPRoff-style memory).
2. **Lab tool ≠ medicine.** Delivery, immunogenicity, specificity, and long-term chromatin stability still need IND-grade packages.
3. **Illegal kits.** FDA’s self-administration page and Zettler et al. (2019) on genetic biohacking apply whenever someone sells “CRISPR for humans” outside regulated pathways—including kits that claim epigenetic rather than cutting mechanisms. See [DIY gene therapy claims](/genetic/diy-gene-therapy/).

## Evidence summary

| Claim | Grade | Basis |
| --- | --- | --- |
| dCas9 + gRNA can repress transcription without cutting DNA (CRISPRi) | B (tool) | Qi 2013; Gilbert 2013 |
| dCas9-p300 can activate genes from promoters/enhancers via H3K27ac | B (tool) | Hilton 2015 |
| CRISPRoff (single dCas9 fusion) can initiate heritable silencing maintained through stem→neuron differentiation, including many non-CGI genes | B (tool) | Nuñez 2021 |
| Multiplex epigenome editing can reactivate Xi *MECP2* in RTT cell models | B (preclinical) | Qian 2023 |
| Epigenome editing is an FDA-approved human therapy class | No evidence found | — |
| DIY gene-therapy kit sales for self-administration are illegal in the US framing cited | Regulatory | FDA page |

## Open questions

- Which diseases need durable epigenetic silencing versus reversible CRISPRi?
- How stable are CRISPRoff marks in primary human tissues over years?
- Will clinical epigenome editors face the same delivery bottlenecks as nuclease CRISPR (LNP, AAV tropism, redosing)?

## Limits

This page does not give doses, titration schedules, injection or implantation technique, preparation steps, guide-RNA recipes, or places to purchase a product.

## See also

- [CRISPR-Cas9](/genetic/crispr-cas9/)
- [Base and prime editing](/genetic/base-and-prime-editing/)
- [Editing safety](/genetic/editing-safety/)
- [DIY gene therapy claims](/genetic/diy-gene-therapy/)
- [Epigenetic clocks](/genetic/epigenetic-clocks/)
- [Medical disclaimer](/disclaimer/)
