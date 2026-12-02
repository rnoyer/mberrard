import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORIES } from './lib/expositions';

const year = z.number().int().min(1900).max(2100);

/**
 * One file per year and category, e.g. `src/content/expositions/posthumes/2026.md`.
 * The body is a Markdown list: one line per exhibition.
 */
const expositions = defineCollection({
	loader: glob({ base: './src/content/expositions', pattern: '**/*.md' }),
	schema: z.object({
		categorie: z.enum(CATEGORIES),
		// A single year, or several years sharing the same row (e.g. [1986, 1987]).
		annee: z.union([year, z.array(year).min(1)]),
	}),
});

/**
 * One file per article, e.g. `src/content/articles/2017-salon-addac.md`.
 * `document` is a file name from `src/assets/pdf/`.
 */
const articles = defineCollection({
	loader: glob({ base: './src/content/articles', pattern: '**/*.md' }),
	schema: z.object({
		title: z.string(),
		subtitle: z.string().optional(),
		date: z.coerce.date(),
		document: z.string().optional(),
	}),
});

export const collections = { expositions, articles };
