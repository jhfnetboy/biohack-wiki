---
title: "Powered lower-limb prostheses"
titleZh: "动力下肢假肢"
description: "Motorised ankles and knees that add push-off power: the MIT bionic ankle, EMG-controlled robotic legs, lightweight designs and how the evidence and regulation stand."
entityType: "topic"
domain: "bionic"
domains:
  - "bionic"
aliases:
  - "bionic ankle"
  - "powered ankle-foot prosthesis"
  - "robotic leg"
  - "powered knee"
  - "active prosthesis"
evidenceLevel: "B"
layer: "augment"
goals:
  - "restore"
maturity: "clinical-partial"
invasiveness: "noninvasive"
deviceClass: "I"
regulatoryStatus: "In the US, external limb prosthetic components, including powered ones, are Class I and 510(k)-exempt under 21 CFR 890.3420 (openFDA classification)."
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/18002631/"
    title: "Au SK et al. (2007). Powered ankle-foot prosthesis for the improvement of amputee ambulation. Annu Int Conf IEEE Eng Med Biol Soc 2007:3020-6 doi:10.1109/IEMBS.2007.4352965"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/21752817/"
    title: "Herr HM et al. (2012). Bionic ankle-foot prosthesis normalizes walking gait for persons with leg amputation. Proc Biol Sci 279(1728):457-64 doi:10.1098/rspb.2011.1194"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/23758860/"
    title: "Grabowski AM et al. (2013). Effects of a powered ankle-foot prosthesis on kinetic loading of the unaffected leg during level-ground walking. J Neuroeng Rehabil 10:49 doi:10.1186/1743-0003-10-49"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/19898683/"
    title: "Sup F et al. (2008). Design and Control of a Powered Transfemoral Prosthesis. Int J Rob Res 27(2):263-273 doi:10.1177/0278364907084588"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/24066744/"
    title: "Hargrove LJ et al. (2013). Robotic leg control with EMG decoding in an amputee with nerve transfers. N Engl J Med 369(13):1237-42 doi:10.1056/NEJMoa1300126"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/36417500/"
    title: "Tran M et al. (2022). A lightweight robotic leg prosthesis replicating the biomechanics of the knee, ankle, and toe joint. Sci Robot 7(72):eabo3996 doi:10.1126/scirobotics.abo3996"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/38951635/"
    title: "Song H et al. (2024). Continuous neural control of a bionic limb restores biomimetic gait after amputation. Nat Med 30(7):2010-2019 doi:10.1038/s41591-024-02994-9"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/28105948/"
    title: "Windrich M et al. (2016). Active lower limb prosthetics: a systematic review of design issues and solutions. Biomed Eng Online 15(Suppl 3):140 doi:10.1186/s12938-016-0284-9"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.ecfr.gov/current/title-21/chapter-I/subchapter-H/part-890/subpart-D/section-890.3420"
    title: "21 CFR 890.3420: External limb prosthetic component (eCFR)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://api.fda.gov/device/classification.json?search=regulation_number:890.3420&limit=20"
    title: "openFDA classification: external limb prosthetic components under 21 CFR 890.3420 (Class 1, 510(k)-exempt)"
    accessed: "2026-12-10"
    type: "primary"
sidebar:
  order: 11
---
Most leg prostheses are passive: springs and dampers store and release energy but cannot add any. A biological ankle does positive work at push-off, which is one reason people walking on passive feet use more energy and walk more slowly. Powered prostheses add motors to the ankle, the knee or both. This page covers the key designs and studies. For computer-controlled but unpowered knees, see [microprocessor knees](/bionic/microprocessor-knees/). No prices or fitting advice are given.

## At a glance

| Question | Short answer | Evidence |
| --- | --- | --- |
| Does a powered ankle reduce walking effort? | In small studies, metabolic cost fell by about 7% to 20% versus passive feet. | B (small within-subject studies) |
| Gait | Seven users matched non-amputee metabolic cost, speed and biomechanics in one study. | B |
| Joint loading | Lower forces on the intact leg, which may reduce knee osteoarthritis risk. | B |
| Control | EMG from reinnervated muscles enabled seamless switching between level ground, stairs and ramps in one user. | B (case report) |
| Main barriers | Weight, size and battery life. | Systematic review |

## History and designs

