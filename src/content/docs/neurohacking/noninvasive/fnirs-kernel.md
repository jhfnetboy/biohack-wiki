---
title: "fNIRS and Kernel"
titleZh: "fNIRS 与 Kernel"
description: "Functional near-infrared spectroscopy (fNIRS) measures blood-oxygen changes in cortex with light; Kernel's time-domain Flow headset, its research-use status, and what fNIRS BCIs can do."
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
  - url: "https://pubmed.ncbi.nlm.nih.gov/35043610/"
    title: "Ban HY et al. (2022). Kernel Flow: a high channel count scalable time-domain functional near-infrared spectroscopy system. J Biomed Opt 27(7):074710 doi:10.1117/1.JBO.27.7.074710"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/25674060/"
    title: "Naseer N, Hong KS (2015). fNIRS-based brain-computer interfaces: a review. Front Hum Neurosci 9:3 doi:10.3389/fnhum.2015.00003"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/27429995/"
    title: "Mihara M, Miyai I (2016). Review of functional near-infrared spectroscopy in neurorehabilitation. Neurophotonics 3(3):031414 doi:10.1117/1.NPh.3.3.031414"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/32164869/"
    title: "Vansteensel MJ, Jarosiewicz B (2020). Brain-computer interfaces for communication. Handb Clin Neurol 168:67-85 doi:10.1016/B978-0-444-63934-9.00007-X"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.kernel.com/products/flow-2"
    title: "Kernel: Flow 2 technical specifications (\"For research use only\")"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/40796273/"
    title: "Chu M et al. (2025). Advances in Functional Near-Infrared Spectroscopy: Physical Principles and Expanding Applications in Neuroscience. J Biophotonics 18(11):e202500147 doi:10.1002/jbio.202500147"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/33442557/"
    title: "Yücel MA et al. (2021). Best practices for fNIRS publications. Neurophotonics 8(1):012101 doi:10.1117/1.NPh.8.1.012101"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/36578778/"
    title: "Kinder KT et al. (2022). Systematic review of fNIRS studies reveals inconsistent chromophore data reporting practices. Neurophotonics 9(4):040601 doi:10.1117/1.NPh.9.4.040601"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/37229429/"
    title: "Kwasa J et al. (2023). Demographic reporting and phenotypic exclusion in fNIRS. Front Neurosci 17:1086208 doi:10.3389/fnins.2023.1086208"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/40897802/"
    title: "Yücel MA et al. (2025). Quantifying the impact of hair and skin characteristics on fNIRS signal quality for enhanced inclusivity. Nat Hum Behav 9(12):2651-2668 doi:10.1038/s41562-025-02274-7"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/34577313/"
    title: "Uchitel J et al. (2021). Wearable, Integrated EEG-fNIRS Technologies: A Review. Sensors 21(18):6106 doi:10.3390/s21186106"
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
regulatoryStatus: "Kernel's Flow 2 specifications page says \"For research use only\"; no FDA clearance for a Kernel device was checked or found in the sources used."
---
Functional near-infrared spectroscopy (fNIRS) shines near-infrared light into the scalp and measures how much is absorbed or scattered as it passes through tissue. Because oxygenated and deoxygenated haemoglobin absorb light differently, the signal tracks changes in blood oxygenation in the outer cortex, which rise and fall with local brain activity. Kernel builds wearable time-domain fNIRS systems. This page explains the method, the Kernel Flow system and the evidence. It is not a buying guide and gives no prices.

## At a glance

| Item | What the sources say |
| --- | --- |
| Principle | Near-infrared light measures changes in oxygenated and deoxygenated haemoglobin in cortex. |
| Time-domain fNIRS | Sends short light pulses and measures photon arrival times; considered a gold standard among noninvasive optical brain-imaging devices, but traditionally costly and bulky (Ban 2022). |
| Kernel Flow | A miniaturised, modular time-domain fNIRS system with dense coverage; performance similar to benchtop systems on phantom tests (Ban 2022, company authors). |
| Regulatory status | Kernel's Flow 2 specifications page says "For research use only". |
| Evidence level | C (device-characterisation and review papers) |

