---
title: "RFID and NFC implants"
titleZh: "RFID 与 NFC 植入"
description: "Subdermal identification and payment chips: VeriChip regulation, Warwick 1998, workplace and Swedish adoption reports, cloning risks, and what the evidence does not show."
entityType: "topic"
domain: "cyborg"
domains:
  - "cyborg"
aliases:
  - "RFID implant"
  - "NFC implant"
  - "microchip implant"
  - "VeriChip"
evidenceLevel: "B"
layer: "augment"
goals:
  - enhance
maturity: "commercial"
regulatoryStatus: "US Class II device category exists for implantable RF transponders for patient identification (21 CFR 880.6300; special controls guidance Dec 2004). Hobbyist access chips are often sold outside medical pathways. Several US states ban forced employee microchipping (e.g. Wisconsin 2006)."
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://www.cnn.com/TECH/computing/9808/28/armchip.idg/index.html"
    title: "CNN/IDG (28 Aug 1998). Kevin Warwick plants chip in arm"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.ecfr.gov/current/title-21/chapter-I/subchapter-H/part-880/subpart-G/section-880.6300"
    title: "21 CFR 880.6300 Implantable radiofrequency transponder system for patient identification"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.fda.gov/medical-devices/guidance-documents-medical-devices-and-radiation-emitting-products/implantable-radiofrequency-transponder-system-patient-identification-and-health-information-class-ii"
    title: "FDA Class II Special Controls Guidance: Implantable RF Transponder System (10 Dec 2004)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/32164995/"
    title: "Fram BR et al. (2020). On Emerging Technology: What to Know When Your Patient Has a Microchip in His Hand. J Hand Surg Am 45(7):645-649"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/16929037/"
    title: "Halamka J et al. (2006). The security implications of VeriChip cloning. J Am Med Inform Assoc 13(6):601-7"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/18802863/"
    title: "Foster KR, Jaeger J (2008). Ethical implications of implantable RFID tags in humans. Am J Bioeth 8(8):44-8"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://web.archive.org/web/20170811064350/http://www.pressherald.com/2017/07/25/companys-new-perk-for-employees-microchip-implants/"
    title: "AP via Portland Press Herald / Wayback (25 Jul 2017 archived). Three Square Market chip party; >50 volunteers"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.independent.co.uk/tech/sweden-cyborg-rfid-chips-biohackers-biohax-a8601601.html"
    title: "Independent (26 Oct 2018). Biohax reports >4,000 installs in Sweden"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.bbc.co.uk/news/business-61008730"
    title: "BBC (11 Apr 2022). Microchip implants for payment; Walletmor >500 sold"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.networkworld.com/article/839113/network-security-wisconsin-law-bars-forced-rfid-implants.html"
    title: "Network World (12 Jun 2006). Wisconsin law bars forced RFID implants ($10,000/day)"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/32426543/"
    title: "Gangadharbatla H (2020). Biohacking… adoption of embedded technologies. Heliyon 6(5):e03931"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/21388467/"
    title: "Baker MA et al. (2011). Evaluation of magnetic resonance safety of veterinary RFID devices at 1 T. Vet Radiol Ultrasound 52(2):161-7"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://docs.legis.wisconsin.gov/2005/related/acts/482.pdf"
    title: "2005 Wisconsin Act 482 — Wis. Stat. §146.25 forced microchip ban; ≤$10,000/day"
    accessed: "2026-12-10"
    type: "primary"
sidebar:
  order: 3
---

RFID and NFC implants are rice-grain passive transponders placed under the skin—usually in the hand—to open doors, store an ID pointer, or (in some products) make contactless payments. They do not read the brain. This page covers history, regulation, adoption reports, and security. **It does not describe placement technique or sellers’ catalogues.**

## At a glance

| Question | Short answer | Evidence |
| --- | --- | --- |
| Early human demo | Kevin Warwick had an RFID-style chip implanted Aug 1998 at Reading (CNN). | CNN 1998 |
| US device class | Implantable RF transponder systems for patient ID are Class II (21 CFR 880.6300). | eCFR |
| VeriChip security | Halamka et al. (2006): spoofable; use for identification not authentication. | JAMIA |
| Workplace trial | Three Square Market (2017): &gt;50 of ~85 staff volunteered; BioHax partner. | AP |
| Sweden scale | Biohax reported &gt;4,000 installs by Oct 2018 (Independent). | Independent |
| Payment implants | Walletmor told BBC it sold &gt;500 payment chips (2022 article). | BBC |

