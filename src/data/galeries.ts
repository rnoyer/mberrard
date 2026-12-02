import type { ImageMetadata } from 'astro';

/**
 * Gallery works. To add one: drop the full-size image into
 * `src/assets/galeries/<dossier>/` and add an entry below.
 * Thumbnails are generated at build time.
 */
export interface Oeuvre {
	/** File name inside `src/assets/galeries/<dossier>/`. */
	image: string;
	/** Optional different picture for the thumbnail (same folder). */
	miniature?: string;
	/** Short text used as alt text and as the lightbox title. */
	alt: string;
	/** Lines shown in bold under the thumbnail (title, composer…). */
	titre: string[];
	/** Plain line shown under the title, e.g. "Dim : 92 x 65". */
	details?: string;
	/** Bold line shown after the details (used for book availability). */
	statut?: string;
	/** Extra lines shown under the enlarged image. */
	legende?: string[];
}

export interface Galerie {
	titre: string;
	dossier: string;
	columns: number;
	/** Thumbnail height in CSS pixels; `carre` crops it to a square. */
	vignette: { height: number; carre: boolean };
	oeuvres: Oeuvre[];
}

const images = import.meta.glob<ImageMetadata>('/src/assets/galeries/**/*.{jpg,jpeg,png,webp,gif}', {
	import: 'default',
	eager: true,
});

export function resolveGalleryImage(dossier: string, file: string): ImageMetadata {
	const path = `/src/assets/galeries/${dossier}/${file}`;
	const image = images[path];
	if (!image) throw new Error(`Image introuvable : ${path.slice(1)}`);
	return image;
}

const huile = (image: string, alt: string, titre: string[], dim: string): Oeuvre => ({
	image,
	alt,
	titre,
	details: `Dim : ${dim}`,
	legende: ['Huile sur toile'],
});

const gouache = (image: string, alt: string, titre: string[], legende: string[], dim?: string): Oeuvre => ({
	image,
	alt,
	titre,
	details: dim ? `Dim : ${dim}` : undefined,
	legende,
});

const MIXTE_1980 = 'Technique mixte sur papier (50x65) 1980';

