# Avenqora Vortax — Site Audit and 27 December Publishing Update

**Audit date:** 27 December 2026  
**Repository:** `mjalaldin87-maker/avenqora-vortax`  
**Branch:** `content-audit-2026-12-27`  
**Audit type:** repository source review, sitemap inventory and selected live URL checks

## Executive summary

The site has a functioning static publishing structure, three main editorial archives, a Student Hub with four learning areas, a sitemap and a client-side search page. The current publishing inventory is:

| Area | Before this update | After this update |
|---|---:|---:|
| Tech & SaaS articles | 29 | 30 |
| Cybersecurity articles | 26 | 27 |
| B2B Solutions articles | 26 | 27 |
| Editorial articles total | 81 | 84 |
| Student Hub — Technology | 16 | 17 |
| Student Hub — Cybersecurity | 16 | 17 |
| Student Hub — Business | 16 | 17 |
| Student Hub — Digital Skills | 16 | 17 |
| Student Hub lessons total | 64 | 68 |
| Total content pages | 145 | 152 |
| Sitemap URLs | 157 | 164 |

The counts above reflect repository files and sitemap entries, not Google's indexed-page count.

## Structural checks

The existing 81 editorial article pages and 64 Student Hub lesson pages were reviewed in source for their core SEO structure. The pages inspected contained a page title, meta description, canonical URL, a single H1 and structured data (Article or LearningResource). New pages created in this update follow the same conventions and include date-specific metadata, source links, explanatory examples and internal links to related material.

This source check does not prove that Google has indexed a page, selected the intended canonical, or evaluated the page as high quality.

## Confirmed issues found and corrected in this update

### 1. Duplicate Student Hub title and search intent

Business Lesson 11 and Business Lesson 15 both used the title “Cash Flow Forecasting for Small Businesses: A Beginner's Guide” and covered substantially overlapping beginner intent.

Correction:
- Lesson 11 remains the foundational cash-flow forecasting lesson.
- Lesson 15 has been retitled “Cash Flow Variance Analysis for Small Businesses.”
- Lesson 15 now focuses on forecast-versus-actual comparisons, variance calculation and explaining timing or cost differences.
- The original publication date (10 December 2026) is preserved; its modified date is 27 December 2026.
- The Student Hub card and CollectionPage ItemList entry have been updated to match.

### 2. Incorrect archive counters

Before this update, Cybersecurity and B2B archives each displayed “25 articles” while their source schema and archive content contained 26 articles. The displayed counters were updated to 27 alongside the new article in each section. Tech & SaaS was updated from 29 to 30.

### 3. Discovery metadata and navigation

The sitemap was expanded from 157 to 164 unique URLs. Homepage latest-guide cards, all three category archives, Student Hub lesson cards, Student Hub CollectionPage ItemList metadata, the selective SEO content map and llms.txt were updated to include the seven new pages.

## New content added — 27 December 2026

### Editorial articles
- Tech & SaaS: SaaS Release Management — readiness, staged rollout, rollback criteria and customer communication.
- Cybersecurity: Endpoint Security for Small Businesses — device inventory, baseline controls, EDR coverage and alert triage.
- B2B Solutions: B2B Customer Data Migration — mapping, test loads, reconciliation, cutover and acceptance.

### Student Hub lessons
- Technology: Software Development Life Cycle for Beginners.
- Cybersecurity: Device Encryption for Students.
- Business: Business Budgeting Basics.
- Digital Skills: Cloud File Sharing for Students.

Each page includes a self-referencing canonical, meta description, one H1, appropriate structured data, a publication/creation date of 27 December 2026, primary-source or official documentation links, and relevant internal links. Scenarios and example amounts are labelled as illustrative rather than real customer case studies or independent product tests.

## Additional technical observations

### Search page

The current `search.js` reads the sitemap and fetches eligible HTML pages in batches of five to build a client-side search index. That means a search session may request a large portion of the site's HTML library before it can return results. This design is workable at a small scale but will become more network-intensive as the archive grows.

Recommended follow-up: generate a compact search index during publishing (for example, one JSON file containing each page's URL, title, description and searchable text) and have the search page load that one asset instead of fetching every page separately. This optimisation has not been applied in this update.

### Image delivery

A number of older Student Hub lessons use externally hosted Unsplash images. This introduces a dependency on a third-party image host and can affect loading consistency. Review the image licence, availability, dimensions and performance before deciding which images should be locally hosted or replaced. New pages in this batch use the site's existing local illustrative SVG.

### Content depth and original experience

Several older lessons are intentionally short beginner explainers. Word count alone is not a quality test; pages should be expanded only when doing so adds useful examples, steps, evidence or learning exercises. The larger editorial priority remains first-hand testing where a product is being reviewed, original research, attributable expert input and clearly labelled illustrative scenarios.

## Selected live checks and historical issues

- The live Tech Article 23 page returned readable HTML when opened during this audit; the previous Semrush 5xx flag for that URL should therefore be rechecked in a fresh crawler rather than assumed to remain.
- The live B2B Article 25 page returned readable HTML and its current GovS 008 source link opened to the UK Government's updated official page. The old external-link warning should be checked again against the current crawl.
- The browser inspection route did not return a readable response for the live `robots.txt`, `sitemap.xml` and `llms.txt` endpoints. Their files exist in the repository, but their production HTTP responses should be checked with a direct HTTP crawler.
- A full URL-by-URL audit of every local and external anchor, redirect chain, image request and HTTP status has not been completed in this source review. Do not mark all historical broken-link warnings as fixed without that crawl.

## Measurements not available from repository source

The following need their respective live systems or measurement tools:
- Google Search Console indexing reasons, indexed URLs, impressions, clicks and query-to-page data.
- Current keyword rankings and backlink/domain-authority metrics.
- PageSpeed Insights, CrUX/Core Web Vitals and real-device performance.
- Full deployed-site crawl for internal links, external links, redirects, images and HTTP response codes.
- Live rendered comparison for every page after the latest deployment.

The old Semrush Site Health score of 92% is a historical snapshot supplied earlier, not a current score verified by this audit.

## Recommended next priorities

1. Complete a deployed crawl covering all 164 sitemap URLs and every internal/external destination.
2. Replace the search page's many-page fetch model with a pre-generated compact index.
3. Review shorter Student Hub lessons for practical exercises, diagrams and examples where they materially improve learning.
4. Add documented original testing or original research to product-focused guides; do not imply first-hand testing where none occurred.
5. Re-run Search Console URL Inspection for any reported excluded pages and compare the Google-selected canonical with the declared canonical.

## Verification note

All source changes in this report are on the audit/publishing branch until the pull request is merged. A successful GitHub Pages deployment and live-domain response checks are required before these changes can be called publicly published.
