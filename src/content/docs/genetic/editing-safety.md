---
title: "Editing safety and off-targets"
titleZh: "编辑安全性与脱靶"
description: "What off-target cleavage, large deletions, and delivery toxicity mean for CRISPR medicines—GUIDE-seq, Kosicki rearrangements, and liver-injury signals."
entityType: "topic"
domain: "genetic"
domains:
  - "genetic"
aliases:
  - "off-target editing"
  - "GUIDE-seq"
  - "CRISPR safety"
evidenceLevel: "A"
layer: "intervene"
goals:
  - restore
maturity: "early-clinical"
regulatoryStatus: "Editing safety is reviewed case-by-case in INDs/BLAs. FDA treats CRISPR in humans as gene therapy. Late-stage liver toxicity has halted some in-vivo programmes (2025 Intellia reports)."
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/25513782/"
    title: "Tsai SQ et al. (2015). GUIDE-seq enables genome-wide profiling of off-target cleavage… Nat Biotechnol 33(2):187-197"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/28459458/"
    title: "Tsai SQ et al. (2017). CIRCLE-seq: a highly sensitive in vitro screen for genome-wide CRISPR-Cas9 nuclease off-targets. Nat Methods"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/32541958/"
    title: "Lazzarotto CR et al. (2020). CHANGE-seq reveals genetic and epigenetic effects on CRISPR-Cas9 genome-wide activity. Nat Biotechnol"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/30010673/"
    title: "Kosicki M et al. (2018). Repair of DSBs induced by CRISPR-Cas9 leads to large deletions and complex rearrangements. Nat Biotechnol 36(8):765-771"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/41530266/"
    title: "Freedman BS et al. (2026). Monitoring biological effects of somatic cell genome editing. Nat Rev Genet 27(4):323-342"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.genengnews.com/topics/genome-editing/patient-dies-after-treatment-with-intellia-crispr-therapy-in-phase-iii-trial/"
    title: "GEN (7 Nov 2025). Patient dies after Intellia nex-z; Phase III on hold"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.fda.gov/news-events/press-announcements/fda-approves-new-safety-warning-and-revised-indication-limits-use-elevidys-following-reports-fatal"
    title: "FDA (14 Nov 2025). Elevidys boxed warning for acute liver failure"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.fda.gov/vaccines-blood-biologics/cellular-gene-therapy-products/information-about-self-administration-gene-therapy"
    title: "FDA self-administration / DIY gene therapy warning"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/38661449/"
    title: "Frangoul H et al. (2024). Exagamglogene Autotemcel for Severe Sickle Cell Disease. N Engl J Med 390(18):1649-1662"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/31273115/"
    title: "Zettler PJ et al. (2019). Regulating genetic biohacking. Science 365(6448):34-36"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/39576022/"
    title: "Assaf BT (2024). Systemic Toxicity of Recombinant Adeno-Associated Virus Gene Therapy Vectors. Toxicol Pathol 52(8):523-530"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/14567964/"
    title: "Raper SE et al. (2003). Fatal SIRS after adenoviral OTCD gene transfer (Gelsinger)"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/14564000/"
    title: "Hacein-Bey-Abina S et al. (2003). LMO2-associated clonal T cell proliferation after SCID-X1 gene therapy"
    accessed: "2026-12-10"
    type: "secondary"
sidebar:
  order: 21
---

Genome editors fail in more ways than “wrong base.” Off-target cuts, large deletions, chromosomal rearrangements, immune reactions, and delivery-organ toxicity all matter. Regulated trials measure these; DIY kits do not.

## At a glance

| Hazard | What sources show | Example |
| --- | --- | --- |
| Off-target cleavage | GUIDE-seq profiles genome-wide Cas9 off-targets (**13** RGNs / **2** cell lines in Tsai 2015). | Tsai 2015 |
| Large deletions / rearrangements | CRISPR DSBs can yield large deletions and complex repairs. | Kosicki 2018 |
| Delivery / organ toxicity | AAV and LNP programmes can injure liver; Elevidys label 2025; Intellia 2025 hold. | FDA; GEN |
| Conditioning toxicity | Ex vivo CRISPR inherits busulfan/transplant risks. | Frangoul 2024 |

## Off-target detection

Tsai et al. (*Nat Biotechnol* 2015; PMID 25513782) introduced **GUIDE-seq** (genome-wide, unbiased identification of DSBs enabled by sequencing): double-stranded oligodeoxynucleotides are captured into nuclease-induced DSBs, then sequenced to map cleavage sites in living cells. Applied to **13** RNA-guided nucleases in **two** human cell lines, GUIDE-seq showed wide variability in off-target activity and sequence features that computational nominators and ChIP-seq largely missed; most GUIDE-seq sites were **not** predicted by then-existing in silico methods. Truncated guide RNAs substantially reduced RGN-induced off-target DSBs in their experiments. Modern programmes still combine GUIDE-seq-class cell assays, in silico nomination, and orthogonal biochemical screens. Freedman et al. (2026) review monitoring biological effects of somatic editing.



## Biochemical genome-wide screens (CIRCLE-seq / CHANGE-seq)

Beyond GUIDE-seq in living cells, **in vitro** biochemical screens scale off-target discovery:

