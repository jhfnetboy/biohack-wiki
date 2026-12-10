---
title: "EEG control paradigms"
titleZh: "脑电控制范式"
description: "EEG brain-computer interface paradigms: motor imagery, P300 and steady-state visual evoked potentials, their history since 1973, information-transfer limits and the BCI-illiteracy problem."
entityType: "topic"
domain: "neurohacking"
domains:
  - "neurohacking"
evidenceLevel: "C"
layer: "observe"
goals:
  - restore
  - enhance
maturity: "research"
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/4583653/"
    title: "Vidal JJ (1973). Toward direct brain-computer communication. Annu Rev Biophys Bioeng 2:157-80 doi:10.1146/annurev.bb.02.060173.001105"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/2461285/"
    title: "Farwell LA et al. (1988). Talking off the top of your head: toward a mental prosthesis utilizing event-related brain potentials. Electroencephalogr Clin Neurophysiol 70(6):510-23 doi:10.1016/0013-4694(88)90149-6"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/12048038/"
    title: "Wolpaw JR et al. (2002). Brain-computer interfaces for communication and control. Clin Neurophysiol 113(6):767-91 doi:10.1016/s1388-2457(02)00057-3"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/22811657/"
    title: "Tangermann M et al. (2012). Review of the BCI Competition IV. Front Neurosci 6:55 doi:10.3389/fnins.2012.00055"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/25668430/"
    title: "Ahn M, Jun SC (2015). Performance variation in motor imagery brain-computer interface: a brief review. J Neurosci Methods 243:103-110 doi:10.1016/j.jneumeth.2015.01.033"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/29601538/"
    title: "Rezeika A et al. (2018). Brain-Computer Interface Spellers: A Review. Brain Sci 8(4):57 doi:10.3390/brainsci8040057"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/33916189/"
    title: "Li M et al. (2021). Brain-Computer Interface Speller Based on Steady-State Visual Evoked Potential: A Review Focusing on the Stimulus Paradigm and Performance. Brain Sci 11(4):450 doi:10.3390/brainsci11040450"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/37680264/"
    title: "Maslova O et al. (2023). Non-invasive EEG-based BCI spellers from the beginning to today: a mini-review. Front Hum Neurosci 17:1216648 doi:10.3389/fnhum.2023.1216648"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/40903968/"
    title: "Yu H et al. (2026). Technical system of electroencephalography-based brain-computer interface: Advances, applications, and challenges. Neural Regen Res 21(9):3885-3907 doi:10.4103/NRR.NRR-D-25-00217"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/32164869/"
    title: "Vansteensel MJ, Jarosiewicz B (2020). Brain-computer interfaces for communication. Handb Clin Neurol 168:67-85 doi:10.1016/B978-0-444-63934-9.00007-X"
    accessed: "2026-12-10"
    type: "primary"
noindex: true
head:
  - tag: "meta"
    attrs:
      name: "robots"
      content: "noindex, follow"
sidebar:
  order: 2
---
An EEG brain-computer interface (BCI) turns patterns in scalp-recorded brain activity into commands without using muscles. Three paradigms dominate: motor imagery, the P300 response and steady-state visual evoked potentials (SSVEP). This page explains what each is, how the field developed, and why performance varies so much between people. It gives no electrode montages or training protocols, and it is not medical advice.

## At a glance

| Item | What the sources say |
| --- | --- |
| Motor imagery | The user imagines moving a limb; changes in sensorimotor rhythms are decoded. |
| P300 | A positive brain response about 300 ms after a rare, attended stimulus; used in spellers since 1988. |
| SSVEP | Brain responses at the frequency of a flickering visual stimulus; used for high-speed spellers. |
| Speed | A 2002 review gave maximum information-transfer rates of 10 to 25 bits per minute for BCIs then. |
| Evidence level | C (laboratory studies; limited clinical translation) |

## History

- **1973.** Vidal published "Toward direct brain-computer communication", an early proposal for using brain signals to communicate with a computer.
- **1988.** Farwell and Donchin described a speller using the P300: rows and columns of a character matrix flash, and the flash containing the chosen character elicits a P300. Normal volunteers could communicate at about 2.3 characters per minute.
- **2002.** Wolpaw and colleagues reviewed BCIs based on slow cortical potentials, P300, mu and beta rhythms, and implanted electrodes, and noted that user and system must adapt to each other.
- **2012.** The BCI Competition IV provided open datasets for tasks such as motor imagery and finger movements recorded by ECoG.

## The three paradigms

| Paradigm | Signal | Strengths | Limits |
| --- | --- | --- | --- |
| Motor imagery | Changes in sensorimotor rhythms when imagining movement | No external stimulus needed | Needs weeks of user training; large variation between users (Yu 2026; Ahn 2015) |
| P300 | Response to an attended rare stimulus in a flashing matrix | Little training | Flashing stimuli can cause visual and cognitive fatigue (Yu 2026) |
| SSVEP | Response at the flicker frequency of a gazed-at target | High information-transfer rates and signal-to-noise ratio | Requires gaze control and flickering stimuli; visual fatigue (Li 2021) |

Reviews of BCI spellers group systems by these paradigms and note that hybrid spellers combine them to improve accuracy and shorten training (Rezeika 2018; Maslova 2023). They also warn that comparing spellers is difficult because each has its own variables and conditions (Rezeika 2018).

## Controversies and risks

- **"BCI illiteracy."** Some users cannot achieve reliable control with motor-imagery BCIs. A review attributes low performance to a less-developed brain network for motor imagery, and notes that psychological and physiological states affect performance within a person (Ahn 2015).
- **Lab versus home.** Most results come from controlled laboratory settings; stable signal quality over long periods remains a challenge (Yu 2026).
- **Fatigue.** Flickering and flashing stimuli cause visual and cognitive fatigue.
- **Clinical translation.** Reviews of communication BCIs stress the gap between research and usable systems for people with locked-in syndrome (Vansteensel 2020).

## Open questions

- Can the share of users who cannot control a BCI be reduced by adapting the paradigm?
- How can calibration be shortened or removed across sessions and users?
- Which paradigm suits which user in daily life?

## Not verified for this page

Current commercial EEG-BCI products, accuracy figures for specific systems, and regulatory status.

## Limits

This page does not give doses, titration schedules, injection or implantation technique, preparation steps, or places to purchase a product.

## See also

- [Consumer EEG devices](/neurohacking/noninvasive/consumer-eeg/)
- [Non-invasive neurotechnology](/neurohacking/noninvasive/)
- [Brain-computer interfaces](/neurohacking/bci/)
- [Medical disclaimer](/disclaimer/)
