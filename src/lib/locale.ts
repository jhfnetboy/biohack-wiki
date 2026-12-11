import { thUi } from '../data/th-ui';

export type LocaleId = 'en' | 'zh' | 'th';

/** English is the root locale. Chinese and Thai are prefixed. */
export function localeId(lang?: string): LocaleId {
	const value = (lang ?? 'en').toLowerCase();
	if (value.startsWith('zh')) return 'zh';
	if (value.startsWith('th')) return 'th';
	return 'en';
}

export function localePrefix(id: LocaleId): string {
	if (id === 'zh') return '/zh-cn';
	if (id === 'th') return '/th';
	return '';
}

/** Chinese uses the explicit string. Thai looks up the English source. */
export function pick(id: LocaleId, en: string, zh: string): string {
	if (id === 'zh') return zh;
	if (id === 'th') return thUi[en] ?? en;
	return en;
}

/** True for static files (diagrams, images, build assets, anything with a file extension). These are never localized. */
export function isAssetPath(path: string): boolean {
	return /^\/(diagrams|images|_astro)\//.test(path) || /\.[a-z0-9]{2,5}$/i.test(path);
}

/** Prefix a site path with the locale, but leave static asset paths and absolute URLs untouched. */
export function localizeHref(prefix: string, path: string): string {
	if (/^[a-z]+:/i.test(path) || isAssetPath(path)) return path;
	return `${prefix}${path}`;
}
