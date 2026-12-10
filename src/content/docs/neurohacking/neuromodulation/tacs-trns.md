---
title: "tACS, tRNS and temporal interference"
titleZh: "tACS、tRNS 与时间干涉刺激"
description: "Alternating, random-noise and temporal-interference scalp stimulation: the founding studies, memory trials in older adults, the peripheral-nerve debate and safety."
entityType: "topic"
domain: "neurohacking"
domains:
  - "neurohacking"
aliases:
  - "tACS"
  - "transcranial alternating current stimulation"
  - "tRNS"
  - "transcranial random noise stimulation"
  - "temporal interference"
  - "TI stimulation"
  - "tES"
evidenceLevel: "A"
layer: "intervene"
goals:
  - "enhance"
  - "restore"
maturity: "research"
regulatoryStatus: "No FDA clearance or approval specific to tACS, tRNS or temporal interference stimulation was found. Research use only."
lastReviewed: "2026-12-10"
status: "reviewed"
sources:
  - url: "https://pubmed.ncbi.nlm.nih.gov/20633376/"
    title: "Antal A et al. (2008). Comparatively weak after-effects of transcranial alternating current stimulation (tACS) on cortical excitability in humans. Brain Stimul 1(2):97-105 doi:10.1016/j.brs.2007.10.001"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/19109497/"
    title: "Terney D et al. (2008). Increasing human brain excitability by transcranial high-frequency random noise stimulation. J Neurosci 28(52):14147-55 doi:10.1523/JNEUROSCI.4248-08.2008"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/23785325/"
    title: "Herrmann CS et al. (2013). Transcranial alternating current stimulation: a review of the underlying mechanisms and modulation of cognitive processes. Front Hum Neurosci 7:279 doi:10.3389/fnhum.2013.00279"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/24461998/"
    title: "Helfrich RF et al. (2014). Entrainment of brain oscillations by transcranial alternating current stimulation. Curr Biol 24(3):333-9 doi:10.1016/j.cub.2013.12.041"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/29396478/"
    title: "Vöröslakos M et al. (2018). Direct effects of transcranial electric stimulation on brain circuits in rats and humans. Nat Commun 9(1):483 doi:10.1038/s41467-018-02928-3"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/30655523/"
    title: "Asamoah B et al. (2019). tACS motor system effects can be caused by transcutaneous stimulation of peripheral nerves. Nat Commun 10(1):266 doi:10.1038/s41467-018-08183-w"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/30962628/"
    title: "Reinhart RMG et al. (2019). Working memory revived in older adults by synchronizing rhythmic brain circuits. Nat Neurosci 22(5):820-827 doi:10.1038/s41593-019-0371-x"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/35995877/"
    title: "Grover S et al. (2022). Long-lasting, dissociable improvements in working memory and long-term memory in older adults with repetitive neuromodulation. Nat Neurosci 25(9):1237-1246 doi:10.1038/s41593-022-01132-3"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/37224229/"
    title: "Grover S et al. (2023). A meta-analysis suggests that tACS improves cognition in healthy, aging, and psychiatric populations. Sci Transl Med 15(697):eabo2044 doi:10.1126/scitranslmed.abo2044"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/28575667/"
    title: "Grossman N et al. (2017). Noninvasive Deep Brain Stimulation via Temporally Interfering Electric Fields. Cell 169(6):1029-1041.e16 doi:10.1016/j.cell.2017.05.024"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/37857775/"
    title: "Violante IR et al. (2023). Non-invasive temporal interference electrical stimulation of the human hippocampus. Nat Neurosci 26(11):1994-2004 doi:10.1038/s41593-023-01456-8"
    accessed: "2026-12-10"
    type: "primary"
  - url: "https://pubmed.ncbi.nlm.nih.gov/28709880/"
    title: "Antal A et al. (2017). Low intensity transcranial electric stimulation: Safety, ethical, legal regulatory and application guidelines. Clin Neurophysiol 128(9):1774-1809 doi:10.1016/j.clinph.2017.06.001"
    accessed: "2026-12-10"
    type: "secondary"
  - url: "https://open.fda.gov/apis/device/510k/"
    title: "openFDA device 510(k) API (searched 10 Dec 2026 for \"alternating current\", \"random noise\" and \"temporal interference\" device names)"
    accessed: "2026-12-10"
    type: "primary"
sidebar:
  order: 8
---
Transcranial alternating current stimulation (tACS) passes a weak sinusoidal current between scalp electrodes, aiming to nudge brain rhythms such as alpha or theta. Transcranial random noise stimulation (tRNS) uses a random spread of frequencies instead. Temporal interference (TI) crosses two high-frequency fields so that their difference frequency acts deep in the brain. All three are relatives of [tDCS](/neurohacking/neuromodulation/tdcs/). This page covers their origins, the best human evidence, the main scientific dispute, and safety. It gives no currents, frequencies, montages or session lengths, and it is not a guide to home use.

## At a glance

| Question | Short answer | Evidence |
| --- | --- | --- |
| Can tACS entrain brain rhythms? | Concurrent EEG shows increased alpha activity during 10 Hz tACS (Helfrich 2014), but how much current reaches the cortex is disputed. | Experimental, B/C |
| Does it improve cognition? | A meta-analysis of 102 studies (2,893 people) found modest to moderate improvements across several domains. | A (meta-analysis of mixed designs) |
| Is it approved for anything? | No FDA clearance or approval specific to tACS, tRNS or TI was found. | FDA database search |
| Is it safe? | Low-intensity scalp stimulation had no serious adverse events in over 18,000 documented sessions (Antal 2017). | Safety review |

