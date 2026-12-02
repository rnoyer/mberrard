import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const root = join(import.meta.dirname, '..');
const read = (dir: string) =>
	readdirSync(join(root, dir), { recursive: true, encoding: 'utf8' })
		.filter((file) => file.endsWith('.md'))
		.map((file) => ({ file, text: readFileSync(join(root, dir, file), 'utf8') }));

const frontmatter = (text: string, key: string) => text.match(new RegExp(`^${key}:\\s*(.+)$`, 'm'))?.[1]?.trim();

describe('articles content', () => {
	const articles = read('src/content/articles');
	const documents = new Set(readdirSync(join(root, 'src/assets/pdf')));

	it.each(articles)('$file has a title and a date', ({ text }) => {
		expect(frontmatter(text, 'title')).toBeTruthy();
		expect(frontmatter(text, 'date')).toMatch(/^\d{4}-\d{2}-\d{2}$/);
	});

	it.each(articles.filter((a) => frontmatter(a.text, 'document')))(
		'$file links to an existing file in src/assets/pdf',
		({ text }) => {
			expect(documents).toContain(frontmatter(text, 'document'));
		},
	);
});

describe('expositions content', () => {
	const expositions = read('src/content/expositions');

	const FOLDERS: Record<string, string> = { posthumes: 'posthume', personnelles: 'personnelle' };
	const years = (text: string) => (frontmatter(text, 'annee') ?? '').match(/\d{4}/g) ?? [];

	it.each(expositions)('$file sits in the folder matching its categorie', ({ file, text }) => {
		const folder = file.split(/[\\/]/)[0];
		expect(FOLDERS[folder]).toBe(frontmatter(text, 'categorie'));
	});

	it.each(expositions)('$file is named after its annee', ({ file, text }) => {
		const name = file.split(/[\\/]/).pop()!.replace(/\.md$/, '');
		expect(name).toBe([...years(text)].sort().join('-'));
	});

	it('has at most one file per year and category', () => {
		const keys = expositions.map(({ text }) => `${frontmatter(text, 'categorie')}:${years(text).sort().join('-')}`);
		expect(new Set(keys).size).toBe(keys.length);
	});

	it.each(expositions)('$file lists its exhibitions as a Markdown list', ({ text }) => {
		const body = text.split(/^---$/m)[2] ?? '';
		expect(body).toMatch(/^- \S/m);
	});
});
