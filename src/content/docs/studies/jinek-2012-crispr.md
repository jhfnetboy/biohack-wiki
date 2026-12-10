---
title: "Jinek 2012 and the start of CRISPR genome editing"
titleZh: "Jinek 2012 与 CRISPR 基因组编辑的起点"
description: "The 2012 Science paper that showed Cas9 can be programmed with a guide RNA, the bacterial studies behind it, the 2013 human-cell papers, and the off-target warning."
entityType: "study"
domain: "genetic"
domains:
  - "genetic"
aliases:
  - "CRISPR-Cas9"
  - "Jinek Chylinski Doudna Charpentier"
evidenceLevel: "D"
layer: "intervene"
goals:
  - restore
  - enhance
maturity: "clinical-partial"
regulatoryStatus: "The editing method is used in regulated clinical products; see the Casgevy page for its status."
pmid: "22745249"
doi: "10.1126/science.1225829"
design: "In vitro biochemistry (no animals or humans)"
species: "In vitro (bacterial proteins and RNAs)"
sampleSize: "not applicable"
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/17379808/"
    title: "Barrangou R et al. (2007). CRISPR provides acquired resistance against viruses in prokaryotes. Science"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/21455174/"
    title: "Deltcheva E et al. (2011). CRISPR RNA maturation by trans-encoded small RNA and host factor RNase III. Nature"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/22745249/"
    title: "Jinek M et al. (2012). A programmable dual-RNA-guided DNA endonuclease in adaptive bacterial immunity. Science"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/22949671/"
    title: "Gasiunas G et al. (2012). Cas9-crRNA ribonucleoprotein complex mediates specific DNA cleavage for adaptive immunity in bacteria. Proc Natl Acad Sci U S A"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/23287718/"
    title: "Cong L et al. (2013). Multiplex genome engineering using CRISPR/Cas systems. Science"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/23287722/"
    title: "Mali P et al. (2013). RNA-guided human genome engineering via Cas9. Science"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/23792628/"
    title: "Fu Y et al. (2013). High-frequency off-target mutagenesis induced by CRISPR-Cas nucleases in human cells. Nat Biotechnol"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/33283989/"
    title: "Frangoul H et al. (2021). CRISPR-Cas9 Gene Editing for Sickle Cell Disease and β-Thalassemia. N Engl J Med"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.nobelprize.org/prizes/chemistry/2020/press-release/"
    title: "The Nobel Prize in Chemistry 2020: press release (Charpentier and Doudna)"
    accessed: "2026-12-10"
    type: "secondary"
sidebar:
  order: 20
---

In June 2012, Jinek, Chylinski, Fonfara, Hauer, Doudna and Charpentier showed in a test tube that the bacterial protein Cas9 can be directed to cut chosen DNA sequences by a short RNA. That finding is the base of most current genome-editing programmes. This page explains the paper, the work before and after it, and its limits. It is an educational summary, not a protocol.

## At a glance

| Question | Short answer | Evidence |
| --- | --- | --- |
| What did the paper show? | Cas9 paired with a crRNA and a tracrRNA cuts both strands of target DNA, and the two RNAs can be fused into one guide | D (in vitro) |
| Was it done in cells? | Not in this paper. Human-cell work came in 2013 | D |
| Why does it matter? | It made cutting a chosen DNA sequence a matter of changing a guide RNA, and it led to the Nobel Prize in Chemistry 2020 for Charpentier and Doudna | secondary source |
| What is the main safety worry? | Off-target cuts at imperfectly matched sites | D |

## Background

