import { unified } from "@astrojs/markdown-remark";
import mdx from "@astrojs/mdx";
import node from "@astrojs/node";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";
import { defineConfig } from "astro/config";
import remarkEmbedImages from "remark-embed-images";
import { blogEmbeds } from "./src/lib/remark-blog-embeds";
import { setLayout } from "./src/lib/remark-default-layout";

// Let Astro optimize local MDX page images instead of inlining the originals.
function embedCollectionImages() {
	const embed = remarkEmbedImages();
	return (tree, file) => {
		if (!file.path?.replaceAll("\\", "/").includes("src/pages/"))
			return embed(tree, file);
	};
}

export default defineConfig({
	site: "https://andri.dk/",
	integrations: [
		react(),
		mdx(),
		icon(),
		sitemap({ customSitemaps: ["https://andri.dk/sitemap-blog.xml"] }),
	],
	trailingSlash: "ignore",
	redirects: {
		"/using": { status: 301, destination: "/uses" },
	},
	markdown: {
		drafts: true,
		processor: unified({
			remarkPlugins: [embedCollectionImages, setLayout, blogEmbeds],
		}),
		shikiConfig: { theme: "github-dark" },
	},
	vite: {
		plugins: [tailwindcss()],
		ssr: {
			external: ["svgo", "@react-pdf/renderer", "@takumi-rs/core"],
			noExternal: ["path-to-regexp"],
		},
		optimizeDeps: {
			exclude: ["social-cards"], // https://github.com/evanw/esbuild/issues/1051#issuecomment-1006992549
		},
	},
	output: "server",
	adapter: node({ mode: "middleware" }),
});
