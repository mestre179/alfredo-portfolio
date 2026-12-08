# Alfredo Alejandro Quintero Urbina · Portfolio V3

Static bilingual personal portfolio for GitHub Pages. Open `index.html` to browse, or deploy the contents of this folder.

## Files
- `index.html` — English page (automatically routes Spanish browsers to `es/`).
- `es/index.html` — Spanish page.
- `assets/style.css`, `assets/script.js` — visual layout, mobile navigation, gallery, image zoom, and locale preference.
- `assets/screens/*.png` — accounting application reconstructions (demo data).
- `assets/screens/*.webp` — redacted authentic user-provided Discord bot screenshots.
- `assets/Alfredo_Quintero_CV_EN.pdf` / `assets/Alfredo_Quintero_CV_ES.pdf` — resumes; these contain personal contact information.

## Source grounding and limits
Visual layout and feature names were adapted from the supplied `virtgold-platform-main.zip`, `G2Gpricecheck-main.zip`, and `gamepassbot-main.zip`:
- Executive Summary: `app/protected/executive-summary/page.tsx` — revenue, costs, operating expenses, marketplace performance and inventory value.
- Profitability: `app/protected/profitability/page.tsx` — revenue, fees, costs, profit and margin by game/page.
- Inventory: `app/protected/inventory/lots/page.tsx` — inventory by accounts, available and blocked inventory.
- Catalog: `app/protected/configuration/catalog/products/page.tsx` — product units, status and audit history.
- G2G bot: README and `src/prices.js`, `src/adjust-price.js` — `/precios`, price consultation, market selection, admin pricing adjustments.
- Gamepass bot: README and `gamepass.py`, `payout_flow.py` — `/assign`, item links, `/close-ticket`, seller payout method request.

The accounting application screenshots are visual reconstructions with **fictional datasets**. The Discord bot images are authentic screenshots supplied by the portfolio owner, edited to obscure user identifiers, links, and pricing information. The actual Next.js application and Discord bots were not executed because they require authentication, external APIs, real Discord services and database credentials. Only the Discord screenshot images originate from actual bot interactions. Do not describe the app images as live captures. No source code, real customer data, sensitive credentials, or internal operational prices are in this deliverable.

## Language behavior
- A visitor with a Spanish browser language is redirected from `/` to `/es/`.
- EN / ES links allow explicit overrides saved in localStorage.
- Explicitly opening `/es/` displays the Spanish page.
- If visiting `/` while previously choosing English, the site stays English.
- Language does not affect example application screenshots, because the source worker interface is in English.

## Publish on GitHub Pages
Create a public repository containing **only these public portfolio files**. GitHub → Settings → Pages → Deploy from branch → main → /(root). Wait for GitHub to provide the URL and test both languages, gallery and PDF links.

## Privacy review before deployment
Confirm you are allowed to discuss employer projects publicly even in anonymized high-level form. Review phone/email in CV PDFs. Do not add real screenshots without removing sensitive data. Do not upload internal company repositories or environment variables.