- **Bacterial immunity.** Barrangou et al. (2007) found that after viral challenge, bacteria integrated new spacers from phage genomes and that adding or removing spacers changed phage resistance; CRISPR with its cas genes provided resistance, specified by spacer–phage sequence similarity ([Barrangou 2007](https://pubmed.ncbi.nlm.nih.gov/17379808/)).
- **tracrRNA.** Deltcheva et al. (2011) found a trans-encoded small RNA, tracrRNA, with 24-nucleotide complementarity to the repeats of crRNA precursors, which directs crRNA maturation with RNase III and the Csn1 (Cas9) protein in *Streptococcus pyogenes* ([Deltcheva 2011](https://pubmed.ncbi.nlm.nih.gov/21455174/)).

## Design

Jinek et al. used purified Cas9 from *S. pyogenes*, synthetic RNAs and DNA targets in vitro and tested which RNA components and which Cas9 domains are needed to cut DNA. It is a biochemistry paper: no cells, animals or patients.

## Results as published

The mature crRNA base-paired to tracrRNA forms a two-RNA structure that directs Cas9 to make double-stranded breaks in target DNA. At sites complementary to the crRNA guide sequence, the Cas9 HNH domain cleaves the complementary strand and the RuvC-like domain cleaves the non-complementary strand. The dual tracrRNA:crRNA, engineered as a single RNA chimera, also directs sequence-specific Cas9 cleavage, which the authors said highlights the potential for RNA-programmable genome editing ([Jinek 2012](https://pubmed.ncbi.nlm.nih.gov/22745249/)).

Independently, Gasiunas et al. (2012) showed that the *S. thermophilus* Cas9–crRNA complex introduces a double-strand break in vitro at a site complementary to the crRNA, using RuvC and HNH active sites to nick opposite strands, and noted this paves the way for universal programmable RNA-guided endonucleases ([Gasiunas 2012](https://pubmed.ncbi.nlm.nih.gov/22949671/)).

## Follow-ups

- **Human and mouse cells (2013).** Cong et al. engineered two type II CRISPR/Cas systems and showed Cas9 can be directed by short RNAs to cleave endogenous loci in human and mouse cells, convert Cas9 to a nickase for homology-directed repair, and edit several sites with one CRISPR array ([Cong 2013](https://pubmed.ncbi.nlm.nih.gov/23287718/)). Mali et al. reported targeting rates of 10 to 25% in 293T cells and 2 to 4% in induced pluripotent stem cells at the AAVS1 locus ([Mali 2013](https://pubmed.ncbi.nlm.nih.gov/23287722/)).
- **Off-target warning.** Fu et al. (2013) detected off-target changes from four of six guide RNAs at endogenous human loci; sites with up to five mismatches were mutagenised, many at frequencies comparable to or higher than the intended site ([Fu 2013](https://pubmed.ncbi.nlm.nih.gov/23792628/)).
- **Clinical use.** Frangoul et al. (2021) edited the BCL11A erythroid enhancer in CD34+ cells; two patients (one with transfusion-dependent β-thalassemia, one with sickle cell disease) had high allelic editing, higher fetal haemoglobin and transfusion independence more than a year later, and the sickle cell patient had no vaso-occlusive episodes ([Frangoul 2021](https://pubmed.ncbi.nlm.nih.gov/33283989/)). See the [Casgevy trial page](/trials/casgevy-climb/).
- **Recognition.** The Nobel Prize in Chemistry 2020 went to Emmanuelle Charpentier and Jennifer A. Doudna ([Nobel Prize](https://www.nobelprize.org/prizes/chemistry/2020/press-release/)).

## Limitations

- The 2012 paper is in vitro; it says nothing about editing efficiency or safety in people.
- Early editing tools showed off-target activity (Fu 2013), and editing rates vary by cell type (Mali 2013).
- Other groups reached related results at the same time (Gasiunas 2012).
- A cut is not the same as a precise edit; later tools (base and prime editors) are covered in the [Genetic section](/genetic/).

## What it means for biohackers

- CRISPR is a research and clinical tool. The strongest human evidence is in specific blood disorders, delivered in a hospital after cell collection and conditioning.
- Claims of do-it-yourself or "gene hacking" kits are not supported by these papers; the human data are from regulated trials.
- When you read a CRISPR claim, ask: which cells, which edit, how many patients, and how long followed.

## Evidence summary

| Claim | Grade | Basis |
| --- | --- | --- |
| Cas9 can be programmed with a guide RNA to cut DNA | D | In vitro (Jinek 2012, Gasiunas 2012) |
| Works in human cells | D | Cell-line studies (Cong, Mali 2013) |
| Off-target cuts occur | D | Fu 2013 |
| Clinical benefit in blood disorders | B | Small clinical series; larger trials on the Casgevy page |

## Limits

No guide design, protocols, doses or places to buy materials are given.

## See also

- [Casgevy (exa-cel) and the CLIMB trials](/trials/casgevy-climb/)
- [NTLA-2001 for ATTR amyloidosis](/trials/ntla-2001-attr/)
- [Studies library](/studies/)
- [Genetic overview](/genetic/)
- [Evidence and safety](/overview/evidence-and-safety/)
