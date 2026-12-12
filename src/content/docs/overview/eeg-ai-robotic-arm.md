---
title: "EEG, software, and a robotic arm"
titleZh: "脑电、软件与机械臂"
description: "How brain signals, decoding software and a robotic arm fit together, comparing implanted arrays with scalp EEG across four peer-reviewed studies."
entityType: "topic"
domain: "cross-cutting"
domains:
  - "cross-cutting"
evidenceLevel: "unrated"
layer: "augment"
goals:
  - restore
maturity: "research"
lastReviewed: "2026-12-12"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/22596161/"
    title: "Hochberg LR et al. (2012). Reach and grasp by people with tetraplegia using a neurally controlled robotic arm. Nature 485(7398):372-5 doi:10.1038/nature11076"
    accessed: "2026-12-12"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/23253623/"
    title: "Collinger JL et al. (2013). High-performance neuroprosthetic control by an individual with tetraplegia. Lancet 381(9866):557-64 doi:10.1016/S0140-6736(12)61816-9"
    accessed: "2026-12-12"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/31656937/"
    title: "Edelman BJ et al. (2019). Noninvasive neuroimaging enhances continuous neural tracking for robotic device control. Sci Robot 4(31) doi:10.1126/scirobotics.aaw6844"
    accessed: "2026-12-12"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/40966144/"
    title: "Forenzo D, Zhang Y, Wittenberg GF, He B (2025). Continuous Reaching and Grasping With a BCI Controlled Robotic Arm in Healthy and Stroke-Affected Individuals. IEEE Trans Neural Syst Rehabil Eng 33:3888-3899 doi:10.1109/TNSRE.2025.3611821"
    accessed: "2026-12-12"
    type: "secondary"
sidebar:
  order: 7
---

A system that reads a nervous-system signal, decodes it with software and moves an assistive arm can be filed under both [neurohacking](/neurohacking/) and [bionic augmentation](/bionic/). When the aim is to replace a lost movement, the purpose label is restoration. This page compares implanted and scalp-EEG versions using four peer-reviewed studies.

![Schematic signal chain](/diagrams/bci-signal-chain.svg)

The figure is original. It is not a named company's hardware and not a wiring guide.

## The signal chain

1. **Sensor.** Electrodes record brain activity, either from arrays implanted in motor cortex or from EEG electrodes on the scalp.
2. **Decoder.** Software, increasingly machine learning, turns the recorded activity into movement commands.
3. **Effector.** A robotic or prosthetic arm carries out the command, while the user watches and corrects it.

## What the studies showed

| Study | Signal | Participants | Result |
| --- | --- | --- | --- |
| Hochberg 2012 | One 96-channel microelectrode array in motor cortex | 2 people with long-standing tetraplegia | Three-dimensional reach and grasp with a robotic arm; one participant drank coffee from a bottle. Movements were slower and less accurate than an able-bodied person's. |
| Collinger 2013 | Two 96-channel intracortical arrays | 1 person with tetraplegia, aged 52 | After 13 weeks of training, routine seven-degree-of-freedom control of a prosthetic limb; mean success on reaching tasks 91.6% versus a median chance level of 6.2%. |
| Edelman 2019 | Scalp EEG with source imaging | Healthy volunteers | A continuous pursuit task and EEG source imaging improved BCI learning; the framework moved from a virtual cursor to real-time control of a robotic arm. |
| Forenzo 2025 | Scalp EEG, motor imagery, deep-learning decoder | Healthy people and stroke survivors | Adding a "click" signal to 2D movement let users grab, move and place an average of up to 7 cups in a 5-minute run. |

## Implanted versus scalp EEG

- Implanted arrays gave the highest-dimensional control in these studies but need neurosurgery. Edelman 2019 notes that the medical and surgical expertise needed limits such systems to a few clinical cases.
- Scalp EEG avoids surgery, but Forenzo 2025 says its low signal-to-noise ratio and spatial resolution limit what can be decoded.
- In both cases the "AI" sits in the decoder. Better decoders add degrees of freedom; they do not change the sensor's limits.

## Status

These were research systems in small studies. None of the four papers describes a cleared consumer product. See the [maturity matrix](/overview/maturity/) for how implanted BCIs are labelled on this wiki.

## Not stated here

Device prices and named commercial arms. News photos named in project notes are not reproduced.

This page does not give doses, titration schedules, injection or implantation technique, preparation steps, or places to purchase a product.

## See also

- [Brain-computer interfaces](/neurohacking/bci/)
- [Utah array](/neurohacking/bci/utah-array/)
- [EEG paradigms](/neurohacking/noninvasive/eeg-paradigms/)
- [EMG pattern recognition](/bionic/emg-pattern-recognition/)
