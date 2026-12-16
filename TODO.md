# Search visibility: tasks requiring human input

Goal: more readers with similar technical interests. Prioritize conventional
search; AI discovery is a secondary benefit. Article prose stays entirely mine.
Titles, descriptions and structural suggestions need my review. No publishing
schedule is assumed.

## First: validate after deployment

- [ ] Inspect a published article in Search Console. Confirm its declared and
      Google-selected canonical use the clean, trailing-slash URL.
- [ ] Check `/sitemap-index.xml` links to `/sitemap-blog.xml`, and that the blog
      sitemap includes published articles and excludes drafts. Check the other
      sitemap for the homepage, about, blog index, projects, uses, now and activity pages.
      Submit the index in Search Console and inspect any reported errors.
- [ ] Confirm draft article and social-image URLs return 404 in production.
- [ ] Review Search Console indexing exclusions before deciding further fixes.
- [ ] Confirm deployed crawler access, including OAI-SearchBot, using server logs
      and any hosting/network rules. Training access is a separate preference.
- [ ] Check old inbound links after deployment: slashless HTML pages should
      redirect permanently, retain query parameters and leave assets, feeds,
      language-switch actions and missing pages alone.
- [ ] Validate article structured data with Google's Rich Results Test and check
      that visible bylines link to `/about/`. Confirm dates and language are accurate.

## Review existing writing first

The supplied three-month Search Console baseline is 164 clicks, 11.7k impressions
and 1.4% CTR. Linux desktop web apps (76 clicks) and mise (47 clicks) contribute
75% of clicks. These figures are observations, not growth targets.

- [ ] Review the Linux desktop web-app article for current browser behavior,
      accurate steps and limitations. Decide whether to update it myself.
      Preserve the existing URL and original publication date; add an update
      date only after a substantive revision.
- [ ] Review its title and description against PWA/Linux queries. The article
      already averages position 4.4; some visible queries average positions 2–3.
      Investigate search-result relevance before assuming rankings are the issue.
- [ ] Review the mise article's title, description and headings. Searchers already
      find it for Make and direnv comparisons. Clarify existing comparisons where
      supported by my experience; avoid promising coverage the article lacks.
- [ ] Choose a few contextual links between related posts: development
      environments, Go/coding agents, and image generation. Approve link placement
      and wording rather than adding unrelated recommendations.

## Authorship and optional future writing

- [ ] Write my biography on `/about/`. The page currently reuses only my existing
      name and role. Articles now link there through a visible byline and matching
      Person/BlogPosting metadata. Supply modification dates only for substantive
      article updates; none are inferred.
- [ ] If useful to me, write about choosing between mise and Make, or where mise
      and direnv overlap in my workflow. These have observed search interest;
      separate articles should offer something distinct from the existing post.
- [ ] Consider a current Linux PWA workflow article only if an update to the
      existing article would not adequately serve readers.
- [ ] Review language behavior: distinguish translated navigation from translated
      articles. Choose stable translation URLs and hreflang only if publishing
      actual translations.

## Measure and reassess

- [ ] Record deployment and editorial change dates. Compare the two priority
      pages after 6–8 weeks and again around three months using Search Console
      clicks, impressions, CTR and positions for comparable queries.
- [ ] Use Umami to compare article readership and referrers. Note whether my own
      visits are included. Do not treat aggregate bounce rate or visit duration
      alone as evidence of reading quality.
- [ ] Review mobile Core Web Vitals before choosing performance work.
- [ ] Revisit newer articles and AI referrals after the initial changes. Defer
      homepage expansion, dedicated project pages and special AI files unless
      evidence or my priorities justify them.
