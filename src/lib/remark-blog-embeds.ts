import type { Image, Paragraph, Root } from "mdast";
import type { VFile } from "vfile";

/** Group standalone embeds before Astro highlights code and processes images.
 * Leave inline images, lists and quotes in their original reading context.
 */
export function blogEmbeds() {
	return (tree: Root, file: VFile) => {
		if (
			!/src\/(?:content\/(blog|project)|pages\/now)\//.test(
				file.path?.replaceAll("\\", "/") ?? "",
			)
		)
			return;
		for (const [index, node] of tree.children.entries()) {
			if (node.type === "code") {
				const filename = node.meta?.match(
					/(?:^|\s)title="([^"]+)"/,
				)?.[1];
				tree.children[index] = {
					type: "blockquote",
					data: {
						hName: "figure",
						hProperties: { "data-filename": filename },
					},
					children: [node],
				};
			}
			if (node.type !== "paragraph") continue;
			// A blank line already starts a new paragraph. Require one image per line
			// so inline images, prose and linked images retain their usual rendering.
			const images = node.children.filter(
				(child) => child.type === "image",
			);
			if (
				!images.length ||
				images.length * 2 - 1 !== node.children.length
			)
				continue;
			const consecutive = node.children.every((child, i) =>
				i % 2 === 0
					? child.type === "image"
					: child.type === "break" ||
						(child.type === "text" &&
							child.value.trim() === "" &&
							child.value.includes("\n")),
			);
			if (!consecutive) continue;
			tree.children[index] =
				images.length === 1
					? figure(images[0])
					: {
							type: "blockquote",
							data: {
								hName: "div",
								hProperties: { className: ["gallery"] },
							},
							children: images.map(figure),
						};
		}
	};
}

function figure(image: Image): Paragraph {
	const caption = image.title;
	image.title = null;
	const node: Paragraph = {
		type: "paragraph",
		data: { hName: "figure" },
		children: [image],
	};
	if (caption)
		node.children.push({
			type: "emphasis",
			data: { hName: "figcaption" },
			children: [{ type: "text", value: caption }],
		});
	return node;
}
