# INTEGRATION — neuro-bionic writer (branch `enrich/neuro-bionic`)

All pages exist in English and Simplified Chinese (`zh-cn/<same path>`). No Thai pages were written; Thai appears only in the sidebar labels below.
`astro.config.mjs` was **not** edited. The integrator should paste the `link()` lines into the existing hand-listed groups.

## 1. New pages and sidebar placement

### Neurotech → Brain-computer interfaces (`neurohacking/bci`)
```js
link('Utah array', '犹他阵列', 'อาร์เรย์ยูทาห์', 'neurohacking/bci/utah-array'),
link('ECoG', 'ECoG 皮层脑电', 'ECoG', 'neurohacking/bci/ecog'),
link('Intracortical microstimulation', '皮层内微刺激', 'การกระตุ้นไมโครในเปลือกสมอง', 'neurohacking/bci/intracortical-microstimulation'),
```

### Neurotech → Neuromodulation (`neurohacking/neuromodulation`)
```js
link('Deep brain stimulation', '脑深部电刺激', 'การกระตุ้นสมองส่วนลึก', 'neurohacking/neuromodulation/deep-brain-stimulation'),
link('Responsive neurostimulation', '响应式神经刺激', 'การกระตุ้นประสาทแบบตอบสนอง', 'neurohacking/neuromodulation/responsive-neurostimulation'),
link('Focused ultrasound', '聚焦超声', 'อัลตราซาวด์แบบโฟกัส', 'neurohacking/neuromodulation/focused-ultrasound'),
link('tACS, tRNS and TI', 'tACS、tRNS 与时间干涉', 'tACS, tRNS และ TI', 'neurohacking/neuromodulation/tacs-trns'),
link('Cranial electrotherapy (CES)', '颅电刺激', 'การกระตุ้นไฟฟ้าทางกะโหลก', 'neurohacking/neuromodulation/cranial-electrotherapy'),
```

### Neurotech → Non-invasive (`neurohacking/noninvasive`)
```js
link('Neurofeedback', '神经反馈', 'นิวโรฟีดแบ็ก', 'neurohacking/noninvasive/neurofeedback'),
link('OPM-MEG', 'OPM 脑磁图', 'OPM-MEG', 'neurohacking/noninvasive/opm-meg'),
```

### Bionics (`bionic`) — new entries (append after the existing four)
```js
link('Sensory feedback', '假肢感觉反馈', 'การป้อนกลับทางประสาทสัมผัส', 'bionic/sensory-feedback'),
link('Spinal cord stimulation', '脊髓刺激治疗瘫痪', 'การกระตุ้นไขสันหลัง', 'bionic/spinal-cord-stimulation-walking'),
link('Cochlear implants', '人工耳蜗', 'ประสาทหูเทียม', 'bionic/cochlear-implants'),
link('Retinal prostheses', '视网膜与视觉假体', 'จอประสาทตาเทียม', 'bionic/retinal-prostheses'),
link('AMI surgery', 'AMI 肌神经接口', 'การผ่าตัด AMI', 'bionic/agonist-antagonist-myoneural-interface'),
link('Powered legs', '动力下肢假肢', 'ขาเทียมแบบมีมอเตอร์', 'bionic/powered-lower-limb-prostheses'),
link('Microprocessor knees', '微处理器膝关节', 'ข้อเข่าเทียมไมโครโปรเซสเซอร์', 'bionic/microprocessor-knees'),
link('Bionic pancreas', '仿生胰腺', 'ตับอ่อนเทียม', 'bionic/bionic-pancreas'),
link('Functional electrical stimulation', '功能性电刺激', 'การกระตุ้นไฟฟ้าเชิงหน้าที่', 'bionic/functional-electrical-stimulation'),
link('Vestibular implants', '前庭植入', 'อุปกรณ์ฝังระบบการทรงตัว', 'bionic/vestibular-implants'),
```

