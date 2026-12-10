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
