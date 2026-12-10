---
title: "Speech neuroprostheses, 2019–2025"
titleZh: "语音神经假体，2019–2025"
description: "Studies that decode attempted or inner speech from the cortex of people with paralysis: speed, error rates, voice synthesis, privacy safeguards and limits."
entityType: "study"
domain: "neurohacking"
domains:
  - "neurohacking"
  - "cyborg"
aliases:
  - "speech BCI"
  - "brain-to-text"
  - "speech decoding"
evidenceLevel: "B"
layer: "augment"
goals:
  - restore
maturity: "early-clinical"
regulatoryStatus: "Investigational; the trials are registered as early feasibility or pilot studies (NCT00912041, NCT03698149)."
pmid: "37612500"
doi: "10.1038/s41586-023-06377-x"
design: "Single-participant clinical-trial case studies"
species: "Human"
sampleSize: "1–4 participants per paper"
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/31019317/"
    title: "Anumanchipalli GK et al. (2019). Speech synthesis from neural decoding of spoken sentences. Nature"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/34260835/"
    title: "Moses DA et al. (2021). Neuroprosthesis for Decoding Speech in a Paralyzed Person with Anarthria. N Engl J Med"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/36347863/"
    title: "Metzger SL et al. (2022). Generalizable spelling using a speech neuroprosthesis in an individual with severe limb and vocal paralysis. Nat Commun"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/37612505/"
    title: "Metzger SL et al. (2023). A high-performance neuroprosthesis for speech decoding and avatar control. Nature"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/37612500/"
    title: "Willett FR et al. (2023). A high-performance speech neuroprosthesis. Nature"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/39141853/"
    title: "Card NS et al. (2024). An Accurate and Rapidly Calibrating Speech Neuroprosthesis. N Engl J Med"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/40816265/"
    title: "Kunz EM et al. (2025). Inner speech in motor cortex and implications for speech neuroprostheses. Cell"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/40506548/"
    title: "Wairagkar M et al. (2025). An instantaneous voice-synthesis neuroprosthesis. Nature"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://clinicaltrials.gov/study/NCT03698149"
    title: "ClinicalTrials.gov NCT03698149: ECoG BMI for Motor and Speech Control"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://clinicaltrials.gov/study/NCT00912041"
    title: "ClinicalTrials.gov NCT00912041: BrainGate2 feasibility study"
    accessed: "2026-12-10"
    type: "primary"
sidebar:
  order: 11
---

Speech neuroprostheses read neural activity as a person attempts to speak and turn it into text, sound or an animated face. The papers below are small clinical-trial reports in people who cannot speak because of stroke or ALS. They are educational summaries, not instructions.

## At a glance

| Paper | Participant and signal | Headline result as published |
| --- | --- | --- |
| Anumanchipalli 2019 | Cortical recordings, speakers; synthesis of speech | Listeners could identify and transcribe synthesised speech in closed-vocabulary tests |
| Moses 2021 | Brain-stem stroke, anarthria; cortical surface array; NCT03698149 | Median 15.2 words per minute, median word error rate 25.6% |
| Metzger 2022 | Severe limb and vocal paralysis; silent spelling | 29.4 characters per minute, median character error rate 6.13% on a 1,152-word vocabulary |
| Metzger 2023 | Same programme; text, audio, avatar | Median 78 words per minute, median word error rate 25% |
| Willett 2023 | ALS; intracortical arrays | 9.1% word error rate (50 words); 23.8% (125,000 words); 62 words per minute |
| Card 2024 | ALS; 256 intracortical electrodes; BrainGate2 | 99.6% accuracy on day one (50 words); 97.5% sustained over 8.4 months |
| Wairagkar 2025 | ALS; 256 microelectrodes | Instantaneous voice synthesis with closed-loop audio, with intonation and short melodies |
| Kunz 2025 | Four participants | Inner speech is represented in motor cortex; safeguards can stop unintended decoding |

## Background

