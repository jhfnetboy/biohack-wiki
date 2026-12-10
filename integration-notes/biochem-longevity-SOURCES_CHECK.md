# Sources check — enrich/biochem-longevity

Checked at: 2026-12-10 17:54 +07

(Partial recount note at 20:00 +07 below.)
EN pages: 54; ZH mirrors: 54 (sources copied from EN via zhsrc; URLs verified on EN set).
Unique PMIDs: 208; DOIs: 0; NCTs: 2; source URLs: 295.

## 0. ITP noindex confirmation

Built `dist/goals/longevity/nia-itp/index.html` and zh twin both include `<meta name="robots" content="noindex, nofollow"/>` from the **site-wide** Starlight/astro header (same as other pages e.g. modafinil). Removing stub frontmatter `noindex: true` did **not** make the page indexable. Frontmatter flag not restored.

## PMID results

- OK: 206 / 208
- First-pass failures (timeouts):
  - PMID 30289314: timeout in batch
  - PMID 37068054: timeout in batch
- After individual retry: **both OK** (see Actions). Hard citation flags from those timeouts are cleared.

## DOI results

- OK: 0 / 0

## NCT results

- NCT01870193: OK {'ok': True, 'status': 200, 'title': 'Glutathione and Fuel Oxidation in Aging'}
- NCT03464500: OK {'ok': True, 'status': 200, 'title': 'AMAZ-02 Effect on Exercise ToLerance in Healthy, Overweight Middle Aged Subjects (ATLAS Trial)'}

## Non-PubMed URL results

- Checked: 87; hard fail (non-2xx/3xx excluding bot-walls noted below): see list
- Bot-wall / auth statuses (403/401/405/429): 7 — treated as 'exists but fetch blocked', not automatic removal

### Failures / blocked
- `401` https://www.fda.gov/drugs/postmarket-drug-safety-information-patients-and-providers/prescription-stimulant-medications — 
- `403` https://apnews.com/article/menopause-hormones-warning-fda-drugs-pills-women-f26a8208fd3f5174ec96d61140439561 — 
- `403` https://www.cdc.gov/tobacco/ — 
- `403` https://www.dea.gov/drug-information/drug-scheduling — 
- `403` https://www.tandfonline.com/doi/full/10.1080/13697137.2019.1637079 — 
- `404` https://api.fda.gov/drug/drugsfda.json?search=products.active_ingredients.name:ENCLOMIPHENE&limit=1 — 
- `405` https://www.nia.nih.gov/research/dab/interventions-testing-program-itp — 
- `405` https://www.nia.nih.gov/research/dab/interventions-testing-program-itp/about-itp — 
- `None` https://www.tga.gov.au/news/media-releases/change-classification-psilocybin-and-mdma-enable-prescribing-authorised-psychiatrists — 

## Citation title/year/author mismatches

- Hard flags after retry: **0** (batch timeouts on 30289314 / 37068054 cleared)
- Soft (author string): 0

## Per-page source URL counts (EN)

