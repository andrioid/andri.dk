import type { CollectionEntry } from "astro:content";
import { fromJsx } from "takumi-js/helpers/jsx";
import { Renderer } from "takumi-js/node";
import { codesnippetToImageContainer } from "./code-snippet-to-container";
import { OgPostCard } from "./og";
import { highlighter, loadLang } from "./takumi";

export async function codesnippetResponse({
	code,
	post,
	lang,
	renderer = new Renderer(),
}: {
	code: string;
	post: CollectionEntry<"blog">;
	lang: string;
	theme?: string;
	renderer: Renderer;
}): Promise<Response> {
	const { node: root } = await fromJsx(OgPostCard({ post, compact: true }));
	if (root.type !== "container" || !root.children)
		throw new Error("Expected OG card container");
	const preview = codesnippetToImageContainer({
		code,
		compact: true,
		lang: (await loadLang(lang)) as any, // this comes from markdown
		highlighter,
	});
	root.children.push(preview);
	const buffer = await renderer.render(root, {
		format: "webp",
		width: 1200,
		height: 630,
		drawDebugBorder: false,
	});
	if (!buffer) throw new Error("Unable to create shiki-image");
	return new Response(buffer as unknown as any, {
		headers: {
			"Cache-Control": "public, max-age=3600",
			"Content-Type": "image/webp",
		},
	});
}
