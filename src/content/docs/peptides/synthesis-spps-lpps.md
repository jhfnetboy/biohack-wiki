---
title: "Peptide synthesis notes"
titleZh: "肽合成笔记"
description: "Concept-level notes on solid-phase, liquid-phase and recombinant peptide manufacture, and why the route matters for impurities and salt form."
entityType: "topic"
domain: "peptides"
domains:
  - "peptides"
evidenceLevel: "unrated"
layer: "intervene"
goals:
  - restore
  - enhance
maturity: "highly-experimental"
lastReviewed: "2026-12-12"
status: "reviewed"
sources:
  - url: "https://doi.org/10.1021/ja00897a025"
    title: "Merrifield RB (1963). Solid Phase Peptide Synthesis. I. The Synthesis of a Tetrapeptide. J Am Chem Soc 85:2149-2154 doi:10.1021/ja00897a025"
    accessed: "2026-12-12"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/41191975/"
    title: "Cai Z et al. (2025). Peptide synthesis: a review of classical and emerging methods. Biofabrication 18(1) doi:10.1088/1758-5090/ae1bdc"
    accessed: "2026-12-12"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/40857621/"
    title: "Kong MJW, van den Braak TJHP, Neumann K (2025). Aspartimide Formation and Its Prevention in Fmoc Chemistry Solid Phase Peptide Synthesis. Chembiochem 26(18):e202500490 doi:10.1002/cbic.202500490"
    accessed: "2026-12-12"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/42356430/"
    title: "Yaseen Khan M et al. (2026). Pharmaceutical Peptides: From Synthesis and Mechanistic Pharmacology to Future Biologic Therapeutics. Pharmaceuticals (Basel) 19(6):811 doi:10.3390/ph19060811"
    accessed: "2026-12-12"
    type: "secondary"
  - url: "https://downloads.regulations.gov/FDA-2017-D-5767-0029/attachment_1.pdf"
    title: "ANDAs for Certain Highly Purified Synthetic Peptide Drug Products That Refer to Listed Drugs of rDNA Origin: Guidance for Industry (FDA, May 2021)"
    accessed: "2026-12-12"
    type: "primary"
  - url: "https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss"
    title: "FDA’s Concerns with Unapproved GLP-1 Drugs Used for Weight Loss"
    accessed: "2026-12-12"
    type: "primary"
sidebar:
  order: 41
---

Therapeutic peptides are made either by chemical synthesis or by recombinant (rDNA) expression in cells. This page explains, at concept level, the main chemical routes and why the route matters for impurities and salt form. It does not describe reagents, steps or conditions.

## Main routes

| Route | What it is | Notes from the sources |
| --- | --- | --- |
| Solid-phase peptide synthesis (SPPS) | The chain is built one amino acid at a time while anchored to an insoluble support, so excess reagents can be washed away. | Introduced by R. B. Merrifield in 1963 with the synthesis of a tetrapeptide. |
| Classical solution-phase synthesis (CSPS) | Coupling happens in solution, often joining fragments. | Cai 2025 reviews it alongside SPPS and LPPS. |
| Liquid-phase peptide synthesis (LPPS) | Uses soluble tags or supports so the growing chain stays in solution but can still be separated. | Cai 2025 covers recent advances and green-chemistry aims. |
| Recombinant expression | Cells produce the peptide from a gene. | FDA's 2021 guidance covers synthetic generics of five peptides first approved as rDNA products. |

Cai 2025 also reviews emerging methods (transition-metal catalysis, photocatalysis and electrochemistry), cyclisation of linear peptides, and efforts to cut cost and environmental impact.

## Why the route matters for quality

- Each route leaves its own impurity profile. For Fmoc-chemistry SPPS, Kong 2025 calls aspartimide formation a persistent side reaction and reviews ways to suppress it.
- FDA's guidance says that, given current synthesis and characterisation technology, a synthetic peptide can in some cases be shown to have the same active ingredient as an rDNA reference product. The applicant still has to identify impurities at 0.10% or more and justify any new impurity up to 0.5%.
- Yaseen Khan 2026 lists scalable synthesis among the limits on wider clinical use of peptides, alongside poor metabolic stability and rapid renal clearance.

## Salt forms

A peptide can be isolated as different salts (for example acetate or sodium). FDA says semaglutide sodium and semaglutide acetate are different active ingredients from the approved drugs, and that it knows of no lawful basis for using them in compounding. See [Semaglutide](/peptides/semaglutide/) and [Reading a certificate of analysis](/peptides/reading-a-coa/).

## Not stated here

Reagents, protecting-group schemes, cleavage conditions, purification settings, salt-exchange procedures and yields.

This page does not give doses, titration schedules, injection or implantation technique, preparation steps, or places to purchase a product.

## See also

- [Peptide API and CDMO map](/peptides/api-cdmo/)
- [Certificates of analysis](/peptides/reading-a-coa/)
- [Editorial policy](/policies/editorial/)
- [Medical disclaimer](/disclaimer/)
