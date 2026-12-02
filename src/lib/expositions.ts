export const CATEGORIES = ['posthume', 'personnelle'] as const;
export type Categorie = (typeof CATEGORIES)[number];

interface ExpositionLike {
	id: string;
	data: { categorie: Categorie; annee: number | number[] };
}

/** An exhibition row may span several years (e.g. 1986 and 1987). */
export function toYears(annee: number | number[]): number[] {
	return (Array.isArray(annee) ? [...annee] : [annee]).sort((a, b) => a - b);
}

/** One label per year: the table stacks them on separate lines. */
export function formatYears(annee: number | number[]): string[] {
	return toYears(annee).map(String);
}

/** Entries of one category, most recent first (ordered by their first year). */
export function selectExpositions<T extends ExpositionLike>(entries: readonly T[], categorie: Categorie): T[] {
	return entries
		.filter((entry) => entry.data.categorie === categorie)
		.sort((a, b) => toYears(b.data.annee)[0] - toYears(a.data.annee)[0] || a.id.localeCompare(b.id));
}

/** Turns a rendered collection entry into a row of the exhibitions table. */
export function toRow(entry: ExpositionLike & { rendered?: { html: string } }) {
	const html = entry.rendered?.html.trim();
	if (!html) throw new Error(`L'exposition "${entry.id}" n'a aucune ligne : ajoutez une liste "- lieu" sous le frontmatter.`);
	return { id: entry.id, years: formatYears(entry.data.annee), html };
}
