# Integration notes: Studies and Trials (writer 6)

Branch: `enrich/studies-trials` (repo jhfnetboy/biohack-wiki). Nothing here edits `astro.config.mjs`, the glossary, layouts, components or other sections. Not deployed.

## 1. Pages (each exists in en and in `zh-cn/`; no Thai pages)

Libraries (rewritten):
- `src/content/docs/studies/index.md`: 137 landmark studies across the domains
- `src/content/docs/trials/index.md`: 78 trials, every NCT and status checked on clinicaltrials.gov API v2 on 2026-12-10
- zh-cn mirrors: `src/content/docs/zh-cn/studies/index.md`, `src/content/docs/zh-cn/trials/index.md`

Deep dives, studies (first batch, 10): `studies/braingate`, `studies/speech-neuroprostheses`, `studies/lorach-brain-spine-interface`, `studies/jinek-2012-crispr`, `studies/yamanaka-2006`, `studies/human-microbiome-project-2012`, `studies/van-nood-2013-fmt`, `studies/itp-rapamycin-2009`, `studies/horvath-2013-epigenetic-clock`, `studies/laukkanen-2015-sauna`

Deep dives, trials (first batch, 8): `trials/casgevy-climb`, `trials/ntla-2001-attr`, `trials/traverse`, `trials/step-surmount`, `trials/calerie`, `trials/tame` (proposed trial; no NCT record found), `trials/apple-heart-study`, `trials/finger-us-pointer`

Every deep dive has 8 or more sources in frontmatter.

Deep dives, second batch (20 pages, en and zh-cn; 15 studies, 5 trials; all have 8 or more sources):
- studies: `studies/targeted-muscle-reinnervation`, `studies/sensory-feedback-bionic-limbs`, `studies/cochlear-implants`, `studies/retinal-prostheses`, `studies/daily-steps-and-mortality`, `studies/personalized-glycemic-responses`, `studies/sleep-duration-and-health`, `studies/cold-exposure-trials`, `studies/gut-microbiome-and-obesity`, `studies/diet-fermented-foods-probiotics`, `studies/partial-reprogramming`, `studies/time-restricted-eating`, `studies/cognitive-enhancement-healthy-adults`, `studies/exoskeletons-and-powered-prostheses`, `studies/closed-loop-insulin-delivery`
- trials: `trials/whi-hormone-therapy`, `trials/diabetes-prevention-program`, `trials/surpass-2-and-weight-maintenance`, `trials/retatrutide-phase-2-3`, `trials/car-t-pivotal-trials`

Domain coverage of deep dives (studies and trials together): neurohacking 4, bionics 3, cyborg 3, genetic 3, cellular 3, microbiome 4, biochemical 3, peptides 3, longevity 4, quantified self 3, lifestyle 5.
 The same slugs exist under `zh-cn/`.

## 2. Sidebar

`astro.config.mjs` already has `group('Clinical trials', ... 'trials')` and `group('Studies', ... 'studies')` under Reference. Both use `autogenerate`, so the new pages appear automatically, ordered by `sidebar.order` (index 0; trial deep dives 20–27; study deep dives 10–26). No config edit is needed.

If the owner prefers hand-listed items, these lines match the existing `link(label, zh, th, slug)` format (Thai is a menu label only; there are no Thai pages for these slugs):

