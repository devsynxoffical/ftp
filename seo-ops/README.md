# seo-ops: funnelsthatprint.com

Working files for the daily SEO recovery loop. This folder covers funnelsthatprint.com only.

- log.md: one line per SEO change (date, page, change, keyword, before position). The seven day rule is checked against it.
- pages.csv: every built page (type, main keyword, word count, unique words, share of text repeated across its template group, indexable, in sitemap, last SEO edit, 90 day impressions and position, flags).
- keywords.csv: every search term with 3 or more impressions in 90 days, the page Google shows for it, current position and target. Volume and difficulty are empty until a source is approved (see plan.md, open questions).
- plan.md: keep and improve, merge, noindex, 404 or 410, redirect lists. Nothing on the noindex, merge, 410 or redirect lists is applied before the owner approves it.
- data/: Search Console exports. Pages.csv and Countries.csv cover 27 Sep to 25 Dec 2026 (refreshed 28 Dec); Queries.csv and QueryPage.csv cover 23 Sep to 21 Dec 2026. All were pulled from the Search Console API. keywords.csv has a position_19_25_dec column with each tracked keyword's position on its page for 19 to 25 Dec. The Page indexing "not indexed" list cannot be pulled this way; the owner exports it from Search Console (Indexing, Pages) and drops it here. Refresh every Monday.
- daily/YYYY-MM-DD.md: the daily report.

Older history (15 to 23 Dec 2026) is in docs/seo-daily-log.md.
