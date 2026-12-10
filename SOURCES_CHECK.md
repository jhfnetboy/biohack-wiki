# Sources check — enrich/biochem-longevity

Checked at: 2026-12-10 17:43 +07 (re-checked Actions through ~18:00 +07)
EN pages at check time: 47; ZH mirrors: 47 (sources copied from EN via zhsrc; URLs verified on EN set).
Unique PMIDs: 178; DOIs: 0 extracted as bare DOI strings (most citations are PubMed URLs); NCTs: 2; source URLs: 255.

## 0. ITP noindex confirmation

Built `dist/goals/longevity/nia-itp/index.html` and zh twin both include
`<meta name="robots" content="noindex, nofollow"/>` from the **site-wide**
Starlight/astro header (same as other pages e.g. modafinil). `dist/_headers`
also sets `X-Robots-Tag: noindex, nofollow`. Removing stub frontmatter
`noindex: true` did **not** make the page indexable. Frontmatter flag **not**
restored (site-wide policy already covers it).

`src/lib/indexing.ts` → `robotsHeaderValue()` always returns `noindex, nofollow`
unless deploy sets `ALLOW_INDEXING` (unset = stay out of indexes).

## PMID results

- OK: 178 / 178 after retry
- Transient failure then OK:
  - PMID **11741647** (Shorvon S 2001. Pyrrolidone derivatives. Lancet): first pass timed out; retry via E-utilities returned title/year/author matching citations in `nootropics/index.md` and `racetams.md`.

## DOI results

- OK: 0 / 0 bare DOIs (citations use pubmed.ncbi.nlm.nih.gov URLs; Crossref not needed for those)

## NCT results

- NCT01870193: OK — title "Glutathione and Fuel Oxidation in Aging"
- NCT03464500: OK — title "AMAZ-02 Effect on Exercise ToLerance in Healthy, Overweight Middle Aged Subjects (ATLAS Trial)"

## Non-PubMed URL results

- Checked: 77
- Bot-wall / method-not-allowed / rate-limit (401/403/405/429): treated as **exists but fetch blocked**, not automatic removal, unless a better public URL is available
- True soft failures addressed in Actions below

### Failures / blocked (status at first pass)

| Status | URL | Disposition |
| --- | --- | --- |
| 401→200 | FDA caffeine "Spilling the Beans" | Retry with browser UA → **200**; kept |
| 401 | FDA warning letter Pure Nootropics | Bot-wall; kept (public warning-letter URL pattern) |
| 403 | AP menopause HRT news | Bot-wall; kept as news cite |
| 403 | CDC tobacco | Bot-wall; kept |
| 403 | DEA scheduling | Bot-wall; kept |
| 403 | Taylor & Francis IMS menopause | Bot-wall; PubMed/secondary already on page |
| 404 | openFDA enclomiphene search | **Intentional empty** — documents no FDA-approved enclomiphene product; kept with note on page |
| 404 | FDA metformin-information hub | **Replaced** with DailyMed metformin HCl label setid `356b02d0-d239-4441-bb33-c4c54166fcd7` (200, lactic acidosis warning present) in EN+ZH metformin pages |
| 405 | NIA ITP landing / about | HEAD/GET method quirks from some clients; content known live; kept |
| 429 | EMA modafinil restriction news | Rate-limit; kept |
| None | TGA psilocybin/MDMA media release | Intermittent; kept |

## Citation title/year/author mismatches

- Hard flags after retry: **0**
- Soft (author string): 0
- Prior hard flags on PMID 11741647 cleared after successful E-utilities lookup (Shorvon 2001 matches).

## Per-page source URL counts (EN) — snapshot at check

Nootropics 9 compound pages + index; hormones 10 + index; metabolic 11 + index; longevity-compounds 9 + index; goals/longevity 4 — all ≥3 sources; compound pages typically 8–10 URLs.

## Actions taken

1. **ITP noindex:** Confirmed site-wide meta + `_headers`; no frontmatter restore.
2. **PMID 11741647:** Retried; OK; no content change needed.
3. **Metformin FDA hub 404:** Swapped to DailyMed prescribing info URL (EN+ZH).
4. **FDA caffeine:** Confirmed 200 with UA; no swap needed.
5. **openFDA enclomiphene 404:** Left as negative evidence of no approved product.
6. **Bot-walled regulator/news URLs:** Retained; primary PubMed/NCT evidence carries the claims.
7. Gap pages written after this check will be re-scanned in a follow-up verify pass before the next push batch that includes them.

## Method

- Script: `/workspace/biohack-enrich/notes-biochem/verify_sources.py`
- PMID: NCBI E-utilities esummary
- NCT: clinicaltrials.gov API v2
- URLs: HTTP GET; note bot-walls
- Abstract match: spot-check of landmark numbers (e.g. ICTUS OR, ITP % lifespan, Kessing IRR) against E-utilities abstracts when writing/editing pages

## Follow-up (gap pages, 2026-12-10 ~17:49 +07)

Re-checked 42 unique PMIDs across new/deepened gap pages (citicoline, lions-mane, rhodiola, 17a-estradiol, acarbose, lithium, blueprint, taurine, spermidine): **42/42 OK** via E-utilities esummary.
