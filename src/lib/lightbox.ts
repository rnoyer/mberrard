/** Index in a looping list: -1 → last, length → first. */
export function wrapIndex(index: number, length: number): number {
	return ((index % length) + length) % length;
}

interface ClickLike {
	button: number;
	metaKey: boolean;
	ctrlKey: boolean;
	shiftKey: boolean;
	altKey: boolean;
	defaultPrevented: boolean;
}

/** Only a plain left click opens the lightbox; modified clicks keep their browser meaning (new tab…). */
export function isPlainClick(event: ClickLike): boolean {
	return (
		event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && !event.defaultPrevented
	);
}

interface Box {
	left: number;
	right: number;
	top: number;
	bottom: number;
}

/** True when a click on the <dialog> element landed on its backdrop rather than on its padding. */
export function isOutside(point: { clientX: number; clientY: number }, box: Box): boolean {
	return point.clientX < box.left || point.clientX > box.right || point.clientY < box.top || point.clientY > box.bottom;
}
