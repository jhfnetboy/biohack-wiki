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

## Addendum: company pages (10 new, en+zh)

Checked on 10 Dec 2026 (UTC+7) for `companies/{synchron,paradromics,medtronic-neuromodulation,neuropace,onward-medical,ottobock,ossur-embla-medical,cochlear-ltd,ekso-bionics,lifeward-rewalk}`.

- 83 unique source URLs. PubMed, openFDA, ClinicalTrials.gov, Crossref and eCFR links all resolve; every PubMed abstract was read for the numbers quoted (for example Fisher 2010, Bronte-Stewart 2025, Herrin 2026, Kahle 2008, Hafner 2007).
- Publisher and news sites that return 403 or a connection failure to scripts (BNP Paribas CIB, GoingPublic, BioSpace, GlobeNewswire, MedTech Dive, MassDevice, BioWorld, SEC EDGAR, doi.org for one Wiley DOI) were read through the sanctioned WebFetch tool or WebSearch instead; the content matches what the pages quote. No block was evaded.
- Reuters links (2025 Ottobock IPO) returned 401 and were dropped from the Ottobock page.
- Company, press-release and trade-press figures are labelled as company-reported on each page. Claims not verified are listed under "Not verified for this page".
- No prices are quoted. The Cochlear FY26 price remark and the Touch Bionics deal value were left out on purpose.

## Addendum 3 (10 Dec 2026): neuroethics, closed-loop DBS for depression, sleep stimulation

- Added 3 pages (en+zh): neurorights-and-neural-data (14 sources), closed-loop-dbs-depression (14), sleep-closed-loop-stimulation (8).
- All PMIDs were fetched from PubMed and every figure in the tables was checked against the abstract text. ClinicalTrials.gov records (NCT06423430, NCT04004169, NCT03437928, NCT07783906) were read through the v2 API.
- Dropped: a 2022 *J Sleep Res* meta-analysis (Stanyer, PMID 34850995) because its PubMed record shows a retraction notice (J Sleep Res 2026;35(1):e70111). The page mentions the retraction and uses none of its numbers.
- Re-running the URL checker on the full branch again returned only the known false-positive classes: publisher 403s, accessdata.fda.gov 400s, a truncated parenthesised DOI, NEJM DOIs that time out for curl (verified via PubMed instead) and Wayback timeouts.
## Addendum 4 (10 Dec 2026): deepening pass on older stubs and overviews

Pages upgraded from stub to reviewed (noindex kept, stub badge removed), en+zh: speech-decoding (10 sources), Neuralink N1 (10), Synchron Stentrode (10), tDCS (10), TMS (10), vagus nerve (9), consumer EEG (8), EEG paradigms (10), fNIRS and Kernel (6).
Other edits: BCI overview gained a "Regulatory status by region" section (China NMPA 13 Mar 2026 Neuracle approval, China 2026 Class III trial-approval catalogue, US LINK pivotal approval 25 Nov 2026, EU MDR Class III per a Graz 2026 conference paper), 5 sources. Neuromodulation and noninvasive overviews gained tables of the pages in the section. Bionic AMI, exoskeletons and microprocessor knees gained one or two sources each plus open questions.

Verification: 49 PMIDs cited in the new or changed pages were checked against PubMed esummary; all resolved and none is marked as a retracted publication. openFDA records were queried directly for DEN070003, DEN130022, DEN170078, K200957, K260402, P970003/S050 and P240039. ClinicalTrials.gov records were read through the v2 API. Web pages (NMPA announcement via the Shaanxi MPA reprint, Neuralink updates, Kernel Flow 2 specs, FDA general-wellness guidance) were read with WebFetch.

Caveats:
- Participant counts for Neuralink (21 in Jan 2026, more than 30 in Nov 2026) are company-reported and differ between updates; the page says so.
- tDCS: no 510(k)/De Novo/PMA record was found by device-name search in openFDA; the page says "not found in the records checked", not "no clearance exists".
- The China Class III catalogue item rests on a trade report (secondary) and is labelled so.
- EU status rests on a conference paper (secondary) and is labelled so.
- Haptic suits: skipped; searches found no peer-reviewed clinical evidence suitable for a page.

## Addendum 5 (10 Dec 2026, evening): further deepening, open questions, overview sources

