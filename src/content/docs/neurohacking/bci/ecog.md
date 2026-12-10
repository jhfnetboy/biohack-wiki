---
title: "Electrocorticography (ECoG) interfaces"
titleZh: "皮层脑电（ECoG）接口"
description: "Electrodes on the brain surface rather than in it: ECoG history, BCI results for typing, speech and an exoskeleton, FDA clearances and limits."
entityType: "topic"
domain: "neurohacking"
domains:
  - "neurohacking"
aliases:
  - "ECoG"
  - "electrocorticography"
  - "intracranial EEG"
  - "subdural grid"
  - "epidural ECoG"
  - "micro-ECoG"
evidenceLevel: "B"
layer: "augment"
goals:
  - "restore"
maturity: "early-clinical"
regulatoryStatus: "Subdural ECoG grids and Precision's Layer 7-T thin-film array are FDA 510(k)-cleared for temporary clinical recording. Chronic ECoG BCIs are investigational."
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/9874481/"
    title: "Crone NE et al. (1998). Functional mapping of human sensorimotor cortex with electrocorticographic spectral analysis. II. Event-related synchronization in the gamma band. Brain 121 ( Pt 12):2301-15 doi:10.1093/brain/121.12.2301"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/15876624/"
    title: "Leuthardt EC et al. (2004). A brain-computer interface using electrocorticographic signals in humans. J Neural Eng 1(2):63-71 doi:10.1088/1741-2560/1/2/001"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/22273796/"
    title: "Schalk G et al. (2011). Brain-computer interfaces using electrocorticographic signals. IEEE Rev Biomed Eng 4:140-54 doi:10.1109/RBME.2011.2172408"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/27959736/"
    title: "Vansteensel MJ et al. (2016). Fully Implanted Brain-Computer Interface in a Locked-In Patient with ALS. N Engl J Med 375(21):2060-2066 doi:10.1056/NEJMoa1608085"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/31019317/"
    title: "Anumanchipalli GK et al. (2019). Speech synthesis from neural decoding of spoken sentences. Nature 568(7753):493-498 doi:10.1038/s41586-019-1119-1"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/31587955/"
    title: "Benabid AL et al. (2019). An exoskeleton controlled by an epidural wireless brain-machine interface in a tetraplegic patient: a proof-of-concept demonstration. Lancet Neurol 18(12):1112-1122 doi:10.1016/S1474-4422(19)30321-7"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/34260835/"
    title: "Moses DA et al. (2021). Neuroprosthesis for Decoding Speech in a Paralyzed Person with Anarthria. N Engl J Med 385(3):217-227 doi:10.1056/NEJMoa2027540"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/37612505/"
    title: "Metzger SL et al. (2023). A high-performance neuroprosthesis for speech decoding and avatar control. Nature 620(7976):1037-1046 doi:10.1038/s41586-023-06443-4"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K191346"
    title: "FDA 510(k) K191346: Blackrock NeuroCoG subdural cortical electrodes (strips and grids), decision 14 Feb 2020"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://api.fda.gov/device/510k.json?search=k_number:K242618"
    title: "FDA 510(k) K242618: Layer 7-T (Precision Neuroscience), received 3 Sep 2024, decision 30 Mar 2025, 21 CFR 882.1310"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://www.fiercebiotech.com/medtech/fda-clears-precision-neurosciences-minimally-invasive-brain-computer-interface-implant"
    title: "Fierce Biotech (17 Apr 2025). FDA clears Precision Neuroscience's minimally invasive brain-computer interface implant"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://clinicaltrials.gov/study/NCT02224469"
    title: "ClinicalTrials.gov NCT02224469: First study with a brain implant to help locked-in patients communicate at home (Utrecht NeuroProsthesis)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/37225984/"
    title: "Lorach H et al. (2023). Walking naturally after spinal cord injury using a brain-spine interface. Nature 618(7963):126-133 doi:10.1038/s41586-023-06094-5"
    accessed: "2026-12-10"
    type: "primary"
sidebar:
  order: 6
---
Electrocorticography (ECoG) records electrical activity from electrodes placed on the surface of the brain, either under the dura (subdural) or on top of it (epidural). It sits between scalp EEG and penetrating microelectrodes: closer to the neurons than EEG, but without needles in the tissue. Epilepsy surgeons have used ECoG grids for decades to map seizure origins and language areas. This page covers how ECoG became a brain-computer interface (BCI) signal, what the human studies show, and the regulatory picture. It does not describe surgery.

## At a glance

| Question | Short answer | Evidence |
| --- | --- | --- |
| How does it differ from EEG and Utah arrays? | Electrodes rest on the cortex. Signals are stronger and carry higher frequencies than scalp EEG, but come from populations of neurons, not single cells. | Reviews (Schalk 2011) |
| Key signal | "High gamma" activity (roughly 75–100 Hz and above) tracks local cortical activation (Crone 1998). | Clinical recordings |
| Best human BCI results | Speech decoding at a median 78 words per minute (Metzger 2023); home typing by a person with late-stage ALS (Vansteensel 2016). | Single-participant studies, B |
| Regulatory status | Subdural grids and a thin-film array (Layer 7-T) have 510(k) clearance for temporary use. Chronic BCI use is investigational. | FDA database |

## History

