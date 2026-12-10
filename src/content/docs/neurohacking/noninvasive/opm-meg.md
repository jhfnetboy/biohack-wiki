---
title: "OPM-MEG (wearable magnetoencephalography)"
titleZh: "OPM-MEG（可穿戴脑磁图）"
description: "Quantum magnetometers that let MEG be worn like a helmet: history from SQUIDs, the Nottingham studies, first epilepsy data and what still limits it."
entityType: "topic"
domain: "neurohacking"
aliases:
  - "OPM-MEG"
  - "optically pumped magnetometer"
  - "wearable MEG"
  - "on-scalp MEG"
  - "magnetoencephalography"
evidenceLevel: "B"
layer: "observe"
goals:
  - "restore"
maturity: "research"
invasiveness: "noninvasive"
regulatoryStatus: "MEG systems are FDA Class II (21 CFR 882.1400, code OLY). No OPM-based system was identifiable among OLY 510(k) records when checked."
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/5663803/"
    title: "Cohen D (1968). Magnetoencephalography: evidence of magnetic fields produced by alpha-rhythm currents. Science 161(3843):784-6 doi:10.1126/science.161.3843.784"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/5009769/"
    title: "Cohen D (1972). Magnetoencephalography: detection of the brain's electrical activity with a superconducting magnetometer. Science 175(4022):664-6 doi:10.1126/science.175.4022.664"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/28131890/"
    title: "Boto E et al. (2017). A new generation of magnetoencephalography: Room temperature measurements using optically-pumped magnetometers. Neuroimage 149:404-414 doi:10.1016/j.neuroimage.2017.01.034"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/29562238/"
    title: "Boto E et al. (2018). Moving magnetoencephalography towards real-world applications with a wearable system. Nature 555(7698):657-661 doi:10.1038/nature26147"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/31690797/"
    title: "Hill RM et al. (2019). A tool for functional brain imaging with lifespan compliance. Nat Commun 10(1):4785 doi:10.1038/s41467-019-12486-x"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/35503013/"
    title: "Feys O et al. (2022). On-Scalp Optically Pumped Magnetometers versus Cryogenic Magnetoencephalography for Diagnostic Evaluation of Epilepsy in School-aged Children. Radiology 304(2):429-434 doi:10.1148/radiol.212453"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/35779970/"
    title: "Brookes MJ et al. (2022). Magnetoencephalography with optically pumped magnetometers (OPM-MEG): the next generation of functional neuroimaging. Trends Neurosci 45(8):621-634 doi:10.1016/j.tins.2022.05.008"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/39502465/"
    title: "Schofield H et al. (2024). A novel, robust, and portable platform for magnetoencephalography using optically-pumped magnetometers. Imaging Neurosci (Camb) 2:1-22 doi:10.1162/imag_a_00283"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/38311614/"
    title: "Mellor S et al. (2024). Combining OPM and lesion mapping data for epilepsy surgery planning: a simulation study. Sci Rep 14(1):2882 doi:10.1038/s41598-024-51857-3"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/40780572/"
    title: "Wang R et al. (2025). Noise and artifact suppression in SQUID and wearable OPM-MEG: A systematic review of background, physiological, and Technical interference. Neuroimage 318:121403 doi:10.1016/j.neuroimage.2025.121403"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://api.fda.gov/device/510k.json?search=product_code:OLY&limit=50"
    title: "openFDA 510(k) records for product code OLY (Magnetoencephalograph, Class 2, 21 CFR 882.1400)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://api.fda.gov/device/classification.json?search=product_code:OLY"
    title: "openFDA classification: Magnetoencephalograph (OLY), Class 2, 21 CFR 882.1400"
    accessed: "2026-12-10"
    type: "primary"
sidebar:
  order: 6
---
Magnetoencephalography (MEG) measures the tiny magnetic fields produced by electrical activity in neurons. Conventional MEG uses superconducting sensors (SQUIDs) cooled with liquid helium inside a fixed, one-size helmet, so the head must stay still. Optically pumped magnetometers (OPMs) are quantum sensors that work without cryogenics and can sit directly on the scalp. OPM-MEG turns MEG into something that can be worn like a helmet, by children as well as adults, while moving.

## At a glance

| Question | Short answer | Evidence |
| --- | --- | --- |
| What does it measure? | Magnetic fields from neuronal currents, with millisecond timing. | |
| Why OPMs? | No cryogenics; sensors on the scalp give larger signals; the array can fit any head size. | B (lab studies) |
| Can people move? | Yes; the 2018 *Nature* system recorded during head nodding, drinking and a ball game. | B |
| Clinical use | Small epilepsy studies; one in five children found larger epileptic signals than cryogenic MEG. | B (small) |
| Status | Research technique; conventional MEG is FDA Class II. | |