Source counts in frontmatter (en; zh matches):

| Page | Before | After | Added |
| --- | --- | --- | --- |
| neurohacking/noninvasive/fnirs-kernel | 6 | 11 | Yücel 2021 best practices (PMID 33442557), Kinder 2022 chromophore reporting (36578778), Kwasa 2023 demographic reporting (37229429), Yücel 2025 hair and skin (40897802), Uchitel 2021 wearable EEG-fNIRS (34577313); inclusivity and reporting bullets; two open questions |
| neurohacking/noninvasive/consumer-eeg | 8 | 11 | Maskeliunas 2016 (27014511), Lee 2026 (41667762), Paek 2021 (35126800); two evidence-table rows; "mixed validation results" and "medical versus consumer boundary" bullets |
| neurohacking/neuromodulation/vagus-nerve | 9 | 11 | Genovese 2020 rheumatoid arthritis pilot (38273617), Ananda 2023 stroke meta-analysis (36167034); two table rows; surgical-risk bullet |
| neurohacking/neuromodulation/sleep-closed-loop-stimulation | 8 | 10 | Baldassarri 2026 home-setting study (41229102), Kasties 2025 home phase-targeted stimulation (41263010); two table rows |
| neurohacking/bci/index | 5 | 10 | FDA final implanted-BCI guidance (Federal Register, 20 May 2021), ISO/IEC 8663:2025 BCI vocabulary (IEC webstore), Zhu 2025 China/US/EU governance comparison (41328405), Patrick-Krueger 2025 trial-team convergence (41364937), Swanson 2026 recalibration review (42229507); new "Guidance and standards", "Pages in this section" and "Shared open questions" sections |
| neurohacking/neuromodulation/index | 1 | 9 | openFDA original PMAs P960009 (DBS, 31 Jul 1997), P100026 (RNS, 14 Nov 2013), P150038 (focused ultrasound, 11 Jul 2016); DEN070003 (TMS); P970003 (VNS); Federal Register CES 2019; Carmi 2019 OCD dTMS RCT (31109199); Ros 2020 CRED-nf (32176800). "See page" cells in the table replaced with these anchors |
| neurohacking/noninvasive/index | 1 | 5 | K222101 (biofeedback, 17 Mar 2023), openFDA classification OLY (MEG), Kernel Flow 2 specs, Ros 2020 CRED-nf; table gained a US regulatory anchor column |

Open-questions sections (three questions each, en+zh) added before "Limits", drawn only from content already on each page: ECoG, intracortical microstimulation, Utah array, DBS, focused ultrasound, RNS, tACS/tRNS, neurofeedback, bionic hands, cochlear implants, EMG pattern recognition, powered lower-limb prostheses, retinal prostheses, sensory feedback, spinal cord stimulation for walking, TMR and osseointegration.

Verification:
- All 297 unique PMIDs cited anywhere under neurohacking/ and bionic/ were checked with PubMed esummary: all resolved, none is marked as a retracted publication.
- 116 non-PubMed URLs were re-checked with curl. The non-200 results fall into the known classes: bot-blocking 403/406 on publisher and news sites, 400 on accessdata.fda.gov (the same records resolve through openFDA: K191346 Blackrock subdural electrodes; P190009 OPRA), and timeouts on web.archive.org (the Wayback availability API confirms snapshots exist for both archived FDA press releases).
- openFDA was queried again for tDCS ("tDCS", "direct current stimulation", "direct current"): only unrelated bone-growth stimulators came back, so the tDCS page's "not found in the records checked" wording stands.
- Haptic suits: re-searched. The peer-reviewed papers found (a 2026 Nat Commun full-body electrical-stimulation suit for XR and therapy, 2025 haptic-vest obstacle-alert studies) are engineering or XR usability work, not clinical evidence, so haptic suits remain skipped.

Bionic additions in the same batch: EMG pattern recognition and bionic hands gained Hargrove 2017 randomised cross-over home trial (PMID 29062019; 8 transhumeral amputees with TMR; pattern recognition better than direct control on two functional tests; authors' financial interest in a myoelectric-control company noted on the EMG page). Cochlear implants gained two meta-analyses: Oh 2023 single-sided deafness (35230924) and Joyce 2026 cognition (42886997).
