import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import type { AstroComponentFactory } from 'astro/runtime/server/index.js';
import { Window } from 'happy-dom';

const { DOMParser } = new Window();

export async function render(
	component: AstroComponentFactory,
	props: Record<string, unknown> = {},
	options: { slots?: Record<string, string>; url?: string } = {},
) {
	const container = await AstroContainer.create();
	const html = await container.renderToString(component, {
		props,
		slots: options.slots,
		request: new Request(options.url ?? 'http://localhost/'),
		partial: true,
	});
	return new DOMParser().parseFromString(html, 'text/html');
}

/** Visible text of an element, with <br> line breaks turned into spaces. */
export function text(el: { innerHTML: string } | null | undefined): string {
	return (el?.innerHTML ?? '')
		.replace(/<br\b[^>]*>/g, ' ')
		.replace(/<[^>]+>/g, '')
		.replace(/\s+/g, ' ')
		.trim();
}