- **CIRCLE-seq** (Tsai et al., *Nat Methods* 2017; PMID 28459458) circularises genomic DNA and reports Cas9 cleavage sites by sequencing—highly sensitive and sequencing-efficient versus prior cell-based or biochemical approaches in that report.
- **CHANGE-seq** (Lazzarotto et al., *Nat Biotechnol* 2020; PMID 32541958) is a tagmentation-based, scalable/automatable in vitro method. Applied to **110** sgRNA targets across **13** therapeutically relevant loci in human primary T cells, it identified **201,934** off-target sites and supported a machine-learning predictor of off-target activity.

These assays inform IND-grade off-target packages; they do **not** replace clinical monitoring—and DIY kits do not run them.

## On-target messiness

Kosicki et al. (2018) showed that Cas9-induced DSB repair can produce **large deletions and complex rearrangements**, not only small indels—important for interpreting “editing efficiency” percentages.

## Delivery and systemic safety

Even perfect on-target edits fail if the vector harms the patient. FDA’s **14 Nov 2025** Elevidys action (boxed warning; ambulatory-only) followed fatal acute liver failure reports. GEN (Nov 2025) reported a death after Intellia’s in-vivo CRISPR nex-z amid Phase 3 holds—delivery/toxicity investigation ongoing in those reports. 
Assaf (2024) reviews systemic rAAV toxicities that can present acutely or delayed at high vector doses (**>1×10¹⁴ vg/kg** themes), including hepatotoxicity, thrombotic microangiopathy linked to complement/endothelial injury, and incomplete human–NHP concordance—useful context when interpreting liver warnings on AAV products and delivery-related holds on in-vivo editors.

Ex vivo medicines such as Casgevy shift risk toward myeloablation and engraftment rather than systemic LNP/AAV exposure.



## Historical baseline (before CRISPR drugs)

Modern off-target assays sit on top of earlier gene-therapy disasters. The **1999 Gelsinger** adenovirus OTCD death (fatal SIRS after hepatic Ad5 infusion) and **SCID-X1 LMO2-driven leukemias** after γ-retroviral correction taught regulators that delivery immunity and insertional oncogenesis can erase clinical wins. See [Gene therapy safety history](/genetic/gene-therapy-safety-history/) for primary citations (Raper 2002/2003; Hacein-Bey-Abina 2003). CRISPR programmes still inherit the lesson: measure genome-wide collateral damage **and** organ toxicity from the delivery stack.

## DIY angle

Zettler et al. (2019) and FDA consumer pages stress that genetic biohacking sits poorly inside drug/device law when people self-administer. **No off-target assay replaces clinical manufacturing controls.**

## Methods snapshot (non-protocol)

| Theme | What the literature emphasises | Wiki link |
| --- | --- | --- |
| Off-target mapping | Orthogonal sequencing (GUIDE-seq family and successors) under IND packages | This page |
| On-target structural variants | Large deletions / rearrangements at cut sites even when guide is “correct” | Nuclease vs [base/prime](/genetic/base-and-prime-editing/) trade-offs |
| Ex vivo conditioning | Busulfan-like toxicity can dominate acute safety (Casgevy experience) | [Casgevy](/genetic/casgevy/) |
| In-vivo LNP | Hepatotoxicity can appear in late-stage cohorts after mild early data | [In-vivo editing](/genetic/in-vivo-editing/) |
| DIY | No IND-grade off-target package | [DIY gene therapy](/genetic/diy-gene-therapy/) |

## Evidence summary

| Claim | Grade | Basis |
| --- | --- | --- |
| Cas9 off-targets can be mapped genome-wide | A (methods) | Tsai 2015 |
| CRISPR DSBs can cause large deletions | A (cells) | Kosicki 2018 |
| High-dose systemic AAV associated with hepatotoxicity/TMA themes | B (review) | Assaf 2024 |
| Gene-therapy delivery can cause fatal liver injury | Regulatory + cases | FDA 2025; 2025 trial reports |


## Nuclease vs base/prime trade-offs

Nuclease editors (Cas9) create DSBs and therefore inherit Kosicki-type large-deletion risk at on-target sites. Base and prime editors were designed to reduce DSB dependence, but they introduce their own guide-independent and guide-dependent error modes (deaminase off-targets; pegRNA quality). IND packages should not treat a “no DSB” slogan as a complete off-target story—orthogonal assays remain required.

## Open questions

- What minimal off-target panel should IND packages require for base versus nuclease editors?
- How should n-of-1 neonatal editors document germline risk exclusion before dosing?
- Can empty/full capsid manufacturing gains cut systemic AAV TMA/hepatotoxicity rates enough to reopen high-dose indications?
- How should sponsors communicate GUIDE-seq-negative guides that still show structural variants at the on-target locus (Kosicki-type events)?


## Limits

This page does not give doses, titration schedules, injection or implantation technique, preparation steps, or places to purchase a product.

## See also

- [CRISPR-Cas9](/genetic/crispr-cas9/)
- [In-vivo gene editing](/genetic/in-vivo-editing/)
- [AAV gene therapy](/genetic/aav-gene-therapy/)
- [Astellas Gene Therapies (AT132)](/companies/astellas-at132/) (ASPIRO high-dose AAV caution)
- [Sarepta Therapeutics](/companies/sarepta-therapeutics/) (Elevidys 2025 liver lesson)
- [DIY gene therapy claims](/genetic/diy-gene-therapy/)
- [Medical disclaimer](/disclaimer/)