### Bionics — upgraded stubs (already in the sidebar; no new link needed)
`bionic/bionic-hands`, `bionic/emg-pattern-recognition`, `bionic/exoskeletons`, `bionic/tmr-osseointegration` now have status `reviewed`, full sources and en/zh bodies.
**noindex was left untouched** on these four (`noindex: true` + robots meta kept, per the "keep noindex settings untouched" rule). The `Stub` sidebar badge and caution box were removed because the pages are no longer stubs. **Integrator decision:** remove `noindex`/`head` robots meta from these four if they should be indexed.

Suggested label change (optional): `Osseointegration` → `TMR and osseointegration` / `TMR 与骨整合` / `TMR และการยึดกับกระดูก`.

### Overview pages (content appended below `<DomainLanding/>`, no layout change)
`neurohacking/index.mdx`, `bionic/index.mdx` and both zh twins: academic-origins timeline, 13–14 landmark papers with DOIs, US regulatory/industry milestones with FDA database links, key-concepts lists linking to entries. The bionic `description` was updated (it said product comparisons were stubs).

## 2. Glossary terms (for the glossary owner)

| en | zh | Definition | Source |
| --- | --- | --- | --- |
| Brain-computer interface (BCI) | 脑机接口 | A system that turns brain signals into commands for an external device. | https://doi.org/10.1016/s1388-2457(02)00057-3 |
| Utah array | 犹他阵列 | A silicon grid of penetrating microelectrodes for recording cortical neurons. | https://pubmed.ncbi.nlm.nih.gov/16838014/ |
| Electrocorticography (ECoG) | 皮层脑电图 | Recording from electrodes placed on the brain surface rather than inside it. | https://pubmed.ncbi.nlm.nih.gov/34260835/ |
| Deep brain stimulation (DBS) | 脑深部电刺激 | Implanted electrodes deliver continuous stimulation to deep brain targets. | https://doi.org/10.1056/NEJMoa060281 |
| Adaptive (closed-loop) DBS | 自适应 DBS | DBS that adjusts stimulation in response to sensed brain signals. | https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpma/pma.cfm?id=P960009S478 |
| Responsive neurostimulation (RNS) | 响应式神经刺激 | An implant that detects seizure activity and responds with stimulation. | https://doi.org/10.1212/WNL.0b013e3182302056 |
| Focused ultrasound thalamotomy | 聚焦超声丘脑切开术 | MRI-guided ultrasound that ablates a small thalamic target without an incision. | https://doi.org/10.1056/NEJMoa1600159 |
| Transcranial alternating current stimulation (tACS) | 经颅交流电刺激 | Weak oscillating current through the scalp intended to entrain brain rhythms. | https://pubmed.ncbi.nlm.nih.gov/19109497/ |
| Temporal interference stimulation | 时间干涉刺激 | Two high-frequency fields whose difference frequency targets deeper tissue. | https://pubmed.ncbi.nlm.nih.gov/28575667/ |
| Neurofeedback | 神经反馈 | Real-time feedback of one's own brain signal used to train self-regulation. | https://pubmed.ncbi.nlm.nih.gov/29016171/ |
| Sensorimotor rhythm (SMR) | 感觉运动节律 | An EEG rhythm over sensorimotor cortex, used in early neurofeedback work. | https://pubmed.ncbi.nlm.nih.gov/4187331/ |
| Intracortical microstimulation (ICMS) | 皮层内微刺激 | Tiny currents through penetrating electrodes that evoke sensations. | https://pubmed.ncbi.nlm.nih.gov/27738096/ |
| Myoelectric control | 肌电控制 | Using muscle electrical signals (EMG) to drive a prosthesis. | https://pubmed.ncbi.nlm.nih.gov/8468080/ |
| Pattern recognition (EMG) | 肌电模式识别 | Classifying multichannel EMG patterns to decode intended movements. | https://pubmed.ncbi.nlm.nih.gov/12848352/ |
| Targeted muscle reinnervation (TMR) | 靶向肌肉神经移植 | Rerouting amputated nerves into nearby muscles for control and pain relief. | https://doi.org/10.1001/jama.2009.116 |
| Osseointegration | 骨整合 | Direct anchoring of an implant in bone; for limbs, with a skin-penetrating connector. | https://pubmed.ncbi.nlm.nih.gov/31888375/ |
| Agonist-antagonist myoneural interface (AMI) | 主动肌-拮抗肌肌神经接口 | Amputation surgery that links muscle pairs to preserve proprioception. | https://pubmed.ncbi.nlm.nih.gov/29848665/ |
| Proprioception | 本体感觉 | The sense of limb position and movement. | https://pubmed.ncbi.nlm.nih.gov/29848665/ |
| Microprocessor knee (MPK) | 微处理器膝关节 | Prosthetic knee whose damping is adjusted by onboard sensors and software. | https://pubmed.ncbi.nlm.nih.gov/23881757/ |
| Powered exoskeleton | 动力外骨骼 | Wearable motorised frame that moves the legs; FDA Class II under 21 CFR 890.3480. | https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/denovo.cfm?id=DEN130034 |
| Epidural electrical stimulation (EES) | 硬膜外电刺激 | Stimulation from electrodes over the spinal cord to enable movement after injury. | https://doi.org/10.1038/s41586-018-0649-2 |
| Brain-spine interface | 脑-脊髓接口 | A cortical implant linked to spinal stimulation to restore walking. | https://doi.org/10.1038/s41586-023-06094-5 |
| Cochlear implant | 人工耳蜗 | Implant that stimulates the auditory nerve to restore hearing. | https://www.nidcd.nih.gov/health/cochlear-implants |
| Continuous interleaved sampling (CIS) | 连续交错采样 | Cochlear-implant coding with brief non-overlapping pulses per electrode. | https://doi.org/10.1038/352236a0 |
| Phosphene | 光幻视 | A perceived spot of light produced by stimulating the visual system. | https://doi.org/10.1113/jphysiol.1968.sp008519 |