## History

- **2008, tACS.** Antal et al. tested alternating current over motor cortex and found comparatively weak after-effects on excitability; only 10 Hz stimulation improved implicit motor learning (Antal 2008).
- **2008, tRNS.** Terney et al. introduced random noise stimulation and reported excitability increases lasting 60 minutes in 80 participants, attributing them to the higher frequencies.
- **2013, review.** Herrmann et al. reviewed proposed mechanisms (entrainment, plasticity) and cognitive effects.
- **2014, entrainment evidence.** Helfrich et al. recorded EEG during 10 Hz tACS and reported increased parieto-occipital alpha activity and synchronisation.
- **2017, temporal interference.** Grossman et al. stimulated hippocampal neurons in mice without recruiting the overlying cortex, using two kHz-range fields whose difference frequency was within the range of neural firing.

## Human evidence

| Study | Design | Key result |
| --- | --- | --- |
| Reinhart & Nguyen 2019, *Nat Neurosci* | Adults aged 60–76, stimulation tuned to individual theta rhythms | Restored frontotemporal synchronisation patterns and improved working memory beyond the post-stimulation test window. |
| Grover 2022, *Nat Neurosci* | 65–88-year-olds, repeated 4-day protocols | Parietal low-frequency stimulation improved working memory and prefrontal high-frequency stimulation improved long-term memory; benefits were seen one month later. Lower-baseline individuals improved more. |
| Grover 2023, *Sci Transl Med* | Meta-analysis, 102 studies, 2,893 people, 304 effects | Modest to moderate cognitive improvements; larger "offline" (after-stimulation) effects; greater effects when current-flow models were used to target regions. |
| Violante 2023, *Nat Neurosci* | Human TI study with cadaver field measurements, fMRI and behaviour | TI focally modulated hippocampal activity and improved episodic memory accuracy in healthy volunteers. |

All human results come from groups with an interest in the method. Replication across independent labs is limited for the headline memory findings.

## The mechanism dispute

- **How much current gets in?** Vöröslakos et al. (2018) measured that about 75% of scalp-applied current is lost to soft tissue and skull in rodents and human cadavers, and that at least 1 mV/mm is needed to affect neuronal spiking in rats. Conventional tACS intensities may fall below that.
- **Skin, not brain?** Asamoah et al. (2019) showed in rats and humans that reported motor effects of tACS can be caused by rhythmic stimulation of peripheral nerves in the scalp, which then entrains the brain indirectly. This challenges how many tACS studies have been interpreted and complicates sham design.
- **TI focality in humans** depends on head anatomy and modelling. Violante 2023 supports focal effects; broader replication is still needed.

## Regulation

- **United States.** A search of openFDA 510(k) records found no device cleared under the names "alternating current", "random noise" or "temporal interference" stimulation for brain use. The only "tACS" match was an unrelated dental product. This wiki found no De Novo or PMA for these methods.
- **Related products.** Cranial electrotherapy stimulators are regulated separately; see [tDCS](/neurohacking/neuromodulation/tdcs/) and [Neuromodulation](/neurohacking/neuromodulation/).
- **EU, China, Thailand.** Not checked for this page.

## Industry picture

- tACS and tRNS are mostly run on research stimulators in academic labs. This page found no company with a marketed clinical tACS indication.
- No marketed temporal interference device was found.

## Controversies and risks

- **Hype.** Headlines about "reversing memory ageing" come from small trials in healthy older adults with short follow-up.
- **Blinding.** Prickling and burning skin sensations are common mild effects, and adverse events are also often reported with placebo stimulation (Antal 2017). Both make true blinding hard.
- **DIY use.** Safety data come from controlled research settings. Antal et al. (2017) report rare skin burns with tDCS from poor electrode contact and 11 documented cases of mania or hypomania in depressed patients across tES. Home devices and self-built rigs are outside that evidence.

## Evidence summary

| Claim | Grade | Basis |
| --- | --- | --- |
| tACS improves some cognitive measures on average | A, modest effect, heterogeneous designs | Meta-analysis of 102 studies |
| tACS entrains cortical rhythms directly | Disputed | EEG studies vs field measurements and peripheral-nerve experiments |
| tRNS increases motor-cortex excitability | B | Early physiology studies (n = 80 across experiments) |
| TI can stimulate deep structures non-invasively in humans | B, early | One human study plus modelling |
| Any of these treats a disease | Unproven | No approved indication |

Grades follow this wiki's [evidence scale](/overview/evidence-and-safety/).

## Open questions

- Can skin sensations be controlled well enough for genuinely double-blind trials?
- Do effects reported in small trials of healthy older adults persist beyond short follow-up?
- What safety evidence exists for home and self-built devices, as opposed to controlled research settings?

## Limits

This page does not give doses, titration schedules, injection or implantation technique, preparation steps, or places to purchase a product. It gives no current strengths, frequencies, electrode placements or session lengths.

## See also

- [tDCS](/neurohacking/neuromodulation/tdcs/)
- [TMS and rTMS](/neurohacking/neuromodulation/tms/)
- [Focused ultrasound](/neurohacking/neuromodulation/focused-ultrasound/)
- [Neurofeedback](/neurohacking/noninvasive/neurofeedback/)
- [Medical disclaimer](/disclaimer/)
