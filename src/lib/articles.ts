import { documentLabel } from './documents';

interface ArticleLike {
	id: string;
	data: { date: Date };
}

/** Most recent first; ties are broken on id so the order never depends on file-system order. */
export function sortArticles<T extends ArticleLike>(articles: readonly T[]): T[] {
	return [...articles].sort((a, b) => b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id));
}

interface ArticleEntryLike {
	id: string;
	data: { title: string; subtitle?: string; date: Date; document?: string };
	rendered?: { html: string };
}

/** Props for <ArticleEntry>. An article must have some text, a poster, or both. */
export function toArticleView(entry: ArticleEntryLike, resolve: (fileName: string) => string) {
	const { title, subtitle, document } = entry.data;
	const html = entry.rendered?.html.trim() ?? '';
	if (!html && !document) {
		throw new Error(`L'article "${entry.id}" n'a ni texte ni document : ajoutez un texte ou "document:" dans le frontmatter.`);
	}
	return {
		title,
		subtitle,
		html,
		document: document ? { url: resolve(document), label: documentLabel(document) } : undefined,
	};
}
