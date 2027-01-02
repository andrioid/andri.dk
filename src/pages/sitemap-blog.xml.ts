import type { APIRoute } from "astro";
import { getPosts } from "~/lib/cms";
import { getProjectPages } from "~/lib/cms/projects";

/** Enumerate on-demand content routes that the build-time sitemap cannot discover. */
export const GET: APIRoute = async ({ site }) => {
	const posts = (await getPosts()).filter((post) => !post.data.draft);
	const projects = await getProjectPages();
	const paths = [
		...posts.map((post) => `/blog/${post.id}/`),
		...projects.map(({ path }) => path),
	];
	const urls = paths.map((path) => {
		const url = new URL(path, site).href;
		const escapedUrl = url.replaceAll("&", "&amp;").replaceAll("<", "&lt;");
		return `<url><loc>${escapedUrl}</loc></url>`;
	});

	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join("")}</urlset>`,
		{ headers: { "Content-Type": "application/xml; charset=utf-8" } },
	);
};
