---
title: "NTLA-2001 (nex-z): in vivo CRISPR editing for ATTR amyloidosis"
titleZh: "NTLA-2001（nex-z）：针对 ATTR 淀粉样变的体内 CRISPR 编辑"
description: "First in vivo CRISPR therapy trials in people: single-infusion TTR knockout, phase 1 results in polyneuropathy and cardiomyopathy, the 2025 liver-safety clinical hold, and its lifting."
entityType: "trial"
domain: "genetic"
domains:
  - "genetic"
aliases:
  - "nex-z"
  - "nexiguran ziclumeran"
  - "NTLA-2001"
  - "MAGNITUDE"
  - "in vivo CRISPR"
evidenceLevel: "B"
layer: "intervene"
goals:
  - restore
maturity: "early-clinical"
regulatoryStatus: "Investigational. The MAGNITUDE phase 3 trial was placed on FDA clinical hold on 29 October 2025 and the hold was lifted on 2 March 2026 (company announcement)."
nctId: "NCT04601051"
phase: "Phase 1"
trialStatus: "Completed (registry, read 2026-12-10)"
sponsor: "Intellia Therapeutics"
interventions:
  - "NTLA-2001 (nexiguran ziclumeran), single intravenous infusion, CRISPR-Cas9 in vivo editing of TTR"
conditions:
  - "Hereditary transthyretin amyloidosis with polyneuropathy"
  - "Transthyretin amyloid cardiomyopathy"
enrollment: "72 actual (phase 1)"
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/22745249/"
    title: "Jinek M et al. (2012). A programmable dual-RNA-guided DNA endonuclease in adaptive bacterial immunity. Science"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/29972753/"
    title: "Adams D et al. (2018). Patisiran, an RNAi Therapeutic, for Hereditary Transthyretin Amyloidosis. N Engl J Med"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/30145929/"
    title: "Maurer MS et al. (2018). Tafamidis Treatment for Patients with Transthyretin Amyloid Cardiomyopathy. N Engl J Med"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/34215024/"
    title: "Gillmore JD et al. (2021). CRISPR-Cas9 In Vivo Gene Editing for Transthyretin Amyloidosis. N Engl J Med"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/39555828/"
    title: "Fontana M et al. (2024). CRISPR-Cas9 Gene Editing with Nexiguran Ziclumeran for ATTR Cardiomyopathy. N Engl J Med"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://clinicaltrials.gov/study/NCT04601051"
    title: "ClinicalTrials.gov NCT04601051: NTLA-2001 phase 1 in ATTRv-PN and ATTR-CM"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://clinicaltrials.gov/study/NCT06128629"
    title: "ClinicalTrials.gov NCT06128629: MAGNITUDE, phase 3 of NTLA-2001 in ATTR-CM"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.sec.gov/Archives/edgar/data/1652130/000119312526084309/d101756dex992.htm"
    title: "Intellia press release (SEC exhibit 99.2): FDA lifts clinical hold on MAGNITUDE, 2 March 2026"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.biopharmadive.com/news/intellia-fda-lifts-hold-nex-z-crispr-ttr-amyloidosis/810584/"
    title: "BioPharma Dive: FDA lifts hold on an Intellia CRISPR drug trial (27 January 2026)"
    accessed: "2026-12-10"
    type: "secondary"
sidebar:
  order: 21
---

NTLA-2001 (nexiguran ziclumeran, "nex-z") is a CRISPR-Cas9 therapy delivered by a single intravenous infusion to switch off the TTR gene in the liver, aimed at transthyretin (ATTR) amyloidosis. Unlike exa-cel, cells are not removed from the patient: the editor is delivered into the body. This page summarises the phase 1 results, the phase 3 programme, and the safety problem that paused it. It is not a treatment guide.

## At a glance

| Question | Short answer | Evidence |
| --- | --- | --- |
| What does it do? | Knocks out TTR in the liver to lower the amyloid-forming protein | B |
| First human data (2021) | Mean serum TTR fell 52% and 87% at day 28 in two dose groups, with few mild adverse events | B |
| Cardiomyopathy phase 1 (2024) | Serum TTR −89% at 28 days and −90% at 12 months in 36 patients | B |
| Phase 3 status | MAGNITUDE (NCT06128629) is registered as recruiting; the FDA clinical hold of 29 October 2025 was lifted on 2 March 2026 | Registry; company release |
| Main safety signal | Severe liver injury in one phase 3 participant, who was hospitalised and later died (press report) | Secondary report |

## Background

