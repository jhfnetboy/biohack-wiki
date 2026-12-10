# Sources check — peptides, quantified-self, lifestyle

Run: 2026-12-10, about 19:50–20:05 (UTC+7), branch `enrich/peptides-qs-lifestyle` at `9158eb4`; rerun 2026-12-10 about 20:10 (UTC+7) at branch head `126c479`.
Scope (first run): the 49 content pages (en; zh-cn mirrors have the same frontmatter) that differ between `origin/main` and this branch, plus the 8 company pages. Together that is 57 pages, 684 source entries, 579 unique URLs.
Scope (rerun at `126c479`): 61 pages (adds `peptides/emideltide-dsip`, and `quantified-self/body-composition`, `regulation/fda-503a-category-2`, `regulation/pcac-2026-07-23`, which this branch changed after the first run), 706 source entries, 596 unique URLs. The rerun covers the sleep-apnea/home-testing, chronotype and blue-light pages too.

## Method

| Check | Scope | Method |
| --- | --- | --- |
| PubMed IDs | first run 447 unique PMIDs (449 URL entries incl. 2 PubMed search URLs); rerun 462 | NCBI esummary: the PMID exists; the cited title, first author and year were compared with the PubMed record by an automated string match, and every flagged row was read by hand. |
| DOI | 447 PMIDs carry a DOI in PubMed (same in the rerun) | Crossref API (403 resolved in the rerun). The other 44 got HTTP 429 (rate limit) from Crossref, so they were re-checked with doi.org, where all 44 redirect (HTTP 302) to a publisher page. |
| Other URLs | 132, rerun 134 (FDA, accessdata.fda.gov, FTC, news, regulators, openFDA) | `curl -L` with a browser user agent, HTTP status; failures retried once. |
| Numbers in body text | every page | Each number in the body (years and single digits excluded) was searched in the PubMed abstracts and source titles of that page. The 237 leftovers were reviewed by sampling; see below. |
| en/zh consistency | 57 page pairs | Numbers in each zh page compared with its en twin. |

## Results

