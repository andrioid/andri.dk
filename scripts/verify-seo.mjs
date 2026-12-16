import assert from "node:assert/strict";

// Run against a production build locally, or against the site after deployment.
const baseUrl = new URL(process.argv[2] ?? "http://127.0.0.1:3000");
const siteUrl = "https://andri.dk";
const request = (path, options = {}) =>
	fetch(new URL(path, baseUrl), {
		redirect: "manual",
		signal: AbortSignal.timeout(30_000),
		...options,
	});
const locations = (xml) =>
	[...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) =>
		match[1].replaceAll("&amp;", "&"),
	);

async function getXml(path) {
	const response = await request(path);
	assert.equal(response.status, 200, path);
	assert.match(response.headers.get("content-type") ?? "", /xml/, path);
	return response.text();
}

const index = locations(await getXml("/sitemap-index.xml"));
assert.ok(index.includes(`${siteUrl}/sitemap-blog.xml`));
const pages = new Set();
for (const sitemap of index) {
	assert.equal(new URL(sitemap).origin, siteUrl);
	for (const url of locations(await getXml(new URL(sitemap).pathname))) {
		assert.equal(new URL(url).origin, siteUrl);
		assert.equal(new URL(url).search, "");
		assert.ok(url.endsWith("/"), url);
		pages.add(url);
	}
}
assert.ok(pages.has(`${siteUrl}/about/`));
assert.ok(pages.has(`${siteUrl}/blog/2025/mise-en-place/`));

let articleCount = 0;
for (const url of pages) {
	const path = new URL(url).pathname;
	const response = await request(path);
	assert.equal(response.status, 200, path);
	assert.match(
		response.headers.get("content-type") ?? "",
		/text\/html/,
		path,
	);
	assert.doesNotMatch(
		response.headers.get("x-robots-tag") ?? "",
		/noindex/i,
		path,
	);
	const html = await response.text();
	assert.doesNotMatch(
		html,
		/<meta\b(?=[^>]*name="(?:robots|googlebot)")(?=[^>]*content="[^"]*noindex)[^>]*>/i,
		path,
	);
	const canonicals = [...html.matchAll(/<link\b[^>]*rel="canonical"[^>]*>/g)];
	assert.equal(canonicals.length, 1, path);
	assert.ok(canonicals[0][0].includes(`href="${url}"`), path);
	if (!path.startsWith("/blog/") || path === "/blog/") continue;
	const json = html.match(
		/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/,
	);
	assert.ok(json, `${path}: missing structured data`);
	const article = JSON.parse(json[1]);
	assert.equal(article["@context"], "https://schema.org");
	assert.equal(article["@type"], "BlogPosting");
	assert.equal(article.url, url);
	assert.equal(article.mainEntityOfPage, url);
	assert.ok(article.headline && article.description);
	assert.ok(Number.isFinite(Date.parse(article.datePublished)));
	assert.ok(html.includes(`datetime="${article.datePublished}"`));
	assert.ok(["en", "da", "is"].includes(article.inLanguage));
	assert.ok(html.includes(`<article lang="${article.inLanguage}"`));
	assert.equal(article.author["@type"], "Person");
	assert.equal(article.author.name, "Andri Óskarsson");
	assert.equal(article.author.url, `${siteUrl}/about/`);
	assert.equal(article.image, `${url.slice(0, -1)}.og`);
	assert.match(html, /href="\/about\/" rel="author"/);
	articleCount++;
}
assert.ok(articleCount > 0);

for (const method of ["GET", "HEAD"]) {
	const response = await request("/uses?ref=seo-check", { method });
	assert.equal(response.status, 301);
	assert.equal(response.headers.get("location"), "/uses/?ref=seo-check");
}
const trackingPage = await request("/uses/?ref=seo-check");
assert.ok(
	(await trackingPage.text()).includes(
		`rel="canonical" href="${siteUrl}/uses/"`,
	),
);
const draft = "/blog/2019/08/react-redux-go-webassembly";
assert.ok(!pages.has(`${siteUrl}${draft}/`));
for (const path of [
	"/missing-seo-check",
	...["", "/", ".og", ".og.webp"].map((suffix) => `${draft}${suffix}`),
]) {
	assert.equal((await request(path)).status, 404, path);
}
for (const path of ["/rss.xml", "/rss.da.xml", "/rss.is.xml"]) {
	const xml = await getXml(path);
	for (const link of xml.matchAll(
		/<link>(https:\/\/andri\.dk\/blog\/[^<]+)<\/link>/g,
	)) {
		assert.ok(link[1].endsWith("/"), `${path}: noncanonical feed link`);
	}
}
const language = await request("/lang?set=da&next=/uses/");
assert.equal(language.status, 303);
assert.equal(language.headers.get("location"), "/uses/");
assert.match(language.headers.get("set-cookie") ?? "", /lang=da/);
for (const agent of ["Googlebot", "OAI-SearchBot"]) {
	assert.equal(
		(
			await request("/blog/2025/mise-en-place/", {
				headers: { "User-Agent": agent },
			})
		).status,
		200,
	);
}
console.log(
	`SEO checks passed against ${baseUrl.origin}: ${pages.size} pages, ${articleCount} articles, redirects, drafts, feeds, language action and crawler user agents.`,
);
