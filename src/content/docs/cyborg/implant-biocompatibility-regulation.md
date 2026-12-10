---
title: "Implant biocompatibility and regulation"
titleZh: "植入生物相容性与监管"
description: "How medical implant materials are evaluated (ISO 10993), US RFID Class II rules, EU MDR Annex XVI aesthetics, and legal limits on extreme body modification."
entityType: "topic"
domain: "cyborg"
domains:
  - "cyborg"
aliases:
  - "ISO 10993"
  - "Annex XVI"
  - "body modification law"
  - "biocompatibility"
evidenceLevel: "B"
layer: "augment"
goals:
  - enhance
maturity: "commercial"
regulatoryStatus: "Medical implants follow device regulations (US FDA; EU MDR). Non-medical surgically invasive aesthetic implants may fall under EU MDR Annex XVI. Forced microchipping banned in some US states. England & Wales Court of Appeal (R v BM [2018] EWCA Crim 560) limits consent as a defence for serious body-modification injuries by non-clinicians."
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/use-international-standard-iso-10993-1-biological-evaluation-medical-devices-part-1-evaluation-and"
    title: "FDA (Sept 2023). Use of International Standard ISO 10993-1, Biological evaluation of medical devices - Part 1 (guidance; Docket FDA-2013-D-0350)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/use-international-standard-iso-10993-1-biological-evaluation-medical-devices-part-1-evaluation-and"
    title: "FDA. Use of International Standard ISO 10993-1, Biological evaluation of medical devices - Part 1 (guidance)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.ecfr.gov/current/title-21/chapter-I/subchapter-H/part-880/subpart-G/section-880.6300"
    title: "21 CFR 880.6300 Implantable RF transponder system"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.fda.gov/medical-devices/guidance-documents-medical-devices-and-radiation-emitting-products/implantable-radiofrequency-transponder-system-patient-identification-and-health-information-class-ii"
    title: "FDA Class II special controls guidance for implantable RF transponders (2004)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://webgate.ec.europa.eu/reqs2/public/v2/requirement/auxi/eu/32017R0745_stdmedi1_annex_16.pdf"
    title: "EU MDR 2017/745 Annex XVI (products without intended medical purpose)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.networkworld.com/article/839113/network-security-wisconsin-law-bars-forced-rfid-implants.html"
    title: "Network World (2006). Wisconsin forced RFID implant ban"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://ipsaloquitur.com/criminal-law/cases/r-v-bm/"
    title: "IPSA LOQUITUR case summary: R v BM [2018] EWCA Crim 560"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://caselaw.nationalarchives.gov.uk/ewca/crim/2018/560"
    title: "UK National Archives Caselaw: R v BM [2018] EWCA Crim 560"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/32164995/"
    title: "Fram BR et al. (2020). Microchip in hand — clinical/regulatory risks overview"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://abcnews.com/US/diy-biohacker-community-gathers-compare-implants-seek-cybernetic/story?id=119677409"
    title: "ABC News (2025). Clinician caution on unapproved DIY implants"
    accessed: "2026-12-10"
    type: "secondary"
sidebar:
  order: 6
---

Putting hardware in the body raises materials, infection, imaging, and legal questions. Medical manufacturers answer with biocompatibility standards and device submissions. DIY grinders often do not. This page maps the regulatory landscape without giving implantation instructions.

## At a glance

| Topic | Point | Source |
| --- | --- | --- |
| Materials testing | ISO 10993-1 biological evaluation framework; FDA guidance on its use | ISO; FDA |
| US RFID implants | Class II special controls pathway (21 CFR 880.6300) | eCFR; FDA guidance |
| EU non-medical implants | MDR Annex XVI lists surgically invasive anatomy-modifying products (excl. tattoo/piercing) | Annex XVI PDF |
| Forced chipping | Wisconsin 2006 ban example ($10k/day) | Network World |
| Extreme body mods | R v BM [2018] EWCA Crim 560: consent not a defence to GBH for certain modifications by a tattooist | Case commentaries |

## Biocompatibility (ISO 10993)

ISO 10993-1:2018 sets a framework for biological evaluation of medical devices based on nature and duration of body contact. FDA’s guidance *Use of International Standard ISO 10993-1…* (updated **September 2023**, Docket FDA-2013-D-0350) explains how sponsors should use that standard in US **PMA / HDE / IDE / 510(k) / De Novo** submissions for devices with direct or indirect body contact—aiming to judge whether materials pose an unacceptable adverse biological response. The 2023 update emphasises **risk-based** decisions on whether biocompatibility testing is needed, **chemical assessment** recommendations, test-article preparation for **submicron/nanotechnology** components and for **in situ polymerising / absorbable** materials, and recommendations when materials contact **intact skin** only. Tests may include cytotoxicity, sensitisation, implantation effects, and others selected by risk analysis. **Passing a coating anecdote on a forum is not ISO 10993.**

