import { describe, expect, it } from 'vitest';
import { documentLabel, resolveDocument } from '../../src/lib/documents';

const files = {
	'/src/assets/pdf/affiche-2017.pdf': '/_astro/affiche-2017.abc123.pdf',
	'/src/assets/pdf/affiche-2013.jpg': '/_astro/affiche-2013.def456.jpg',
};

describe('resolveDocument', () => {
	it('returns the built URL of a file in src/assets/pdf', () => {
		expect(resolveDocument('affiche-2017.pdf', files)).toBe('/_astro/affiche-2017.abc123.pdf');
	});

	it('fails the build with a helpful message when the file is missing', () => {
		expect(() => resolveDocument('absent.pdf', files)).toThrow(
			/"absent\.pdf" introuvable dans src\/assets\/pdf/,
		);
	});
});

describe('documentLabel', () => {
	it('mentions the PDF format for PDF files', () => {
		expect(documentLabel('affiche.PDF')).toBe("Voir l'affiche au format PDF");
	});

	it('uses a neutral label for images', () => {
		expect(documentLabel('affiche.jpg')).toBe("Voir l'affiche");
	});
});
