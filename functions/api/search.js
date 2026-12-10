// Cloudflare Pages Function: GET /api/search?q=<query>&locale=<en|zh-cn|th>&limit=<n>
// Keyword search over the build-time index (dist/search-index.<locale>.json, served by Pages).
// No database: the whole wiki is a few hundred kB per locale, so the index is read once
// per isolate and scanned in memory. Responses are cached at the edge (Cache API).

const LOCALES = new Set(['en', 'zh-cn', 'th']);
const SEGMENTER_LANG = { en: 'en', 'zh-cn': 'zh', th: 'th' };
const MAX_QUERY = 80;
const MAX_TERMS = 6;
const CACHE_SECONDS = 300;

/** @type {Map<string, Promise<any>>} */
const indexes = new Map();

const HEADERS = {
	'content-type': 'application/json; charset=utf-8',
	'x-robots-tag': 'noindex, nofollow',
	'cache-control': `public, max-age=60, s-maxage=${CACHE_SECONDS}`,
};

const json = (body, status = 200, extra = {}) =>
	new Response(JSON.stringify(body), { status, headers: { ...HEADERS, ...extra } });

function loadIndex(locale, request, env) {
	let p = indexes.get(locale);
	if (!p) {
		p = (async () => {
			const url = new URL(`/search-index.${locale}.json`, request.url);
			const res = await env.ASSETS.fetch(url);
			if (!res.ok) throw new Error(`index ${locale}: ${res.status}`);
			const data = await res.json();
			for (const d of data.docs) {
				d.tl = d.t.toLowerCase();
				d.dl = d.d.toLowerCase();
				d.bl = d.b.toLowerCase();
				d.hl = d.h.map(([, text]) => text.toLowerCase());
			}
			return data.docs;
		})();
		p.catch(() => indexes.delete(locale));
		indexes.set(locale, p);
	}
	return p;
}

const normalize = (s) => s.normalize('NFKC').toLowerCase().trim();

function countOf(hay, needle, cap) {
	let n = 0;
	let i = hay.indexOf(needle);
	while (i !== -1 && n < cap) {
		n++;
		i = hay.indexOf(needle, i + needle.length);
	}
	return n;
}

/** Score one doc against terms. Returns { score, matched } where matched = number of terms found. */
function scoreDoc(doc, terms) {
	let score = 0;
	let matched = 0;
	for (const term of terms) {
		let s = 0;
		if (doc.tl.includes(term)) s += doc.tl === term ? 30 : doc.tl.startsWith(term) ? 18 : 12;
		if (doc.hl.some((h) => h.includes(term))) s += 5;
		if (doc.dl.includes(term)) s += 4;
		s += Math.min(countOf(doc.bl, term, 6), 6);
		if (s > 0) matched++;
		score += s;
	}
	return { score, matched };
}

function search(docs, terms, requireAll) {
	const hits = [];
	for (const doc of docs) {
		const { score, matched } = scoreDoc(doc, terms);
		if (matched === 0) continue;
		if (requireAll && matched < terms.length) continue;
		hits.push({ doc, score: score + matched * 3 });
	}
	hits.sort((a, b) => b.score - a.score || a.doc.u.localeCompare(b.doc.u));
	return hits;
}

/**
 * Word segmentation for Chinese queries typed without spaces. The Workers runtime has a Chinese
 * dictionary but no Thai one, so Thai goes through the n-gram fallback instead.
 */
function segment(query, locale) {
	if (locale !== 'zh-cn' || typeof Intl === 'undefined' || !Intl.Segmenter) return [];
	const seg = new Intl.Segmenter(SEGMENTER_LANG[locale] ?? 'en', { granularity: 'word' });
	const words = [];
	for (const part of seg.segment(query)) {
		if (part.isWordLike && (part.segment.length > 1 || words.length === 0)) words.push(part.segment);
	}
	return [...new Set(words)];
}

