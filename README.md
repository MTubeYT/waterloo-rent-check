# Waterloo Rent Check

A student-focused web application for comparing rental offers and exploring student housing in Waterloo, Ontario.

## Features
- Interactive rent-check calculator with building-specific publicly advertised asking-price snapshots.
- Ten building guides and student housing review pages.
- Anonymous rent-offer submission via Netlify Forms.
- Responsive front end, sitemap, structured data and search indexing workflow.

## Stack
HTML, CSS, JavaScript, Netlify Forms, GitHub Actions, IndexNow.

## Run locally
Open `index.html` in a browser, or run `python -m http.server 8000` in the repository root and visit `http://localhost:8000`. Netlify-hosted form processing requires deployment.

## Data and deployment
Public asking prices are dated snapshots, not verified signed-lease medians. They may be outdated. This is informational software, not a property appraisal. Existing deployment settings, affiliate links and indexing workflow are retained from v2.9. Review those settings before connecting a new deployment or publishing under a different domain.

See [the original project notes](docs/original-readme.md) and [v2.9 release notes](README-v2.9.md).