ATTR amyloidosis is caused by misfolded transthyretin protein. Existing options named in the literature include tafamidis, which in the ATTR-ACT trial was associated with lower all-cause mortality than placebo (29.5% vs 42.9%; hazard ratio 0.70; 95% CI 0.51 to 0.96) in transthyretin amyloid cardiomyopathy ([Maurer 2018](https://pubmed.ncbi.nlm.nih.gov/30145929/)), and the RNAi therapy patisiran, which improved mNIS+7 (difference −34.0 points; P<0.001 at 18 months) in hereditary ATTR with polyneuropathy ([Adams 2018](https://pubmed.ncbi.nlm.nih.gov/29972753/)). The rationale for NTLA-2001 is a single treatment that lowers TTR lastingly. The editing approach builds on programmable Cas9 cleavage ([Jinek 2012](https://pubmed.ncbi.nlm.nih.gov/22745249/)).

## Design

- **Phase 1 (NCT04601051).** Sponsor: Intellia Therapeutics; start 5 November 2020; two-part, open-label, single ascending dose then single-dose expansion in hereditary ATTR with polyneuropathy and ATTR cardiomyopathy; 72 enrolled; status completed, September 2025 (registry, read 10 December 2026). Primary outcomes are adverse events and laboratory and safety measurements up to day 730.
- **Phase 3 (NCT06128629, MAGNITUDE).** Randomised, double-blind, placebo-controlled, started 13 December 2023, estimated 1,200 participants with ATTR-CM; primary outcome a composite of cardiovascular mortality and cardiovascular events; registry status recruiting, last updated 4 November 2026.

## Results as published

- **First-in-human (2021).** In patients with hereditary ATTR amyloidosis with polyneuropathy, serial assessments during the first 28 days showed few adverse events, all mild. At day 28 the mean reduction from baseline in serum TTR was 52% (range 47 to 56) in the lower-dose group and 87% (range 80 to 96) in the higher-dose group ([Gillmore 2021](https://pubmed.ncbi.nlm.nih.gov/34215024/)).
- **ATTR-CM (2024).** 36 patients received nex-z and completed at least 12 months of follow-up; 50% were NYHA class III and 31% had variant ATTR-CM. Serum TTR fell by a mean of 89% (95% CI −92 to −87) at 28 days and 90% (−93 to −87) at 12 months. Adverse events were reported in 34 patients; five had transient infusion reactions and two had transient liver-enzyme elevations judged treatment-related. Serious adverse events, mostly consistent with ATTR-CM, occurred in 14 patients. NT-proBNP changed by a geometric mean factor of 1.02 (0.88–1.17), the 6-minute walk distance changed by a median of 5 m, and 92% of patients had improvement or no change in NYHA class ([Fontana 2024](https://pubmed.ncbi.nlm.nih.gov/39555828/)).

## The 2025 clinical hold

The FDA placed clinical holds on MAGNITUDE and MAGNITUDE-2 on 29 October 2025, after a participant dosed in MAGNITUDE developed grade 4 liver transaminase elevations and increased total bilirubin that met the trial's pausing criteria. Mitigation measures agreed with the FDA included enhanced liver-test monitoring, guidance on short-term steroids, and exclusion of patients with certain liver abnormalities; MAGNITUDE added exclusions for recent cardiovascular instability and ejection fraction under 25%. The hold on MAGNITUDE-2 was lifted in January 2026 and the hold on MAGNITUDE on 2 March 2026 ([Intellia release](https://www.sec.gov/Archives/edgar/data/1652130/000119312526084309/d101756dex992.htm)). BioPharma Dive reported that the pause followed serious liver toxicity that resulted in the death of a trial participant ([BioPharma Dive](https://www.biopharmadive.com/news/intellia-fda-lifts-hold-nex-z-crispr-ttr-amyloidosis/810584/)).

## Limitations

- **Early, uncontrolled data.** The phase 1 studies are small, open-label, and measure TTR and safety rather than outcomes. In ATTR-CM, the 12-month changes in NT-proBNP and walking distance were small.
- **Permanent edit.** Liver editing cannot be undone, so late effects matter; the 2025 liver events show that risk is real.
- **Efficacy unproven.** Phase 3 has no results.
- **Secondary reporting.** The death is reported by a news outlet; the company release gives the clinical findings and mitigation but the excerpt reviewed here did not state the outcome.

## What it means for biohackers

- This is the first line of in vivo editing in people and it already shows a serious, rare toxicity; it is a reason for caution about any unregulated "gene editing" offer.
- The evidence is about a rare disease and a specific target; it does not support editing to "lower protein X" in healthy people.
- Follow registry status and regulator statements, not press headlines alone.

## Evidence summary

| Claim | Grade | Basis |
| --- | --- | --- |
| A single infusion reduced serum TTR by about 90% | B | Phase 1, 36 patients |
| It improves clinical outcomes in ATTR-CM | none found | Phase 3 not reported |
| It is safe | uncertain | Mostly mild events in phase 1; severe liver injury in phase 3 |

## Limits

This page gives no dose, lipid-nanoparticle details, procedures or product sourcing. Dose groups are described only as lower and higher.

## See also

- [Exa-cel (Casgevy) and the CLIMB trials](/trials/casgevy-climb/)
- [Jinek 2012 and CRISPR](/studies/jinek-2012-crispr/)
- [Clinical trials library](/trials/)
- [Genetic overview](/genetic/)
- [Evidence and safety](/overview/evidence-and-safety/)
