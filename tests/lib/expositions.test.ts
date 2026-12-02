import { describe, expect, it } from 'vitest';
import { formatYears, selectExpositions, toRow, toYears } from '../../src/lib/expositions';

const entry = (id: string, categorie: 'posthume' | 'personnelle', annee: number | number[]) => ({
	id,
	data: { categorie, annee },
});

describe('toYears', () => {
	it('wraps a single year in an array', () => {
		expect(toYears(2026)).toEqual([2026]);
	});

	it('sorts multiple years in ascending order', () => {
		expect(toYears([1987, 1986])).toEqual([1986, 1987]);
	});
});

describe('formatYears', () => {
	it('returns one label per year so they can be stacked', () => {
		expect(formatYears([1978, 1973])).toEqual(['1973', '1978']);
	});
});

describe('selectExpositions', () => {
	const entries = [
		entry('posthumes/2024', 'posthume', 2024),
		entry('personnelles/1976', 'personnelle', 1976),
		entry('personnelles/1973-1978', 'personnelle', [1973, 1978]),
		entry('posthumes/2026', 'posthume', 2026),
		entry('personnelles/2004', 'personnelle', 2004),
	];

	it('keeps only the requested category', () => {
		const ids = selectExpositions(entries, 'posthume').map((e) => e.id);
		expect(ids).toEqual(['posthumes/2026', 'posthumes/2024']);
	});

	it('orders by first year, most recent first', () => {
		const ids = selectExpositions(entries, 'personnelle').map((e) => e.id);
		expect(ids).toEqual(['personnelles/2004', 'personnelles/1976', 'personnelles/1973-1978']);
	});

	it('does not mutate the input', () => {
		const copy = [...entries];
		selectExpositions(entries, 'posthume');
		expect(entries).toEqual(copy);
	});
});

describe('toRow', () => {
	it('builds a table row from a rendered entry', () => {
		const row = toRow({
			id: 'personnelles/1986-1987',
			data: { categorie: 'personnelle', annee: [1987, 1986] },
			rendered: { html: '<ul><li>La Fenêtre Image</li></ul>' },
		});
		expect(row).toEqual({
			id: 'personnelles/1986-1987',
			years: ['1986', '1987'],
			html: '<ul><li>La Fenêtre Image</li></ul>',
		});
	});

	it('fails when the Markdown body is empty', () => {
		expect(() => toRow({ id: 'posthumes/2030', data: { categorie: 'posthume', annee: 2030 } })).toThrow(
			/posthumes\/2030/,
		);
	});
});