## History

| Year | Milestone |
| --- | --- |
| 1968 | Cohen measured magnetic fields from alpha-rhythm currents outside the scalp, in a shielded chamber with signal averaging. |
| 1972 | Cohen recorded MEG directly, without averaging, using a superconducting magnetometer in a heavily shielded room. |
| 2017 | Boto et al. used a single OPM with a 3D-printed head-cast: signals about four times larger than equivalent SQUID measurements. |
| 2018 | Boto et al. (*Nature*) described a wearable OPM-MEG with background-field nulling, recording during natural movement. |
| 2019 | Hill et al. showed a "lifespan-compliant" system with data from toddlers to adults. |
| 2022 | Feys et al. compared OPM and cryogenic MEG in children with epilepsy. Brookes et al. reviewed OPM-MEG as "the next generation" of functional neuroimaging. |
| 2024 | Schofield et al. reported a portable OPM-MEG platform with greater sensor dynamic range, moved between two labs. |

## How it works

An OPM uses laser light and a vapour of atoms whose spins respond to magnetic fields. It needs a very low magnetic background, so OPM-MEG still runs in a magnetically shielded room, often with active field nulling (Boto 2018). Because each sensor sits on the scalp rather than behind a cryogenic gap, the brain signal is stronger at the sensor (Boto 2017). The price is sensitivity to environmental interference and movement, which a large methods literature tries to suppress (Wang 2025 review).

## Human evidence

| Study | Participants | Result |
| --- | --- | --- |
| Boto 2017, *NeuroImage* | Healthy adults, single sensor | With 13 sequential measurements, source-space signal-to-noise was comparable to a 271-channel SQUID system. |
| Boto 2018, *Nature* | Healthy adults | Millisecond-resolution recordings during large head movements, comparable to state-of-the-art MEG. |
| Hill 2019, *Nat Commun* | Toddlers, children, teenagers, adults | High-fidelity data across ages and a naturalistic learning paradigm. |
| Feys 2022, *Radiology* | 5 children with focal epilepsy | Epileptic discharges in all five; amplitudes 2.3 to 4.6 times higher than cryogenic MEG; similar localisation. |
| Schofield 2024, *Imaging Neurosci* | Healthy adults | New portable system matched an established OPM-MEG (temporal correlation above 0.7 individually, above 0.9 for groups); worked during sitting-to-standing and with simultaneous EEG. |

## Regulation

In the US, a magnetoencephalograph is a Class II device under 21 CFR 882.1400 (product code OLY). The six 510(k) records under OLY run from 1986 to 2020; none was identifiable from its device name as OPM-based when this page was checked. Source-localisation software for EEG or MEG has its own Class II code (OLX).

## Industry picture

- Much of the founding work comes from the University of Nottingham group (Boto, Hill, Brookes).
- Established MEG makers appear in FDA 510(k) records, but commercial OPM-MEG products and their regulatory status were not verified for this page.

## Controversies and risks

- **Small clinical samples.** The epilepsy comparison involved five children, and one participant's head movements created motion artifacts (Feys 2022).
- **Shielding still needed.** "Wearable" does not mean "anywhere": the systems still depend on shielded rooms and field control.
- **Coverage and channel count.** Feys 2022 noted the limited number of sensors and scalp coverage.
- **Surgical planning is still in simulation.** Mellor 2024 studied OPM for epilepsy surgery planning using simulated data, not patients.

## Evidence summary

| Claim | Grade | Basis |
| --- | --- | --- |
| OPM-MEG records brain activity during natural movement | B | Lab studies in humans |
| OPM-MEG works across the lifespan, including toddlers | B | Hill 2019 |
| OPM-MEG detects epileptic discharges at least as well as cryogenic MEG | B (small) | Feys 2022, five children |

Grades follow this wiki's [evidence scale](/overview/evidence-and-safety/).

## Open questions

- Will whole-head OPM systems match SQUID MEG for routine clinical epilepsy work in larger cohorts?
- Can shielding be made light and cheap enough for ordinary hospitals?
- How should motion and interference be handled in children and patients who cannot stay still?

## Limits

This page does not give doses, titration schedules, injection or implantation technique, preparation steps, or places to purchase a product. It describes a measurement technique and does not advise on diagnosis.

## See also

- [Non-invasive neurotech](/neurohacking/noninvasive/)
- [EEG paradigms](/neurohacking/noninvasive/eeg-paradigms/)
- [fNIRS and Kernel](/neurohacking/noninvasive/fnirs-kernel/)
- [Medical disclaimer](/disclaimer/)
