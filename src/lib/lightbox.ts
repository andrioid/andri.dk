/** Keep navigation local to the gallery that opened the native dialog. */
export function setupLightbox(content: HTMLElement, dialog: HTMLDialogElement) {
	const preview = dialog.querySelector("img")!;
	const controls = dialog.querySelector<HTMLElement>(".gallery-controls")!;
	const [previous, next] = controls.querySelectorAll("button");
	const status = controls.querySelector("span")!;
	let images: HTMLImageElement[] = [];
	let index = 0;

	function show(offset: number) {
		index = (index + offset + images.length) % images.length;
		const image = images[index];
		preview.src = image.currentSrc || image.src;
		preview.alt = image.alt;
		status.textContent = [image.alt, `${index + 1} / ${images.length}`]
			.filter(Boolean)
			.join(" — ");
	}

	previous.onclick = () => show(-1);
	next.onclick = () => show(1);
	dialog.onclick = (event) => {
		if (!controls.contains(event.target as Node)) dialog.close();
	};
	dialog.onkeydown = (event) => {
		if (images.length < 2 || event.altKey || event.metaKey || event.ctrlKey)
			return;
		if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
			event.preventDefault();
			show(event.key === "ArrowLeft" ? -1 : 1);
		}
	};

	let start: Touch | undefined;
	dialog.ontouchstart = (event) => {
		start = event.touches.length === 1 ? event.touches[0] : undefined;
	};
	dialog.ontouchend = (event) => {
		if (!start || images.length < 2) return;
		const end = event.changedTouches[0];
		const dx = end.clientX - start.clientX;
		const dy = end.clientY - start.clientY;
		start = undefined;
		if (Math.abs(dx) > Math.max(48, Math.abs(dy))) {
			event.preventDefault();
			show(dx < 0 ? 1 : -1);
		}
	};

	for (const group of content.querySelectorAll(
		":scope > figure, :scope > .gallery",
	)) {
		const items = Array.from(
			group.querySelectorAll<HTMLImageElement>(
				":scope > img, :scope > figure > img",
			),
		);
		items.forEach((image, position) => {
			const button = document.createElement("button");
			button.type = "button";
			button.setAttribute("aria-haspopup", "dialog");
			button.className = "mx-auto block max-w-full cursor-zoom-in";
			button.setAttribute(
				"aria-label",
				[
					content.dataset.zoom,
					image.alt || image.nextElementSibling?.textContent,
					items.length > 1 && `${position + 1} / ${items.length}`,
				]
					.filter(Boolean)
					.join(" — "),
			);
			image.replaceWith(button);
			button.append(image);
			button.onclick = () => {
				images = items;
				index = position;
				controls.hidden = items.length === 1;
				show(0);
				dialog.showModal();
			};
		});
	}
}
