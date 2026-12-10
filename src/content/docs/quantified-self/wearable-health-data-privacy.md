---
title: "Wearable health-data privacy"
titleZh: "可穿戴健康数据隐私"
description: "Who can see your wearable data: why most fitness and period apps fall outside HIPAA, the FTC Flo case and Health Breach Notification Rule, and what consumer health privacy protection exists."
entityType: "topic"
domain: "quantified-self"
domains:
  - "quantified-self"
aliases:
  - "Health data privacy"
  - "HIPAA"
  - "Health Breach Notification Rule"
  - "Data sharing"
evidenceLevel: "unrated"
layer: "observe"
goals:
  - restore
maturity: "commercial"
regulatoryStatus: "Most consumer wearable and app data are not covered by HIPAA. The FTC enforces against deceptive sharing and, since 2024, an updated Health Breach Notification Rule."
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://www.ftc.gov/news-events/news/press-releases/2021/01/developer-popular-womens-fertility-tracking-app-settles-ftc-allegations-it-misled-consumers-about"
    title: "FTC (13 Jan 2021). Developer of popular women's fertility-tracking app settles FTC allegations that it misled consumers about the disclosure of their health data"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.ftc.gov/news-events/news/press-releases/2021/06/ftc-finalizes-order-flo-health-fertility-tracking-app-shared-sensitive-health-data-facebook-google"
    title: "FTC (22 Jun 2021). FTC finalizes order with Flo Health, a fertility-tracking app that shared sensitive health data with Facebook, Google, and others"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.ftc.gov/legal-library/browse/cases-proceedings/192-3133-flo-health-inc"
    title: "FTC. In the Matter of Flo Health, Inc. (matter 192 3133), case closed 22 Jun 2021"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/31002321/"
    title: "Huckvale K et al. (2019). Assessment of the Data Sharing and Privacy Practices of Smartphone Apps for Depression and Smoking Cessation. JAMA Netw Open 2:e192542"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/30894349/"
    title: "Grundy Q et al. (2019). Data sharing practices of medicines related apps and the mobile ecosystem: traffic, content, and network analysis. BMJ 364:l920"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/31337762/"
    title: "Rocher L et al. (2019). Estimating the success of re-identifications in incomplete datasets using generative models. Nat Commun 10:3069"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.fiercehealthcare.com/health-tech/ftc-finalizes-changes-data-privacy-rule-step-scrutiny-digital-health-apps"
    title: "Landi H. FTC finalizes changes to data privacy rule to step up scrutiny of digital health apps. Fierce Healthcare 26 Apr 2024"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.atg.wa.gov/protecting-washingtonians-personal-health-data-and-privacy"
    title: "Washington State Attorney General: Protecting Washingtonians' Personal Health Data and Privacy (My Health My Data Act)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://arstechnica.com/tech-policy/2025/08/jury-finds-meta-broke-wiretap-law-by-collecting-data-from-period-tracker-app/"
    title: "Brodkin J. Meta illegally collected data from Flo period and pregnancy app, jury finds. Ars Technica 5 Aug 2025"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://therecord.media/judge-rejects-meta-attempt-overturn-flo-privacy-lawsuit"
    title: "Smalley S. Judge rejects Meta attempt to overturn Flo privacy verdict. The Record 17 Sep 2025"
    accessed: "2026-12-10"
    type: "secondary"
sidebar:
  order: 13
---

People assume the heart-rate, sleep, step and cycle data on their devices are protected like medical records. Mostly they are not. In the US, the main medical-privacy law (HIPAA) covers doctors, hospitals and insurers — not most consumer apps and wearables. This page explains who can see wearable data and what protection exists, using the regulator's own enforcement actions. It is general information, not legal advice.

## At a glance

| Question | Short answer |
| --- | --- |
| Does HIPAA cover my fitness tracker? | Usually not. HIPAA covers "covered entities" (clinicians, insurers), not most consumer apps. |
| Can an app share my data? | Many have, with analytics and ad firms, sometimes contrary to their own promises. |
| Who polices this in the US? | Mainly the FTC, under its deception authority and the Health Breach Notification Rule. |
| What changed recently? | The FTC updated the Health Breach Notification Rule in 2024 to cover health apps more clearly. |
| What can I do? | Read permissions, limit ad/analytics sharing, and prefer apps with clear data practices. |

