/**
 * Маскот закреплён в левом нижнем углу. Когда под него попадает текст,
 * ссылка или карточка, он прячется за нижний край экрана и возвращается,
 * как только место снова свободно.
 */
const BOXES = 'a, button, summary, img, svg, .card, .cta-card, .code-snippet, .mockup-container';
/** Зазор между маскотом и ближайшим контентом. */
const GAP = 8;
/** Блоки .reveal при появлении поднимаются на 24px, снизу нужен запас. */
const GAP_BELOW = GAP + 24;
/** Пауза перед возвращением, чтобы маскот не мелькал во время прокрутки. */
const RETURN_DELAY = 250;

function overlaps(a: DOMRect, b: DOMRect): boolean {
	return (
		b.width > 0 &&
		b.height > 0 &&
		a.left - GAP < b.right &&
		a.right + GAP > b.left &&
		a.top - GAP < b.bottom &&
		a.bottom + GAP_BELOW > b.top
	);
}

function init(slot: HTMLElement): void {
	const roots = document.querySelectorAll('main, .site-footer');
	const boxes: Element[] = [];
	const texts: Text[] = [];

	for (const root of roots) {
		for (const element of root.querySelectorAll(BOXES)) {
			if (!slot.contains(element)) boxes.push(element);
		}
		const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
		while (walker.nextNode()) {
			const text = walker.currentNode as Text;
			const parent = text.parentElement;
			if (!text.data.trim() || !parent || slot.contains(parent)) continue;
			if (parent.closest('script, style, .sr-only')) continue;
			texts.push(text);
		}
	}

	const range = document.createRange();

	const isBlocked = (): boolean => {
		const area = slot.getBoundingClientRect();
		// На узких экранах маскот скрыт стилями.
		if (area.width === 0) return true;
		if (boxes.some((element) => overlaps(area, element.getBoundingClientRect()))) return true;
		return texts.some((text) => {
			// Сначала дешёвая проверка блока, затем точная по строкам:
			// блок бывает шире самого текста.
			if (!overlaps(area, text.parentElement!.getBoundingClientRect())) return false;
			range.selectNodeContents(text);
			return Array.from(range.getClientRects()).some((line) => overlaps(area, line));
		});
	};

	let frame = 0;
	let returning = 0;

	const check = () => {
		frame = 0;
		window.clearTimeout(returning);
		if (isBlocked()) {
			slot.removeAttribute('data-clear');
			return;
		}
		if (slot.hasAttribute('data-clear')) return;
		returning = window.setTimeout(() => {
			if (!isBlocked()) slot.setAttribute('data-clear', '');
		}, RETURN_DELAY);
	};

	const schedule = () => {
		frame ||= requestAnimationFrame(check);
	};

	window.addEventListener('scroll', schedule, { passive: true });
	window.addEventListener('resize', schedule);
	// Раскрытие FAQ и загрузка шрифтов двигают контент без прокрутки.
	new ResizeObserver(schedule).observe(document.body);
	// Блоки .reveal доезжают до места уже после прокрутки.
	document.addEventListener('transitionend', (event) => {
		if (event.target instanceof Node && !slot.contains(event.target)) schedule();
	});
	schedule();
}

const slot = document.getElementById('heroMascot');
if (slot) init(slot);
