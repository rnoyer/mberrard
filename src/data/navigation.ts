export interface NavLink {
	href: string;
	label: string;
	/** Shorter label used in the footer. */
	short?: string;
}

export const MAIN_LINKS: NavLink[] = [
	{ href: '/', label: 'Accueil' },
	{ href: '/expositions.html', label: 'Expositions' },
	{ href: '/articles.html', label: 'Articles' },
	{ href: '/recueil.html', label: "Catalogue de l'artiste", short: 'Recueil' },
	{ href: '/nous_joindre.html', label: 'Nous joindre' },
];

export const GALLERY_LINKS: NavLink[] = [
	{ href: '/galerie_des_huiles.html', label: 'Galerie des Huiles', short: 'Huiles' },
	{ href: '/galerie_des_gouaches.html', label: 'Galerie des Gouaches', short: 'Gouaches' },
	{ href: '/galerie_des_livres.html', label: 'Galerie des Livres', short: 'Livres' },
];

/** `/articles.html`, `/articles` and `/articles/` all identify the same page. */
export function normalizePath(path: string): string {
	const clean = path.replace(/\/$/, '').replace(/\.html$/, '').replace(/\/index$/, '');
	return clean === '' ? '/' : clean;
}

export function isCurrent(href: string, pathname: string): boolean {
	return normalizePath(href) === normalizePath(pathname);
}
