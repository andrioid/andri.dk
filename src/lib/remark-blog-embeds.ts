import type { Root } from "mdast";
import type { VFile } from "vfile";

/** Group standalone embeds before Astro highlights code and processes images.
 * Leave inline images, lists and quotes in their original reading context.
 */
export function blogEmbeds() {
	return (tree: Root, file: VFile) => {
		if (
			!/src\/content\/(blog|project)\//.test(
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
			if (node.type !== "paragraph" || node.children.length !== 1)
				continue;
			const image = node.children[0];
			if (image.type !== "image") continue;
			const caption = image.title;
			image.title = null;
			node.data = { ...node.data, hName: "figure" };
			if (caption) {
				node.children.push({
					type: "emphasis",
					data: { hName: "figcaption" },
					children: [{ type: "text", value: caption }],
				});
			}
		}
	};
}
