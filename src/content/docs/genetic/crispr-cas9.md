---
title: "CRISPR-Cas9"
titleZh: "CRISPR-Cas9"
description: "Origins of CRISPR adaptive immunity, the 2012 programmable Cas9 scissors, early eukaryotic editing papers, the 2020 Nobel Prize, and what the tool is and is not for biohackers."
entityType: "topic"
domain: "genetic"
domains:
  - "genetic"
aliases:
  - "CRISPR"
  - "Cas9"
  - "clustered regularly interspaced short palindromic repeats"
evidenceLevel: "A"
layer: "intervene"
goals:
  - restore
  - extend
maturity: "commercial"
regulatoryStatus: "Therapeutic human use of CRISPR/Cas9 is gene therapy under FDA CBER (IND/BLA). DIY self-administration kits are illegal to sell. Heritable germline editing remains broadly restricted."
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/3316184/"
    title: "Ishino Y et al. (1987). Nucleotide sequence of the iap gene… J Bacteriol 169(12):5429-33"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/15791728/"
    title: "Mojica FJ et al. (2005). Intervening sequences of regularly spaced prokaryotic repeats derive from foreign genetic elements. J Mol Evol 60(2):174-82"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/17379808/"
    title: "Barrangou R et al. (2007). CRISPR provides acquired resistance against viruses in prokaryotes. Science 315(5819):1709-12"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/22745249/"
    title: "Jinek M et al. (2012). A programmable dual-RNA-guided DNA endonuclease in adaptive bacterial immunity. Science 337(6096):816-21"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/23287718/"
    title: "Cong L et al. (2013). Multiplex genome engineering using CRISPR/Cas systems. Science 339(6121):819-23"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/23287722/"
    title: "Mali P et al. (2013). RNA-guided human genome engineering via Cas9. Science 339(6121):823-6"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.nobelprize.org/prizes/chemistry/2020/press-release/"
    title: "Nobel Prize in Chemistry 2020 press release: Charpentier and Doudna for genome editing"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.fda.gov/vaccines-blood-biologics/cellular-gene-therapy-products/information-about-self-administration-gene-therapy"
    title: "FDA. Information About Self-Administration of Gene Therapy (CRISPR/Cas9 in humans is gene therapy)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.fda.gov/news-events/press-announcements/fda-approves-first-gene-therapies-treat-patients-sickle-cell-disease"
    title: "FDA (8 Dec 2023). Approves Casgevy and Lyfgenia for sickle cell disease; Casgevy first CRISPR/Cas9 therapy"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.govinfo.gov/content/pkg/USCOURTS-ca13-22-01594/pdf/USCOURTS-ca13-22-01594-0.pdf"
    title: "Federal Circuit (12 May 2025). Regents of the University of California v. Broad Institute, Nos. 2022-1594, -1653"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://clinicaltrials.gov/api/v2/studies?query.term=CRISPR&countTotal=true&pageSize=1"
    title: "ClinicalTrials.gov API v2 totalCount for query CRISPR (accessed 10 Dec 2026)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/25430774/"
    title: "Doudna JA, Charpentier E (2014). The new frontier of genome engineering with CRISPR-Cas9. Science 346(6213):1258096"
    accessed: "2026-12-10"
    type: "secondary"
sidebar:
  order: 10
---

CRISPR-Cas9 is a programmable DNA-cutting system adapted from bacterial antiviral defence. It is the foundation of modern gene editing and of the first approved CRISPR medicine. This page covers academic origins, landmark papers, industry milestones, and regulatory framing. It does not give laboratory protocols, guide-RNA design, or DIY instructions.

## At a glance

| Question | Short answer | Evidence |
| --- | --- | --- |
| Is CRISPR a real, programmable nuclease system? | Yes. Jinek et al. (2012) showed dual-RNA-guided Cas9 cleavage; Cong and Mali (2013) showed editing in human cells. | Primary papers |
| Who received the Chemistry Nobel for the scissors? | Emmanuelle Charpentier and Jennifer Doudna (2020), for developing a genome-editing method. | Nobel press release |
| Is human CRISPR use gene therapy? | FDA states any use of CRISPR/Cas9 gene editing in humans is gene therapy (CBER, IND/BLA path). | FDA consumer page |
| Is there an approved CRISPR medicine? | Yes. Casgevy (exa-cel) was the first FDA-approved CRISPR/Cas9 therapy (sickle cell, 8 Dec 2023). | FDA press release |
| How many CRISPR-tagged trials are registered? | On 10 Dec 2026 ClinicalTrials.gov listed 154 studies for the term CRISPR. | ClinicalTrials.gov API |

## Academic origins and timeline

