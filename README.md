# Portfolio V2.3 — Production pipeline and personal branding

## Review locally

Use the existing feature branch. Replace the source files with this repository, preserving `.git`, `.env.local` and your installed dependency lockfile if it matches package.json. Run `npm install` (no new packages were added), then `npm run dev`.

### V2.3 architecture and branding

The hero shows a representative hybrid batch/streaming ELT design, not a diagram of any confidential employer system. Cloud Composer orchestrates batch and warehouse tasks; Cloud Run jobs or Dataflow batch ingest batch sources into Cloud Storage, then load into BigQuery. Independently, Pub/Sub and Dataflow streaming write events into BigQuery using the Storage Write API. Raw warehouse data is staged and transformed with dbt/SQL; quality checks gate publication of curated marts. Failed checks halt promotion and alert operators. Monitoring and orchestration are operational layers, not data processing steps. Source ingestion checks can also occur upstream; the final gate is not the only possible quality control. The animation represents direction of data movement, not actual live traffic or a runtime execution trace. The pause control and reduced-motion preference disable moving packets.

References: [Google Cloud orchestration](https://cloud.google.com/blog/topics/developers-practitioners/orchestrating-your-data-workloads-google-cloud/), [Pub/Sub to BigQuery using Dataflow](https://docs.cloud.google.com/dataflow/docs/guides/pubsub-bigquery-best-practices), [BigQuery ELT](https://docs.cloud.google.com/bigquery/docs/load-transform-export-intro).

The header and footer share the lowercase `similoluwa.` wordmark. The favicon uses a compact `sim.` version. SEO identity remains Similoluwa Sanya. Dependencies and article publication states are unchanged.

### Content workflow

20 technical guides in `content/articles/*.json` and 50 concise Markdown references in `content/knowledge/*.md` are available for reading in the local website. `/writing` is the main library; `/knowledge` is the secondary reference index. Markdown uses a JSON metadata block and fixed headings. `npm run sync:knowledge` generates `data/knowledge.json`; dev/build/test sync automatically. Do not hand-edit the generated JSON.

The new content remains unapproved: public preview routes are readable but have `noindex`, no fabricated author/date, and no sitemap entry until reviewed. Use `npm run publish:article -- <slug> <YYYY-MM-DD>` or `npm run publish:knowledge -- <slug> <YYYY-MM-DD>` after review. Do not publish in bulk for ranking alone. Configure `NEXT_PUBLIC_SITE_URL` for canonical URLs and sitemap. Technical references, examples and source links should be checked by the author before publication.

Project and article images are original conceptual graphics, not actual screenshots or measurements; replace with real screenshots where available. Tags are expanded from existing project descriptions and CVs; additional libraries require the underlying repositories to verify. Career metrics retain their approximate meaning. Terminal, colophon and changelog routes remain available but are no longer prominent; developer changes are recorded in `CHANGELOG.md`.

## Previous release documentation

# Similoluwa Sanya — Portfolio V2

Engineering-first personal portfolio built on the original Next.js repository. This is a development release, not a verified production deployment.

## Run locally

Use Node.js 22+ and npm. From this directory:

```bash
npm install
npm run dev
```

Open http://localhost:3000. `npm install` will create `package-lock.json`; review and commit it. The old pnpm lock was removed because the dependency graph changed and npm registry access was unavailable during this implementation. Do not use the old lock file. If using pnpm instead, generate and commit a fresh lock and update the CI commands consistently.

```bash
npm run check             # lint, strict types, unit tests, production build
npx playwright install chromium
npm run test:e2e         # desktop and mobile browser smoke tests against build
npm audit --audit-level=high
```

## Routes

- `/` — responsive homepage, animated pipeline, professional metrics, discipline switch, projects, timeline, interactive capabilities, credentials and contact.
- `/projects` and `/projects/[slug]` — all 12 original projects, three detailed case studies and clickable architecture diagrams.
- `/credentials` — searchable curated credentials plus a deduplicated archive index.
- `/lab` — client-only ETL playground, synthetic records, validation, deduplication, incremental filtering and simulated load.
- `/about`, `/resume`, `/writing` — career journey, CSS 3D orbit, both public-ready CVs and editorial drafts/existing article links.
- `/colophon`, `/changelog`, `/terminal`, `/assistant` — architecture, public GitHub activity, release history, simulated shell and grounded Q&A.

`Ctrl/Cmd+K` opens the keyboard command palette. Theme choice is saved locally; reduced-motion settings disable moving visuals. No external font download, chart library, database or compulsory AI API is required.

## Configuration / deploy

Copy `.env.example` to `.env.local`. Set `NEXT_PUBLIC_SITE_URL` to the real deployment origin (or use Vercel's production URL environment variable); the sitemap is empty until an origin is configured. Deploy as a standard Next.js app on Vercel or another supported Node host. No external tokens are required for the main site. GitHub public events are requested via the server route with caching and an unavailable state; `GITHUB_TOKEN` is optional, server-only and should use minimal permissions. No live event retrieval has been verified here.

The default assistant is deterministic and uses local public facts. A restricted optional OpenAI Responses API preview can be enabled with `OPENAI_API_KEY`, `OPENAI_MODEL` (a model available in your API project), and a strong `PORTFOLIO_AI_ACCESS_CODE`. The model preview sends questions and public evidence to the external provider, and may hallucinate despite grounding instructions. Keep the preview restricted; configure hosting-layer rate limits, request size restrictions, spending controls and review the privacy notice before making it publicly accessible. Never commit API keys or the access code. This integration has not been live-tested. No secret is included in this archive.

## Content and privacy

- `data/profile.ts`: CV-based professional metrics, timeline, skills and education. Confirm employment status and approved publication of approximate employer metrics.
- `data/projects.json`: original project descriptions and URLs, with duplicate/misleading link labels corrected. External destinations have not been revalidated.
- `data/case-studies.ts`: three conceptual architecture summaries from supplied material. Replace illustrative art with real screenshots and validate architecture against actual project repositories before public release.
- `data/credentials.json`: 21 curated entries from the original portfolio and 88 selected archive document index entries. Archive PDF filenames are not necessarily exact credential titles; entries may overlap curated items. 100 unique PDF documents were found across the private archive, not 100 professional certifications. Only links already shared or extracted from public Coursera verification links are included. Original scans, transcripts, serial IDs and private PDFs are excluded. Confirm titles and issuer status before publication.
- `public/resume/`: web-ready copies of the supplied CVs; phone and nationality detail redacted from the first pages; existing professional email, CV-listed location and links retained. Review both PDFs before deploying. Originals remain unchanged.
- `data/notes.ts`: three clearly labelled editorial drafts, not previously authored/published articles. Review before publication; draft detail pages use noindex.
- Portrait converted from 1.08 MB PNG to WebP, duplicates removed; new favicon and social image. The 3D orbit is lightweight CSS rather than an advanced WebGL scene.

## Verification status

- Offline unit/content tests: 9 passed.
- TypeScript parser: 37 source files parsed without syntax diagnostics. This does NOT substitute for type checking.
- Registry DNS unavailable during implementation. Dependencies, lockfile generation, strict type checking, ESLint, production build, browser smoke tests, dependency audit, external links and live API integrations are not yet verified.
- Next and React dependency ranges were raised to newer release lines; verify the resolved versions and audit before publishing. CI is configured but has not run.
- SEO metadata, semantic markup, focus styles and reduced-motion support are implemented. No Lighthouse, Core Web Vitals or WCAG compliance claim is made until testing.

## V2.1 — Engineering articles, SEO and answer discovery

Eight review-ready guides live in `content/articles/*.json`; the typed registry is `data/notes.ts`. The three original note URLs are retained. `/writing` is the hub, and each guide has a dedicated server-rendered `/writing/[slug]` page with a quick answer, headings, table of contents, common questions, references, related project links and optional code samples. All guides begin as **editorial drafts**. They can be read publicly as previews if this development release is deployed, but they carry `noindex`, are excluded from the sitemap/RSS, and do not claim the owner's authorship until approved. Do not place confidential material in drafts: `noindex` is not access control.

### Publish after review

1. Review the technical claims, test illustrative snippets where applicable, and add your own evidence or perspective. Ensure you are comfortable with the byline and sources.
2. Set `NEXT_PUBLIC_SITE_URL` to your actual production origin, not the example domain, in the deployment environment.
3. Run `npm run publish:article -- incremental-loading YYYY-MM-DD`, replacing the date with the actual intended publication date on or before today. This sets `publicationDate` in the JSON. Re-running with a later date records a significant update instead. To unpublish, set both date fields to `null`.
4. Commit and deploy. Published guides automatically appear in the sitemap, RSS feed, homepage, relevant project links, and article recommendations. Their metadata includes canonical URL, title, description, Open Graph, Twitter card and BlogPosting JSON-LD with author identity linked to `/about`. Drafts remain excluded from the sitemap/feed. All guides use plain HTML for answer text; FAQs do not depend on JavaScript or unsupported rich-result claims.
5. Run `npm run check` and `npm run test:e2e`. Verify the live robots.txt, sitemap.xml, feed.xml and page source, including canonical URLs, robots tags and schema. Test both draft and published states before production.

To add an article, copy the JSON structure, choose a unique slug, register the JSON import in `data/notes.ts`, and run the tests. Prefer original examples and evidence over repetitive keyword-targeted pages. Maintain one canonical version when cross-posting, and update dates only for meaningful changes.

### Search visibility after deployment

- Verify the domain in Google Search Console and Bing Webmaster Tools; submit the sitemap and inspect a representative published article.
- Test structured data using Google's Rich Results Test. Monitor indexing, impressions, clicks, and AI citation reports where available. Monitor referrals from ChatGPT and other discovery channels if analytics is configured.
- robots.txt permits OAI-SearchBot and ordinary public search crawling; it excludes API endpoints from crawling. This is not security or authentication. No new training-crawler policy has been imposed. Check CDN/WAF rules as well. Search access does not guarantee inclusion, rankings or citation.
- No special AI schema, hidden keywords or mass content generation is required. FAQ sections help readers; no FAQ rich-result eligibility is promised.

Official references: https://developers.google.com/search/docs/appearance/ai-features ; https://developers.google.com/search/docs/appearance/structured-data/article ; https://developers.google.com/search/docs/appearance/structured-data/profile-page ; https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap ; https://developers.openai.com/api/docs/bots ; https://www.bing.com/webmasters/ .

No keyword search-volume study, live indexing verification or production browser audit has been performed in this release.
