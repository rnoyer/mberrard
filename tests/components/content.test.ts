import { describe, expect, it } from 'vitest';
import ArticleEntry from '../../src/components/ArticleEntry.astro';
import ExpositionsTable from '../../src/components/ExpositionsTable.astro';
import { render, text } from './render';

describe('ExpositionsTable', () => {
	const rows = [
		{ id: 'posthumes/2026', years: ['2026'], html: '<ul><li>Galerie du Tilleul</li><li>Chapelle</li></ul>' },
		{ id: 'personnelles/1986-1987', years: ['1986', '1987'], html: '<ul><li>La Fenêtre Image</li></ul>' },
	];

	it('renders one row per entry with its year header', async () => {
		const doc = await render(ExpositionsTable, { rows });
		const headers = [...doc.querySelectorAll('tbody th')].map(text);
		expect(headers).toEqual(['2026', '1986 1987']);
		expect(doc.querySelectorAll('th[scope="row"]')).toHaveLength(2);
	});

	it('renders the exhibitions of the year', async () => {
		const doc = await render(ExpositionsTable, { rows });
		expect([...doc.querySelectorAll('tbody tr:first-child li')].map((li) => li.textContent)).toEqual([
			'Galerie du Tilleul',
			'Chapelle',
		]);
	});

	it('lets the caller choose which rows get the grey stripe', async () => {
		const doc = await render(ExpositionsTable, { rows, stripe: 'odd' });
		expect(doc.querySelector('table')?.classList.contains('stripe-odd')).toBe(true);
	});
});

describe('ArticleEntry', () => {
	it('renders the title, subtitle and body', async () => {
		const doc = await render(ArticleEntry, {
			title: 'A Painter of Musical World',
			subtitle: '"Gstaad My Love" Switzerland No 9, Christmas 1993',
			html: '<p>Mireille Berrard expresses</p>',
		});
		expect(doc.querySelector('h2')?.textContent).toContain('A Painter of Musical World');
		expect(doc.querySelector('h2')?.textContent).toContain('Gstaad My Love');
		expect(doc.querySelector('p')?.textContent).toBe('Mireille Berrard expresses');
	});

	it('links to the poster in a new tab', async () => {
		const doc = await render(ArticleEntry, {
			title: "52e Salon de l'ADDAC",
			html: '<p>Présente du 7 au 14 octobre 2017</p>',
			document: { url: '/_astro/affiche.pdf', label: "Voir l'affiche au format PDF" },
		});
		const link = doc.querySelector('a.document-link');
		expect(link?.getAttribute('href')).toBe('/_astro/affiche.pdf');
		expect(link?.getAttribute('target')).toBe('_blank');
		expect(link?.getAttribute('rel')).toContain('noopener');
		expect(link?.textContent).toContain("Voir l'affiche au format PDF");
	});

	it('omits the document link when there is none', async () => {
		const doc = await render(ArticleEntry, { title: 'Le PROGRES', html: '<p>text</p>' });
		expect(doc.querySelector('a.document-link')).toBeNull();
	});
});