## Device regulation vs lifestyle chips

Cleared/approved implants (for example medical RFID ID systems, [Eversense](/cyborg/implantable-sensors/)) carry labelled indications, IFUs, and postmarket duties. Fram et al. (2020) reiterate FDA-noted risks for human microchips: tissue reaction, migration, security compromise, electrical hazards, MRI issues.

EU MDR **Annex XVI** brings certain products **without** an intended medical purpose into the device regime, including “products intended to be totally or partially introduced into the human body through surgically invasive means for the purpose of modifying the anatomy… with the exception of tattooing products and piercings.” That matters for some aesthetic implants; exact classification needs qualified regulatory advice.


## Annex XVI snapshot (EU)

EU MDR **Annex XVI** lists product groups without an intended medical purpose that nonetheless fall under device-like rules when they share risk profiles with medical devices. Aesthetic implants and some invasive products are the classic examples discussed in policy commentary. Lifestyle NFC chips marketed as “not medical devices” may still face biocompatibility and clinical-evaluation expectations when member states or notified bodies treat them as Annex XVI-adjacent. Exact classification is fact-specific; this wiki does not give compliance advice.

## Consent and criminal law (England & Wales example)

**R v BM [2018] EWCA Crim 560** (22 Mar 2018; Lord Burnett LCJ): a Wolverhampton tattooist and body piercer who added “body modification” faced Offences Against the Person Act 1861 **Section 18** counts for **ear removal**, **nipple removal**, and **tongue splitting**. The Crown accepted customer consent as fact; the legal question was whether consent could be a defence. The Court of Appeal held it could **not**, dismissed the appeal, and said creating a new exception for such procedures would be for **Parliament**—not a “natural extension” of tattooing/piercing. The judgment also records that prosecutors considered counts about **transdermal scalp implants** and inserting an object under the skin of a hand. Grinders should not assume “consent makes it legal” for invasive elective procedures outside medical practice.

## Coercion law (US example)

Wisconsin’s 2006 statute banning forced microchip implants (Network World) shows legislators separating voluntary augmentation from compelled chipping.

## Practical safety themes (non-howto)

Clinicians quoted in ABC’s Grindfest coverage emphasise infection, inflammation, removal difficulty, and MRI incompatibility. Medical tourism to lightly regulated zones adds further uncertainty.


## Quick map

| Layer | Example | Why it matters |
| --- | --- | --- |
| Biocompatibility | ISO 10993 series | Cytotoxicity, irritation, implantation tests |
| US device ID class | 21 CFR 880.6300 | Class II implantable RF patient-ID systems |
| EU non-medical | MDR Annex XVI | Device-like rules without medical purpose |
| Criminal law (E&W) | R v BM | Consent may not legalise serious elective body mods |
| Labour | State RFID coercion bans | Soft coercion vs formal force |


## Evidence summary

| Claim | Grade | Basis |
| --- | --- | --- |
| Medical implants require structured biocompatibility evaluation | Regulatory standard | ISO 10993; FDA Sept 2023 guidance |
| Some US states prohibit forced implants | Legal fact | Wisconsin 2006 |
| Consent always legalises serious DIY surgery in England & Wales | False per R v BM commentaries | Case law summaries |


## Two regulatory tracks (do not conflate)

| Track | Examples on this wiki | Typical oversight |
| --- | --- | --- |
| Medical implant / prosthesis | Cochlear implants; Class II RF medical ID (21 CFR 880.6300); Eversense CGM | Device/drug regulators; labelled MRI pathways |
| Lifestyle insertable | Payment NFC; fingertip magnets; hobbyist RFID | Body-mod practice; consumer law; often **no** MR Conditional label |

EU MDR **Annex XVI** can pull some non-medical products into device-like rules when they present similar risks—without converting them into therapeutic claims. See payment/workplace pages for soft-coercion themes.

## Open questions

- Will more member states treat consumer NFC implants as Annex XVI-adjacent products?
- Can ISO 10993 testing packages for lifestyle chips be published without implying therapeutic claims?
- How often do clinics refuse elective implant complication care when devices lack IFU/UDI trails?


## Limits

This page does not give doses, titration schedules, injection or implantation technique, preparation steps, or places to purchase a product. It is not legal advice.

## See also

- [Sensory augmentation](/cyborg/sensory-augmentation/)

- [RFID and NFC implants](/cyborg/rfid-nfc-implants/)
- [Grinder implants](/cyborg/grinder-implants/)
- [Cyborg overview](/cyborg/)
- [Medical disclaimer](/disclaimer/)