- **1987.** Ishino et al. sequenced unusual repeats downstream of *iap* in *E. coli* without recognising the later CRISPR function.
- **2005.** Mojica et al. showed CRISPR spacers derive from foreign genetic elements and linked them to immunity against those elements.
- **2007.** Barrangou et al. (*Science*; PMID 17379808) showed experimentally that after viral challenge, bacteria integrated **new spacers** derived from phage genomes; removing or adding particular spacers changed the phage-resistance phenotype—CRISPR with associated *cas* genes provided resistance whose specificity matched spacer–phage sequence similarity.
- **2012.** Jinek, Chylinski, Fonfara, Hauer, Doudna and Charpentier (*Science*; PMID 22745249) showed that mature **crRNA** base-paired to **tracrRNA** directs Cas9 to introduce dsDNA breaks: the **HNH** domain cleaves the complementary strand and the **RuvC-like** domain cleaves the noncomplementary strand at sites matching the crRNA guide. Engineering the dual-tracrRNA:crRNA as a **single RNA chimera** still directed sequence-specific Cas9 cleavage—the programmable “scissors” step.
- **2013.** Cong et al. (Zhang lab; *Science*; PMID 23287718) engineered type II CRISPR/Cas systems for precise cleavage at endogenous loci in **human and mouse** cells, converted Cas9 to a **nickase** to favour homology-directed repair with less mutagenic activity, and encoded multiple guides in one CRISPR array for **simultaneous multi-site** editing. Mali et al. (Church lab; *Science*; PMID 23287722) showed custom gRNA + Cas9 in human cells with **AAVS1** targeting rates of **10–25%** (293T), **8–13%** (K562), and **2–4%** (iPS cells), multiplex editing with multiple gRNAs, and a computed resource of ~**190,000** unique gRNAs covering ~**40.5%** of human exons.
- **2014.** Doudna and Charpentier reviewed the tool as a new frontier of genome engineering (*Science*).
- **2020.** The Royal Swedish Academy of Sciences awarded the Chemistry Nobel to Charpentier and Doudna for the CRISPR/Cas9 genetic scissors.
- **2023–2024.** Regulators authorised Casgevy, moving CRISPR from research tool to approved medicine (see [Casgevy](/genetic/casgevy/)).
- **12 May 2025.** The U.S. Court of Appeals for the Federal Circuit affirmed in part, vacated in part, and remanded the PTAB interference between Regents (UC/Vienna/Charpentier) and Broad/MIT/Harvard over eukaryotic single-guide CRISPR-Cas9 priority. Patent ownership remains contested and is not settled by this wiki.

## What Cas9 does (mechanism, non-protocol)

Cas9 is an RNA-guided endonuclease. A guide RNA (historically dual **tracrRNA:crRNA**; commonly a single chimeric guide as in Jinek 2012) directs Cas9 to a complementary DNA sequence next to a short PAM. At matching sites the **HNH** domain cuts the complementary strand and the **RuvC-like** domain cuts the noncomplementary strand (Jinek *Science* 2012), creating a double-strand break. Cells then repair via non-homologous end joining (often leaving indels) or homology-directed repair if a template is available. That break-first design is powerful and also the source of indel by-products that later motivated [base and prime editing](/genetic/base-and-prime-editing/).

## Landmark papers (selected)

1. Mojica 2005 — spacers from foreign DNA.
2. Barrangou 2007 — adaptive phage resistance.
3. Jinek 2012 — programmable dual-RNA Cas9; single-guide chimera.
4. Cong 2013 — multiplex editing in mammalian cells.
5. Mali 2013 — RNA-guided human genome engineering.
6. Doudna & Charpentier 2014 — field review.
7. Frangoul et al. 2021 (*NEJM*) — early CRISPR clinical editing of *BCL11A* enhancer in TDT and SCD (bridge to Casgevy).

## Industry and commercial picture

CRISPR platforms underpin companies such as CRISPR Therapeutics and Vertex (Casgevy), Intellia, Editas, Beam (base editing), and Prime Medicine. On 10 Dec 2026 ClinicalTrials.gov listed **154** studies matching “CRISPR”. Academic–industry patent disputes (UC/Vienna/Charpentier versus Broad/MIT/Harvard) continue to shape licensing; the 2025 Federal Circuit opinion did not end the story—it remanded parts of the interference analysis.

This page lists no prices and endorses no kit or clinic.

## Controversies and risks

- **Off-target cuts and chromosomal rearrangements** are intrinsic risks of nuclease editing and are managed clinically under IND oversight, not by hobbyist practice.
- **Germline misuse.** The [He Jiankui case](/genetic/germline-editing-ethics/) showed that clinical capability without ethical and legal control can produce heritable edits and criminal penalties.
- **DIY framing.** FDA warns that gene-therapy products and “do it yourself” kits for self-administration are illegal to sell, and that CRISPR/Cas9 use in humans is gene therapy.
- **Hype versus medicine.** Most CRISPR registered trials are still interventional studies, not marketed cures. Approved uses remain narrow (see Casgevy).

## Evidence summary

| Claim | Grade | Basis |
| --- | --- | --- |
| CRISPR/Cas is a prokaryotic adaptive immune system | A/B | Barrangou 2007 experimental; Mojica 2005 observational genetics |
| Cas9 can be programmed with RNA to cut chosen DNA | A | Jinek 2012 |
| CRISPR-Cas9 edits human cells | A | Cong 2013; Mali 2013 |
| CRISPR/Cas9 can be an approved human therapy | A | FDA Casgevy SCD approval 2023 |

## Open questions

- Which delivery platforms will make in-vivo CRISPR as reproducible as approved AAV gene-replacement products?
- How should payers compare one-time CRISPR HSPC therapies with lifelong RNAi/ASO regimens for the same proteins?
- What minimal long-term malignancy surveillance is enough after myeloablative ex-vivo CRISPR?


## Limits

This page does not give doses, titration schedules, injection or implantation technique, preparation steps, guide sequences, electroporation settings, or places to purchase a product.

## See also

- [Gene therapy safety history](/genetic/gene-therapy-safety-history/)

- [CRISPR Therapeutics](/companies/crispr-therapeutics/)
- [Vertex / CRISPR Casgevy](/companies/vertex-crispr-casgevy/)
- [Editas Medicine](/companies/editas-medicine/)
- [Genetic overview](/genetic/)
- [Base and prime editing](/genetic/base-and-prime-editing/)
- [Casgevy](/genetic/casgevy/)
- [DIY gene therapy claims](/genetic/diy-gene-therapy/)
- [Germline editing ethics](/genetic/germline-editing-ethics/)
- [Evidence and safety](/overview/evidence-and-safety/)
- [Medical disclaimer](/disclaimer/)
