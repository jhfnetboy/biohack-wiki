---
title: "Intracortical microstimulation (ICMS)"
titleZh: "皮层内微刺激（ICMS）"
description: "Writing information into the brain: microstimulation of sensory cortex to restore touch and sight, from monkey studies to 10-year human safety data."
entityType: "topic"
domain: "neurohacking"
domains:
  - "neurohacking"
  - "bionic"
aliases:
  - "ICMS"
  - "cortical microstimulation"
  - "bidirectional BCI"
  - "artificial touch"
  - "somatosensory neuroprosthesis"
evidenceLevel: "B"
layer: "augment"
goals:
  - "restore"
maturity: "research"
invasiveness: "invasive"
regulatoryStatus: "Investigational. Human ICMS studies run under research protocols with implanted arrays; no ICMS sensory prosthesis is approved."
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/9537321/"
    title: "Romo R et al. (1998). Somatosensory discrimination based on cortical microstimulation. Nature 392(6674):387-90 doi:10.1038/32891"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/4871047/"
    title: "Brindley GS et al. (1968). The sensations produced by electrical stimulation of the visual cortex. J Physiol 196(2):479-93 doi:10.1113/jphysiol.1968.sp008519"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/27738096/"
    title: "Flesher SN et al. (2016). Intracortical microstimulation of human somatosensory cortex. Sci Transl Med 8(361):361ra141 doi:10.1126/scitranslmed.aaf8083"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/29633714/"
    title: "Armenta Salas M et al. (2018). Proprioceptive and cutaneous sensations in humans elicited by intracortical microstimulation. Elife 7: doi:10.7554/eLife.32904"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/34313221/"
    title: "Hughes CL et al. (2021). Perception of microstimulation frequency in human somatosensory cortex. Elife 10: doi:10.7554/eLife.65128"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/34016775/"
    title: "Flesher SN et al. (2021). A brain-computer interface that evokes tactile sensations improves robotic arm control. Science 372(6544):831-836 doi:10.1126/science.abd0380"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/39818881/"
    title: "Valle G et al. (2025). Tactile edges and motion via patterned microstimulation of the human somatosensory cortex. Science 387(6731):315-322 doi:10.1126/science.adq5978"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/42455900/"
    title: "Greenspon CM et al. (2026). Long-term safety and efficacy of intracortical microstimulation in humans. Sci Transl Med 18(858):eaec3728 doi:10.1126/scitranslmed.aec3728"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/34665780/"
    title: "Fernández E et al. (2021). Visual percepts evoked with an intracortical 96-channel microelectrode array inserted in human occipital cortex. J Clin Invest 131(23): doi:10.1172/JCI151331"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/32413298/"
    title: "Beauchamp MS et al. (2020). Dynamic Stimulation of Visual Cortex Produces Form Vision in Sighted and Blind Humans. Cell 181(4):774-783.e5 doi:10.1016/j.cell.2020.04.033"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/42729594/"
    title: "Hu P et al. (2026). Intracortical Microstimulation in Brain-Computer Interfaces: Evoking Perception and Plasticity. Cyborg Bionic Syst 7:0690 doi:10.34133/cbsystems.0690"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K110010"
    title: "FDA 510(k) K110010: NeuroPort Cortical Microelectrode Array System (Blackrock Microsystems), decision 9 Feb 2011, 21 CFR 882.1330"
    accessed: "2026-12-10"
    type: "primary"
sidebar:
  order: 7
---
Most brain-computer interfaces read signals out of the brain. Intracortical microstimulation (ICMS) does the opposite: tiny electrical currents delivered through electrodes inside the cortex create sensations. In sensory cortex, ICMS can make a person with paralysis feel touch on a hand that no longer sends signals, or let a blind person see spots of light. Combined with recording, it makes a **bidirectional** BCI. This page covers the science and the human studies. It gives no stimulation parameters.

## At a glance

| Question | Short answer | Evidence |
| --- | --- | --- |
| Can ICMS create touch? | Yes; people with spinal cord injury feel sensations localised to the hand. | B (small human studies) |
| Does it help function? | In one person, adding ICMS touch feedback halved robotic-arm task times. | B (single participant) |
| Is it safe long term? | Five participants, 2 to 10 years of implants, more than 168 million pulses, no serious adverse events. | B |
| Vision | Cortical stimulation produces phosphenes and recognisable letter shapes. | B |
| Approved? | No. | |