## 3. Suggested company entries (not written)

| Company | Why | Key verified facts already used in entries |
| --- | --- | --- |
| ONWARD Medical | ARC-EX, first FDA-authorised transcutaneous spinal cord stimulator | DEN240014 (19 Dec 2024), K251821 home use (2025), Up-LIFT (Moritz 2024) |
| NeuroPace | RNS System | FDA approval 14 Nov 2013 (P100026) |
| Science Corporation | PRIMA retinal implant | NEJM 2026 (Holz), CE-mark launch 22 Jul 2026 |
| Paradromics | Connexus BCI | refs gathered; company page not written |
| Integrum | OPRA osseointegration | H080004 (2015), P190009 (2020) |
| Coapt | Pattern-recognition controller | K162891 (2017), K191083 (2019) |
| ReWalk Robotics / Ekso Bionics | Exoskeletons | DEN130034 (2014), openFDA PHL list |

## 4. Proposed new groups (not created)

- **Bionic senses** (sub-group under Bionics): cochlear implants, retinal prostheses, future vestibular implants.
- **Lower-limb bionics** (sub-group under Bionics): powered legs, microprocessor knees, AMI, exoskeletons.
- **Neuroethics / neural data** (under Neurotech): neurorights and neural-data privacy laws.

## Overlap with `cyborg/cochlear-implants`

The cyborg writer added `cyborg/cochlear-implants` as a boundary page. `bionic/cochlear-implants` (this branch) is the main clinical page: regulation (PMA, Class III), trials, NIDCD counts, controversies. The integrator should keep both, make the cyborg page a short boundary page that links to `/bionic/cochlear-implants/`, and avoid duplicating the trial and regulatory tables. No file in `cyborg/` was edited on this branch.
