/** Folder holding the posters and press documents linked from articles. */
export const DOCUMENTS_DIR = '/src/assets/pdf/';

const builtDocuments = import.meta.glob<string>('/src/assets/pdf/*', {
	query: '?url',
	import: 'default',
	eager: true,
});

/**
 * Returns the public URL of a document stored in `src/assets/pdf/`.
 * Throws (and so fails the build) when an article points to a file that does not exist.
 */
export function resolveDocument(fileName: string, files: Record<string, string> = builtDocuments): string {
	const url = files[`${DOCUMENTS_DIR}${fileName}`];
	if (!url) {
		const available = Object.keys(files)
			.map((path) => path.slice(DOCUMENTS_DIR.length))
			.join(', ');
		throw new Error(`Document "${fileName}" introuvable dans src/assets/pdf. Fichiers disponibles : ${available}`);
	}
	return url;
}

export function documentLabel(fileName: string): string {
	return /\.pdf$/i.test(fileName) ? "Voir l'affiche au format PDF" : "Voir l'affiche";
}