- biochemical/nootropics/bacopa.md: 8 urls, 6 pmids
- biochemical/nootropics/caffeine-l-theanine.md: 9 urls, 7 pmids
- biochemical/nootropics/citicoline.md: 8 urls, 6 pmids
- biochemical/nootropics/creatine.md: 9 urls, 8 pmids
- biochemical/nootropics/ginkgo.md: 8 urls, 6 pmids
- biochemical/nootropics/index.md: 3 urls, 15 pmids
- biochemical/nootropics/lions-mane.md: 8 urls, 6 pmids
- biochemical/nootropics/modafinil.md: 9 urls, 6 pmids
- biochemical/nootropics/nicotine.md: 8 urls, 5 pmids
- biochemical/nootropics/prescription-stimulants.md: 9 urls, 6 pmids
- biochemical/nootropics/psychedelic-microdosing.md: 10 urls, 7 pmids
- biochemical/nootropics/racetams.md: 10 urls, 7 pmids
- biochemical/nootropics/rhodiola.md: 8 urls, 6 pmids
- biochemical/hormones/adrenal-fatigue.md: 8 urls, 7 pmids
- biochemical/hormones/anabolic-steroids-sarms.md: 10 urls, 6 pmids
- biochemical/hormones/clomiphene-enclomiphene.md: 9 urls, 5 pmids
- biochemical/hormones/dhea.md: 8 urls, 5 pmids
- biochemical/hormones/growth-hormone-axis.md: 9 urls, 6 pmids
- biochemical/hormones/index.md: 5 urls, 15 pmids
- biochemical/hormones/melatonin.md: 8 urls, 5 pmids
- biochemical/hormones/menopausal-hormone-therapy.md: 9 urls, 5 pmids
- biochemical/hormones/testosterone-in-women.md: 8 urls, 4 pmids
- biochemical/hormones/testosterone.md: 9 urls, 5 pmids
- biochemical/hormones/thyroid.md: 9 urls, 7 pmids
- biochemical/metabolic/alpha-lipoic-acid.md: 8 urls, 6 pmids
- biochemical/metabolic/apob-lipids.md: 8 urls, 6 pmids
- biochemical/metabolic/berberine.md: 8 urls, 6 pmids
- biochemical/metabolic/glp1-metabolic-overview.md: 8 urls, 4 pmids
- biochemical/metabolic/index.md: 5 urls, 15 pmids
- biochemical/metabolic/insulin-resistance.md: 8 urls, 7 pmids
- biochemical/metabolic/intermittent-fasting.md: 8 urls, 7 pmids
- biochemical/metabolic/ketosis-ketone-esters.md: 8 urls, 7 pmids
- biochemical/metabolic/magnesium.md: 8 urls, 6 pmids
- biochemical/metabolic/omega-3.md: 8 urls, 6 pmids
- biochemical/metabolic/sglt2-inhibitors.md: 8 urls, 6 pmids
- biochemical/metabolic/vitamin-d.md: 8 urls, 7 pmids
- biochemical/longevity-compounds/17a-estradiol.md: 8 urls, 6 pmids
- biochemical/longevity-compounds/acarbose.md: 8 urls, 5 pmids
- biochemical/longevity-compounds/alpha-ketoglutarate.md: 8 urls, 5 pmids
- biochemical/longevity-compounds/glynac.md: 8 urls, 6 pmids
- biochemical/longevity-compounds/index.md: 5 urls, 12 pmids
- biochemical/longevity-compounds/lithium.md: 8 urls, 6 pmids
- biochemical/longevity-compounds/metformin.md: 8 urls, 5 pmids
- biochemical/longevity-compounds/nad-precursors.md: 8 urls, 6 pmids
- biochemical/longevity-compounds/rapamycin.md: 9 urls, 6 pmids
- biochemical/longevity-compounds/senolytics.md: 8 urls, 6 pmids
- biochemical/longevity-compounds/spermidine.md: 10 urls, 8 pmids
- biochemical/longevity-compounds/taurine.md: 9 urls, 6 pmids
- biochemical/longevity-compounds/urolithin-a.md: 9 urls, 7 pmids
- goals/longevity/blueprint-bryan-johnson.md: 8 urls, 5 pmids
- goals/longevity/calorie-restriction.md: 8 urls, 7 pmids
- goals/longevity/hallmarks-of-aging.md: 8 urls, 7 pmids
- goals/longevity/index.mdx: 5 urls, 4 pmids
- goals/longevity/nia-itp.md: 10 urls, 8 pmids

## Actions taken

1. **ITP noindex:** Confirmed site-wide meta + `_headers` (`noindex, nofollow`). Frontmatter stub flag not restored.
2. **Round 1 (earlier):** PMID 11741647 timeout cleared on retry (Shorvon 2001). Metformin FDA hub 404 → DailyMed setid `356b02d0-d239-4441-bb33-c4c54166fcd7`. FDA caffeine OK with UA. openFDA enclomiphene 404 kept as negative evidence.
3. **Round 2 (17:54 +07):** Full re-scan after gap pages — EN/ZH 54/54; 208 PMIDs; 2 NCTs OK.
4. **Round 2 timeouts (retry):** PMID 30289314 and 37068054 timed out in batch; rechecked individually via E-utilities (see below) — **OK**, not content errors.
5. **Bot-walls / 405 NIA / TGA None / openFDA 404:** Retained; primary PubMed/NCT evidence carries claims.
6. **Gap pages added and PMID-spot-checked:** citicoline, lions-mane, rhodiola, acarbose, 17α-estradiol, lithium, Blueprint (+ clock critique PMIDs 37657418, 36277076). Landmark numbers matched abstracts (ICTUS OR 1.03; Harrison 2014 +22%/+12%; Kessing IRR 0.83; Kongkeaw Trail B −17.9 ms).

