import { describe, expect, it } from 'vitest';
import { sortArticles, toArticleView } from '../../src/lib/articles';

const article = (id: string, date: string) => ({ id, data: { date: new Date(date) } });

describe('sortArticles', () => {
	it('lists the most recent article first', () => {
		const sorted = sortArticles([
			article('a', '1992-06-01'),
			article('b', '2017-10-07'),
			article('c', '2011-07-19'),
		]);
		expect(sorted.map((a) => a.id)).toEqual(['b', 'c', 'a']);
	});

	it('breaks ties on id for a stable order', () => {
		const sorted = sortArticles([article('z', '2015-10-02'), article('m', '2015-10-02')]);
		expect(sorted.map((a) => a.id)).toEqual(['m', 'z']);
	});
});

describe('toArticleView', () => {
	const resolve = (name: string) => `/_astro/${name}`;

	it('resolves the poster and labels it', () => {
		const view = toArticleView(
			{ id: 'a', data: { title: 'T', date: new Date(), document: 'x.pdf' }, rendered: { html: '<p>b</p>' } },
			resolve,
		);
		expect(view).toEqual({
			title: 'T',
			subtitle: undefined,
			html: '<p>b</p>',
			document: { url: '/_astro/x.pdf', label: "Voir l'affiche au format PDF" },
		});
	});

	it('accepts an empty body when there is a poster', () => {
		const view = toArticleView({ id: 'a', data: { title: 'T', date: new Date(), document: 'x.jpg' } }, resolve);
		expect(view.html).toBe('');
	});

	it('rejects an article with neither text nor poster', () => {
		expect(() => toArticleView({ id: '2027-vide', data: { title: 'T', date: new Date() } }, resolve)).toThrow(
			/2027-vide/,
		);
	});
});
