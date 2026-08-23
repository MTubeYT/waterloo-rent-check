# Waterloo Rent Check V2

A zero-build static site intended for Netlify. It includes:

- Rent estimator
- Building-specific SEO pages
- Anonymous rent submissions via Netlify Forms
- Affiliate-ready housing-service CTA links
- Search-engine files (`robots.txt`, `sitemap.xml`)
- No database or paid hosting required for the first launch

## Deploy on Netlify

1. Create a new GitHub repository.
2. Upload the contents of this folder to the repository root.
3. In Netlify choose **Import a Git repository → GitHub** and select the repo.
4. No build command is needed. Publish directory is `.`.
5. Deploy.

You can also drag this entire folder into Netlify's manual upload area for an immediate test deployment.

## Before buying a domain

Use the temporary `*.netlify.app` URL first. Test the estimator, building pages, and submission form.

## Turn on monetization

Open `assets/config.js` and replace the normal service URLs with your approved affiliate links. Then set:

```js
affiliateEnabled: true
```

Do not claim commissions until you are actually approved by the partner.

## Add your domain

After you buy a domain, replace `https://YOURDOMAIN.ca` in:

- `index.html`
- `robots.txt`
- `sitemap.xml`
- all building pages

## Rent submissions

Netlify Forms will collect the `rent-submission` form after deployment. In the Netlify dashboard, open the site's Forms area to see submissions.

## Next monetization experiment

After enough building-level submissions exist, test a small paid report (for example: comparable prices, estimated fair offer, and negotiation checklist). The project has a `premiumReportUrl` config field ready for a future Stripe Payment Link or similar checkout.


## Privacy

A public `privacy.html` page is included and linked from the site footer. Review and update it if data collection, analytics, advertising, or partners change.


## Analytics

Google Analytics 4 is installed with Measurement ID `G-ZTY65129NR`. The privacy policy includes an analytics disclosure.

## IndexNow

IndexNow is configured with a root verification key file and a GitHub Actions workflow. On pushes to `main`, the workflow waits briefly for Netlify to publish and then notifies IndexNow about the site's six public URLs.