```js
link('Overview', '概览', 'ภาพรวม', 'studies'),
link('BrainGate', 'BrainGate 脑机接口', 'BrainGate', 'studies/braingate'),
link('Speech neuroprostheses', '语音神经假体', 'อวัยวะเทียมประสาทเพื่อการพูด', 'studies/speech-neuroprostheses'),
link('Brain–spine interface (Lorach 2023)', '脑脊接口（Lorach 2023）', 'อินเทอร์เฟซสมอง-ไขสันหลัง (Lorach 2023)', 'studies/lorach-brain-spine-interface'),
link('Jinek 2012 and CRISPR', 'Jinek 2012 与 CRISPR', 'Jinek 2012 และ CRISPR', 'studies/jinek-2012-crispr'),
link('Yamanaka 2006: induced pluripotency', 'Yamanaka 2006：诱导多能性', 'Yamanaka 2006: เซลล์ต้นกำเนิดชักนำ', 'studies/yamanaka-2006'),
link('Human Microbiome Project', '人类微生物组计划', 'โครงการจุลินทรีย์มนุษย์', 'studies/human-microbiome-project-2012'),
link('Van Nood 2013: donor-stool infusion', 'van Nood 2013：供体粪便输注', 'van Nood 2013: การถ่ายอุจจาระผู้บริจาค', 'studies/van-nood-2013-fmt'),
link('Rapamycin and the ITP', '雷帕霉素与 ITP', 'ราพามัยซินและ ITP', 'studies/itp-rapamycin-2009'),
link('Horvath 2013 epigenetic clocks', 'Horvath 2013 表观遗传时钟', 'นาฬิกาเอพิเจเนติกของ Horvath 2013', 'studies/horvath-2013-epigenetic-clock'),
link('Laukkanen 2015: sauna and mortality', 'Laukkanen 2015：桑拿与死亡率', 'Laukkanen 2015: ซาวน่าและการเสียชีวิต', 'studies/laukkanen-2015-sauna'),

link('Overview', '概览', 'ภาพรวม', 'trials'),
link('Exa-cel (Casgevy) and CLIMB', 'exa-cel（Casgevy）与 CLIMB', 'exa-cel (Casgevy) และ CLIMB', 'trials/casgevy-climb'),
link('NTLA-2001 (nex-z) for ATTR', 'NTLA-2001（nex-z）治疗 ATTR', 'NTLA-2001 (nex-z) สำหรับ ATTR', 'trials/ntla-2001-attr'),
link('TRAVERSE: testosterone safety', 'TRAVERSE：睾酮安全性', 'TRAVERSE: ความปลอดภัยของเทสโทสเตอโรน', 'trials/traverse'),
link('STEP and SURMOUNT', 'STEP 与 SURMOUNT', 'STEP และ SURMOUNT', 'trials/step-surmount'),
link('CALERIE: calorie restriction', 'CALERIE：热量限制', 'CALERIE: การจำกัดแคลอรี', 'trials/calerie'),
link('TAME (proposed)', 'TAME（拟议）', 'TAME (ข้อเสนอ)', 'trials/tame'),
link('Apple Heart Study', 'Apple Heart Study 房颤筛查', 'Apple Heart Study', 'trials/apple-heart-study'),
link('FINGER and U.S. POINTER', 'FINGER 与 U.S. POINTER', 'FINGER และ U.S. POINTER', 'trials/finger-us-pointer'),
```

Second-batch lines (same format):

