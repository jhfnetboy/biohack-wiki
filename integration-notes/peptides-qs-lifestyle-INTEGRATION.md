# Integration notes — peptides, quantified-self, lifestyle

Branch: `enrich/peptides-qs-lifestyle` (writer: peptides / quantified-self / lifestyle).
Updated 2026-12-10 (UTC+7), at branch head `1f5605b`. Round 1 is merged and live from `origin/main`; everything listed below is on this branch, either merged in round 1 or added after it.
All pages exist in English and a Simplified-Chinese mirror (`zh-cn/...`). No Thai pages were created. `npm run check` and `SITE_URL=https://biohack-wiki.pages.dev npm run build` both pass. Nothing was deployed.

---

## 1. Pages

### New pages added after round 1 (this branch vs `origin/main`)

| Page | Domain | Sources (en) | Notes |
| --- | --- | --- | --- |
| Sleep apnea and home sleep testing | quantified-self | 13 | New |
| Stress and cortisol tracking | quantified-self | 13 | New |
| Smart rings versus smartwatches | quantified-self | 15 | New |
| Alcohol: risk, sleep and tracking | lifestyle | 14 | New |
| Blue light, screens and blue-blocking glasses | lifestyle | 12 | New |
| Chronotype and circadian misalignment | lifestyle | 15 | New |
| Nutrition basics: protein, Mediterranean diet, ultra-processed food | lifestyle | 11 | New |
| KPV | peptides | 11 | New, critical framing |
| LL-37 | peptides | 9 | New, critical framing (topical trials missed main endpoint; FDA lacks human safety data) |
| Dihexa | peptides | 11 | New, critical framing (retraction, notice of concern) |
| Emideltide (DSIP) | peptides | 8 | New, critical framing: conflicting old insomnia double-blind studies (Schneider-Helmert 1987 vs Bes 1992); FDA 2026 PCAC briefing found insufficient evidence of effectiveness and proposed not adding emideltide to the 503A Bulks List; no doses |
| Sermorelin | peptides | 6 | New: Geref regulatory history from 78 FR 14095 (2013), key studies (children's growth, older-men GH/IGF-I, Khorram 1997 analogue trial), controversies; no doses |
| Larazotide (AT-1001) | peptides | 8 | New: three randomised celiac trials, Hoilat 2022 meta-analysis, phase 3 CedLara terminated by sponsor (ClinicalTrials.gov NCT03569007; Celiac Disease Foundation 2022), new phase 3 registered Nov 2026 (NCT07944625) |
| Elamipretide (SS-31) | peptides | 4 | New: FDA accelerated approval for Barth syndrome (19 Sept 2025), MMPOWER-3 phase 3 negative, TAZPOWER open-label extension; no doses, no prices. Only 4 sources because few primary sources were verified |
| Mouth taping during sleep | lifestyle | 5 | New: Lee 2022 small mild-OSA study, Rhee 2025 and Fangmeyer 2025 reviews, Alshehri 2026 nasal-obstruction meta-analysis; safety concern when nose is blocked |
| Caffeine: sleep, performance and health | lifestyle | 5 | New: Gardiner 2023 sleep meta-analysis, Clark 2017 review, Grgic 2020 umbrella review, Ding 2014 coffee/CVD cohorts, Juliano 2004 withdrawal; no intake limits or timing rules |
| Meditation and mindfulness | lifestyle | 4 | New: Goyal 2014 (anxiety/depression), Rusch 2019 (sleep, control-dependent), Shi 2017 (blood pressure), Goldberg 2022 (adverse effects survey) |
| Social connection, loneliness and health | lifestyle | 4 | New: Holt-Lunstad 2010, Valtorta 2016, Nakou 2025 cohort meta-analyses; Hoang 2022 intervention trials |
| Sedentary behaviour and sitting breaks | lifestyle | 4 | New: Ekelund 2019 accelerometer cohorts, Loh 2020 sitting-break trials, Wu 2023 patterns, WHO 2020 guidelines |
| Daytime napping | lifestyle | 5 | New: Zhong 2015, Pan 2020, Yang 2024 cohort meta-analyses; nap-length dependent; later: Dutheil 2021 and Li 2023 cognition/alertness |
| Hydration and water intake | lifestyle | 5 | New: Kostelnik 2021 urine colour, Wittbrodt 2018 dehydration and cognition, Majdi 2021 water intake and mortality; later: Goodman 2019 and Katz 2021 conflicting cognition reviews (evidence grade B to C) |
| Nature exposure, greenspace and forest bathing | lifestyle | 6 | New: Twohig-Bennett 2018 greenspace meta-analysis, Gascon 2016 residential greenness, Siah 2023 forest bathing, Ideno 2017 blood pressure, Antonelli 2019/2022 cortisol and umbrella review |
| Screen time and digital detox | lifestyle | 4 | New: Pieh 2025 randomised trial, Ramadhan 2024 detox meta-analysis, Zimmermann 2023 field experiment (null), Schmidt-Persson 2024 family trial; no screen-time limits |
| Oxytocin (intranasal) | peptides | 8 | New: approved obstetric injection (label, Drugs@FDA) vs intranasal behavioural trials: Sikich 2021 NEJM autism trial negative, Bonnieux 2026 42-trial meta-analysis; nasal Syntocinon discontinued |
| Afamelanotide (melanotan I) | peptides | 4 | New: FDA-approved implant for EPP (NDA 210797, 2019), Langendonk 2015 NEJM trials, label hypersensitivity and skin-monitoring warnings; distinguished from melanotan II |
| Wearable illness detection | quantified-self | 5 | New: Mishra 2020, Alavi 2022, Mitratza 2022 systematic review, Temple 2023 influenza challenge, Phipps 2024 Oura-ring algorithms; alerts not specific to infection. Needs the proposed sidebar link below |
| Gratitude practices and journaling | lifestyle | 6 | New: Choi 2025 PNAS cross-cultural meta-analysis (g = 0.19), Davis 2016 comparison-group meta-analysis (no better than psychologically active comparisons), Diniz 2023 (64 RCTs), Boggiss 2020 physical health, Jackowska 2016, Tolcher 2024 |
| Wearable activity-tracker interventions | quantified-self | 6 | New: Tang 2020 healthy adults, Li 2025 older adults, Fawcett 2020 long-term weight, McDonough 2021, Gong 2024 cardiac telerehabilitation, Ballavenuto 2025 ischemic heart disease. Needs the proposed sidebar link below |
| Yoga: stress, mood, sleep, back pain and blood pressure | lifestyle | 8 | New: Rhoads 2025 and Schleinzer 2024 stress meta-analyses (moderate effect vs passive controls), Martínez-Calderon 2023 and Moosburner 2024 depression (effect smaller or absent vs active controls), Wang 2020 sleep in women (mixed), Cochrane Wieland 2022 chronic low back pain (small gains vs no exercise; more adverse events than no exercise), Wu 2019 blood pressure, Sharma 2026 adverse-event case reports (headstand, forceful breathing). Cross-linked from meditation and breathwork |
| Tai chi: falls, balance, sleep and blood pressure | lifestyle | 6 | New: Chen 2023 falls and balance meta-analysis (RR 0.76), Cui 2024 balance in healthy older adults, Lyu 2024 sleep quality, Cheng 2026 network meta-analysis (FaME and Otago ranked above tai chi), Pillay 2024 Canadian task-force review, Zhang 2024 hypertension. Cross-linked from yoga and resistance training |

Each has an en and a zh-cn version.

### Pages rewritten or deepened after round 1 (this branch vs `origin/main`)

| Page | Sources (en) | What was added |
| --- | --- | --- |
| `peptides/tesamorelin` | 9 | Was a stub; now full page: EGRIFTA label (BLA022505), phase 3 and liver-fat trials, controversies |
| `peptides/bremelanotide` | 10 | RECONNECT phase 3 trials, long-term extension, label warnings; later: Clayton 2022 safety review, independent re-analyses Spielmans 2021/2024, Kingsberg 2021 commentary, Mintzes 2021 regulatory-precedent critique |
| `peptides/melanotan-ii` | 8 | 1990s human studies, case reports of moles/melanoma and renal infarction, FDA note |
| `peptides/cjc-1295` | 8 | 2006 hormone-level trials, FDA note, controversies; later: Sackmann-Sala 2009 proteomics, Van Hout 2016 forum netnography, Villegas Meza 2026 sports-medicine review |
| `peptides/ipamorelin` | 8 | Animal selectivity, volunteer PK/PD, negative postoperative-ileus trial, FDA note; later: Villegas Meza 2026 sports-medicine review, Krug 2018 black-market analogues |
| `peptides/aod-9604` | 10 | Key-studies table, two 2026 reviews, rabbit osteoarthritis study |
| `peptides/thymosin-alpha-1` | 11 | TESTS phase 3 sepsis trial (no mortality benefit) and 2025 meta-analysis |
| `lifestyle/sauna` | 10 | Key-studies table (stroke, hypertension, CVD mortality, hot-water trial), controversies |
| `lifestyle/photobiomodulation` | 13 | Key-studies table (hair, pain, oral mucositis, vision, brain), controversies |
| `lifestyle/breathwork`, `lifestyle/hyperbaric-oxygen`, `lifestyle/hypoxia` | 10, 12, 11 | Key-studies tables, controversies |
| `lifestyle/cold-exposure` | 11 | Key-studies table; links to `/studies/cold-exposure-trials/` |
| `lifestyle/light-circadian` | 13 | Key-studies table |
| `lifestyle/sleep` | 14 | Key-studies table (sleep extension trial, amyloid imaging); links to `/studies/sleep-duration-and-health/`; See-also link to emideltide (DSIP) |
| `quantified-self/body-composition` | 12 | "More evidence on agreement" table (Bosy-Westphal 2008 bipolar vs tetrapolar limits of agreement, Dzator 2023 athletes meta-analysis, Ward 2019 perspective) and two controversies bullets |
| `quantified-self/continuous-ketone-monitoring` | 12 | Dhatariya 2026 international expert recommendations row (thresholds not settled; industry ties) and a controversies bullet |
| `quantified-self/vo2max-estimation` | 12 | Carrier 2025 Garmin fēnix 6 validation row (VO2max met criteria; blood-oxygen saturation did not) |
| `peptides/elamipretide-ss-31` | 5 | Added Hornby 2022 retrospective natural-history comparison (favoured elamipretide; not randomised) |
| `lifestyle/nature-exposure` | 9 | Added outdoor time and childhood myopia (He 2015, He 2022, Cochrane Kido 2024) |
| `lifestyle/social-connection` | 5 | Added Duffner 2024 meta-analysis of loneliness interventions |
| `lifestyle/meditation-mindfulness` | 5 | Added Lee 2026 umbrella review of mindfulness for blood pressure |
| `lifestyle/sedentary-behaviour` | 6 | Added Gale 2026 activity-break meta-analysis and Chang 2024 substitution cohorts |
| `peptides/ll-37` | 10 | Added Miranda 2023 randomised trial of LL-37 cream in diabetic foot ulcers |
| `quantified-self/wearable-illness-detection` | 6 | Added COVID-RED randomised crossover trial (Zwiers 2025; high sensitivity, very low specificity) and a sensitivity-versus-specificity controversy bullet |
| `peptides/afamelanotide` | 7 | Added Lim 2015 vitiligo RCT, Wensink 2021 review, Leaf 2024 US cohort |
| `peptides/sermorelin` | 7 | Added Vittone 1997 nightly GHRH 1-29 study (nocturnal GH up, IGF-I unchanged) and a controversy bullet |
| `lifestyle/mouth-taping` | 7 | Added Cooper 2009 asthma crossover RCT (no effect) and Bizzoca 2026 Instagram content study |
| `lifestyle/caffeine-and-sleep` | 8 | Added Drake 2013 and Gardiner 2025 dose/timing trials, Zhu 2026 women meta-analysis, Irwin 2020 sleep-loss meta-analysis; controversy bullet on dose and timing |
| `lifestyle/screen-time-digital-detox` | 7 | Added van Wezel 2021 (null), Olson 2022 nudge trial, Bartels 2026 healthcare-worker trial; controversy bullet on mixed trials |
| `peptides/melanotan-ii` | 10 | Added oral pigmentation (Bonchev 2026) and oral mucosal melanoma (Yassin Alsabbagh 2025) case reports; controversy bullet |
| `peptides/elamipretide-ss-31` | 6 | Added ReCLAIM-2 phase 2 geographic-atrophy trial (Ehlers 2025; primary endpoints missed); controversy bullet |
| `peptides/larazotide` | 9 | Added Yonker 2025 phase 2a trial in MIS-C (12 children) |
| `lifestyle/sleep` | 15 | Added Ruan 2025 sleep-hygiene meta-analysis (inferior to CBT-I), sleep-extension studies So-Ngern 2019 and Hartescu 2022 |
| `peptides/epitalon` | 12 | Added Jain 2026 narrative review ("biologically active but clinically unproven") |
| `peptides/emideltide-dsip` | 10 | Added Monti 1987 double-blind crossover and Schneider-Helmert 1981 (Experientia) |
| `peptides/tesamorelin` | 11 | Added Badran 2026 meta-analysis of 5 RCTs and Ellis 2025 cognition trial (no between-group difference) |
| `lifestyle/hydration` | 7 | Added water-restriction RCTs Zhang J 2021 and Zhang Y 2026 |
| `lifestyle/social-connection` | 7 | Added Foster 2023 UK Biobank and Wang 2025 CVD meta-analysis |
| `lifestyle/meditation-mindfulness` | 6 | Added Li 2025 meta-analysis in older adults with poor sleep |
| `peptides/oxytocin` | 9 | Added Guastella 2023 trial in children with autism (no overall effect) |
| `lifestyle/napping` | 6 | Added Li P 2023 actigraphy cohort (napping and Alzheimer's dementia, bidirectional) |
| `lifestyle/sedentary-behaviour` | 8 | Added Buffey 2022 (standing vs walking breaks) and Zhuang 2026 cognition meta-analysis |
| `quantified-self/consumer-wearables` | 14 | Added Doherty 2024 living umbrella review of wearable accuracy |
| `lifestyle/nature-exposure` | 11 | Added Cao 2020 outdoor-time myopia meta-analysis of RCTs and Weng 2026 network meta-analysis |
| `lifestyle/napping` | 9 | Added Teece 2023 rugby crossover trial, Gao 2026 actigraphy napping and mortality cohort, Zheng 2026 athlete nap meta-analysis |
| `lifestyle/meditation-mindfulness` | 9 | Added Galante 2023 IPD meta-analysis, Lee 2025 digital mindfulness sleep meta-analysis, O'Brien-Venus 2024 safety review (psychosis); See-also link to yoga |
| `quantified-self/wearable-illness-detection` | 8 | Added Cacheda 2026 Fitbit baseline-deviation study and Esmaeilpour 2024 prospective smartwatch validation (positive predictive value 4–10%) |
| `peptides/elamipretide-ss-31` | 9 | Added MMPOWER Karaa 2018, MMPOWER-2 Karaa 2020 and TAZPOWER randomised period (Reid Thompson 2021; randomised part negative) |
| `peptides/sermorelin`, `peptides/cjc-1295`, `peptides/ipamorelin` | 8, 9, 9 | Added Dominikowski 2026 narrative review of GH–IGF-1 axis performance peptides |
| `lifestyle/gratitude-practices` | 9 | Added Tan 2023 mindful gratitude journaling RCT (advanced cancer), You 2025 breast-cancer journaling RCT, Gold 2025 workplace Three Good Things content analysis |
| `lifestyle/social-connection` | 9 | Added Sun 2025 loneliness-intervention network meta-analysis and Wang Y 2026 social-prescribing meta-analysis |
| `quantified-self/wearable-activity-interventions` | 9 | Added Brickwood 2019, Franssen 2020 meta-analyses and Kim 2025 tracker-plus-home-exercise trial in fallers |
| `lifestyle/hydration` | 9 | Added Drozdowska 2020 CogniDROP school trial and Nishi 2023 PREDIMED-Plus cohort |
| `peptides/afamelanotide` | 10 | Added Biolcati 2015, Wensink 2020 and Homey 2025 real-world EPP cohorts |
| `peptides/oxytocin` | 11 | Added Fang 2026 autism meta-analysis (no significant effect) and Pérez-Arqueros 2025 oxytocin-plus-psychotherapy review |
| `lifestyle/caffeine-and-sleep` | 9 | Added Chang 2025 polysomnography crossover meta-analysis |
| `lifestyle/sedentary-behaviour` | 9 | Added Yin 2024 interruption-frequency meta-analysis |
| `lifestyle/mouth-taping` | 8 | Added Meksukree 2025 randomised crossover of mouth tape with CPAP |
| `lifestyle/breathwork`, `lifestyle/resistance-training` | 10, 10 | See-also link to yoga / tai chi only |
| `regulation/pcac-2026-07-23`, `regulation/fda-503a-category-2` | — | Only a See-also link to emideltide (DSIP) added; vote tallies not touched |

Other pages touched on this branch since round 1 (earlier sessions or other writers' merges): `peptides/bpc-157`, `cagrilintide`, `epitalon`, `ghk-cu`, `glp-1-agonists`, `mazdutide`, `mots-c`, `retatrutide`, `semaglutide`, `semax-selank`, `survodutide`, `tb-500`, `tirzepatide`, `index.mdx`; `lifestyle/resistance-training`, `time-restricted-eating`; `quantified-self/consumer-wearables`, `cuffless-blood-pressure`, `cycle-tracking`, `hrv`, `pulse-oximetry`, `sleep-tracking`, `step-counting`, `wearable-ecg-afib`, `wearable-health-data-privacy`.

### Pages below 10 sources (reason)

- `peptides/bremelanotide` (5): label plus the three RECONNECT publications; later raised to 10 with safety and independent re-analysis papers.
- `peptides/cjc-1295` (5, now 8) and `peptides/ipamorelin` (6, now 8): only small or negative human studies exist in PubMed; padded nothing.
- `peptides/melanotan-ii` (8): mostly case reports and small 1990s studies.
- `peptides/ll-37` (9), `peptides/tesamorelin` (9), `peptides/emideltide-dsip` (8), `peptides/sermorelin` (6), `peptides/larazotide` (8), `peptides/elamipretide-ss-31` (4): good sources exhausted for the claims made; for DSIP the older studies (Schneider-Helmert 1981, Backmund 1998, Pollard 2001) have no PubMed abstract, so only the 1981 title is cited and the FDA briefing's summary of the withdrawal literature is used.
- Later update (at `2dc94cf`): `peptides/melanotan-ii` is now 10, `peptides/tesamorelin` 11, `peptides/emideltide-dsip` 10. Still below 10: `peptides/sermorelin` (7; few adult studies exist), `peptides/larazotide` (9), `peptides/elamipretide-ss-31` (6), `peptides/afamelanotide` (7), `peptides/oxytocin` (9), `peptides/cjc-1295` and `peptides/ipamorelin` (8 each). Lifestyle pages below 10: gratitude (6, new), napping (6), meditation (6), sedentary behaviour (8), hydration (7), mouth taping (7), screen time (7), social connection (7), caffeine (8), nature exposure (9). QS below 10: wearable illness detection (6), wearable activity-tracker interventions (6, new). Good sources were not padded.
- Peptide stubs `api-cdmo`, `reading-a-coa`, `synthesis-spps-lpps`, `lyophilized-handling`: no sources added; handling/preparation instructions are out of scope.

Cross-links ("See also") were added from existing pages to the new ones: sleep, light-circadian, HRV, sleep-tracking, consumer-wearables, resistance-training, time-restricted-eating, KPV, semax-selank, GHK-Cu; later also from `lifestyle/sleep`, `regulation/pcac-2026-07-23` and `regulation/fda-503a-category-2` to `peptides/emideltide-dsip`, and from `peptides/cjc-1295`, `peptides/ipamorelin` and `peptides/tesamorelin` to `peptides/sermorelin` (en+zh).

---

## 2. Sidebar

- **`lifestyle/` and `peptides/`** are autogenerated sections in `astro.config.mjs`: new pages appear automatically.
- **`quantified-self`** is a hand-listed section. The writer does **not** edit `astro.config.mjs`. Proposed `link()` lines, to paste inside the existing `section('Quantified self', '量化自我', 'การวัดตนเอง', [ ... ])` array (Thai labels are proposals for the sidebar only):

```js
link('Consumer wearables', '消费级可穿戴设备', 'อุปกรณ์สวมใส่สำหรับผู้บริโภค', 'quantified-self/consumer-wearables'),
link('Wearable ECG & AFib', '可穿戴 ECG 与房颤', 'ECG สวมใส่และ AFib', 'quantified-self/wearable-ecg-afib'),
link('Sleep tracking', '睡眠追踪', 'การติดตามการนอน', 'quantified-self/sleep-tracking'),
link('Sleep apnea & home testing', '睡眠呼吸暂停与家庭检测', 'ภาวะหยุดหายใจขณะหลับและการตรวจที่บ้าน', 'quantified-self/sleep-apnea-home-testing'),
link('VO2max estimation', 'VO2max 估算', 'การประเมิน VO2max', 'quantified-self/vo2max-estimation'),
link('Home blood tests', '家用血检', 'ตรวจเลือดที่บ้าน', 'quantified-self/home-blood-tests'),
link('Body composition (DEXA/BIA)', '身体成分（DEXA/BIA）', 'องค์ประกอบร่างกาย (DEXA/BIA)', 'quantified-self/body-composition'),
link('Pulse oximetry', '脉搏血氧', 'เครื่องวัดออกซิเจนปลายนิ้ว', 'quantified-self/pulse-oximetry'),
link('Cuffless blood pressure', '无袖带血压', 'ความดันโลหิตแบบไม่ใช้ปลอกแขน', 'quantified-self/cuffless-blood-pressure'),
link('Step counting', '计步', 'การนับก้าว', 'quantified-self/step-counting'),
link('Cycle & fertility tracking', '经期与生育追踪', 'การติดตามรอบเดือนและการเจริญพันธุ์', 'quantified-self/cycle-tracking'),
link('Stress & cortisol tracking', '压力与皮质醇追踪', 'การติดตามความเครียดและคอร์ติซอล', 'quantified-self/stress-cortisol-tracking'),
link('Smart rings vs smartwatches', '智能戒指与智能手表', 'แหวนอัจฉริยะเทียบกับนาฬิกาอัจฉริยะ', 'quantified-self/smart-rings-vs-smartwatches'),
link('Continuous ketone monitoring', '连续酮体监测', 'การตรวจคีโตนต่อเนื่อง', 'quantified-self/continuous-ketone-monitoring'),
link('Wearable data privacy', '可穿戴数据隐私', 'ความเป็นส่วนตัวของข้อมูลสวมใส่', 'quantified-self/wearable-health-data-privacy'),
link('Wearable illness detection', '可穿戴设备疾病检测', 'อุปกรณ์สวมใส่ตรวจจับการเจ็บป่วย', 'quantified-self/wearable-illness-detection'),
link('Wearable activity-tracker interventions', '可穿戴活动追踪器干预', 'การแทรกแซงด้วยอุปกรณ์ติดตามกิจกรรมแบบสวมใส่', 'quantified-self/wearable-activity-interventions'),
```

Proposed new top-level groups: none required. Optional later split: "Environmental signals" (light, heat, cold, hypoxia, pressure) from generic "Lifestyle" — owner's layout decision.

---

## 3. Glossary suggestions (owner edits the glossary page)

| Term (en) | Term (zh) | Definition | Source |
| --- | --- | --- | --- |
| Home sleep apnea test | 家庭睡眠呼吸暂停检测 | Unattended sleep-apnea test done at home, fewer channels than lab polysomnography. | see `quantified-self/sleep-apnea-home-testing` |
| Chronotype | 时型 | An individual's preferred timing of sleep and activity (morning to evening types). | see `lifestyle/chronotype-circadian-misalignment` |
| Melanopic EDI | 黑视素等效日光照度 | Light metric weighted to the melanopsin response of the eye, used in the 2022 indoor-light consensus. | see `lifestyle/light-circadian` |
| Photobiomodulation | 光生物调节 | Use of red/near-infrared light to affect cells, proposed via cytochrome c oxidase. | https://pubmed.ncbi.nlm.nih.gov/28070154/ |
| Growth-hormone secretagogue | 生长激素促分泌素 | Compound that makes the pituitary release growth hormone (e.g. ipamorelin, CJC-1295). | https://pubmed.ncbi.nlm.nih.gov/28400207/ |
| Thymosin alpha-1 | 胸腺素 α1 | Immunomodulatory peptide approved in some countries; sepsis phase 3 trial negative. | https://pubmed.ncbi.nlm.nih.gov/39814420/ |
| Emideltide (DSIP) | Emideltide（δ 睡眠诱导肽） | Nine-amino-acid peptide proposed as a sleep factor; FDA staff proposed not adding it to the 503A Bulks List. | see `peptides/emideltide-dsip` |
| Sermorelin | 舍莫瑞林 | GHRH(1-29); formerly sold as Geref, discontinued 2008. | see `peptides/sermorelin` |
| Larazotide | Larazotide | Oral eight-amino-acid tight-junction regulator studied in celiac disease; phase 3 discontinued. | see `peptides/larazotide` |
| Elamipretide (SS-31) | Elamipretide（SS-31） | Mitochondria-targeted cardiolipin-binding peptide; FDA accelerated approval for Barth syndrome (2025). | see `peptides/elamipretide-ss-31` |
| Sedentary behaviour | 久坐行为 | Sitting or reclining while awake with very low energy use. | see `lifestyle/sedentary-behaviour` |
| Social isolation vs loneliness | 社会孤立与孤独 | Objective lack of social contact versus the subjective feeling of being alone. | see `lifestyle/social-connection` |
| Oxytocin | 催产素 | Nine-amino-acid peptide hormone; approved as an obstetric injection; intranasal behavioural uses not approved. | see `peptides/oxytocin` |
| Afamelanotide (melanotan I) | 阿法诺肽（melanotan I） | Alpha-MSH analogue, melanocortin 1 receptor agonist; approved implant for erythropoietic protoporphyria. | see `peptides/afamelanotide` |
| Greenspace exposure | 绿地暴露 | Contact with parks, forests and other green areas, studied for stress and health outcomes. | see `lifestyle/nature-exposure` |
| Digital detox | 数字排毒 | Deliberate reduction of smartphone or social media use. | see `lifestyle/screen-time-digital-detox` |
| Wearable illness detection | 可穿戴设备疾病检测 | Use of wearable signals (heart rate, temperature, activity) to flag possible infection, sometimes before symptoms. | see `quantified-self/wearable-illness-detection` |
| Gratitude intervention | 感恩干预 | Deliberate practice such as gratitude lists, journals or letters, studied for well-being. | see `lifestyle/gratitude-practices` |
| Wearable activity-tracker intervention | 可穿戴活动追踪器干预 | Use of a fitness tracker or smartwatch as a tool intended to change physical-activity behaviour. | see `quantified-self/wearable-activity-interventions` |
| Yoga | 瑜伽 | Mind-body practice combining postures, breathing and relaxation; moderate effect on perceived stress, small or control-dependent effects on depression. | see `lifestyle/yoga` |
| Tai chi | 太极 | Slow, flowing Chinese mind-body exercise; meta-analyses find fewer falls and better balance in older adults. | see `lifestyle/tai-chi` |
| Social prescribing | 社会处方 | Referral by a clinician or link worker to community activities (arts, exercise, social groups), studied for loneliness and quality of life. | see `lifestyle/social-connection` |

Earlier glossary suggestions (pulse oximetry, occult hypoxemia, HRV, VO2max, zone 2, time-restricted eating, circadian rhythm, brown adipose tissue, peptide, SPPS, GLP-1 agonist, kisspeptin, 503A compounding, evidence level, maturity, CoA, De Novo) are unchanged.

---

## 4. Company entries

The six suggested company pages were written earlier: Oura, WHOOP, AliveCor, Natural Cycles, Dexcom/Abbott (company page only; `quantified-self/cgm.md` untouched), Novo Nordisk / Eli Lilly.

---

## 5. Flags for other owners

- **`regulation/pcac-2026-07-23.md`** deliberately omits vote tallies. It could now be updated by its owner with the MedPage Today / RAPS-reported votes (KPV committee vote reported as 8–6 with 1 abstention). This writer did not touch it.
- No edits to `quantified-self/cgm.md`, `studies/`, `trials/`, `astro.config.mjs`, glossary, layout, components or menus.
- Source verification results: `integration-notes/peptides-qs-lifestyle-SOURCES_CHECK.md`.

- Later update (at `1f5605b`): two new lifestyle entries, yoga (8 sources) and tai chi (6). Still below 10 sources: mouth taping (8), sermorelin (8), wearable illness detection (8), caffeine, gratitude, hydration, meditation, napping, sedentary behaviour, social connection, CJC-1295, elamipretide, ipamorelin, larazotide and wearable activity-tracker interventions (9 each). Human trial evidence for sermorelin, CJC-1295 and ipamorelin in PubMed is largely exhausted; only narrative reviews remain.
