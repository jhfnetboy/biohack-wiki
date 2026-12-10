// Builds dist/search-index.<locale>.json (en, zh-cn, th) for the /api/search Pages Function.
// Runs after `astro build`. Reads the rendered HTML, so it sees exactly what
// Pagefind sees: the <main data-pagefind-body> text, minus data-pagefind-ignore.
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'parse5';

const dist = path.resolve(process.argv[2] ?? 'dist');
const BODY_CAP = 12000; // characters of body text kept per page
const LOCALES = [
	['zh-cn', 'zh-cn/'],
	['th', 'th/'],
	['en', ''],
];

// Page furniture inside <main> that should not be searchable (pager, footer note, edit link).
const SKIP_CLASS = /pagination-links|bh-footer|print:hidden/;

const attr = (node, name) => node.attrs?.find((a) => a.name === name)?.value;

function text(node, out = []) {
	if (node.nodeName === '#text') out.push(node.value);
	else if (!['script', 'style', 'svg', 'template', 'nav', 'footer', 'h1'].includes(node.nodeName) && attr(node, 'data-pagefind-ignore') === undefined && !SKIP_CLASS.test(attr(node, 'class') ?? '')) {
		for (const child of node.childNodes ?? []) text(child, out);
		if (/^(p|li|h[1-6]|div|section|tr|pre|br|blockquote)$/.test(node.nodeName)) out.push(' ');
	}
	return out;
}
const clean = (parts) => parts.join('').replace(/\s+/g, ' ').trim();

function walk(node, visit) {
	visit(node);
	for (const child of node.childNodes ?? []) walk(child, visit);
}

function* htmlFiles(dir) {
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) {
			if (entry.name === '_astro' || entry.name === 'pagefind') continue;
			yield* htmlFiles(full);
		} else if (entry.name === 'index.html') yield full;
	}
}

const docs = [];
for (const file of htmlFiles(dist)) {
	const html = fs.readFileSync(file, 'utf8');
	if (/http-equiv="refresh"/i.test(html)) continue; // redirect stubs
	const url = '/' + path.relative(dist, path.dirname(file)).split(path.sep).join('/') + '/';
	const urlPath = url === '//' ? '/' : url;
	const rel = urlPath.slice(1);
	const locale = LOCALES.find(([, prefix]) => prefix && rel.startsWith(prefix))?.[0] ?? 'en';
	const tree = parse(html);
	let main = null;
	let title = '';
	let description = '';
	walk(tree, (n) => {
		if (n.nodeName === 'main' && attr(n, 'data-pagefind-body') !== undefined && !main) main = n;
		if (n.nodeName === 'title' && !title) title = clean(text(n));
		if (n.nodeName === 'meta' && attr(n, 'name') === 'description') description = attr(n, 'content') ?? '';
	});
	if (!main) continue;
	const headings = [];
	let h1 = '';
	walk(main, (n) => {
		if (!/^h[1-4]$/.test(n.nodeName)) return;
		const t = clean(text(n));
		if (!t) return;
		if (n.nodeName === 'h1') h1 = h1 || t;
		else {
			const id = attr(n, 'id');
			if (id) headings.push([id, t]);
		}
	});
	title = h1 || title.replace(/\s*\|.*$/, '');
	const body = clean(text(main)).slice(0, BODY_CAP);
	docs.push({ l: locale, u: urlPath, t: title, d: description, h: headings, b: body });
}

docs.sort((a, b) => a.l.localeCompare(b.l) || a.u.localeCompare(b.u));
const counts = {};
for (const [locale] of LOCALES) {
	const subset = docs.filter((d) => d.l === locale);
	const out = path.join(dist, `search-index.${locale}.json`);
	fs.writeFileSync(out, JSON.stringify({ v: 1, locale, docs: subset }));
	counts[locale] = `${subset.length} pages, ${Math.round(fs.statSync(out).size / 1024)} kB`;
}
console.log(`[search-index] ${JSON.stringify(counts)}`);
if (docs.length < 50) {
	console.error('[search-index] too few pages indexed; refusing to continue');
	process.exit(1);
}