## How it differs from EEG

EEG measures electrical activity directly and has millisecond timing. fNIRS measures the slower blood-flow response that follows neural activity, with a delay of seconds. fNIRS is less sensitive to electrical noise and can be used where hair is absent, such as the forehead (Naseer 2015). The trade-off is speed and depth: light reaches only the outer cortex.

## Kernel Flow

The 2022 paper by Kernel authors describes Flow as a time-domain fNIRS system designed to keep research-grade performance while integrating components into a small modular device, with modules that can be assembled for dense coverage over the whole head. It reports performance similar to benchtop systems on standardised phantom protocols and human neuroscience results. Kernel's current Flow 2 specifications page describes a second-generation system with 40 optical modules and EEG on the same headset, and labels it "For research use only".

## Uses studied

| Area | What reviews say |
| --- | --- |
| Brain-computer interfaces | fNIRS BCIs mainly use motor cortex (motor imagery) and prefrontal cortex (mental tasks); band-pass filtering is common for removing physiological noise (Naseer 2015). |
| Neurorehabilitation | NIRS can monitor recovery mechanisms and be used in BCI and neurofeedback approaches (Mihara 2016). |
| Communication for locked-in syndrome | fNIRS is one of several noninvasive signal sources reviewed for communication BCIs (Vansteensel 2020). |
| Principles and applications | A 2025 review (Chu) describes continuous-wave, frequency-domain, time-domain and diffuse optical tomography fNIRS and its applications in psychiatry, neurology, education and multimodal imaging. |

## Controversies and risks

- **Company-authored evidence.** The main Kernel Flow paper is written by company authors.
- **Indirect measure.** fNIRS infers brain activity from blood-oxygen changes, which are slow and affected by scalp and systemic physiology.
- **Research-use labelling.** A "research use only" label means the device is not marketed for diagnosis or treatment.
- **Depth limits.** Only the outer cortex is accessible.
- **Inclusivity.** Hair and skin characteristics affect how much near-infrared light reaches the brain. A 2023 review found that demographic and phenotypic details are rarely reported in fNIRS papers and raised concern about the exclusion of people with darker skin or longer, curlier hair (Kwasa 2023). A 2025 study in 115 individuals quantified effects of hair properties and skin pigmentation on signal quality and proposed metadata and hair-management recommendations (Yücel 2025).
- **Inconsistent reporting.** A systematic review of 660 fNIRS papers found five different practices for reporting haemoglobin measures, with reporting only oxygenated haemoglobin the most common, and called for a standard practice (Kinder 2022). The Society for Functional Near-Infrared Spectroscopy published best-practice guidelines and a checklist for reporting fNIRS methods (Yücel 2021).

## Open questions

- Can wearable time-domain fNIRS deliver reliable measurements outside the laboratory?
- How does fNIRS compare with EEG for BCI control in daily use?
- Will large open datasets from these devices support generalisable brain-state models?
- Can hardware and analysis be made to work equally well across hair types and skin tones?
- Will multimodal wearable EEG-fNIRS systems (Uchitel 2021) improve BCI performance over either signal alone?

## Not verified for this page

Clinical validation studies of Kernel systems, regulatory status outside the US, and head-to-head comparisons with other imaging methods.

## Limits

This page does not give doses, titration schedules, injection or implantation technique, preparation steps, or places to purchase a product.

## See also

- [Consumer EEG devices](/neurohacking/noninvasive/consumer-eeg/)
- [OPM-MEG](/neurohacking/noninvasive/opm-meg/)
- [Non-invasive neurotechnology](/neurohacking/noninvasive/)
- [Medical disclaimer](/disclaimer/)
