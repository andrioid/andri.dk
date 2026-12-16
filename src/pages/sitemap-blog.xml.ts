import type { APIRoute } from "astro";
import { getPosts } from "~/lib/cms";

/** Enumerate on-demand blog routes that the build-time sitemap cannot discover. */
export const GET: APIRoute = async ({ site }) => {
	const posts = (await getPosts()).filter((post) => !post.data.draft);
	const urls = posts.map((post) => {
		const url = new URL(`/blog/${post.id}/`, site).href;
		const escapedUrl = url.replaceAll("&", "&amp;").replaceAll("<", "&lt;");
		return `<url><loc>${escapedUrl}</loc></url>`;
	});

	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join("")}</urlset>`,
		{ headers: { "Content-Type": "application/xml; charset=utf-8" } },
	);
};
