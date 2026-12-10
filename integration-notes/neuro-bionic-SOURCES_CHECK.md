# Sources check

Run: 2026-12-10 18:20 to 18:45 (UTC+7), branch `enrich/neuro-bionic`, all en and zh-cn pages touched by this branch (52 files).

## Method

| Check | Scope | Method |
| --- | --- | --- |
| PubMed sources | 209 PMIDs | NCBI esummary: PMID exists; first 40 characters of the title, publication year and (where cited) DOI in our citation string match PubMed's record. |
| DOI links | 38 (overview tables) | Crossref API: DOI resolves and returns a work; title and year read against the claim in the table. Fallback: doi.org HTTP status. |
| ClinicalTrials.gov | 3 NCT records | v2 API returns the study. |
| openFDA | 18 record URLs | API returns at least one result. |
| Other URLs | 48 (FDA, eCFR, Federal Register, NIDCD, news) | `curl` HTTP status. accessdata.fda.gov throttled (5 s between requests). |
| Numbers in body text | every page | Each number in the body (years excluded) was searched in the cached PubMed abstracts of that page's PMIDs; the leftovers were read by hand (they were FDA dates and CFR numbers, news or company figures, figures spelled out as words in abstracts, or sums such as 219 + 107 = 326). |
| en/zh consistency | 26 page pairs | Numbers in each zh page compared with its en twin; differences were date/unit conversions (万, 亿, 月) or sidebar order only. |

## Results

| Type | OK | Not OK |
| --- | --- | --- |
| PubMed (PMID, title, year, DOI) | 209 | 0 |
| ClinicalTrials.gov | 3 | 0 |
| openFDA | 18 | 0 |
| DOI (Crossref/doi.org) | 38 | 0 |

The first automated pass reported 22 failures. They were: parenthesised DOIs cut short by the checker's URL pattern; publisher sites (NEJM, Science, Sage) that return 403 or time out for scripts; and accessdata.fda.gov pages that return 400 under rapid requests. After re-checking with Crossref and slower requests, the only real failure was the one below.

## Fixed

| Item | Problem | Fix |
| --- | --- | --- |
| `https://www.accessdata.fda.gov/.../pmn.cfm?ID=K242618` (ecog en, zh; neurohacking overview en, zh) | Returned HTTP 400 on repeated tries. | Replaced with `https://api.fda.gov/device/510k.json?search=k_number:K242618`; record confirms received 2024-09-03, decision 2025-03-30, code GYC, 21 CFR 882.1310. |

## Still not machine-verifiable from this box

| URL | Status | Why it stays |
| --- | --- | --- |
| globenewswire.com ONWARD releases (2) | HTTP 403 to curl | Content (De Novo 19 Dec 2024; 510(k) 17 Nov 2025) was read through search-engine excerpts, and the De Novo is confirmed in openFDA (DEN240014). |
| massdevice.com ONWARD article | HTTP 403 | Same release, same excerpt check. |
| fiercebiotech.com Precision Neuroscience clearance | HTTP 403 | FDA clearance itself is confirmed by openFDA K242618; the funding figure ($104 million Series C) and the 30-day, 1,024-electrode description are Fierce Biotech's reporting only. |
| ninds.nih.gov DBS page | HTTP 403 | Used as secondary background only. |
| web.archive.org snapshots (FDA press announcements ucm375041, ucm510595) | Fetch times out from this box | The Wayback availability API lists both snapshots as status 200 (2016-02-06 and 2018-01-25); the original fda.gov URLs now return 404 or time out. |

## Not done

- Statements drawn from paywalled full texts were not re-read. Every figure cited to a paper was checked against its PubMed abstract only.
- Thai pages do not exist; only sidebar labels were proposed.
