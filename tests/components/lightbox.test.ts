import { describe, expect, it } from 'vitest';
import Lightbox from '../../src/components/Lightbox.astro';
import { render } from './render';

describe('Lightbox', () => {
	it('renders an accessible native dialog, closed by default', async () => {
		const doc = await render(Lightbox);
		const dialog = doc.querySelector('dialog.lightbox');
		expect(dialog).not.toBeNull();
		expect(dialog?.hasAttribute('open')).toBe(false);
		expect(dialog?.getAttribute('aria-label')).toBe('Image agrandie');
	});

	it('offers close, previous and next controls with French labels', async () => {
		const doc = await render(Lightbox);
		const labels = [...doc.querySelectorAll('dialog button')].map((b) => b.getAttribute('aria-label'));
		expect(labels).toEqual(['Fermer', 'Image précédente', 'Image suivante']);
	});
});
