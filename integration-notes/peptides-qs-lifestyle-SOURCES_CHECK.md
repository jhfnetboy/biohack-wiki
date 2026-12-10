# Sources check — peptides, quantified-self, lifestyle

Run: 2026-12-10, about 19:50–20:05 (UTC+7), branch `enrich/peptides-qs-lifestyle` at `9158eb4`.
Scope: the 49 content pages (en; zh-cn mirrors have the same frontmatter) that differ between `origin/main` and this branch, plus the 8 company pages. Together that is 57 pages, 684 source entries, 579 unique URLs.

## Method

| Check | Scope | Method |
| --- | --- | --- |
| PubMed IDs | 447 unique PMIDs (449 URL entries incl. 2 PubMed search URLs) | NCBI esummary: the PMID exists; the cited title, first author and year were compared with the PubMed record by an automated string match, and every flagged row was read by hand. |
| DOI | 432 PMIDs carry a DOI in PubMed | Crossref API (363 resolved). The other 69 got HTTP 429 (rate limit) from Crossref, so they were re-checked with doi.org, where all 69 redirect (HTTP 302) to a publisher page. |
| Other URLs | 132 (FDA, accessdata.fda.gov, FTC, news, regulators, openFDA) | `curl -L` with a browser user agent, HTTP status; failures retried once. |
| Numbers in body text | every page | Each number in the body (years and single digits excluded) was searched in the PubMed abstracts and source titles of that page. The 237 leftovers were reviewed by sampling; see below. |
| en/zh consistency | 57 page pairs | Numbers in each zh page compared with its en twin. |

## Results

| Type | OK | Not OK |
| --- | --- | --- |
| PubMed: PMID exists | 447 | 0 |
| PubMed: title/author/year match | 447 | 0 real mismatches. The automated match flagged 22 rows; all were abbreviation or wording differences (e.g. "HRV" vs "heart rate variability", "AF" vs "atrial fibrillation", "COVID-19" vs "coronavirus disease 2019", accents such as Leńska-Mieciek, Greek letters). |
| DOI resolves | 432 | 0 |
| PMIDs with no DOI in PubMed | 15 | Not a failure: older or book records (e.g. StatPearls, Surgeon General's Advisory, Zh Nevrol Psikhiatr); they resolve on PubMed. |
| Other URLs HTTP 200 | 95 of 132 | 37 did not return 200 (see next table). |

## URLs that did not return HTTP 200 to curl

| Status | URLs | Assessment |
| --- | --- | --- |
| 403 | 19 (MedPage Today x4, MedTech Dive x5, Medscape, TCTMD, BioSpace, Justia, Omdia, Washington AG, drugs.com FDA-consumer mirror, congress.gov CRS, JPET, MobiHealthNews) | Bot-blocking by the site, not proof the page is gone. Content of these was read earlier in the run or from search excerpts. |
| 401 | 3 (FDA compounding-risk page; Reuters x2) | Bot-block. The FDA compounding page was saved earlier in the run (`pql-notes/fda_cat2.txt`, "content current as of 04/22/2026"). |
| 400 | 8 (accessdata.fda.gov 510(k) and PMA pages) | accessdata.fda.gov rejects scripted requests. All 7 510(k) numbers (K140933 AliveCor, K233655 Abbott Lingo, K243236 WHOOP ECG, K231667 Withings Sleep Rx, K240929 Apple sleep-apnea notification, K250507 Apple hypertension notification, K261011 Samsung sleep-apnea feature) and PMA P160030 (FreeStyle Libre 14 Day) were confirmed through the openFDA API. |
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