## The HIPAA gap

HIPAA, the US health-privacy law, applies to "covered entities" — health-care providers, health plans and clearinghouses — and their business associates. A fitness band, a sleep app or a period tracker that you buy yourself is generally not a covered entity, so the data you log there do not get HIPAA protection. The same reading that is protected in your doctor's chart may be unprotected in a consumer app.

## What enforcement has shown: the Flo case

The clearest US example is the FTC's action against Flo Health. Its Flo Period & Ovulation Tracker had more than 100 million users.

- The FTC alleged that, despite promising privacy, Flo shared sensitive data — including the "app event" that a user was pregnant — with analytics and marketing firms including Facebook's and Google's analytics divisions, AppsFlyer and Flurry, and did not limit how they used it.
- Flo did not stop until a February 2019 news report prompted hundreds of complaints.
- The 2021 settlement requires Flo to get affirmative consent before sharing health data, to get an independent privacy review, and to tell affected users and have third parties destroy the shared data.
- Two commissioners argued the FTC should also have charged Flo under the **Health Breach Notification Rule**, which requires certain health apps to notify users after unauthorised disclosures.

## The Health Breach Notification Rule

The Health Breach Notification Rule requires vendors of personal health records and related entities that are not covered by HIPAA to notify users (and the FTC) when unsecured health data are disclosed without authorisation. In responding to the Flo comments, the FTC said it was reviewing how the Rule applies to apps; it later updated the Rule (finalised in 2024) to make clear it covers health and wellness apps and to treat unauthorised data sharing as a reportable "breach".

## Key studies and enforcement actions

| Item | Design or action | Result as reported | Main limits |
| --- | --- | --- | --- |
| Huckvale 2019 | Traffic analysis of 36 top-ranked apps for depression and smoking cessation | 25 of 36 apps had a privacy policy; data transmission to third parties was detected in 33 of 36; most transmissions went to Google and Facebook, and only 12 of 28 apps sending data to Google, and 6 of 12 sending to Facebook, disclosed it.[^huc] | Mental-health and smoking apps, not wearables; a 2018 snapshot. |
| Grundy 2019 | Network analysis of 24 medicines-related apps | 19 of 24 (79%) shared user data; 55 entities received data; third parties advertised the ability to share data with 216 "fourth parties"; some companies could aggregate and re-identify data.[^gru] | Medicines apps; small sample. |
| Rocher 2019 | Statistical modelling of re-identification | Estimated that 99.98% of Americans could be correctly re-identified in any dataset using 15 demographic attributes.[^roc] | A model on demographic data, not a health app; shows "anonymized" is not a guarantee. |
| FTC v. Flo Health (2021) | Federal settlement | See above: sharing of pregnancy-related app events with analytics and advertising firms contrary to privacy promises.[^ftc] | Settlement without admission of liability. |
| FTC v. GoodRx (2023) | Enforcement of the Health Breach Notification Rule for the first time | GoodRx agreed to a $1.5 million civil penalty for failing to report unauthorized disclosures of health data to Facebook, Google and others.[^fh] | Not a wearable company; shows the rule's reach. |
| FTC v. Premom (2023) | Settlement over a fertility app | The owner of Premom agreed to stop sharing data and pay $200,000 over sharing sensitive data with third parties and failing to notify consumers.[^fh] | Small penalty. |
| Updated Health Breach Notification Rule (26 April 2024) | Final rule | Clarifies that the rule covers health apps and connected devices not covered by HIPAA, including fitness trackers and data on sleep, fertility and fitness; the Commission vote was 3–2, with two commissioners dissenting that it exceeds statutory authority.[^fh] | Status after the 2025 change of administration was not checked here. |
| Washington My Health My Data Act (2023) | State law | First US privacy law focused on health data outside HIPAA; requires consent to collect and share, with a private right of action through the state Consumer Protection Act; regulated entities had to comply from 31 March 2024.[^wa] | One state; other states differ. |
| Frasco v. Flo Health (2025) | Private class action; Meta was the remaining defendant | A federal jury found in August 2025 that Meta violated the California Invasion of Privacy Act by collecting data from the Flo app without consent; Flo, Google and Flurry had settled; Meta said it disagreed and would explore legal options; the judge rejected Meta's bid to overturn the verdict in September 2025.[^ars][^rec] | Verdict on one state law; appeal status was not checked. |