```js
link('Targeted muscle reinnervation', '靶向肌肉神经移植', 'การเชื่อมต่อเส้นประสาทกล้ามเนื้อแบบเจาะจง', 'studies/targeted-muscle-reinnervation'),
link('Sensory feedback in bionic limbs', '仿生肢体中的感觉反馈', 'การป้อนกลับทางประสาทสัมผัสในแขนขาเทียม', 'studies/sensory-feedback-bionic-limbs'),
link('Cochlear implants', '人工耳蜗', 'ประสาทหูเทียม', 'studies/cochlear-implants'),
link('Retinal prostheses', '视网膜假体', 'จอประสาทตาเทียม', 'studies/retinal-prostheses'),
link('Daily steps and mortality', '每日步数与死亡率', 'จำนวนก้าวต่อวันและการเสียชีวิต', 'studies/daily-steps-and-mortality'),
link('Personalised glucose responses', '个体化血糖反应', 'การตอบสนองน้ำตาลรายบุคคล', 'studies/personalized-glycemic-responses'),
link('Sleep duration and health', '睡眠时长与健康', 'ระยะเวลาการนอนและสุขภาพ', 'studies/sleep-duration-and-health'),
link('Cold exposure trials', '冷暴露试验', 'การทดลองรับความเย็น', 'studies/cold-exposure-trials'),
link('Gut microbiome and obesity', '肠道微生物组与肥胖', 'ไมโครไบโอมในลำไส้และโรคอ้วน', 'studies/gut-microbiome-and-obesity'),
link('Diet, fermented foods, probiotics', '饮食、发酵食品与益生菌', 'อาหาร อาหารหมัก และโพรไบโอติก', 'studies/diet-fermented-foods-probiotics'),
link('Partial reprogramming', '部分重编程', 'การรีโปรแกรมบางส่วน', 'studies/partial-reprogramming'),
link('WHI hormone therapy trials', 'WHI 激素治疗试验', 'การทดลองฮอร์โมนบำบัด WHI', 'trials/whi-hormone-therapy'),
link('Diabetes Prevention Program', '糖尿病预防计划', 'โครงการป้องกันเบาหวาน', 'trials/diabetes-prevention-program'),
link('SURPASS-2 and weight maintenance', 'SURPASS-2 与体重维持', 'SURPASS-2 และการคงน้ำหนัก', 'trials/surpass-2-and-weight-maintenance'),
link('Retatrutide phase 2 and 3', 'retatrutide 2 期与 3 期', 'Retatrutide เฟส 2 และ 3', 'trials/retatrutide-phase-2-3'),
link('Time-restricted eating', '限时进食', 'การกินแบบจำกัดเวลา', 'studies/time-restricted-eating'),
link('Cognitive enhancement in healthy adults', '健康成人的认知增强', 'การเสริมสมรรถภาพทางปัญญาในผู้ใหญ่สุขภาพดี', 'studies/cognitive-enhancement-healthy-adults'),
link('Exoskeletons and powered prostheses', '外骨骼与动力假肢', 'เอ็กโซสเกเลตันและขาเทียมมีกำลัง', 'studies/exoskeletons-and-powered-prostheses'),
link('Closed-loop insulin delivery', '闭环胰岛素输注', 'การให้อินซูลินแบบวงปิด', 'studies/closed-loop-insulin-delivery'),
link('CAR-T pivotal trials', 'CAR-T 关键试验', 'การทดลองหลักของ CAR-T', 'trials/car-t-pivotal-trials'),
```

## 3. Glossary candidates (each definition is supported by the cited source)

Format: English | 中文 | definition | source

