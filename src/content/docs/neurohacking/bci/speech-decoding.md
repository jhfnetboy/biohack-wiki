---
title: "Speech decoding"
titleZh: "语音解码"
description: "Turning attempted speech into text or synthesized voice with implanted brain recordings: the main human studies (2021-2025), rates and error rates, trials and open questions."
entityType: "topic"
domain: "neurohacking"
domains:
  - "neurohacking"
evidenceLevel: "C"
layer: "augment"
goals:
  - restore
maturity: "research"
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/34260835/"
    title: "Moses DA et al. (2021). Neuroprosthesis for Decoding Speech in a Paralyzed Person with Anarthria. N Engl J Med 385(3):217-227 doi:10.1056/NEJMoa2027540"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/37612500/"
    title: "Willett FR et al. (2023). A high-performance speech neuroprosthesis. Nature 620(7976):1031-1036 doi:10.1038/s41586-023-06377-x"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/37612505/"
    title: "Metzger SL et al. (2023). A high-performance neuroprosthesis for speech decoding and avatar control. Nature 620(7976):1037-1046 doi:10.1038/s41586-023-06443-4"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/39141853/"
    title: "Card NS et al. (2024). An Accurate and Rapidly Calibrating Speech Neuroprosthesis. N Engl J Med 391(7):609-618 doi:10.1056/NEJMoa2314132"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/38769157/"
    title: "Silva AB et al. (2024). A bilingual speech neuroprosthesis driven by cortical articulatory representations shared between languages. Nat Biomed Eng 8(8):977-991 doi:10.1038/s41551-024-01207-5"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/40164740/"
    title: "Littlejohn KT et al. (2025). A streaming brain-to-voice neuroprosthesis to restore naturalistic communication. Nat Neurosci 28(4):902-912 doi:10.1038/s41593-025-01905-6"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/38745103/"
    title: "Silva AB et al. (2024). The speech neuroprosthesis. Nat Rev Neurosci 25(7):473-492 doi:10.1038/s41583-024-00819-9"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://clinicaltrials.gov/study/NCT07224256"
    title: "ClinicalTrials.gov NCT07224256: VOICE, Neuralink early feasibility study of the N1 implant for communication restoration (start 3 Oct 2025; estimated 6 participants; recruiting)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://clinicaltrials.gov/study/NCT06094205"
    title: "ClinicalTrials.gov NCT06094205: BrainGate2 feasibility study in persons with tetraplegia (BG-Speech-02; recruiting)"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://neuralink.com/updates/neuralink-receives-breakthrough-device-designation-for-speech/"
    title: "Neuralink company update (1 May 2025): FDA Breakthrough Device Designation for speech restoration"
    accessed: "2026-12-10"
    type: "secondary"
noindex: true
head:
  - tag: "meta"
    attrs:
      name: "robots"
      content: "noindex, follow"
sidebar:
  order: 4
regulatoryStatus: "Investigational. No speech neuroprosthesis marketing approval found in the US in the sources checked; Neuralink reports an FDA Breakthrough Device Designation for speech (May 2025)."
---
A speech neuroprosthesis records brain activity while a paralysed person tries to speak, and a decoder turns it into text on a screen or into synthesized speech. The idea is to bypass the damaged motor pathway. Between 2021 and 2025, several groups reported single-participant results with much faster and more accurate output than earlier assistive communication. This page covers the published human studies and the trials under way. It gives no stimulation parameters or surgical detail, and it is not medical advice.

## At a glance

| Item | What the sources say |
| --- | --- |
| Status | Investigational. Clinical trials include Neuralink's VOICE study and BrainGate2 speech studies (below). |
| Best published results | 99.6% accuracy on a 50-word vocabulary on the first day of use, and 97.5% accuracy on a 125,000-word vocabulary sustained over 8.4 months, in one person (Card 2024, *NEJM*). |
| Output types | Text on a screen, synthesized speech, and facial-avatar animation. |
| Evidence level | C (single-participant and small studies) |

## Key studies