## What they are

Passive implants harvest power from a nearby reader. RFID and NFC differ mainly by frequency and protocol; consumer “chip in hand” products often use NFC so phones and access readers can interrogate them. Fram et al. (*J Hand Surg Am* 2020; PMID 32164995) write for hand surgeons seeing these devices in clinic: rice-sized implants are most commonly placed in the **subcutaneous dorsal first web space**, and the authors present radiographic/clinical images from a patient who arrived with acute metacarpal and phalangeal fractures plus an RFID chip. They list FDA-era (2004 approval framing) potential risks: adverse tissue reaction, migration, information-security compromise, electrical hazards, and **MRI incompatibility**. That is a surgical-clinic primer—not an endorsement of DIY implantation.

## History and industry snapshots

- **1998.** Warwick’s building-automation demo (CNN).
- **2004–2008.** VeriChip medical ID product and ethics/security literature (Foster 2008; Halamka 2006).
- **2017.** Three Square Market “chip party” (AP): voluntary implants for door/computer/snack access; privacy scholars warned about function creep.
- **2018.** Swedish Biohax scale claim (&gt;4,000) and rail-ticket use narratives (Independent).
- **2022.** Payment-focused implants (Walletmor; BioTeq &gt;500 UK implants claimed to BBC).

Gangadharbatla (2020, N=1063 survey) modelled acceptance with perceived usefulness, ease of use, self-efficacy, risk and privacy concerns.

## Regulation and coercion

21 CFR 880.6300 defines a Class II implantable RF transponder system that stores a unique electronic ID used to look up health information in a database. **2005 Wisconsin Act 482** created Wis. Stat. **§146.25**: no person may require a microchip implant; forfeiture not more than **$10,000**, each day a separate offense (Act PDF; Network World contemporaneous coverage)—illustrating early US concern about coercion even when voluntary workplace chips later appeared.


## Security snapshot (Halamka 2006)

Halamka et al. (*JAMIA* 2006) argued VeriChip-style implantable identifiers are suitable for **identification** (pointing to a record) but not for **authentication**, because the static ID can be skimmed and spoofed. That framing still shapes critiques of workplace and payment chips that rely on unauthenticated UIDs. Modern NFC payment products may add tokenization at the payment network layer—but the implant itself often still presents a cloneable identifier to local readers unless the product documentation proves otherwise.

## Controversies and risks

- **Cloning / spoofing** of static IDs (Halamka 2006).
- **MRI artefact and migration** concerns (Fram 2020; veterinary RFID MRI data in Baker 2011 is animal evidence only).
- **Surveillance fears** versus short read-range physics (BBC interview comments).
- **Infection and foreign-body reaction** as with any implant—quantitative hobbyist complication registries remain sparse in peer-reviewed literature opened for this page.

## Evidence summary

| Claim | Grade | Basis |
| --- | --- | --- |
| Passive RFID/NFC implants can function as access tokens in humans | B/E | Case series, journalism, device regulation |
| VeriChip-style IDs are cloneable over the air | B | Halamka 2006 |
| Forced workplace implants banned in Wisconsin (≤$10,000/day) | Legal fact | Wis. Act 482 / §146.25 |
| Large controlled trials of hobbyist implants for health outcomes | No evidence found | — |

## Open questions

- Do modern NFC payment implants change the Halamka-era spoofing picture, or do static UIDs remain cloneable in practice?
- What is the peer-reviewed complication rate for hobbyist hand chips versus Class II medical ID devices?
- How should occupational-health regulators treat “voluntary” workplace chips when refusal carries career cost?
- Which MRI field strengths and sequences are actually safe for which glass-capsule designs in humans (veterinary data do not settle this)?


## Limits

This page does not give doses, titration schedules, injection or implantation technique, preparation steps, or places to purchase a product.

## See also

- [Grinder implants](/cyborg/grinder-implants/)
- [Magnet implants](/cyborg/magnet-implants/)
- [Implant biocompatibility and regulation](/cyborg/implant-biocompatibility-regulation/)
- [Cyborg overview](/cyborg/)
- [Medical disclaimer](/disclaimer/)
