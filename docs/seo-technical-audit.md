# Technical SEO validation — 2026-12-16

## Branch validation

Production build, TypeScript, oxlint, formatting and diff checks pass. An HTTP
check against the built Astro middleware and static assets passed for all 50
sitemap pages, including 43 articles. Optional external social/activity requests
were disabled during local validation; this does not measure their live latency.

`scripts/verify-seo.mjs` verifies:

- Sitemap index discovery, production origins and clean trailing-slash URLs.
- A single correct canonical on every listed page.
- Parseable article/author JSON-LD with publication date, supported language,
  canonical URL, social-image URL and working author destination.
- Query-preserving GET/HEAD permanent redirects and clean tracking-URL canonicals.
- A known draft's exclusion from the sitemap and 404s for its article/image routes.
- Missing-page 404s, XML feeds and canonical article links within feeds.
- The language action's redirect and cookie, and successful requests with Googlebot
  and OAI-SearchBot user-agent strings.

To repeat, build and start the application in one terminal:

```sh
npm run build
npm start
```

In another terminal:

```sh
node scripts/verify-seo.mjs http://127.0.0.1:3000
```

After deployment:

```sh
node scripts/verify-seo.mjs https://andri.dk
```

This checks HTTP/HTML and selected metadata invariants, not Google's index,
schema vocabulary completeness or rich-result eligibility. It does not execute
browser JavaScript or measure Core Web Vitals. It checks a known draft, rather
than enumerating every draft from the source.

## Live observations before merge

PR #94 was open when checked. The public site was serving the previous version:

- Homepage and mise article: 200, without canonical tags or article JSON-LD.
- `/sitemap-index.xml`: 200, linking only to `/sitemap-0.xml`.
- `/sitemap-blog.xml` and `/about/`: 404.
- Slashless mise article with a tracking parameter: 200, without a redirect.
- Known draft `2019/08/react-redux-go-webassembly`: article and both image routes
  returned 200. The branch's production checks confirm 404s instead.
- `robots.txt`: 200, general crawling permitted except `/cv.pdf`.
- Mise article with Googlebot and OAI-SearchBot user-agent strings: 200.

These are pre-deployment observations, not failures of the branch. A successful
user-agent probe does not establish access from actual crawler IPs. Hosting rules
and real crawler logs were not available. No robots changes are needed to allow
search crawling based on the retrieved file.

## Language and performance

Articles keep their original language; navigation changes according to browser
preferences or the language cookie. Article `lang` and JSON-LD `inLanguage` agree.
Do not add hreflang for navigation-only variants of the same article. Introduce
translation URLs only when there are actual translated articles.

A mobile PageSpeed API request for the mise article returned HTTP 429. No lab
score or field metrics were obtained, so no performance regression or improvement
is claimed. Obtain Search Console Core Web Vitals data or a PageSpeed report before
choosing performance changes.

## Still dependent on deployment or account access

- Run the script against production once PR #94 is deployed.
- Inspect Google's selected canonicals, sitemap processing and indexing exclusions
  in Search Console. Account access or exports/screenshots are needed.
- Run Google's Rich Results Test on a deployed article; local JSON parsing is not
  a substitute for Google's rendered validation.
- Inspect actual crawler traffic and hosting access rules if logs are available.
- Record the deployment date, then compare the Linux and mise articles with the
  baseline in TODO.md after 6–8 weeks and around three months.

Biography and article prose remain the owner's work. Metadata and contextual-link
changes can be prepared by the assistant for approval.
