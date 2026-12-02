import { describe, expect, it } from 'vitest';
import { isCurrent, normalizePath } from '../../src/data/navigation';

describe('normalizePath', () => {
	it.each([
		['/', '/'],
		['/index.html', '/'],
		['/articles.html', '/articles'],
		['/articles', '/articles'],
		['/articles/', '/articles'],
	])('%s → %s', (input, expected) => {
		expect(normalizePath(input)).toBe(expected);
	});
});

describe('isCurrent', () => {
	it('matches a page whatever the URL style', () => {
		expect(isCurrent('/articles.html', '/articles')).toBe(true);
		expect(isCurrent('/', '/index.html')).toBe(true);
		expect(isCurrent('/articles.html', '/expositions.html')).toBe(false);
	});
});
