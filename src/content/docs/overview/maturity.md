---
title: "Maturity matrix"
titleZh: "成熟度矩阵"
description: "Main wiki areas lined up by maturity label, each with a representative page and one regulatory or evidence anchor from an opened source."
entityType: "topic"
domain: "cross-cutting"
domains:
  - "cross-cutting"
evidenceLevel: "unrated"
maturity: "unknown"
lastReviewed: "2026-12-12"
status: "reviewed"
sources:
  - url: "https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss"
    title: "FDA’s Concerns with Unapproved GLP-1 Drugs Used for Weight Loss"
    accessed: "2026-12-12"
    type: "primary"
  - url: "https://www.fda.gov/drugs/human-drug-compounding/certain-bulk-drug-substances-use-compounding-may-present-significant-safety-risks"
    title: "Certain Bulk Drug Substances for Use in Compounding that May Present Significant Safety Risks (FDA; Category 2 and nominated-but-withdrawn tables)"
    accessed: "2026-12-12"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/33239350/"
    title: "Bull FC et al. (2020). World Health Organization 2020 guidelines on physical activity and sedentary behaviour. Br J Sports Med 54(24):1451-1462 doi:10.1136/bjsports-2020-102955"
    accessed: "2026-12-12"
    type: "secondary"
  - url: "https://www.ecfr.gov/current/title-21/chapter-I/subchapter-H/part-882/subpart-F/section-882.5050"
    title: "21 CFR 882.5050 -- Biofeedback device (eCFR)"
    accessed: "2026-12-12"
    type: "primary"
  - url: "https://www.ecfr.gov/current/title-21/chapter-I/subchapter-H/part-890/subpart-D/section-890.3480"
    title: "21 CFR 890.3480 -- Powered lower extremity exoskeleton (eCFR)"
    accessed: "2026-12-12"
    type: "primary"
  - url: "https://www.ecfr.gov/current/title-21/chapter-I/subchapter-H/part-890/subpart-D/section-890.3420"
    title: "21 CFR 890.3420 -- External limb prosthetic component (eCFR)"
    accessed: "2026-12-12"
    type: "primary"
  - url: "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K110010"
    title: "FDA 510(k) K110010: NEUROPORT CORTICAL MICROELECTRODE ARRAY SYSTEM (Blackrock Microsystems, Inc.), received 3 Jan 2011, decision 9 Feb 2011, product code GZL"
    accessed: "2026-12-12"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/22596161/"
    title: "Hochberg LR et al. (2012). Reach and grasp by people with tetraplegia using a neurally controlled robotic arm. Nature 485(7398):372-5 doi:10.1038/nature11076"
    accessed: "2026-12-12"
    type: "secondary"
  - url: "https://www.fda.gov/news-events/press-announcements/fda-approves-first-gene-therapies-treat-patients-sickle-cell-disease"
    title: "FDA Approves First Gene Therapies to Treat Patients with Sickle Cell Disease"
    accessed: "2026-12-12"
    type: "primary"
  - url: "https://www.who.int/publications/i/item/9789240030060"
    title: "Human genome editing: a framework for governance (WHO, 12 July 2021)"
    accessed: "2026-12-12"
    type: "primary"
sidebar:
  order: 3
---

This page lines up the main areas of the wiki by how far they have reached ordinary use. Each row names a representative page, quotes the `maturity` label already set on that page, and gives one regulatory or evidence anchor from an opened source. The label is an organising tag, not a score or an outcome (see the [editorial policy](/policies/editorial/)).

## The scale

The schema allows six labels: `commercial`, `clinical-partial`, `early-clinical`, `research`, `highly-experimental` and `unknown`. Pages use `unknown` until a source supports a tighter word.

## Matrix

| Area | Representative page | Label on that page | Anchor |
| --- | --- | --- | --- |
| Health data and wearables | [Wearable ECG and AFib](/quantified-self/wearable-ecg-afib/) | `commercial` | Most wearable metrics are wellness features; a few specific features hold FDA authorisations (see [General wellness](/regulation/fda-general-wellness/)). |
| Exercise, nutrition and sleep | [Sleep](/lifestyle/sleep/) | `commercial` | Behaviours, not regulated products. WHO published physical-activity and sedentary-behaviour guidelines in 2020 (Bull 2020). |
| Approved peptide drugs | [Semaglutide](/peptides/semaglutide/) | `commercial` | FDA says unapproved versions of GLP-1 drugs are not reviewed for safety, effectiveness or quality before marketing. |
| Experimental peptide use | [BPC-157](/peptides/bpc-157/) | `highly-experimental` | FDA lists several research peptides in Category 2 or as withdrawn nominations. See [Category 2](/regulation/fda-503a-category-2/). |
| Neurofeedback and non-invasive tools | [Neurofeedback](/neurohacking/noninvasive/neurofeedback/) | `commercial` | US biofeedback devices are Class II (21 CFR 882.5050). Clearance does not settle efficacy for each use. |
| Exoskeletons | [Exoskeletons](/bionic/exoskeletons/) | `commercial` | Powered lower-extremity exoskeletons are prescription Class II devices with special controls (21 CFR 890.3480). |
| Powered prostheses | [Powered lower-limb prostheses](/bionic/powered-lower-limb-prostheses/) | `clinical-partial` | External limb prosthetic components are Class I and 510(k)-exempt (21 CFR 890.3420). |
| Implanted brain-computer interfaces | [Utah array](/neurohacking/bci/utah-array/), [Neuralink N1](/neurohacking/bci/neuralink-n1/) | `early-clinical` | A cortical array holds 510(k) K110010 (2011), but chronic BCI use is investigational. Two people with tetraplegia controlled a robotic arm in a feasibility study (Hochberg 2012). |
| Somatic gene editing | [Casgevy](/genetic/casgevy/) | `commercial` | FDA approved Casgevy for sickle cell disease on 8 December 2023, the first FDA-approved treatment using this kind of genome editing. |
| Heritable genome editing and enhancement | [Germline editing ethics](/genetic/germline-editing-ethics/) | `highly-experimental` | Not an approved clinical practice. WHO published a governance framework on 12 July 2021. No method is described here. |
| Extend (healthspan) | [Hallmarks of aging](/goals/longevity/hallmarks-of-aging/) | — | A goal, not a method, so it carries no maturity label in this matrix. |

## How to read it

- The same area can span several labels: a cleared device and an experimental use of it are different things.
- A label never implies that something works for a given person. Use the page's `evidenceLevel` and sources for that.
- Labels are set page by page and change when sources change; this matrix copies them as of the review date.

## Not stated here

No ranking of products or vendors, and no market-size or adoption figures.

This page does not give doses, titration schedules, injection or implantation technique, preparation steps, or places to purchase a product.

## See also

- [Evidence and safety](/overview/evidence-and-safety/)
- [Editorial policy](/policies/editorial/)