## History

- **Monkeys.** Romo et al. (1998) replaced a vibration on a monkey's fingertip with microstimulation of primary somatosensory cortex; the animals discriminated frequencies almost identically for natural and artificial stimuli.
- **Visual cortex.** Brindley et al. (1968) showed that stimulating the surface of visual cortex produced phosphenes in a blind person.
- **First human touch via ICMS.** Flesher et al. (2016) found that microstimulation in the hand area of somatosensory cortex in a person with long-term spinal cord injury evoked sensations felt on the hand, organised somatotopically and stable for months.
- **Bidirectional control.** Flesher et al. (2021) combined motor-cortex recording with somatosensory ICMS; trial times on a clinical arm task dropped from a median of 20.9 to 10.2 seconds.

## Human evidence

| Study | Participants | Key result |
| --- | --- | --- |
| Flesher 2016, *Sci Transl Med* | 1 person with spinal cord injury | Hand-localised, often naturalistic sensations including pressure; stable for months. |
| Armenta Salas 2018, *eLife* | 1 person with spinal cord injury | Sensations such as pinch or squeeze, and sometimes movement of the arm. |
| Hughes 2021, *eLife* | 2 people with cervical injury | Stimulation frequency changed perceived intensity in different directions on different electrodes, linked to distinct percept qualities. |
| Flesher 2021, *Science* | 1 person with tetraplegia | Touch feedback halved robotic-arm task times. |
| Valle 2025, *Science* | People with paralysis | Patterned ICMS evoked edges and motion across the skin and improved bionic-hand use. |
| Greenspon 2026, *Sci Transl Med* | 5 participants, implants 2 to 10 years | No serious adverse events across 27 implant-years; 64% of electrodes still evoked sensations, including 60% after 10 years in one participant. |
| Fernández 2021, *J Clin Invest* | 1 blind adult, 6 months | Intracortical visual-cortex array implanted and removed without complications; phosphenes allowed identification of some letters. |
| Beauchamp 2020, *Cell* | Sighted and blind participants | Dynamic stimulation produced recognisable letter shapes. |

## Regulation

ICMS studies use investigational implants under research protocols. The arrays are [Utah-type arrays](/neurohacking/bci/utah-array/); Greenspon 2026 used Blackrock NeuroPort arrays. A NeuroPort system has a 510(k) clearance under the depth-electrode regulation (K110010), which is not an approval of chronic stimulation for sensory restoration.

## Industry picture

- Most human ICMS data come from academic BCI groups, such as the University of Pittsburgh team (Hughes 2021). A 2026 review surveys ICMS for perception and plasticity (Hu 2026).
- No commercial ICMS sensory product was verified for this page.

## Controversies and risks

- **Surgery and implants.** Arrays require craniotomy and carry infection and hardware risks; electrode function declines over years (Greenspon 2026).
- **Unnatural percepts.** Many sensations are described as tingling or electric; making them natural is a major research goal (Armenta Salas 2018; Valle 2025).
- **Tiny samples.** The human studies cited here each involve one to five participants.
- **Neuroethics.** Writing information into the brain raises questions of consent, identity and data that are not settled.

## Evidence summary

| Claim | Grade | Basis |
| --- | --- | --- |
| ICMS of somatosensory cortex evokes hand-localised touch | B | Several small human studies |
| ICMS feedback improves BCI-controlled arm performance | B | Single-participant study |
| Long-term ICMS is safe in the studied participants | B | Five-participant safety series |

Grades follow this wiki's [evidence scale](/overview/evidence-and-safety/).

## Open questions

- Can stimulation produce sensations that users experience as natural rather than tingling or electric?
- How long do stimulating electrodes keep working, given that electrode function declines over years?
- How should consent, identity and data questions about writing information into the brain be handled?

## Limits

This page does not give doses, titration schedules, injection or implantation technique, preparation steps, or places to purchase a product. It gives no current strengths, frequencies, electrode placements or session lengths.

## See also

- [Brain-computer interfaces](/neurohacking/bci/)
- [Utah array](/neurohacking/bci/utah-array/)
- [Sensory feedback for prostheses](/bionic/sensory-feedback/)
- [Retinal and visual prostheses](/bionic/retinal-prostheses/)
- [Medical disclaimer](/disclaimer/)
