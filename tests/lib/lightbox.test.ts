import { describe, expect, it } from 'vitest';
import { isOutside, isPlainClick, wrapIndex } from '../../src/lib/lightbox';

describe('wrapIndex', () => {
	it('wraps past the end and before the start', () => {
		expect(wrapIndex(3, 3)).toBe(0);
		expect(wrapIndex(-1, 3)).toBe(2);
		expect(wrapIndex(1, 3)).toBe(1);
	});
});

describe('isPlainClick', () => {
	const click = { button: 0, metaKey: false, ctrlKey: false, shiftKey: false, altKey: false, defaultPrevented: false };

	it('accepts a plain left click', () => {
		expect(isPlainClick(click)).toBe(true);
	});

	it.each(['metaKey', 'ctrlKey', 'shiftKey', 'altKey', 'defaultPrevented'] as const)(
		'lets the browser handle clicks with %s (e.g. open in a new tab)',
		(key) => {
			expect(isPlainClick({ ...click, [key]: true })).toBe(false);
		},
	);

	it('ignores the middle button', () => {
		expect(isPlainClick({ ...click, button: 1 })).toBe(false);
	});
});

describe('isOutside', () => {
	const box = { left: 100, right: 300, top: 50, bottom: 250 };

	it('is false inside the dialog, padding included', () => {
		expect(isOutside({ clientX: 101, clientY: 51 }, box)).toBe(false);
	});

	it('is true on the backdrop', () => {
		expect(isOutside({ clientX: 99, clientY: 100 }, box)).toBe(true);
		expect(isOutside({ clientX: 200, clientY: 260 }, box)).toBe(true);
	});
});
