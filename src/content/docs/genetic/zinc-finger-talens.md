---
title: "Zinc-finger nucleases and TALENs"
titleZh: "锌指核酸酶与 TALEN"
description: "Programmable nucleases that preceded CRISPR in the clinic and lab: Urnov 2005 ZFNs, Miller 2011 TALENs, and why Cas9 displaced them for most editing."
entityType: "topic"
domain: "genetic"
domains:
  - "genetic"
aliases:
  - "ZFN"
  - "TALEN"
  - "zinc finger nuclease"
evidenceLevel: "A"
layer: "intervene"
goals:
  - restore
maturity: "clinical-partial"
regulatoryStatus: "ZFN and TALEN approaches have entered clinical research; they remain gene-editing technologies under CBER oversight when used in humans. CRISPR later dominated tool popularity."
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/15806097/"
    title: "Urnov FD et al. (2005). Highly efficient endogenous human gene correction using designed zinc-finger nucleases. Nature 435(7042):646-51"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/7905633/"
    title: "Kim YG et al. (1994). Chimeric restriction endonuclease. Proc Natl Acad Sci U S A 91(3):883-7"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/8577732/"
    title: "Kim YG et al. (1996). Hybrid restriction enzymes: zinc finger fusions to Fok I. Proc Natl Acad Sci U S A 93(3):1156-60"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/21179091/"
    title: "Miller JC et al. (2011). A TALE nuclease architecture for efficient genome editing. Nat Biotechnol 29(2):143-8"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/21738127/"
    title: "Hockemeyer D et al. (2011). Genetic engineering of human pluripotent cells using TALE nucleases. Nat Biotechnol 29(8):731-4"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/22745249/"
    title: "Jinek M et al. (2012). A programmable dual-RNA-guided DNA endonuclease in adaptive bacterial immunity. Science 337(6096):816-21"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.nobelprize.org/prizes/chemistry/2020/press-release/"
    title: "Nobel Chemistry 2020 press release (CRISPR era context)"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.fda.gov/vaccines-blood-biologics/cellular-gene-therapy-products/information-about-self-administration-gene-therapy"
    title: "FDA: human genome editing is gene therapy"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/24597865/"
    title: "Tebas P et al. (2014). Gene editing of CCR5 in autologous CD4 T cells of persons infected with HIV. N Engl J Med 370(10):901-10"
    accessed: "2026-12-10"
    type: "primary"
sidebar:
  order: 20
---
Zinc-finger nucleases (ZFNs) and transcription activator–like effector nucleases (TALENs) are protein-guided genome editors that preceded CRISPR’s RNA-guided wave. They still appear in clinical and manufacturing stories and clarify what “programmable nuclease” meant before Cas9. This page is historical and comparative—not a design tutorial.

## At a glance

| Question | Short answer | Evidence |
| --- | --- | --- |
| ZFN breakthrough | Urnov 2005: *IL2RG* ZFN HDR **>18%** modified cells (no selection); ~**7%** biallelic | *Nature* |
| TALEN architecture | Miller et al. (2011) reported an efficient TALE nuclease architecture; Hockemeyer 2011 applied TALENs in human pluripotent cells. | *Nat Biotechnol* |
| Human ZFN trial | Tebas et al. (2014): autologous CCR5-ZFN CD4 cells in HIV; modified cells persisted (est. half-life 48 weeks). | *NEJM* |
| vs CRISPR | Protein redesign per target vs shared Cas9 + new guide RNA. | Field history |

## What they are

ZFNs fuse engineered Cys2His2 zinc-finger DNA-binding arrays to the FokI nuclease domain; dimers cut DNA. TALENs replace the fingers with TALE repeats that each prefer one base, again with FokI. Both create targeted double-strand breaks that cells repair by NHEJ or HDR—same repair logic later used by CRISPR nucleases, but with heavier protein engineering per locus.

## Landmark papers and clinical note

