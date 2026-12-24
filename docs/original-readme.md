# Waterloo Rent Check V2.5

V2.5 shifts the project from infrastructure setup toward searchable market content.

## What changed

- Expanded from 4 to **10 building-specific SEO pages**.
- Added a **2026 public asking-price snapshot** section to the homepage.
- Added current public pricing tables and source links to every building page.
- Expanded the rent-checker and anonymous-submission building lists.
- When a user selects a known building, the result now surfaces that building's current public price snapshot without pretending it is a statistically reliable median.
- Updated sitemap and IndexNow workflow to include all new pages.
- Kept GA4, Search Console verification, Netlify Forms, privacy policy and IndexNow key from V2.4.

## Important data rule

Public asking prices are labeled as dated snapshots, **not signed-lease medians**. User-submitted rent offers remain separate until there are enough comparable records to justify building-level statistics.

## Deployment

Upload the contents of this folder to the root of the existing GitHub repository and commit. Netlify should deploy automatically. The GitHub IndexNow action will notify supported search engines after the push.


## V2.6 monetization
- Square One affiliate tracking enabled via `https://www.squareone.ca/waterloorentcheck`.
- Tenant-insurance CTAs are shown on the main result area and building pages.
- Square One's $10 account credit incentive is enabled and shown in the tenant-insurance CTA; the affiliate disclosure remains visible.


## V2.8 SEO update (Sep 2, 2026)
- Added search-intent content for ICON Waterloo, Society 145, and King Street Towers based on early Search Console impressions.
- Added balanced community-review summaries with source links and clear anecdotal disclaimers.
- Added quick-answer sections for address, utilities, current pricing and common review questions.
- Added FAQ + breadcrumb structured data on the three priority building pages.
- Added a Waterloo student housing reviews hub linking all building guides.
- Added stronger internal links from the homepage.
- Refreshed King Street Towers official Sep 2026 pricing.
- Fixed robots.txt sitemap URL (v2.7 still pointed at YOURDOMAIN.ca).
- Updated sitemap lastmod values for changed pages.