1. Induced pluripotent stem (iPS) cell | 诱导多能干细胞（iPS 细胞） | A cell reprogrammed from an adult cell to a pluripotent state by a defined set of factors. | Takahashi & Yamanaka 2006, https://pubmed.ncbi.nlm.nih.gov/16904174/
2. Epigenetic clock | 表观遗传时钟 | A DNA-methylation-based estimator of biological age built from methylation levels at selected CpG sites. | Horvath 2013, https://pubmed.ncbi.nlm.nih.gov/24138928/
3. DunedinPACE | DunedinPACE | A DNA-methylation biomarker of the pace of ageing (rate of change), as opposed to a clock giving an age. | Belsky 2022, https://pubmed.ncbi.nlm.nih.gov/35029144/
4. Brain–computer interface (BCI) | 脑机接口 | A system that decodes neural activity to control an external device. | Hochberg 2006, https://pubmed.ncbi.nlm.nih.gov/16838014/
5. Brain–spine interface | 脑脊接口 | A system that decodes brain signals and drives spinal-cord stimulation to restore movement. | Lorach 2023, https://pubmed.ncbi.nlm.nih.gov/37225984/
6. Faecal microbiota transplantation (FMT) | 粪菌移植 | Infusion of donor stool into a patient's gut, studied for recurrent Clostridium difficile infection. | van Nood 2013, https://pubmed.ncbi.nlm.nih.gov/23323867/
7. Fetal haemoglobin (HbF) | 胎儿血红蛋白 | The haemoglobin form made before birth; raising it in adults is the aim of exa-cel for sickle cell disease and β-thalassaemia. | Frangoul 2021, https://pubmed.ncbi.nlm.nih.gov/33283989/
8. In vivo gene editing | 体内基因编辑 | Editing performed inside the body after a delivery vehicle is given, rather than in cells edited outside and returned. | Gillmore 2021, https://pubmed.ncbi.nlm.nih.gov/34215024/
9. Calorie restriction (CR) | 热量限制 | A sustained reduction in energy intake below usual intake without malnutrition. | Ravussin 2015 (CALERIE 2), https://pubmed.ncbi.nlm.nih.gov/26187233/
10. Major adverse cardiovascular events (MACE) | 主要不良心血管事件 | A composite endpoint of cardiovascular death, non-fatal myocardial infarction and non-fatal stroke. | Lincoff 2023 (TRAVERSE), https://pubmed.ncbi.nlm.nih.gov/37326322/
11. Noninferiority trial | 非劣效性试验 | A trial designed to show a treatment is not worse than a comparator by more than a prespecified margin. | Lincoff 2023 (TRAVERSE), https://pubmed.ncbi.nlm.nih.gov/37326322/
12. Atrial fibrillation (AF) | 心房颤动（房颤） | The most common cardiac arrhythmia, a major risk factor for ischaemic stroke. | USPSTF 2022, https://pubmed.ncbi.nlm.nih.gov/35076659/
13. Photoplethysmography (PPG) | 光电容积脉搏波描记 | An optical pulse sensor that detects irregular pulse intervals on wearables. | Perez 2019, https://pubmed.ncbi.nlm.nih.gov/31722151/
14. Positive predictive value (PPV) | 阳性预测值 | The proportion of positive notifications or tests that are true positives. | Perez 2019, https://pubmed.ncbi.nlm.nih.gov/31722151/
15. Multidomain intervention | 多领域干预 | A bundle of lifestyle components (diet, exercise, cognitive training, vascular monitoring) delivered together. | Ngandu 2015 (FINGER), https://pubmed.ncbi.nlm.nih.gov/25771249/
16. Geroscience-guided trial | 老年科学导向试验 | A trial testing a drug that targets biological ageing rather than one disease; TAME is the proposed example. | Justice 2018, https://pubmed.ncbi.nlm.nih.gov/30151729/
17. Interventions Testing Program (ITP) | 干预测试计划 | A US National Institute on Aging programme testing compounds for lifespan effects in genetically heterogeneous mice. | Harrison 2009, https://pubmed.ncbi.nlm.nih.gov/19587680/
18. Hypogonadism | 性腺功能减退 | Low testosterone production with symptoms; the population studied in TRAVERSE. | Lincoff 2023, https://pubmed.ncbi.nlm.nih.gov/37326322/
19. Targeted muscle reinnervation (TMR) | 靶向肌肉神经移植 | A surgery that redirects residual nerves to spare muscles so that their signals can control a prosthesis. | Kuiken 2007, https://pubmed.ncbi.nlm.nih.gov/17276777/
20. Cochlear implant | 人工耳蜗 | An implanted device that stimulates the auditory nerve electrically to give hearing to people with severe hearing loss. | Niparko 2010, https://pubmed.ncbi.nlm.nih.gov/20407059/
21. Retinal prosthesis | 视网膜假体 | An implant that stimulates the retina electrically to give some visual perception when photoreceptors are lost. | Ho 2015, https://pubmed.ncbi.nlm.nih.gov/26162233/
22. Postprandial glycaemic response | 餐后血糖反应 | The rise in blood glucose after a meal; it varies between people eating the same food. | Berry 2020 (PREDICT 1), https://pubmed.ncbi.nlm.nih.gov/32528151/
23. Dose-response meta-analysis | 剂量反应荟萃分析 | A pooled analysis estimating how risk changes across levels of an exposure, such as steps per day. | Ding 2025, https://pubmed.ncbi.nlm.nih.gov/40713949/
24. Brown adipose tissue (BAT) | 棕色脂肪组织 | Fat tissue that burns energy to make heat; its activity in adult men rises in the cold. | van Marken Lichtenbelt 2009, https://pubmed.ncbi.nlm.nih.gov/19357405/
25. Cytokine release syndrome (CRS) | 细胞因子释放综合征 | A systemic inflammatory reaction after CAR T-cell infusion, treated with tocilizumab. | Maude 2014, https://pubmed.ncbi.nlm.nih.gov/25317870/
26. CAR T-cell therapy | CAR-T 细胞疗法 | Autologous T cells engineered with a chimeric antigen receptor to target a tumour antigen such as CD19. | Neelapu 2017, https://pubmed.ncbi.nlm.nih.gov/29226797/
27. Partial reprogramming | 部分重编程 | Brief or cyclic expression of reprogramming factors intended to reset age-related marks without erasing cell identity. | Ocampo 2016, https://pubmed.ncbi.nlm.nih.gov/27984723/
28. Teratoma | 畸胎瘤 | A tumour with tissues from several germ layers, seen when reprogramming factors are expressed in vivo. | Abad 2013, https://pubmed.ncbi.nlm.nih.gov/24025773/
29. Incretin agonist (GLP-1, GIP) | 肠促胰素激动剂（GLP-1、GIP） | A drug that activates incretin hormone receptors, used for type 2 diabetes and weight management; retatrutide also hits the glucagon receptor. | Coskun 2022, https://pubmed.ncbi.nlm.nih.gov/35985340/
30. Colonisation resistance | 定植抵抗 | The ability of a gut community to resist establishment of newly introduced microbes such as probiotics. | Zmora 2018, https://pubmed.ncbi.nlm.nih.gov/30193112/
31. Time-restricted eating (TRE) | 限时进食 | Limiting food intake to a set daily window without prescribing what is eaten. | Lowe 2020 (TREAT), https://pubmed.ncbi.nlm.nih.gov/32986097/
32. Closed-loop insulin delivery | 闭环胰岛素输注 | A system in which a continuous glucose monitor and an algorithm automatically adjust insulin from a pump. | Brown 2019, https://pubmed.ncbi.nlm.nih.gov/31618560/
33. Time in range | 目标范围内时间 | The percentage of time sensor glucose stays within a target band, usually 70 to 180 mg/dL. | Breton 2020, https://pubmed.ncbi.nlm.nih.gov/32846062/
34. Metabolic cost of walking | 步行代谢成本 | The energy used to walk, measured by oxygen consumption; used to test exoskeletons. | Collins 2015, https://pubmed.ncbi.nlm.nih.gov/25830889/

## 4. Notes for the owner

- Deep-dive links in the four library pages are generated from files that exist (`tools/gen.py`), so no page links to a missing deep dive.
- TAME has no ClinicalTrials.gov record (title search 2026-12-10); the page says so. A website cited an NCT number for TAME that resolves to an unrelated withdrawn study; it is not used.
- NCT04380415 (Fitbit) and MAGNITUDE (NCT06128629): the registry and company releases differ on status; both are shown on the pages.
- External sites that returned 403 to curl (biopharmadive.com, sec.gov) were not re-fetched; they are cited for the hold-lifted statement only.
- Second batch: NCT03479866 (PREDICT 1) has registry status UNKNOWN; NCT07290244 (ER-100) is the first registered partial-reprogramming trial found and has no results. Registry facts were read on 2026-12-10. All DOIs added in the second batch (101 checked) resolve on doi.org (HTTP 302).
