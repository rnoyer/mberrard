import { describe, expect, it } from 'vitest';
import GalleryGrid from '../../src/components/GalleryGrid.astro';
import { GALERIES } from '../../src/data/galeries';
import { render, text } from './render';

describe('GalleryGrid', () => {
	it('renders one figure per work, laid out in the gallery columns', async () => {
		const doc = await render(GalleryGrid, { galerie: GALERIES.huiles });
		const grid = doc.querySelector('.gallery');
		expect(grid?.getAttribute('style')).toContain('--columns: 3');
		expect(doc.querySelectorAll('figure')).toHaveLength(15);
	});

	it('links each thumbnail to the enlarged image with its caption', async () => {
		const doc = await render(GalleryGrid, { galerie: GALERIES.huiles });
		const link = doc.querySelector('figure a');
		expect(link?.getAttribute('href')).toMatch(/carnaval-romain-berlioz.*\.(jpg|webp)/);
		expect(link?.getAttribute('data-lightbox')).toBe('');
		expect(link?.getAttribute('data-caption')).toBe('Le Carnaval Romain\nHuile sur toile');
		expect(link?.querySelector('img')?.getAttribute('alt')).toBe('Le Carnaval Romain');
	});

	it('shows the title, dimensions and status under the thumbnail', async () => {
		const doc = await render(GalleryGrid, { galerie: GALERIES.livres });
		const caption = text(doc.querySelector('figcaption'));
		expect(caption).toBe('"Le Cimetière Marin" de Paul Valéry Rupture de stock');
	});
});

describe('GalleryGrid miniature', () => {
	it('can show a different picture as thumbnail than the enlarged image', async () => {
		const doc = await render(GalleryGrid, { galerie: GALERIES.livres });
		const link = doc.querySelector('figure a');
		expect(link?.getAttribute('href')).toMatch(/le-cimetiere-marin-paul-valery\./);
		expect(link?.querySelector('img')?.getAttribute('src')).toMatch(/le-cimetiere-marin-paul-valery-miniature/);
	});
});
