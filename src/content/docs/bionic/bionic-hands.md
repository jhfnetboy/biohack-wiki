---
title: "Bionic hands"
titleZh: "仿生手"
description: "Multi-articulating myoelectric prosthetic hands compared on design and published bench tests, with control methods, abandonment data, sensory feedback and US regulation."
entityType: "comparison"
domain: "bionic"
domains:
  - "bionic"
aliases:
  - "multi-articulating hand"
  - "myoelectric hand"
  - "prosthetic hand"
  - "dexterous prosthetic hand"
evidenceLevel: "B"
layer: "augment"
goals:
  - "restore"
maturity: "commercial"
invasiveness: "noninvasive"
deviceClass: "I"
regulatoryStatus: "In the US, powered prosthetic hands are Class I external limb components (product code IQZ) exempt from 510(k) under 21 CFR 890.3420."
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/24013909/"
    title: "Belter JT et al. (2013). Mechanical design and performance specifications of anthropomorphic prosthetic hands: a review. J Rehabil Res Dev 50(5):599-618 doi:10.1682/jrrd.2011.10.0188"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/39617917/"
    title: "Siegel JR et al. (2024). A performance evaluation of commercially available and 3D-printable prosthetic hands: a comparison using the anthropomorphic hand assessment protocol. BMC Biomed Eng 6(1):11 doi:10.1186/s42490-024-00086-w"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/36701412/"
    title: "Simon AM et al. (2023). Myoelectric prosthesis hand grasp control following targeted muscle reinnervation in individuals with transradial amputation. PLoS One 18(1):e0280210 doi:10.1371/journal.pone.0280210"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/19211469/"
    title: "Kuiken TA et al. (2009). Targeted muscle reinnervation for real-time myoelectric control of multifunction artificial arms. JAMA 301(6):619-28 doi:10.1001/jama.2009.116"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/17979010/"
    title: "Biddiss EA et al. (2007). Upper limb prosthesis use and abandonment: a survey of the last 25 years. Prosthet Orthot Int 31(3):236-57 doi:10.1080/03093640600994581"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/33377803/"
    title: "Salminger S et al. (2022). Current rates of prosthetic usage in upper-limb amputees - have innovations had an impact on device acceptance?. Disabil Rehabil 44(14):3708-3713 doi:10.1080/09638288.2020.1866684"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/25298320/"
    title: "Tan DW et al. (2014). A neural interface provides long-term stable natural touch perception. Sci Transl Med 6(257):257ra138 doi:10.1126/scitranslmed.3008669"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/32348644/"
    title: "Ortiz-Catalan M et al. (2020). Self-Contained Neuromusculoskeletal Arm Prostheses. N Engl J Med 382(18):1732-1738 doi:10.1056/NEJMoa1917537"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://api.fda.gov/device/classification.json?search=product_code:IQZ"
    title: "openFDA classification: Hand, External Limb Component, Powered (IQZ), Class 1, 21 CFR 890.3420, 510(k)-exempt"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.ecfr.gov/current/title-21/chapter-I/subchapter-H/part-890/subpart-D/section-890.3420"
    title: "21 CFR 890.3420: External limb prosthetic component (eCFR)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/29062019/"
    title: "Hargrove LJ et al. (2017). Myoelectric Pattern Recognition Outperforms Direct Control for Transhumeral Amputees with Targeted Muscle Reinnervation: A Randomized Clinical Trial. Sci Rep 7(1):13840 doi:10.1038/s41598-017-14386-w"
    accessed: "2026-12-10"
    type: "primary"
noindex: true
head:
  - tag: "meta"
    attrs:
      name: "robots"
      content: "noindex, follow"
sidebar:
  order: 4
---
"Bionic hand" usually means a multi-articulating myoelectric prosthetic hand: each finger, or groups of fingers, is driven by small motors, and the user selects grips with muscle signals from the residual limb. This page compares hands only on what published, independent studies have measured. It is not a buying guide and gives no prices.

## At a glance

| Question | Short answer | Evidence |
| --- | --- | --- |
| How do commercial hands differ? | Number of actuators, joint coupling, weight and grip force trade off against each other. | Engineering review |
| Do commercial hands outperform 3D-printed ones? | In one bench test, commercial hands generally performed better on several grasp types. | Bench study |
| How are they controlled? | Direct EMG control, pattern recognition, and surgery such as TMR to add signal sites. | B |
| Do people keep using them? | Many do not: one cohort found 44% rejection; reviews report about 23% rejection of electric devices in adults. | B |
| Can they feel? | Not as standard; implanted sensory feedback is experimental. | B |