## Controversies and open questions (extended)

- **Policies versus practice.** In the studies above, apps sent data to third parties that their policies did not mention, so reading a privacy policy is not a reliable guide.[^huc][^gru]
- **Anonymization.** The re-identification model suggests that removing names is not enough when other attributes remain.[^roc]
- **Who enforces?** Federal enforcement has relied on the FTC's deception and breach-notification powers, state laws such as Washington's add private lawsuits, and two FTC commissioners argued the 2024 rule overreaches.[^fh][^wa]
- **Wearable-specific evidence is thin.** Most empirical studies cited here examine health and mental-health apps rather than wrist wearables or smart rings.

## Practical privacy steps

- Check what a device or app shares with advertising and analytics partners, and turn off what you can.
- Be cautious with especially sensitive data (reproductive health, mental health, location).
- Prefer products that store data on-device or offer clear deletion and export.
- Remember that a privacy policy can change, and that "de-identified" data can sometimes be re-identified.

## Controversies and open questions

- **Scope.** Much consumer health data still sits outside both HIPAA and clear FTC rules.
- **Re-identification.** "Anonymous" health and location data can sometimes be linked back to a person.
- **Reproductive data.** After the 2022 US abortion-law changes, the legal risk of stored cycle and location data drew new attention.
- **Global variation.** Rules differ sharply by country; this page describes the US picture.

## Evidence summary

| Claim | Basis |
| --- | --- |
| Most consumer wearable/app data are outside HIPAA | US law (HIPAA scope) |
| A major period app shared reproductive data with ad/analytics firms | FTC/Flo 2021 |
| The FTC can act against deceptive health-data sharing | FTC enforcement |
| The Health Breach Notification Rule was updated to cover health apps | FTC, 2024 update |

This page is unrated for clinical evidence because it is about privacy and law, not a health intervention.

## Limits

This page does not give doses, titration schedules, injection or implantation technique, preparation steps, or places to purchase a product. It is general information about data privacy, not legal advice, and describes mainly the US framework.

## Open questions

- **Who is actually covered?** Most consumer wearable data falls outside medical-privacy law (e.g. HIPAA); the gaps between what users assume and what the law protects remain wide.
- **Can data be truly de-identified?** Location, heart-rate and cycle patterns can be re-identifying; how well anonymisation holds is contested.
- **What happens on acquisition or breach?** Where health data goes when a company is sold, or leaks, is often governed only by a changeable privacy policy.

## See also

- [Quantified self overview](/quantified-self/)
- [Cycle and fertility tracking](/quantified-self/cycle-tracking/)
- [Consumer wearables](/quantified-self/consumer-wearables/)
- [Home blood tests](/quantified-self/home-blood-tests/)
- [Evidence and safety](/overview/evidence-and-safety/)

[^huc]: Huckvale K et al., JAMA Netw Open 2019;2:e192542.
[^gru]: Grundy Q et al., BMJ 2019;364:l920.
[^roc]: Rocher L et al., Nat Commun 2019;10:3069.
[^ftc]: FTC, Flo Health case materials (see sources above).
[^fh]: Landi H, Fierce Healthcare, 26 April 2024, "FTC finalizes changes to data privacy rule to step up scrutiny of digital health apps".
[^wa]: Washington State Attorney General, "Protecting Washingtonians' Personal Health Data and Privacy" (My Health My Data Act FAQ).
[^ars]: Brodkin J, Ars Technica, 5 August 2025, "Meta illegally collected data from Flo period and pregnancy app, jury finds".
[^rec]: The Record from Recorded Future News, 17 September 2025, "Judge rejects Meta attempt to overturn Flo privacy verdict".