[Anumanchipalli 2019](https://pubmed.ncbi.nlm.nih.gov/31019317/) designed a decoder that first converted recorded cortical activity into articulatory movement and then into acoustics. The decoder could synthesise speech when a participant silently mimed sentences, and a component was transferable across participants. That work set up the clinical trials in people who cannot speak.

## Design

All later reports are single-arm studies with one to four participants, using either surface electrocorticography (ECoG) or penetrating microelectrode arrays. Decoders are deep-learning models plus a language model, trained on days to weeks of attempted speech. There is no control group; performance is compared with earlier systems and with natural speech rates.

## Results as published

- **Moses 2021 (NEJM).** In a person with anarthria and spastic quadriparesis after a brain-stem stroke, sentences were decoded in real time at a median 15.2 words per minute with a median word error rate of 25.6%. In post hoc analyses, 98% of attempted words were detected and words were classified with 47.1% accuracy using cortical signals stable over the 81-week study ([Moses 2021](https://pubmed.ncbi.nlm.nih.gov/34260835/)).
- **Metzger 2022.** Silent spelling with code words ("alpha" for "a") was decoded at a median character error rate of 6.13% and 29.4 characters per minute on a 1,152-word vocabulary, and 8.23% offline on vocabularies over 9,000 words ([Metzger 2022](https://pubmed.ncbi.nlm.nih.gov/36347863/)).
- **Metzger 2023.** High-density surface recordings drove text at a median 78 words per minute with a 25% median word error rate, synthesised audio personalised to the participant's pre-injury voice, and a facial avatar. Decoders reached high performance with less than two weeks of training ([Metzger 2023](https://pubmed.ncbi.nlm.nih.gov/37612505/)).
- **Willett 2023.** With intracortical arrays, a participant with ALS achieved a 9.1% word error rate on a 50-word vocabulary (2.7 times fewer errors than the previous state of the art) and 23.8% on a 125,000-word vocabulary, at 62 words per minute (3.4 times as fast as the previous record) ([Willett 2023](https://pubmed.ncbi.nlm.nih.gov/37612500/)).
- **Card 2024 (NEJM).** On the first day (25 days after surgery), after 30 minutes of recordings, accuracy was 99.6% with a 50-word vocabulary. On the second day, after 1.4 further hours of training, accuracy was 90.2% with a 125,000-word vocabulary. Accuracy of 97.5% was sustained over 8.4 months, and he used the system in self-paced conversation at about 32 words per minute for more than 248 cumulative hours ([Card 2024](https://pubmed.ncbi.nlm.nih.gov/39141853/)).
- **Wairagkar 2025.** A brain-to-voice system decoded 256 microelectrodes in a man with ALS and severe dysarthria and synthesised his voice instantaneously with closed-loop audio feedback. He could change intonation and sing short melodies ([Wairagkar 2025](https://pubmed.ncbi.nlm.nih.gov/40506548/)).
- **Kunz 2025 (Cell).** In four participants, inner speech was robustly represented in motor cortex and imagined sentences could be decoded in real time. Some aspects of free-form inner speech were decodable during sequence-recall and counting tasks, and the authors demonstrate strategies that prevent unintentional decoding of private inner speech ([Kunz 2025](https://pubmed.ncbi.nlm.nih.gov/40816265/)).

## Limitations

- One to four participants per paper, all with severe paralysis and selected for the trial.
- Word error rates of roughly 24–25% on large vocabularies are still far from natural speech; the best rates were measured on small vocabularies or after further training.
- Speeds of 15–78 words per minute compare with about 160 words per minute in natural conversation, a figure cited in the 2023 Willett paper.
- Systems need surgery, a percutaneous connector or cabling, and expert support. Long-term reliability beyond the follow-up reported is unknown.
- Privacy: the inner-speech result shows that decoders can respond to imagined speech, which is why the authors tested safeguards.

## Follow-ups

The programmes are ongoing. NCT03698149 is recruiting with an estimated enrolment of 3, and BrainGate2 (NCT00912041) is recruiting (ClinicalTrials.gov, read 10 December 2026). See the [BrainGate page](/studies/braingate/) for its safety record.

## What it means for biohackers

- These are assistive devices for people who have lost speech. The evidence says nothing about enhancing speech or "thought typing" in healthy people.
- Consumer EEG headsets do not have comparable signal quality; claims of reading speech from them should be treated sceptically.
- The privacy findings matter for the future: neural data can be sensitive, and decoders should be built with explicit safeguards.

## Evidence summary

| Claim | Grade | Basis |
| --- | --- | --- |
| Attempted speech can be decoded into text or voice in people with paralysis | B | Single-participant trial reports |
| Large-vocabulary accuracy is high enough for conversation in one ALS participant | B | Card 2024, one participant |
| Applies to healthy people or non-invasive devices | none found | — |

## Limits

This page does not give doses, technique, preparation steps or places to purchase anything.

## See also

- [BrainGate](/studies/braingate/)
- [Brain–spine interface (Lorach 2023)](/studies/lorach-brain-spine-interface/)
- [Studies library](/studies/)
- [Clinical trials library](/trials/)
- [Neurohacking overview](/neurohacking/)
- [Evidence and safety](/overview/evidence-and-safety/)
