import { describe, expect, it } from 'vitest';
import { GALERIES, resolveGalleryImage } from '../../src/data/galeries';

describe('galeries', () => {
	it('mirrors every work of the original galleries', () => {
		expect(GALERIES.huiles.oeuvres).toHaveLength(15);
		expect(GALERIES.gouaches.oeuvres).toHaveLength(20);
		expect(GALERIES.livres.oeuvres).toHaveLength(4);
	});

	it('keeps the original column counts', () => {
		expect([GALERIES.huiles.columns, GALERIES.gouaches.columns, GALERIES.livres.columns]).toEqual([3, 4, 2]);
	});

	it.each(Object.values(GALERIES).flatMap((g) => g.oeuvres.map((o) => [g.dossier, o.image] as const)))(
		'%s/%s exists in src/assets/galeries',
		(dossier, image) => {
			expect(resolveGalleryImage(dossier, image).src).toBeTruthy();
		},
	);

	it('fails loudly on a missing image', () => {
		expect(() => resolveGalleryImage('huiles', 'absent.jpg')).toThrow(/src\/assets\/galeries\/huiles\/absent\.jpg/);
	});
});
