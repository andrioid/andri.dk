import assert from "node:assert/strict";
import test from "node:test";

import { createMarkdownProcessor } from "@astrojs/markdown-remark";

import { blogEmbeds } from "../src/lib/remark-blog-embeds";

async function render(
	markdown: string,
	path = "src/content/blog/2026/example.md",
) {
	const processor = await createMarkdownProcessor({
		remarkPlugins: [blogEmbeds],
	});
	const result = await processor.render(markdown, {
		fileURL: new URL(path, "file:///project/"),
	});
	return result.code;
}

test("blog embeds preserve order, separate alt text from captions and escape metadata", async () => {
	const html = await render(
		'Intro\n\n![Map](/map.png "Route <1>")\n\n```ts title="trip.ts"\nconst a = 1;\n```',
	);
	assert.match(
		html,
		/Intro[\s\S]*<figure><img [^>]*alt="Map"[^>]*><figcaption>Route (?:&#x3C;|&lt;)1/,
	);
	assert.match(html, /<figure data-filename="trip.ts">\s*<pre/);
	assert.doesNotMatch(html, /<1>/);
});

test("inline, linked and nested images and code stay in context", async () => {
	const html = await render(
		"See ![Map](/map.png) here.\n\n[![Map](/map.png)](/full)\n\n> ![Map](/map.png)\n\n- nested\n  ```ts\n  ok()\n  ```",
	);
	assert.doesNotMatch(html, /<figure/);
	assert.match(html, /<pre/);
});

test("other Markdown pages retain image titles", async () => {
	const html = await render(
		'![Map](/map.png "Route")',
		"src/pages/now/index.md",
	);
	assert.match(html, /title="Route"/);
	assert.doesNotMatch(html, /<figure/);
});

test("project stories support the same caption and code metadata as posts", async () => {
	const html = await render(
		'![Map](/map.png "Route")\n\n```ts title="trip.ts"\nconst a = 1;\n```',
		"src/content/project/example/index.md",
	);
	assert.match(html, /<figcaption>Route<\/figcaption>/);
	assert.match(html, /<figure data-filename="trip.ts">/);
});