/** Last resort (typos, unspaced Thai): rank pages by how many of the query's character n-grams they contain. */
function fuzzy(docs, query, locale) {
	const n = locale === 'zh-cn' ? 2 : 3;
	const chars = [...query.replace(/\s+/g, '')];
	if (chars.length < n + 1) return { hits: [], terms: [] };
	const grams = new Set();
	for (let i = 0; i + n <= chars.length; i++) grams.add(chars.slice(i, i + n).join(''));
	const terms = [...grams];
	const hits = [];
	for (const doc of docs) {
		let found = 0;
		let inTitle = 0;
		for (const g of terms) {
			if (doc.tl.includes(g)) inTitle++;
			if (doc.tl.includes(g) || doc.bl.includes(g)) found++;
		}
		const ratio = found / terms.length;
		if (found >= 2 && ratio >= 0.5) hits.push({ doc, score: Math.round(ratio * 100) + inTitle * 5 });
	}
	hits.sort((a, b) => b.score - a.score || a.doc.u.localeCompare(b.doc.u));
	return { hits, terms };
}

function excerpt(doc, terms) {
	let at = -1;
	let len = 0;
	for (const term of terms) {
		const i = doc.bl.indexOf(term);
		if (i !== -1 && (at === -1 || i < at)) {
			at = i;
			len = term.length;
		}
	}
	if (at === -1) return doc.d || doc.b.slice(0, 160);
	const start = Math.max(0, at - 70);
	const end = Math.min(doc.b.length, at + len + 110);
	return (start > 0 ? '…' : '') + doc.b.slice(start, end) + (end < doc.b.length ? '…' : '');
}

function sections(doc, terms) {
	const out = [];
	for (let i = 0; i < doc.h.length && out.length < 3; i++) {
		if (terms.some((term) => doc.hl[i].includes(term))) {
			out.push({ url: `${doc.u}#${doc.h[i][0]}`, title: doc.h[i][1] });
		}
	}
	return out;
}

export async function onRequestGet({ request, env, waitUntil }) {
	const url = new URL(request.url);
	const raw = (url.searchParams.get('q') ?? '').trim();
	const locale = (url.searchParams.get('locale') ?? 'en').toLowerCase();
	const limit = Math.min(Math.max(Number.parseInt(url.searchParams.get('limit') ?? '20', 10) || 20, 1), 50);
	if (!LOCALES.has(locale)) return json({ error: 'locale must be en, zh-cn or th' }, 400);
	if (!raw) return json({ error: 'q is required' }, 400);
	if (raw.length > MAX_QUERY) return json({ error: `q is limited to ${MAX_QUERY} characters` }, 400);

	const cache = caches.default;
	const cacheKey = new Request(`${url.origin}/api/search?q=${encodeURIComponent(normalize(raw))}&locale=${locale}&limit=${limit}`);
	const cached = await cache.match(cacheKey);
	if (cached) return cached;

	let docs;
	try {
		docs = await loadIndex(locale, request, env);
	} catch {
		return json({ error: 'search index unavailable' }, 503, { 'cache-control': 'no-store' });
	}

	const q = normalize(raw);
	let terms = q.split(/\s+/).filter(Boolean).slice(0, MAX_TERMS);
	let mode = 'all-terms';
	let hits = search(docs, terms, true);
	if (hits.length === 0) {
		const words = segment(q, locale).slice(0, MAX_TERMS);
		if (words.length > 1) {
			terms = words;
			mode = 'segmented-all';
			hits = search(docs, terms, true);
			if (hits.length === 0) {
				mode = 'segmented-any';
				hits = search(docs, terms, false);
			}
		} else if (terms.length > 1) {
			mode = 'any-term';
			hits = search(docs, terms, false);
		}
	}
	if (hits.length === 0) {
		const f = fuzzy(docs, q, locale);
		if (f.hits.length) {
			mode = 'fuzzy-ngram';
			hits = f.hits;
			terms = f.terms;
		}
	}

	const results = hits.slice(0, limit).map(({ doc, score }) => ({
		url: doc.u,
		title: doc.t,
		excerpt: excerpt(doc, terms),
		sections: sections(doc, terms),
		score,
	}));
	const response = json({ q: raw, locale, mode, terms, total: hits.length, results });
	waitUntil(cache.put(cacheKey, response.clone()));
	return response;
}