## Method

- Script: `/workspace/biohack-enrich/notes-biochem/verify_sources.py`
- PMID: NCBI E-utilities esummary; DOI: Crossref (unused — citations are PubMed URLs); NCT: clinicaltrials.gov API v2
- Abstract match: spot-check landmark numbers when writing/editing

## Follow-up PMIDs (~18:01 +07)

Batch-checked OK via esummary: 28615996, 33865376, 38016844, 36190980, 35029144, 11279722, 32990681, 42559151.

## Reconfirm ITP noindex (2026-12-10 18:30 +07)

Re-checked built `dist/goals/longevity/nia-itp/index.html` and zh twin: both still `<meta name="robots" content="noindex, nofollow"/>`. `dist/_headers` still `X-Robots-Tag: noindex, nofollow`. `src/lib/indexing.ts` still hard-returns noindex. Gap pages EN+ZH present (citicoline, lions-mane, rhodiola, blueprint, 17a-estradiol, acarbose, lithium).

## Follow-up PMIDs (2026-12-10 ~18:32 +07)

E-utilities OK: 37952131 (SELECT), 22232050 (Newhouse), 22747190 (Pase), 35616942 (Schwarz SmartAge), plus earlier evening batch.

## Follow-up (18:40 +07)

Added/verified Whitfield 2025 urolithin runners (PMID 40839339) — TT null; RPE/CK signals.

## Follow-up (19:04 +07)

Drucker 2025 GLP-1 review (PMID 40281304) added to metabolic bridge; ZH thin-twin expansions.

## Follow-up (19:17 +07)

PMID OK: 30947755 Forlenza lithium MCI RCT; 37217632 ABLE protocol; 34847066 Demidenko Rejuvant clocks (cited with critique, no dose from ABLE abstract).

## Deepen batch ~19:23 +07 (10 Dec 2026)

Added/expanded citations (EN+ZH mirrors):
- insulin-resistance: Matthews 1985 (PMID 3899825), Wallace 2004 (15161807)
- alpha-lipoic-acid: SYDNEY 2 Ziegler 2006 (17065669), Ziegler 2004 meta (14984445)
- ginkgo: GuidAge numeric expansion; Williamson 2008 design note (18165850)
- bacopa: Brimson 2021 clinical-data analysis (33436817)
- nicotine: mechanism/history + CTG 254; Newhouse detail
- hallmarks: framework-reading + hallmark-to-pill limits

No dosing amounts added from SYDNEY 2 / GuidAge abstracts. `npm run check` passed before push.

## Deepen batch ~19:24 +07

- senolytics: Hickson 2019 DKD pilot (PMID 31542391) — tissue/SASP signals; no regimen mg
- apoB: Glavinovic 2022 physiology (36216435)
- glp1 bridge: Sattar 2022 tirzepatide CV meta (35210595); Kosiborod 2024 HFpEF pool (39222642) — no weekly mg amounts
- magnesium / GlyNAC: mechanism/history notes
EN+ZH; npm check OK.

## Deepen batch ~19:25 +07

- rhodiola: Olsson 2009 SHR-5 (PMID 19016404) — no tablet/mg amounts
- ZH magnesium full mirror; ZH calorie-restriction full; ZH rhodiola/spermidine
- spermidine: SmartAge null emphasis

## Deepen batch ~19:27 +07

- nad-precursors: Orr 2024 MCI NR pilot (37994989); McDermott 2024 NICE PAD (38871717) — no 1 g/day
- ZH: adrenal-fatigue, apoB (FOURIER+controversies), lions-mane, nad-precursors full
## PMID verify ~19:28 +07