1. **Urnov 2005** — ZFNs targeting an *IL2RG* SCID-X1 mutation yielded **>18%** gene-modified human cells without selection; ~**7%** acquired the desired edit on **both** X chromosomes (*Nature*; PMID 15806097). Frequencies in human T cells were comparably high in that report.
2. **Miller 2011** — TALE nuclease architecture for efficient genome editing (*Nat Biotechnol*).
3. **Hockemeyer 2011** — TALEN engineering of human pluripotent cells.
4. **Tebas 2014 (CCR5 ZFN, HIV).** Infusion of ZFN-modified autologous CD4 T cells: median CD4 count rose from **448** to **1517**/mm³ at week 1 (P&lt;0.001); CCR5-modified cells were **13.9%** of circulating CD4 cells at 1 week with estimated mean half-life **48 weeks**. During treatment interruption, modified cells declined more slowly than unmodified (−1.81 vs −7.25 cells/day; P=0.02). One serious adverse event attributed to a transfusion reaction. HIV RNA became undetectable in one of four evaluable patients during that report’s window.

## Clinical and industry notes

ZFN/TALEN programmes entered humans before CRISPR scaled. Many pipelines later switched platforms for design speed, but protein-guided editors remain relevant where IP, specificity, or manufacturing history favour them. See [CRISPR-Cas9](/genetic/crispr-cas9/) and [editing safety](/genetic/editing-safety/).


## Clinical ZFN signal (Tebas 2014)

Tebas et al. (*NEJM* 2014; NCT00842634) infused ZFN-disrupted *CCR5* autologous CD4 T cells into **12** people with HIV on ART. About **11–28%** of the ~10 billion infused cells were modified. One infusion-related SAE (transfusion reaction). Median CD4 rose **448 → 1517**/mm³ at week 1. During analytical treatment interruption, modified cells declined more slowly than unmodified (−1.81 vs −7.25 cells/day; P=0.02). HIV RNA became undetectable in **1/4** evaluable patients. This is a safety/proof-of-concept signal, not a curative standard of care.

| Item | Value | Source |
| --- | --- | --- |
| N | 12 | Tebas 2014 |
| Modified fraction infused | 11–28% | Tebas 2014 |
| Week-1 median CD4 | 1517 /mm³ (from 448) | Tebas 2014 |
| Undetectable HIV RNA in ATI | 1 of 4 evaluable | Tebas 2014 |


## Why CRISPR displaced most programmes

ZFNs and TALENs require protein redesign for each new target; CRISPR retargets with a guide RNA. That engineering asymmetry—not a claim that CRISPR is always safer—explains platform popularity after 2012–2013. Clinical ZFN work (Tebas 2014) remains historically important proof that programmable nucleases can enter humans.

## Evidence summary

| Claim | Grade | Basis |
| --- | --- | --- |
| ZFNs can correct endogenous human genes at high frequency without selection (>18% in Urnov SCID model) | A/D bridge | Urnov 2005 |
| TALENs enable efficient genome editing architectures | A/methods | Miller 2011; Hockemeyer 2011 |
| CCR5-ZFN–modified T cells can persist in people with HIV | A | Tebas 2014 |
| ZFN/TALEN fully obsolete after CRISPR | Overstated | Ongoing niche use |

## Open questions

- Where do ZFN/TALEN platforms retain IP or specificity advantages over CRISPR in 2026 pipelines?
- Can protein-guided nucleases reduce certain guide-RNA off-target classes enough to matter clinically?

## Limits

This page does not give doses, titration schedules, injection or implantation technique, preparation steps, nuclease design parameters, or places to purchase a product.

## See also

- [Precision BioSciences](/companies/precision-biosciences/) (ARCUS contrast)
- [Sangamo Therapeutics](/companies/sangamo-therapeutics/)
- [CRISPR-Cas9](/genetic/crispr-cas9/)
- [Base and prime editing](/genetic/base-and-prime-editing/)
- [Editing safety](/genetic/editing-safety/)
- [Medical disclaimer](/disclaimer/)