- **MIT powered ankle-foot prosthesis.** Au et al. (2007) built a motorised ankle with series elasticity that matched the size and weight of a human ankle. In three below-knee amputees it improved metabolic economy by 7% to 20% versus two passive feet, despite being about twice as heavy.
- **Bionic ankle in a gait study.** Herr et al. (2012) compared seven below-knee amputees on the bionic ankle and their own passive feet.
- **Powered knee and ankle.** Sup et al. (2008) described a transfemoral prosthesis with powered knee and ankle joints and an impedance-based controller, first as a tethered laboratory prototype.
- **Neural control.** Hargrove et al. (2013) decoded EMG from natively innervated and surgically reinnervated thigh muscles to control a robotic leg, giving intuitive transitions between level ground, stairs and ramps.
- **Lightweight robotic leg.** Tran et al. (2022) at the University of Utah reported a knee-ankle-toe prosthesis that recovers energy and can walk indefinitely in a passive mode without charging, tested in three above-knee amputees.
- **Neural interface plus bionic leg.** Song et al. (2024) combined [AMI surgery](/bionic/agonist-antagonist-myoneural-interface/) with a powered ankle for continuous neural control.

## Human evidence

| Study | Participants | Key result |
| --- | --- | --- |
| Au 2007, *IEEE EMBC* | 3 below-knee amputees | Metabolic economy improved 7% to 20% versus passive feet. |
| Herr 2012, *Proc Biol Sci* | 7 below-knee amputees vs 7 non-amputees | Metabolic cost down 8%, preferred speed up 23%; values not significantly different from non-amputees. |
| Grabowski 2013, *J Neuroeng Rehabil* | Below-knee amputees | Intact-leg peak forces down 2% to 11%; knee adduction moments down 21% and 12% at faster speeds. |
| Hargrove 2013, *NEJM* | 1 above-knee amputee with nerve transfers | EMG pattern recognition plus prosthesis sensors gave robust control across terrain. |
| Tran 2022, *Sci Robot* | 3 above-knee amputees | Close to normal kinematics and kinetics in common activities with a lighter device. |
| Song 2024, *Nat Med* | 7 AMI amputees vs matched amputees | Peak walking speed 41% higher with neural control. |

## Regulation

- **United States.** External limb prosthetic components are Class I devices under 21 CFR 890.3420. The openFDA classification database lists ankle/foot components, knee joints and powered components under this regulation as exempt from 510(k) premarket notification.
- **EU, China, Thailand.** Not checked for this page.

## Industry picture

- Powered ankles and knees are offered by several prosthetics manufacturers. Models, specifications and prices are not compared here.
- A systematic review identified 21 different active prostheses (8 above-knee, 9 below-knee, 4 combined) and highlighted the conflicting goals of high torque, efficiency, small size and low weight (Windrich 2016).

## Controversies and risks

- **Small samples.** Most studies have 1 to 7 participants and test short-term lab walking.
- **Weight and battery.** Powered devices are heavier and need charging; Tran 2022 notes that existing powered prostheses are much heavier, bigger and have shorter battery life than passive ones.

## Evidence summary

| Claim | Grade | Basis |
| --- | --- | --- |
| Powered ankles reduce metabolic cost of walking | B | Small within-subject studies |
| Powered ankles reduce loading on the intact leg | B | Small biomechanics study |
| Neural (EMG) control enables natural terrain transitions | B | Case report and small cohorts |

Grades follow this wiki's [evidence scale](/overview/evidence-and-safety/).

## Open questions

- Do short-term lab walking results, often from 1 to 7 participants, translate into everyday benefit?
- Can powered devices become lighter with longer battery life, closer to passive prostheses?
- Which users benefit enough to justify the added weight and charging needs?

## Limits

This page does not give doses, titration schedules, injection or implantation technique, preparation steps, or places to purchase a product. It gives no fitting or tuning settings.

## See also

- [Bionics overview](/bionic/)
- [Microprocessor knees](/bionic/microprocessor-knees/)
- [Agonist-antagonist myoneural interface](/bionic/agonist-antagonist-myoneural-interface/)
- [Exoskeletons](/bionic/exoskeletons/)
- [Medical disclaimer](/disclaimer/)
- [Exoskeletons and powered prostheses: what the studies measure](/studies/exoskeletons-and-powered-prostheses/)