esummary OK for new deepen PMIDs: 37994989, 38871717, 19016404, 31542391, 36216435, 35210595, 39222642, 3899825, 15161807, 17065669, 33436817.
## Deepen ~19:29 +07

- urolithin-a: Whitfield 2025 body text + Zhao 2024 (39487653); no 1000 mg/1 g strings

## Deepen ~19:32 +07

- psychedelic-microdosing: Meshkat 2026 (PMID 42593636) healthy-adult meta — RCT nulls for depression/anxiety/stress
- AKG Pabis 42166733; NAD Orr/NICE; Urolithin Zhao; Mannick 2021 detail earlier in evening

- 2026-12-10: Couto-Alfonso 2026 IF older adults (PMID 42124054); CREDENCE Perkovic 2019 (PMID 30990260) on SGLT2.

- 2026-12-10 19:35 Asia/Bangkok: ALA Shen 2026 NMA (PMID 42643396)+SYDNEY; GlyNAC Lizzo 2022 null primary (PMID 35821844)+ZH rewrite; AKG Gyanwali 2022 (PMID 34952764); SGLT2 CREDENCE human bullets EN+ZH.

- 2026-12-10 19:36 Asia/Bangkok: Bacopa/Ginkgo Tiemtad 2026 NMA (PMID 41678913, no dose tiers); Spermidine Alsaleh 2026 vaccine pilot (PMID 42169618, no mg); Mg Chan 2022; AKG ZH human section + Gyanwali.

- 2026-12-10 19:37 Asia/Bangkok: Ketone esters Bonnechère 2026 cognition meta (PMID 42063954), Graybeal 2025, Stubbs 2025 OA null pilot (no grams); nicotine Heishman 2010; CALERIE Dorling expand EN+ZH.

- 2026-12-10 19:38 Asia/Bangkok: apoB Sniderman 2024 UKB residual detail + Richardson 2020 multivariable MR (PMID 32203549); spermidine/metformin/rapamycin/urolithin ZH English cleanup.

- 2026-12-10 19:39 Asia/Bangkok: Berberine Zhao 2023 sex-specific meta (PMID 37598753); acarbose Strong 2022 rapamycin+acarbose ITP combo (PMID 36179270); ZH metformin/rapamycin/urolithin limits polish.

- 2026-12-10 19:39 Asia/Bangkok: Lions mane Menon 2025 SR (PMID 40959699); acarbose EN Combination ITP Strong 2022 section fixed.

- 2026-12-10 19:40 Asia/Bangkok: Taurine Nie 2026 cardiometabolic meta (PMID 41275513), Guan 2020, Acharjee 2023 commentary; no dose ranges.

- 2026-12-10 19:40 Asia/Bangkok: Omega-3 Bassuk 2023 VITAL update (PMID 36378553, no g/day); 17a Mau 2020 adipose ITP (PMID 31353414); DHEA Maggio 2015 cognition review (PMID 24794824).

- 2026-12-10 19:42 Asia/Bangkok: Melatonin Fatemeh 2022 PSQI meta (PMID 33417003); lithium Damiano 2023 long-term recall (PMID 36049127; maturity clinical-partial unchanged); GLP-1 Lee 2025 long-acting injectable+oral CV/kidney/mortality meta (PMID 40156846).

- 2026-12-10 19:43 Asia/Bangkok: Creatine Xu 2024 cognition MA (PMID 39070254) + Almeida 2026 umbrella (PMID 43092893); caffeine/theanine Payne 2025 detail deepen; AKG Cui earlier.

- 2026-12-10 19:45 Asia/Bangkok: Miller 2024 ITP (PMID 38753230) late-start canagliflozin male↑/female↓ + AKG null; CITP overview Driscoll 2025 (PMID 40178707). Added to nia-itp, sglt2, AKG EN+ZH.

- 2026-12-10 19:45 Asia/Bangkok: Rhodiola Wang 2025 endurance meta (PMID 41080184).