- **Clinical mapping.** ECoG began as a tool in epilepsy surgery. Crone et al. (1998) recorded subdural ECoG in five patients and showed that "high gamma" activity (75–100 Hz bands) rose during or slightly before movement, in a pattern distinct from low gamma and alpha. High gamma became the main BCI feature.
- **First ECoG BCI.** Leuthardt et al. (2004) reported that four epilepsy-monitoring patients learned to control a one-dimensional cursor within 3–24 minutes of training, with 74–100% success on a binary task. ECoG signals up to 180 Hz also carried information about two-dimensional joystick direction.
- **Review.** Schalk and Leuthardt (2011) summarised why ECoG was seen as a candidate for robust, chronic BCIs: it reflects details of actual and imagined actions while avoiding penetration of brain tissue.

## Human evidence

| Study | Design | What was shown |
| --- | --- | --- |
| Vansteensel 2016, *NEJM* | 1 person with late-stage ALS; fully implanted subdural electrodes plus a chest transmitter (NCT02224469) | Independent home typing 28 weeks after placement, at the equivalent of two letters per minute. It supplemented and at times replaced the patient's eye tracker. |
| Anumanchipalli 2019, *Nature* | Epilepsy patients with temporary grids | Audible speech synthesised from cortical activity via decoded articulator movements. Listeners could transcribe it in closed-vocabulary tests. |
| Benabid 2019, *Lancet Neurol* | 1 man with C4–C5 tetraplegia; two wireless epidural recorders with 64 electrodes each (WIMAGINE) | Over 24 months he controlled an avatar at home (64.0% success) and an exoskeleton in the lab (70.9% success) with up to eight degrees of freedom. Decoders worked for about 7 weeks without recalibration. |
| Moses 2021, *NEJM* | 1 man with anarthria after brainstem stroke; high-density subdural array | Sentences decoded in real time at a median 15.2 words per minute with a 25.6% median word error rate, from a 50-word vocabulary. Signals were stable over 81 weeks. |
| Metzger 2023, *Nature* | 1 clinical-trial participant with severe limb and vocal paralysis | Large-vocabulary text at a median 78 words per minute (25% word error rate), plus synthesised voice and a talking facial avatar, with less than two weeks of decoder training. |

## Regulation

- **United States.** Temporary subdural electrodes are cleared through 510(k). For example, K191346 covers Blackrock NeuroCoG subdural strips and grids (decision 14 February 2020). Precision Neuroscience's Layer 7-T thin-film array received 510(k) K242618 under 21 CFR 882.1310 (decision 30 March 2025). Fierce Biotech reported the clearance as a temporary implant for up to 30 days, with 1,024 electrodes, and said the company had tested it in 37 patients, mostly briefly during neurosurgery.
- **Chronic ECoG BCI** remains investigational. The Utrecht home-use study (NCT02224469) is listed as completed.
- **EU, China, Thailand.** No marketing authorisation for a chronic ECoG BCI was found.

## Industry picture

- **Precision Neuroscience** (founded 2021) builds thin-film surface arrays; see its [company page](/companies/precision-neuroscience/). Fierce Biotech reported a $104 million Series C in December 2024.
- **Clinatec / CEA (Grenoble)** developed the WIMAGINE epidural implant used in Benabid 2019. Clinatec researchers also co-authored the fully implanted brain-spine interface that let a man with tetraplegia stand and walk (Lorach 2023; see [spinal cord stimulation](/bionic/spinal-cord-stimulation-walking/)).
- **Clinical ECoG** grids and strips for epilepsy surgery are an established market. This page lists no market size because none was opened from a named research firm.

## Controversies and risks

- **Not one technology.** "ECoG" covers temporary clinical grids, chronic epidural implants and very dense thin-film arrays. Results from one do not transfer automatically.
- **Single participants.** All chronic ECoG BCI results above come from one person each.
- **Resolution trade-off.** Surface electrodes avoid tissue penetration but record pooled activity, so they may limit some decoding tasks compared with single-neuron recording.
- **Surgery is still required.** Subdural and epidural placement need a craniotomy or a slit in the skull, with surgical risks.

## Evidence summary

| Claim | Grade | Basis |
| --- | --- | --- |
| High-gamma ECoG tracks local cortical activation | B | Clinical recordings in epilepsy patients |
| ECoG can drive a BCI for cursor control and typing | B | Small studies (Leuthardt 2004; Vansteensel 2016) |
| ECoG can decode attempted speech to text and voice | B | Single-participant studies (Moses 2021; Metzger 2023) |
| Chronic ECoG BCIs remain stable for years | B, limited | 81 weeks (Moses 2021); 24 months (Benabid 2019) |

Grades follow this wiki's [evidence scale](/overview/evidence-and-safety/).

## Open questions

- Can results from one type of ECoG array (temporary grids, chronic epidural implants, thin-film arrays) be reproduced with another?
- Do single-participant chronic ECoG results hold up in larger cohorts?
- For which decoding tasks does the pooled activity recorded at the surface limit performance compared with single-neuron recording?

## Limits

This page does not give doses, titration schedules, injection or implantation technique, preparation steps, or places to purchase a product.

## See also

- [Brain-computer interfaces](/neurohacking/bci/)
- [Utah array and BrainGate](/neurohacking/bci/utah-array/)
- [Speech decoding](/neurohacking/bci/speech-decoding/)
- [Precision Neuroscience](/companies/precision-neuroscience/)
- [EEG paradigms](/neurohacking/noninvasive/eeg-paradigms/)
- [Medical disclaimer](/disclaimer/)
