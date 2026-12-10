---
title: "Payment implants"
titleZh: "支付植入"
description: "Contactless payment chips under the skin: Walletmor and BioTeq claims, NFC vs card RFID, survey openness, and security limits of short-range implants."
entityType: "topic"
domain: "cyborg"
domains:
  - "cyborg"
aliases:
  - "Walletmor"
  - "payment chip implant"
  - "NFC payment implant"
evidenceLevel: "E"
layer: "augment"
goals:
  - enhance
maturity: "commercial"
regulatoryStatus: "Payment implants are fintech/hardware products, not FDA-approved therapies. Card-network and medical-device rules may both apply depending on design and claims. No implantation instructions here."
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://www.bbc.co.uk/news/business-61008730"
    title: "BBC (11 Apr 2022). Microchip implants that let you pay with your hand"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.independent.co.uk/tech/sweden-cyborg-rfid-chips-biohackers-biohax-a8601601.html"
    title: "Independent (2018). Swedish RFID lifestyle implants / Biohax"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/16929037/"
    title: "Halamka J et al. (2006). The security implications of VeriChip cloning. J Am Med Inform Assoc 13(6):601-7"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/32426543/"
    title: "Gangadharbatla H (2020). Embedded tech adoption survey"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/36478943/"
    title: "Heffernan KJ et al. (2022). Insertables socio-technical context"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/32164995/"
    title: "Fram BR et al. (2020). Hand microchip clinical overview"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://web.archive.org/web/20170811064350/http://www.pressherald.com/2017/07/25/companys-new-perk-for-employees-microchip-implants/"
    title: "AP (2017). Workplace chip payments for snacks precursor"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.ecfr.gov/current/title-21/chapter-I/subchapter-H/part-880/subpart-G/section-880.6300"
    title: "21 CFR 880.6300 (medical ID transponders — different intended use)"
    accessed: "2026-12-10"
    type: "primary"
sidebar:
  order: 8
---

Payment implants put a contactless NFC or RFID element under the skin so a hand can act like a bank card or phone wallet. Vendors pitch convenience; critics ask about security, revocation, and medical risk. **No prices or implant steps on this wiki.**

## At a glance

| Claim from sources | Detail | Source |
| --- | --- | --- |
| Walletmor | British–Polish firm; BBC 2022: company said it sold **>500** payment implants | BBC |
| BioTeq | UK firm; founder told BBC **>500** implants performed in the UK | BBC |
| Survey openness | BBC cites 2021 UK/EU survey of **>4,000** people: **51%** would consider an implant | BBC |
| Adoption predictors | N=1,063: usefulness, ease, self-efficacy, **risk**, **privacy**, age, gender predict embedded-tech intent | Gangadharbatla 2020 |
| Physics | Short-range magnetic coupling; not GPS tracking like a phone | BBC interview physics |
| Spoofing heritage | Earlier medical RFID IDs were cloneable | Halamka 2006 |

## How they differ from medical ID chips

Medical implantable RF transponders (21 CFR 880.6300) store a pointer to health records. Payment implants tokenise or emulate card credentials for merchants. Loss/theft models differ: you cannot freeze a chip as easily as a card without issuer processes, and explant is a procedure.

## Adoption snapshots

BBC (2022) profiles users paying in shops with a wave of the hand and quotes Walletmor’s CEO on beach-to-grocery universality wherever contactless works. Independent (2018) covered Swedish lifestyle RFID including rail tickets via Biohax. Workplace snack payments (AP 2017) were an earlier organisational use case.

Gangadharbatla (*Heliyon* 2020; PMID 32426543) surveyed **N=1,063** respondents on factors influencing adoption of **embedded** (in-body) technologies. Age, gender, perceived usefulness, perceived ease of use, embedded-technology self-efficacy, **risk**, and **privacy concerns** all predicted adoption intent in that revised Technology Acceptance Model. Journalism “51% would consider an implant” figures (BBC-cited 2021 survey) should be read beside this peer-reviewed finding that **risk and privacy** are not side notes—they are statistically linked predictors of whether people say yes.

## Timeline

| Year | Snapshot | Source |
| --- | --- | --- |
| 2004–2008 | Medical ID RFID pathway and spoofing literature (VeriChip era) | 21 CFR; Halamka 2006 |
| 2017 | Workplace chips at Three Square Market (AP) blur payment/access use-cases | Wayback AP |
| 2018 | Biohax scale claims in Sweden reporting | Independent |
| 2022 | Walletmor / BioTeq payment-implant figures in BBC reporting | BBC |

Payment implants inherit the **cloneability lesson** from medical RFID IDs (Halamka 2006) unless tokenisation and cryptography are independently audited—company marketing claims are not such audits.


## Tokenisation caveat

Payment networks may tokenise card credentials after an implant tap, but that does not automatically make the implant’s local UID uncloneable. Security claims need vendor documentation that separates (1) local NFC UID behaviour from (2) network payment authorisation. Halamka’s identification-vs-authentication distinction still applies to door-access style uses.

## What “works in shops” does not prove

BBC (2022) documented users completing contactless purchases with implanted chips and cited vendor sale figures in the hundreds. That is **existence proof of a payment path**, not evidence of superior security, medical safety, or consumer protection versus phones/cards. Without published independent audits of local UID behaviour versus network tokenisation, convenience journalism should not be read as a security certification.

## Controversies

- Revocation after relationship or account changes.
- Pressure to implant for “frictionless” retail.
- Infection/MRI issues shared with other [RFID implants](/cyborg/rfid-nfc-implants/).
- Function creep into identity and access.


## Regulatory ambiguity

Payment implants sit at the intersection of **consumer NFC accessories**, **body modification**, and—when marketed with health claims—**medical-device** expectations. VeriChip-class medical ID tags are a defined US device type (21 CFR 880.6300); lifestyle payment chips generally are not. Halamka’s spoofing critique of implantable RF IDs remains relevant whenever a static UID is treated as authentication.

## Evidence summary

| Claim | Grade | Basis |
| --- | --- | --- |
| Commercial payment implants have been sold in the hundreds | Vendor claims via BBC | E |
| Majority willingness in one 2021 survey | BBC-cited survey | E/secondary |
| RCTs of health or financial outcomes | No evidence found | — |

## Open questions

- Do tokenised payment networks meaningfully reduce clone risk versus raw NFC UIDs (Halamka framing)?
- How many payment-implant users later request surgical removal after phone/wallet UX improves?
- Should consumer-protection agencies treat implant payment products as financial devices, medical devices, or both?


## Limits

This page does not give doses, titration schedules, injection or implantation technique, preparation steps, or places to purchase a product.

## See also

- [VeriChip and medical ID](/cyborg/verichip-and-medical-id/)
- [RFID and NFC implants](/cyborg/rfid-nfc-implants/)
- [Workplace microchipping](/cyborg/workplace-microchipping/)
- [Cyborg ethics and consent](/cyborg/cyborg-ethics/)
- [Medical disclaimer](/disclaimer/)