| Type | OK | Not OK |
| --- | --- | --- |
| PubMed: PMID exists | 462 (rerun) | 0 |
| PubMed: title/author/year match | 462 (rerun) | 0 real mismatches. The automated match flagged 23 rows in the rerun; all were abbreviation or wording differences (e.g. "HRV" vs "heart rate variability", "AF" vs "atrial fibrillation", "COVID-19" vs "coronavirus disease 2019", accents such as Leńska-Mieciek, Greek letters). |
| DOI resolves | 447 | 0 |
| PMIDs with no DOI in PubMed | 15 | Not a failure: older or book records (e.g. StatPearls, Surgeon General's Advisory, Zh Nevrol Psikhiatr); they resolve on PubMed. |
| Other URLs HTTP 200 | 99 of 134 (rerun) | 35 did not return 200 (see next table). The rerun count includes the new `peptides/emideltide-dsip` sources (the FDA emideltide briefing `fda.gov/media/193344/download` returned 200 on a fresh curl). |

## URLs that did not return HTTP 200 to curl

| Status | URLs | Assessment |
| --- | --- | --- |
| 403 | 19 (MedPage Today x4, MedTech Dive x5, Medscape, TCTMD, BioSpace, Justia, Omdia, Washington AG, drugs.com FDA-consumer mirror, congress.gov CRS, JPET, MobiHealthNews) | Bot-blocking by the site, not proof the page is gone. Content of these was read earlier in the run or from search excerpts. |
| 401 | 5 (FDA briefing `media/193348` for semax-selank, FDA WHOOP warning letter, FDA sleep-apnea press announcement, Reuters x2) | Bot-block that varies by request: a fresh curl of the same three FDA URLs returned 200. The FDA compounding page was saved earlier in the run (`pql-notes/fda_cat2.txt`, "content current as of 04/22/2026"). |
| 400 | 4 unique accessdata.fda.gov 510(k) URLs in the rerun (8 entries in the first run) | accessdata.fda.gov rejects scripted requests. All 7 510(k) numbers (K140933 AliveCor, K233655 Abbott Lingo, K243236 WHOOP ECG, K231667 Withings Sleep Rx, K240929 Apple sleep-apnea notification, K250507 Apple hypertension notification, K261011 Samsung sleep-apnea feature) and PMA P160030 (FreeStyle Libre 14 Day) were confirmed through the openFDA API. |
| 404 | 4 | 3 FTC Flo Health URLs (`cycle-tracking`, `wearable-health-data-privacy`): the Wayback availability API lists snapshots (Dec 2026). 1 openFDA query `applicant:"Oura"` on `companies/oura.md`: this is a query URL whose "no matches" answer is the point of the citation (title says "no matching record returned, 10 Dec 2026"), so it is expected. |
| 405 | 2 (Ars Technica) | Bot-block. |
| 000 | 1 (web.archive.org snapshot of the FDA Natural Cycles press release, `companies/natural-cycles.md`) | The snapshot host did not answer curl; the Wayback availability API lists a snapshot of the original FDA URL. |

## Fixed in this pass

| Item | Problem | Fix |
| --- | --- | --- |
| `lifestyle/alcohol` (en+zh), source PMID 40367254 | Source title was empty ("Office of the Surgeon General (US) (2025).   : doi:") because the PubMed record has no article title (it is a book record). | Title set to "Office of the Surgeon General (US) (2025). Alcohol and Cancer Risk: The U.S. Surgeon General's Advisory. Washington (DC): US Department of Health and Human Services". |
| `lifestyle/breathwork` (en+zh), PMID 32119507 | Same empty-title pattern. | Title completed with "StatPearls [Internet]. Treasure Island (FL): StatPearls Publishing". |
| 10 other source titles (AOD-9604, BPC-157, KPV, melanotan II, semax-selank; en+zh) | Trailing " doi:" with no DOI. | Trailing " doi:" removed. |

No claim or number was changed in this pass.

## Numbers in body text

Automated comparison left 237 numbers not found in the PubMed abstracts or source titles. Reviewed samples showed they are one of:
- figures from non-PubMed sources (FDA labels, openFDA, news, market estimates), e.g. label adverse-reaction percentages, Oura valuation and shipment figures;
- figures from full texts of open-access papers whose abstract omits them: e.g. the Miller 2022 HRV bias/ICC table on `quantified-self/hrv` — all 18 numbers were found in the PMC full text (PMC9412437);
- rounded values: sleep page 7.6 and 9.9 minutes (abstract 7.61 and 9.91); light-circadian heading "24.2-hour clock" (abstract 24.18; the body text gives 24.18);
- page numbers, CFR sections, 510(k) numbers and date fragments.

Spot checks of pages written in this session (tesamorelin, bremelanotide, melanotan II, CJC-1295, ipamorelin, AOD-9604, thymosin alpha-1, sauna, photobiomodulation, cold exposure, sleep, light-circadian) against the abstracts found no wrong number. **One real inconsistency found and fixed:** on `peptides/tesamorelin` (en+zh) the Stanley 2014 row said "48 treated patients (28 tesamorelin, 22 placebo)". The abstract says 50 were randomised (28 tesamorelin, 22 placebo) and 48 received study drug, so the row now reads "50 people randomised (28 tesamorelin, 22 placebo), 48 received study drug". Bremelanotide p-values (p < 0.001, p = 0.005) match Kingsberg 2019. Thymosin alpha-1 COVID numbers (11.1% vs 30.0%, P = 0.044; 2,282 = 306 + 1,976) match.

## en/zh consistency

Differences were unit or wording conversions only: 936 million / 425 million vs 9.36 亿 / 4.25 亿; 100,000 / 20,000 vs 10 万 / 2 万; market figures in 万/亿; dates such as "December" vs "12 月". No content mismatch found.

## Not machine-verifiable from this box

FTC and justice.gov, Fierce Pharma, Boehringer, the Federal Register request-access wall, MedTech Dive (403 to curl), NIH and BMJ (403), fda.gov HBOT consumer update (404; drugs.com mirror used), and the bot-blocked news sites listed above. None was changed.

## Not done

- Statements taken from paywalled full texts were checked against PubMed abstracts only, except the Miller 2022 full text.
- Thai pages do not exist.

## Rerun at `126c479` (pages changed after the first pass)

- `peptides/emideltide-dsip` (new): 5 PubMed sources (6112579, 3622582, 1299794, 16539679, 265572) all exist with matching titles; 3 FDA URLs returned 200 to curl.
  - Key-studies table checked against abstracts: Schneider-Helmert 1987 (14 chronic insomniacs, placebo-controlled double-blind, 7 nights); Bes 1992 (16, double-blind matched-pairs parallel groups, 5 laboratory nights, IV; "weak" significant effects, conclusion that major therapeutic benefit is unlikely).
  - Kovalzon 2006: the quoted "extremely poorly documented and still weak" matches the abstract.
  - FDA 2026 briefing (`pcac/193344` saved copy): checked "insufficient evidence concerning effectiveness", "inconclusive and at best preliminary", "poor study methodologies", no data for the nominated SC route, no clinical safety data for the SC route, no nonclinical toxicity studies identified, withdrawal studies reporting transient headache, nausea and vertigo with cases of hypotension, possible opioid-system stimulation leading to addiction, "not well-characterized", and "we propose not adding emideltide (free base) or emideltide acetate to the 503A Bulks List". All match.
  - FDA compounding-risk page (fetched 200): emideltide (DSIP) wording on immunogenicity, peptide-related impurities and lack of safety information matches.
  - Schneider-Helmert 1981 is a *Lancet* short report with no PubMed abstract; the page cites only its title.
  - No doses appear on the page (the briefing's concentration is not repeated).
- `quantified-self/body-composition`: "More evidence on agreement" checked against abstracts: Bosy-Westphal 2008 (106 adults; r² 0.92–0.96 and mean bias under 1.5% fat for two bipolar and one tetrapolar device; r² 0.82–0.84 and about 3% fat for another bipolar device; limits of agreement −6.59 to 4.61% fat tetrapolar, up to −14.54 to 8.58% fat bipolar) and Dzator 2023 (8 athlete studies, n = 461; 5 in the meta-analysis; FFM overestimate 2.78 (1.38–4.18)) all match. All 10 PubMed sources on the page resolve.
- en/zh number comparison rerun for all 61 page pairs: differences are still unit conversions only (亿, 万, 12 月, $11 billion vs 110 亿美元). `peptides/emideltide-dsip` and `quantified-self/body-composition` show no en/zh number differences.
- No claim or number needed a fix in the rerun.

## Rerun at `5b61ffe` (adds sermorelin and larazotide)

- Scope now 63 pages, 720 source entries, 609 unique URLs.
- PubMed: 471 unique PMIDs, all exist; the automated title/author/year match flagged the same 23 rows as before (abbreviation/accent differences only).
- DOI: 456 PMIDs carry a DOI; 419 resolved through Crossref, 37 got HTTP 429 and all 37 redirect on doi.org (HTTP 302).
- Other URLs: 138; 108 returned 200. Non-200: 403 x19, 401 x4, 404 x4, 405 x2, 000 x1 (same bot-blocked or archived sites as before).
- `peptides/sermorelin`: 5 PubMed sources and the Federal Register notice 78 FR 14095 (full text fetched, 200) checked:
  - approval dates (28 December 1990 ampules; 26 September 1997 vials), 2008 discontinuation letters, withdrawal effective 18 June 2009, and the 2013 "not withdrawn for reasons of safety or effectiveness" finding all match;
  - Smith 1988 (16 children; 73% / 63% growth response; GH better), Corpas 1992 (9 young and 10 old men; high dose only), Khorram 1997 (19 adults aged 55–71; [Nle27] analogue; men-only lean mass) and Prakash 1999 match their abstracts;
  - the "Orange Book discontinued list" wording matches the notice.
- `peptides/larazotide`: Leffler 2015 (342 adults; lowest dose group only met the primary endpoint; 26% decrease in symptomatic days), Kelly 2013 (184 patients; no LAMA difference), Leffler 2012 (86 patients) and Hoilat 2022 (4 RCTs, 626 patients) match their abstracts. ClinicalTrials.gov API: NCT03569007 status TERMINATED, "Trial terminated by Sponsor", 307 enrolled; NCT07944625 not yet recruiting, first posted 18 November 2026. Celiac Disease Foundation (200 to curl) wording on the interim analysis matches. Beyond Celiac gave 403 to curl and is not cited.
- No doses appear on either new page (dose groups described as "lowest dose group" etc.).
- en/zh number comparison: the only new difference is "November 2026" vs "2026 年 11 月" on larazotide.

## Rerun at `ef80e13` (adds elamipretide, ketone-monitoring and VO2max updates)

- Scope now 66 pages, 748 source entries, 635 unique URLs.
- PubMed: 495 unique PMIDs, all exist. The automated title/author/year match flagged 25 rows; as before these are abbreviation or accent differences.
- DOI: 480 PMIDs carry a DOI; 454 resolved through Crossref, 26 got HTTP 429 and all 26 redirect on doi.org (HTTP 302).
- Other URLs: 140; 103 returned 200. Non-200: 403 x19, 400 x7 (accessdata.fda.gov), 404 x4, 401 x4, 405 x2, 000 x1.
- `peptides/elamipretide-ss-31`: FDA press release (19 September 2025, fetched 200) checked for accelerated approval, patients weighing at least 30 kg, knee-extensor strength as the basis, required confirmatory randomised trial, injection-site reactions and serious reactions. Karaa 2023 MMPOWER-3 (218 participants; 6MWT difference −3.2 m, 95% CI −18.7 to 12.3, p = 0.69; fatigue −0.07, p = 0.37) and Thompson 2024 (10 entered the extension, 8 reached week 168; cumulative 96.1 m) match their abstracts. A claim about the randomised Barth period from news reports (MedPage/Reuters) was removed because those pages were not verified here.
- `quantified-self/continuous-ketone-monitoring`: Dhatariya 2026 (41381175) abstract matches: no substantial evidence yet for CKM ketone thresholds; endorsed by ISPAD; author ties to device makers.
- `quantified-self/vo2max-estimation`: Carrier 2025 (39797066) abstract matches: 19 adults; VO2max MAPE 7.05% and concordance 0.73; blood-oxygen concordance 0.10.
- No doses or prices on the new peptide pages.

## Rerun at `c6af10b` (adds mouth taping and caffeine)

- Scope now 68 pages, 758 source entries, 645 unique URLs.
- PubMed: 505 unique PMIDs, all exist; automated title/author/year match flagged the same 25 rows (abbreviation/accent differences).
- DOI: 490 PMIDs carry a DOI; 441 resolved through Crossref, 49 got HTTP 429 and all 49 redirect on doi.org (HTTP 302).
- Other URLs: 140; 100 returned 200. Non-200: 403 x19, 400 x11 (accessdata.fda.gov), 404 x4, 401 x3, 405 x2, 000 x1.
- `lifestyle/mouth-taping`: Lee 2022 (20 patients; median AHI 8.3 to 4.7 events/h), Rhee 2025 (10 studies, 213 patients; asphyxiation risk with nasal obstruction), Fangmeyer 2025 (9 studies; little consensus) and Alshehri 2026 (nasal obstruction +13.78 events/h AHI) checked against abstracts; all match. Chadwick 2024 is a viewpoint with no abstract; cited by title only.
- `lifestyle/caffeine-and-sleep`: Gardiner 2023 (−45 min total sleep, −7% efficiency, +9 min latency, +12 min wake after sleep onset), Ding 2014 (36 cohorts, 1,279,804 participants, lowest CVD risk at 3 to 5 cups/day), Grgic 2020 and Juliano 2004 (headache incidence 50%) match their abstracts. The page gives no intake limits or timing rules.

## Rerun at `20747f4` (adds meditation, social connection, sedentary behaviour, napping and hydration)

- Scope now 74 pages, 788 source entries, 671 unique URLs.
- PubMed: 531 unique PMIDs, all exist. The automated title/author/year match flagged 27 rows; the two extra rows compared with the previous run are also abbreviation/accent differences (e.g. "Electrocardiogram" vs "ECG", accented author names).
- DOI: 516 PMIDs carry a DOI; 480 resolved through Crossref, 36 got HTTP 429 and all 36 redirect on doi.org (HTTP 302).
- Other URLs: 140; 107 returned 200. Non-200: 403 x19, 404 x4, 401 x4, 400 x3 (accessdata.fda.gov), 405 x2 (arstechnica), 000 x1 (web.archive.org). Same bot-blocked or archived sites as before.
- The five new lifestyle pages cite PubMed sources only:
  - `lifestyle/meditation-mindfulness`: Goyal 2014 (47 trials, 3515 participants), Rusch 2019 (18 trials, 1654), Shi 2017 ("Nineteen studies met the eligibility criteria"), Goldberg 2022 (32.3% / 50.0% adverse-effect items) match.
  - `lifestyle/social-connection`: Holt-Lunstad 2010 (148 studies, 308,849; OR 1.50), Valtorta 2016, Nakou 2025, Hoang 2022 match.
  - `lifestyle/sedentary-behaviour`: Ekelund 2019 (eight studies, n = 36,383; median follow-up 5.8 years), Loh 2020, Wu 2023, Bull 2020 match.
  - `lifestyle/napping`: Yang 2024, Zhong 2015, Pan 2020 match.
  - `lifestyle/hydration`: Kostelnik 2021 (r 0.40 to 0.93), Wittbrodt 2018 (33 studies), Majdi 2021 (116,816 participants; total water and CVD mortality ES 0.86) match.
- en/zh number comparison: no new differences on these five pages.
- No intake rules, session lengths or prices on these pages.

## Rerun at `fd3f355` (adds oxytocin, afamelanotide, nature exposure, screen time/digital detox; deepens bremelanotide, CJC-1295, ipamorelin, napping, hydration, elamipretide, LL-37)

- Scope now 78 pages, 826 source entries, 708 unique URLs.
- PubMed: 564 unique PMIDs, all exist; the automated title/author/year match flagged the same 27 rows (abbreviation/accent differences).
- DOI: 549 PMIDs carry a DOI; 485 resolved through Crossref, 64 got HTTP 429 and all 64 redirect on doi.org (HTTP 302).
- Other URLs: 144; 107 returned 200. Non-200: 403 x19, 400 x6, 401 x5, 404 x4, 405 x2, 000 x1 (same bot-blocked or archived sites as before).
- New pages, checked against abstracts/labels/registries:
  - `peptides/oxytocin`: Sikich 2021 (290 enrolled; ABC-mSW change −3.7 vs −3.5; difference −0.2, p = 0.61), Bonnieux 2026 (42 trials, N = 1,922; g = 0.17, 95% CI −0.05 to 0.38), Leppanen 2017, Van IJzendoorn 2012, Cai 2018 (nasal discomfort 14.3%), Huang 2021 match. Drugs@FDA (openFDA): Syntocinon NDA 012285 nasal solution "Discontinued"; Pitocin NDA 018261 injection "Prescription". Scenesse/Pitocin label text (DailyMed): "Pitocin is not indicated for elective induction of labor". No doses given (the trial's daily target dose is omitted).
  - `peptides/afamelanotide`: Langendonk 2015 NEJM (EU 74, US 94 patients; pain-free time 69.4 vs 40.8 h, p = 0.04; EU 6.0 vs 0.8 h, p = 0.005; phototoxic reactions 77 vs 146) and Wu 2021 match. Scenesse label (DailyMed) indication and skin-monitoring warning match; Drugs@FDA NDA 210797 original approval 20191008. Implant strength omitted.
  - `lifestyle/nature-exposure`: Twohig-Bennett 2018, Gascon 2016 (1,645 to more than 43 million), Siah 2023 (36 articles, 3,554 participants), Ideno 2017 (20 trials, 732 participants), Antonelli 2019 and 2022 match.
  - `lifestyle/screen-time-digital-detox`: Pieh 2025 (111 students; effects faded at follow-up), Ramadhan 2024 (10 studies; depression SMD −0.29), Zimmermann 2023 (no immediate effect on well-being), Schmidt-Persson 2024 match. The trial's daily screen-time target is not repeated.
- Deepened pages: bremelanotide (Clayton 2022, Spielmans 2021 and 2024, Mintzes 2021, Kingsberg 2021 commentary), CJC-1295 (Sackmann-Sala 2009, Van Hout 2016, Villegas Meza 2026), ipamorelin (Villegas Meza 2026, Krug 2018), napping (Dutheil 2021, Li 2023), hydration (Goodman 2019, Katz 2021), elamipretide (Hornby 2022), LL-37 (Miranda 2023): the added figures match their abstracts.
- **Fix:** `addsrc.sh` (build.py `--keep`) again dropped the existing frontmatter sources on `lifestyle/napping`, `lifestyle/hydration` and `peptides/ll-37` when adding new ones. Restored in `fd3f355` from the pre-edit versions; a diff against `c6af10b` shows no removed source entries.
- en/zh number comparison: only format differences (43 million vs 4,300 万; "October 8" vs "10 月 8 日").

## Rerun at `2dc94cf` (adds gratitude practices and wearable activity-tracker interventions; deepens 20 existing pages)

- Scope now 81 pages, 883 source entries, 764 unique URLs.
- PubMed: 620 unique PMIDs, all exist. The automated title/author/year match flagged the same 27 rows as before (abbreviation/accent differences), with no new mismatches.
- DOI: 604 PMIDs carry a DOI; 550 resolved through Crossref, 53 got HTTP 429 and 1 an SSL error; all 54 of those redirect on doi.org (HTTP 302).
- Other URLs: 144; 99 returned 200. Non-200: 403 x19, 401 x10, 400 x9, 404 x4, 405 x2, 000 x1 (same bot-blocked or archived sites as before).
- New pages, checked against the PubMed abstracts:
  - `lifestyle/gratitude-practices`: Choi 2025 (163 samples, 24,804 participants, g = 0.19, 95% CI 0.15–0.22), Davis 2016 (d = 0.31 vs measurement-only; d = −0.03 vs psychologically active comparison), Diniz 2023 (64 RCTs), Boggiss 2020 (19 studies; subjective sleep quality 5/8), Jackowska 2016 (119 young women), Tolcher 2024 match.
  - `quantified-self/wearable-activity-interventions`: Tang 2020 (12 studies, 1,693; SMD 0.449), Li 2025 (23 trials, 4,566), Fawcett 2020, McDonough 2021 (31 trials), Gong 2024 (15 RCTs, 1,314), Ballavenuto 2025 match. The Zhuang 2026 journal citation has no page number (PubMed lists none).
- Deepened pages: every added row was written from the PubMed abstract of the cited paper: COVID-RED Zwiers 2025, Lim 2015, Vittone 1997, Cooper 2009, Drake 2013, Gardiner 2025, Zhu 2026, van Wezel 2021, Olson 2022, Bartels 2026, Yassin Alsabbagh 2025, Bonchev 2026, Ehlers 2025, Yonker 2025, Monti 1987, Schneider-Helmert 1981 (Experientia), Badran 2026, Ellis 2025, Zhang J 2021, Zhang Y 2026, Foster 2023, Wang 2025, Li Y 2025, Guastella 2023, Li P 2023, Wensink 2021, Leaf 2024, Bizzoca 2026, Jain 2026, So-Ngern 2019, Hartescu 2022, Irwin 2020, Buffey 2022, Zhuang 2026, Doherty 2024.
  - COVID-RED (Zwiers 2025): the abstract's phrase "median of 0 versus 7 days before a positive SARS-CoV-2 test" is quoted as-is, because the order of the two numbers is ambiguous.
  - Water volumes in Zhang J 2021 and doses in Guastella 2023 are not repeated on the pages.
- en/zh number comparison: only format differences (date forms such as "October 8" vs "10 月 8 日"; currency units such as $900 million vs 9 亿美元).

## Rerun at `1f5605b` (adds yoga and tai chi; deepens about 20 existing pages)

- Scope now 83 pages, 931 source entries, 809 unique URLs.
- PubMed: 665 PMIDs, all resolved (exist). The automated title/author/year match flagged the same 27 rows as before (abbreviation differences), with no new mismatches.
- DOI: 604 PMIDs carry a DOI; 550 resolved through Crossref, 54 got HTTP 429 or SSL errors; all 54 redirect on doi.org (HTTP 302).
- Other URLs: 144; 114 returned 200. Non-200: 403 x19, 401 x5, 404 x4, 405 x2 (bot-blocked or archived sites).
- New pages, checked against the PubMed abstracts: yoga (Rhoads 2025 g = 0.48; Schleinzer 2024; Martínez-Calderon 2023; Moosburner 2024; Wang 2020; Cochrane Wieland 2022; Wu 2019; Sharma 2026) and tai chi (Chen 2023 RR 0.76; Cui 2024; Lyu 2024; Cheng 2026; Pillay 2024; Zhang 2024) match.
- Deepened pages: added rows were written from the PubMed abstracts of the cited papers (Cao 2020, Weng 2026, Teece 2023, Galante 2023, Cacheda 2026, Karaa 2018/2020, Reid Thompson 2021, Dominikowski 2026, Tan 2023, You 2025, Gold 2025, Sun 2025, Wang Y 2026, Brickwood 2019, Franssen 2020, Drozdowska 2020, Nishi 2023, Biolcati 2015, Wensink 2020, Homey 2025, Fang 2026, Pérez-Arqueros 2025, Chang 2025, Yin 2024, Meksukree 2025, Gao 2026, Esmaeilpour 2024, Lee 2025, O'Brien-Venus 2024, Zheng 2026, Kim 2025).
- No drug doses or dosing volumes were added. The Drozdowska 2020 water-volume figure is not repeated on the hydration page.
- en/zh number comparison: only format differences (e.g. "43 million" vs "4,300 万"; "at least ten" vs "至少 10").