export const GALERIES = {
	huiles: {
		titre: 'Galerie des Huiles',
		dossier: 'huiles',
		columns: 3,
		vignette: { height: 90, carre: true },
		oeuvres: [
			huile('carnaval-romain-berlioz.jpg', 'Le Carnaval Romain', ['"Le Carnaval Romain"', 'de Hector Berlioz'], '92 x 65'),
			huile('cri-oiseau-olivier-messiaen.jpg', "Le Cri de l'oiseau", ['"Le Cri de l\'oiseau"', 'de Olivier Messiaen'], '61 x 50'),
			huile('symphonie-fantastique-berlioz.jpg', 'La Symphonie fantastique', ['"La Symphonie fantastique"', 'de Hector Berlioz'], '73 x 100'),
			huile('troyens-a-cartage-berlioz.jpg', 'Les Troyens à Carthage', ['"Les Troyens à Carthage"', 'de Berlioz'], '80 x 80'),
			huile('un-chant-levres-closes.jpg', 'Un chant lèvres-closes', ['"Un chant lèvres-closes"'], '60 x 50'),
			huile('mireille-berrard.jpg', "L'Envol", ['"L\'Envol"'], '130 x 88'),
			huile('ecume-de-ma-colere.jpg', "L'écume de ma colère", ['"L\'écume de ma colère"'], '92 x 65'),
			huile('le-jardin-feerique-de-ravel.jpg', 'Le jardin féérique de Ravel', ['"Le jardin féérique"', 'de Ravel'], '100 x 81'),
			huile('la-mort-dorphee.jpg', "La mort d'Orphée", ['"La mort d\'Orphée"', 'de Hector Berlioz'], '96 x 81'),
			huile('je-suis-gorgee-de-souffles.jpg', 'Je suis gorgée de souffles', ['"Je suis gorgée de souffles"', 'de Albert Camus'], '92 x 65'),
			huile('hommage-a-alan-berg.jpg', 'Hommage à Alan Berg', ['"Hommage à Alan Berg"'], '60 x 81'),
			huile('harold-en-italie.jpg', 'Harold en Italie', ['"Harold en Italie"', 'de Hector Berlioz'], '46 x 38'),
			huile('bal-chez-les-capulets.jpg', 'Bal chez les Capulets', ['"Bal chez les capulets - Roméo et Juliette"', 'de Hector Berlioz'], '81 x 65'),
			huile('6e-symphonie-de-tchaikovsky.jpg', '6e symphonie de Tchaïkovsky', ['"6e symphonie"', 'de Tchaïkovsky'], '73 x 54'),
			huile('ile-joyeuse-debussy.jpg', "L'île Joyeuse", ['"L\'ile Joyeuse"', 'de Debussy'], '61 x 50'),
		],
	},
	gouaches: {
		titre: 'Galerie des Gouaches',
		dossier: 'gouaches',
		columns: 4,
		vignette: { height: 90, carre: true },
		oeuvres: [
			gouache('capriccio-italien-de-tchaikovsky-1993-65x50-tm.jpg', 'Capriccio Italien de Tchaïkovsky', ['"Capriccio Italien"', 'de Tchaïkovsky'], ['(65x50) 1993'], '65 x 50'),
			gouache('habanera-de-e-chabrier-1994-65x45-tm.jpg', 'Habanera de E. Chabrier', ['"Habanera"', 'de E. Chabrier'], ['(65x45) 1994'], '65 x 45'),
			gouache('la-bataille-de-napoleon-de-kodaly-1995-65x50-tm-berrard-mireille.jpg', 'La Bataille de Napoléon de Kodaly', ['"La Bataille"', 'de Napoléon de Kodaly'], ['(65x50) 1995'], '65 x 50'),
			gouache('la-flute-enchantee-de-mozart-1991-76x57-tm.jpg', 'La flûte enchantée de Mozart', ['"La flûte enchantée"', 'de Mozart'], ['(76x57) 1991'], '76 x 57'),
			gouache('quatuor-no4-de-bartok-1995-65x50-berrard-mireille.jpg', 'Quatuor no4 de Bartok', ['"Quatuor no4"', 'de Bartok'], ['(65x50) 1995'], '65 x 50'),
			gouache('romeo-et-juliette-le-convoi-de-berlioz-1988-76x56-tm.jpg', 'Roméo et Juliette le Convoi de Berlioz', ['"Roméo et Juliette le Convoi"', 'de Berlioz'], ['(76x56) 1988'], '76 x 56'),
			gouache('un-americain-a-paris-de-gerswhin-1980-65x50-tm.jpg', 'Un Américain à Paris de Gershwin', ['"Un Américain à Paris"', 'de Gerswhin'], ['(65x50) 1980'], '65 x 50'),
			gouache('sept-hai-kai-de-messiaen.jpg', 'Sept Haï Kaï de Messiaen', ['"Setp Haï Kaï"', 'de Messiaen'], ['(65x50) 1979'], '65 x 50'),
			gouache('2eme-ballade-de-chopin.jpg', '2ème ballade de Chopin', ['"2ème ballade"', 'de Chopin'], [MIXTE_1980], '65 x 50'),
			gouache('2eme-sherzo-sib-min-de-chopin.jpg', '2ème Scherzo, si bémol mineur, de Chopin', ['"2ème Sherzo, sib min."', 'de Chopin'], [MIXTE_1980], '65 x 50'),
			gouache('la-chaconne-de-j-s-bach.jpg', 'La Chaconne de J.S Bach', ['"La Chaconne"', 'de J.S Bach'], [MIXTE_1980], '65 x 50'),
			gouache('sonate-opus-58-de-chopin.jpg', 'Sonate opus 58 de Chopin', ['"Sonate opus 58"', 'de Chopin', 'Dim : 65 x 50'], [MIXTE_1980]),
			gouache('le-bolero-de-ravel.jpg', 'Le Boléro de Ravel', ['"Le Boléro"', 'de Ravel', 'Dim : 65 x 50'], [MIXTE_1980]),
			gouache('passion-selon-st-jean-de-j-s-bach.jpg', 'Passion selon St Jean de J.S Bach', ['"Passion selon St Jean"', 'de J.S Bach'], [MIXTE_1980]),
			gouache('prologo-pagliacci-de-leoncavallo.jpg', 'Prologo, Pagliacci de Léoncavallo', ['"Prologo, Pagliacci"', 'de Léoncavallo', 'Dim : 65 x 50'], [MIXTE_1980]),
			gouache('rapsodie-espagnole-de-ravel.jpg', 'Rapsodie espagnole de Ravel', ['"Rapsodie espagnol"', 'de Ravel', 'Dim : 65 x 50'], [MIXTE_1980]),
			gouache(
				'ouverture-flute-enchantee-de-mozart.jpg',
				'Ouverture de la Flûte Enchantée',
				['"Ouverture de la Flûte Enchantée"', 'de Mozart'],
				[
					'Technique mixte sur papier (50x65) 1991',
					'Majesty, brilliance. Apside of baroque chapel. A Mozartian atmosphere, magical and esoteric (initiation key in E Falt Major). Freemason Symbolism of the number 3 - the first 3 chords announce a melodic development resuming the 1st act: 3 columns supporting an architrave of golden signs. Then follow 3 groups of 3 chords (9 "colonettes") announcing the outcome of the 2nd act; a blue dome crows the triumph of light over darkness.',
				],
				'65 x 50',
			),
			gouache(
				'dialogue-du-vent-et-de-la-mer-de-debussy.jpg',
				'Dialogue du Vent et de la Mer',
				['"Dialogue du Vent et de la Mer"', 'de Debussy'],
				[
					'Technique mixte sur papier (50x65) 1979',
					'3rd part of "La Mer" by the well-known composer; a metaphor of echoing opposition between the elements.',
				],
				'65 x 50',
			),
			gouache(
				'danses-roumaines-de-bartok.jpg',
				'Danses Roumaines',
				['"Danses Roumaines"', 'de Bela Bartök'],
				[
					MIXTE_1980,
					'Two rows - the red one being the ladie; their feet hammering out the rhythm. - the black one being the men; a rhythmical balancing of the body. The red ocre - the earth.',
				],
				'65 x 50',
			),
			gouache('prelude-opus-28-no24-de-chopin.jpg', 'Prélude Opus 28 No24 Ré Mineur', ['"Prélude Opus 28 No24"', 'de Chopin'], ['Technique mixte sur papier (56x76) 1999'], '65 x 50'),
		],
	},
	livres: {
		titre: 'Galerie des Livres',
		dossier: 'livres',
		columns: 2,
		vignette: { height: 144, carre: false },
		oeuvres: [
			{
				image: 'le-cimetiere-marin-paul-valery.jpg',
				miniature: 'le-cimetiere-marin-paul-valery-miniature.jpg',
				alt: 'Le Cimetière Marin',
				titre: ['"Le Cimetière Marin"'],
				details: 'de Paul Valéry',
				statut: 'Rupture de stock',
				legende: [
					'Le Cimetière Marin by Paul VALERY, Editions Vialetay. Paris 1965.',
					'50 copies, format quarto Jesus (24x38) of 100 pages embellished with 12 original hand-painted gouches on Arches woven paper by Mireille Berrard. The lay-out is by Henri JONQUIERES and the printer DARAGNES. The 1st copy, bound by Jacques MENIDREY (this edition) is unavailable.',
				],
			},
			{
				image: 'l-etranger-albert-camus.jpg',
				alt: "L'Etranger",
				titre: ['"L\'Etranger"'],
				details: 'de Albert Camus',
				statut: 'Disponible',
				legende: [
					'L\'Etranger by Albert CAMUS, Editions "Les Heures Claires". Paris 1976.',
					'350 copies, format 25x33 of 200 pages embellished with 16 original lithographies, including three double pages by Mireille Berrard - from the Grayholith work-room and printed on Rives woven paper by JACQUET (4 copies available).',
				],
			},
			{
				image: 'poemes-d-avant-le-silence-yves-robin.jpg',
				alt: "Poèmes d'Avant Le Silence",
				titre: ['"Poèmes d\'Avant Le Silence"'],
				details: 'de Yves Robin',
				statut: 'Disponible',
				legende: [
					'Poèmes d\'Avant Le Silence by Yves ROBIN, Editions "Le Grimoire". Paris 1988.',
					'200 copies, format 25x33 embellished with 12 original lithographies printed on Arches woven paper by Michel CASSE, Paris (8 copies available).',
				],
			},
			{
				image: 'severine-et-le-petit-parapluie-rouge.jpg',
				alt: 'Séverine et le petit parapluie rouge',
				titre: ['"Séverine et le petit parapluie rouge"'],
				details: 'de Monique-Reine Avry',
				statut: 'Disponible',
				legende: ['Contes pour enfant, Les Éditions "Librairie Bleue". Troyes 1988.', '500 ouvrages, format 26x21 cm.'],
			},
		],
	},
} satisfies Record<string, Galerie>;