## Design comparison

Belter et al. (2013) analysed the finger design, kinematics, joint coupling and actuation of several commercial hands, including the Vincent, i-Limb, i-Limb Pulse, Bebionic, Bebionic v2 and Michelangelo. They highlighted trade-offs between the number of actuators, hand complexity, weight and grasp force. Siegel et al. (2024) benchmarked three clinically prescribable hands (Össur i-Limb Quantum, RSL Steeper BeBionic V3 and PSYONIC Ability Hand) against open-source 3D-printed hands using the Anthropomorphic Hand Assessment Protocol.

| Comparison | Source | Finding |
| --- | --- | --- |
| Commercial hand mechanics | Belter 2013 | Design trade-offs among actuators, complexity, weight and grip force; rules of thumb for designers. |
| Commercial vs 3D-printed hands | Siegel 2024 | 3D-printed hands generally underperformed in cylindrical, diagonal volar, extension and spherical grips, likely due to design or build quality. |

Product specifications, prices and warranties change often and are not listed here.

## Control

- **Myoelectric control.** Electrodes in the socket read muscle signals. See [myoelectric control and pattern recognition](/bionic/emg-pattern-recognition/).
- **TMR.** Kuiken et al. (2009) showed multi-motion control after TMR in higher-level amputations. Simon et al. (2023) found that in 8 transradial amputees using a multi-articulating hand with pattern recognition, three of five outcome measures improved 9 to 12 months after TMR. See [TMR and osseointegration](/bionic/tmr-osseointegration/).
- **Randomised home trial.** Hargrove et al. (2017) compared pattern recognition with direct control in 8 transhumeral amputees with TMR in a randomised cross-over home trial (6–8 weeks per method): pattern recognition was better on two functional tests, and 7 of 8 participants preferred it.

- **Implanted interfaces.** Bone-anchored arms with implanted electrodes have been used daily for years in small studies (Ortiz-Catalan 2020).

## Use and abandonment

- Biddiss et al. (2007) reviewed 25 years of surveys: rejection rates in adults were 26% for body-powered and 23% for electric devices, with wide variation between studies.
- Salminger et al. (2022) found 44% rejection in a cohort, with comfort and weight the commonest complaints and no improvement after 2006.

## Sensory feedback

Commercial hands generally do not give the user a natural sense of touch. Implanted nerve interfaces have produced stable touch sensations for more than a year in small studies (Tan 2014). See [sensory feedback for prostheses](/bionic/sensory-feedback/).

## Regulation

- **United States.** Powered prosthetic hands are Class I devices (product code IQZ, "Hand, External Limb Component, Powered") under 21 CFR 890.3420 and are exempt from 510(k), so they do not appear in the FDA clearance database. A De Novo category exists for upper-extremity prostheses with multiple simultaneous degrees of freedom controlled by EMG (see [myoelectric control](/bionic/emg-pattern-recognition/)).
- **EU, China, Thailand.** Not checked for this page.

## Controversies and risks

- **Comfort and weight** were the commonest complaints among users in one cohort (Salminger 2022).
- **Lab vs life.** Bench grasp tests do not measure durability, reliability or daily usefulness.
- **3D-printed hands** are cheaper and customisable but performed worse in bench grasp tests (Siegel 2024).

## Evidence summary

| Claim | Grade | Basis |
| --- | --- | --- |
| Commercial multi-articulating hands differ in mechanical trade-offs | Unrated (engineering) | Bench and design reviews |
| TMR improves hand-grasp control for transradial amputees | B | Small pre-post study (n = 8) |
| Prosthesis abandonment remains common | B | Survey reviews and cohorts |

Grades follow this wiki's [evidence scale](/overview/evidence-and-safety/).

## Open questions

- Can comfort and weight, the commonest user complaints in one cohort, be improved without losing function?
- Do bench grasp-test results predict daily usefulness and reliability at home?
- Can low-cost 3D-printed hands close the performance gap seen in bench tests?

## Limits

This page does not give doses, titration schedules, injection or implantation technique, preparation steps, or places to purchase a product. It gives no prices or fitting advice.

## See also

- [Prosthetics and assistive technology](/bionic/)
- [Myoelectric control and pattern recognition](/bionic/emg-pattern-recognition/)
- [Sensory feedback for prostheses](/bionic/sensory-feedback/)
- [TMR and osseointegration](/bionic/tmr-osseointegration/)
- [Editorial policy](/policies/editorial/)
- [Medical disclaimer](/disclaimer/)