- 2026-12-10 19:47 Asia/Bangkok: Mg Basit 2026 prediabetes meta (PMID 41641401); GlyNAC Sekhar 2021 narrative (PMID 34587244); metformin/rapamycin ZH rewrite earlier.

- 2026-12-10 19:48 Asia/Bangkok: Ginkgo Tan 2021 warfarin–herb interaction SR (PMID 32478963); ALA Han; Bacopa Feng; Mg Basit; GlyNAC Sekhar.

- 2026-12-10 19:49 Asia/Bangkok: NAD NOPARK Brakedal 2026 NR early PD phase 3 null/worse (PMID 42848371, no mg); D-Health Neale 2025; Farhat stimulants.

## Update 2026-12-10 20:00 +07 (overnight enrich continue)

Unique PMIDs across biochemical + goals/longevity EN+ZH content paths: **316** (was 208 at 17:54 check).
New batches since round-1 merge include STOP-NIDDM, Yan IR NMA, PEARL, LeBoff, EVAPORATE, SMART-C, Prokopidis/Gallagher NAD, Huffman CALERIE, Qin DHEA, Stuber, Szigeti 2024, Mekala GH, Gitlin lithium, etc.
Full re-verify of all PMIDs not re-run this hour; new PubMed URLs follow same eutils-verified add pattern via pm.py.
Keep maturity clinical-partial on acarbose/lithium; Blueprint topic/cross-cutting unchanged.

## Update 2026-12-10 20:08 +07
Unique PMIDs (biochemical + goals/longevity EN+ZH): **328**.
Continuing overnight deepenings; npm run check before each push; MAIN_OK.

## Recount 2026-12-10 20:17 Asia/Bangkok

Unique PubMed IDs cited under biochemical + goals/longevity (EN+ZH): **346**.

## Recount 2026-12-10 20:20 Asia/Bangkok

Unique PubMed IDs (biochemical + goals/longevity EN+ZH): **354**.

## Recount 2026-12-10 20:24 Asia/Bangkok

Unique PubMed IDs under biochemical + goals/longevity (EN+ZH): **360**. EN topic pages (excl. index): **49**.

## Partial recount note — 2026-12-10 20:33 +07

EN biochemical + goals/longevity unique PubMed IDs now **~383** (up from ~360 earlier this evening) after deepening batches (Bitto/Bannister, Zhu senolytics, Birks/Downey/Dong, Badve/Ravussin/Sniderman Circ Res, Trepanowski/Ziegler, Barbagallo/Dominguez, Myette-Côté/Croteau, Forbes/Hartmann-Boyce, Forlenza 2011/2016, Chmielewski, Waldron, Andreux, and prior session PMIDs). Full eutils re-verify of the new set not re-run in this note; new citations were fetched live via PubMed eutils before insertion. Forbidden paths (cgm.md, glossary, astro.config, layout, studies/, trials/) untouched. No prices; unapproved-use regimen amounts stripped from abstracts.

## Partial recount — 2026-12-10 20:37 +07

EN biochemical+longevity unique PubMed IDs now **~394**. Continued deepen (Eisenberg spermidine, Prinz/Icel citicoline, Habous clomiphene, Sultana/Hemachandra T-women, Dutta GH, Warrier AAS, Zhao IR, etc.). Forbidden paths untouched.

## Partial recount — 2026-12-10 20:41 +07

EN biochemical+longevity unique PubMed IDs **~405** at `5cce59b`. Continuous deepen continuing; forbidden paths untouched; no prices/unapproved regimen amounts.

## Partial recount — 2026-12-10 20:46 +07

EN biochemical+longevity unique PubMed IDs **~413** at head `bffe14f`. Continuing.

## Partial recount — 2026-12-10 20:54 +07

EN biochemical+longevity unique PubMed IDs **~441**.

## Partial recount — 2026-12-10 20:58 +07

EN biochemical+longevity unique PubMed IDs **~449**.

## Stop recount — 2026-12-10 20:58 +07

EN biochemical+longevity unique PubMed IDs **~451** at head `17fcc46`. EN/ZH PubMed URL mismatches: 0.