| Study | Recording method | Participants | Result |
| --- | --- | --- | --- |
| Moses 2021, *NEJM* | Subdural high-density electrode array over speech sensorimotor cortex | 1, anarthria after brainstem stroke | Real-time sentence decoding at a median 15.2 words per minute, median word error rate 25.6%; 50-word set; cortical signals stable over 81 weeks. |
| Willett 2023, *Nature* | Intracortical microelectrode arrays | 1, ALS | 9.1% word error rate on a 50-word vocabulary; 23.8% on a 125,000-word vocabulary; decoded at 62 words per minute. |
| Metzger 2023, *Nature* | High-density surface recordings of speech cortex | 1, severe paralysis | Text: median 78 words per minute, median word error rate 25%; intelligible synthesized speech personalized to the participant's voice; avatar animation. |
| Card 2024, *NEJM* | Four intracortical microelectrode arrays, 256 electrodes | 1, ALS with severe dysarthria | First day of use: 99.6% accuracy, 50-word vocabulary, after 30 minutes of calibration; 125,000-word vocabulary at 90.2% the next day; 97.5% sustained over 8.4 months; self-paced conversations at about 32 words per minute for more than 248 cumulative hours. |
| Silva 2024, *Nat Biomed Eng* | Electrocorticography | 1, bilingual Spanish-English | Sentences decoded in either language without the participant specifying the language; shared articulatory representations; transfer learning helped training. |
| Littlejohn 2025, *Nat Neurosci* | High-density surface recordings | 1, severe paralysis and anarthria | Continuously streaming, naturalistic speech synthesis personalized to the participant's voice, decoding in 80-millisecond increments. |

All of these studies are single participants. They are not directly comparable: vocabularies, tasks, recording methods and how word error is measured differ (Silva 2024 review).

## Trials

| Trial | Status |
| --- | --- |
| VOICE, NCT07224256 (Neuralink) | Early feasibility study of the N1 implant for communication restoration in adults with severe speech impairment and impaired upper-limb function; started 3 October 2025; estimated 6 participants; recruiting. |
| BrainGate2, NCT06094205 | Feasibility study in persons with tetraplegia (BG-Speech-02); recruiting. |

Neuralink's company update of 1 May 2025 says the FDA granted Breakthrough Device Designation for restoring communication in people with severe speech impairment. A designation is not an approval.

## Controversies and risks

- **Single participants.** Every result in the table above comes from one person, so it is unknown how well decoders generalise across people, conditions and languages.
- **Company and lab ties.** Several of the published papers list conflicts of interest: authors with consulting ties to BCI companies or patents on decoding methods.
- **Implant risks.** Surgery, infection and device durability are shared with other implanted BCIs; see the [Utah array](/neurohacking/bci/utah-array/) page.
- **What is decoded?** The decoder turns attempted speech into output; whether inner, unspoken thought could be decoded is not shown by these studies. Mental-privacy questions are on the [neurorights page](/neurohacking/neuroethics/neurorights-and-neural-data/).
- **Voice and identity.** Synthesized speech is personalized to the user's pre-injury voice; who controls that voice is a question the sources do not settle.

## Open questions

- Can performance be reproduced across many users and in home use?
- How long do decoders stay accurate without recalibration?
- Which recording method (intracortical, surface) is the better trade-off between signal and invasiveness?
- Can a system produce natural conversation, including timing, emotion and turn-taking?

## Not verified for this page

Results announced by companies without a peer-reviewed paper, regulatory status outside the US, and outcomes for people with aphasia.

## Limits

This page does not give doses, titration schedules, injection or implantation technique, preparation steps, or places to purchase a product. It gives no stimulation parameters.

## See also

- [Brain-computer interfaces](/neurohacking/bci/)
- [Utah array and BrainGate](/neurohacking/bci/utah-array/)
- [ECoG](/neurohacking/bci/ecog/)
- [Neuralink N1](/neurohacking/bci/neuralink-n1/)
- [Medical disclaimer](/disclaimer/)
