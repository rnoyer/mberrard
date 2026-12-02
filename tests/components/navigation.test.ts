import { describe, expect, it } from 'vitest';
import SideMenu from '../../src/components/SideMenu.astro';
import SiteFooter from '../../src/components/SiteFooter.astro';
import { render } from './render';

describe('SideMenu', () => {
	it('links to every page with the legacy .html URLs', async () => {
		const doc = await render(SideMenu);
		const links = [...doc.querySelectorAll('a')].map((a) => [a.textContent?.trim(), a.getAttribute('href')]);
		expect(links).toEqual([
			['Accueil', '/'],
			['Expositions', '/expositions.html'],
			['Articles', '/articles.html'],
			["Catalogue de l'artiste", '/recueil.html'],
			['Nous joindre', '/nous_joindre.html'],
			['Galerie des Huiles', '/galerie_des_huiles.html'],
			['Galerie des Gouaches', '/galerie_des_gouaches.html'],
			['Galerie des Livres', '/galerie_des_livres.html'],
		]);
	});

	it('marks the current page', async () => {
		const doc = await render(SideMenu, {}, { url: 'http://localhost/articles.html' });
		expect(doc.querySelector('[aria-current="page"]')?.textContent?.trim()).toBe('Articles');
	});
});

describe('SiteFooter', () => {
	it('shows the copyright with the current year', async () => {
		const doc = await render(SiteFooter);
		expect(doc.querySelector('.footer-copyright')?.textContent).toContain(`Copyright © ${new Date().getFullYear()}`);
	});

	it('repeats the main and gallery links', async () => {
		const doc = await render(SiteFooter);
		const hrefs = [...doc.querySelectorAll('.footer-links a')].map((a) => a.getAttribute('href'));
		expect(hrefs).toContain('/recueil.html');
		expect(hrefs).toContain('/galerie_des_livres.html');
	});
});
