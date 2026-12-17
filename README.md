# Storage Guys – new homepage (client preview)

The new storageguys.co.za homepage, built from the approved design. It is one static page with no build step.

- **One responsive page.** `index.html` is both the mobile and the desktop design: the layout adjusts to the screen width. Open it on a phone and on a laptop to see both.
- **Images** are in `assets/images/`. Fonts load from Google Fonts (Bricolage Grotesque).
- **Shared styles** for the header, menus, footer and inner pages are in `assets/css/site.css`.

## Pages

Each page keeps the URL it has on the current site, so existing Google rankings carry over.

| Page | Path | Status |
|---|---|---|
| Home | `/` | Done |
| Sizes and prices | `/storage-pricing-cape-town/` | Done |
| FAQs | `/about-us/storage-cape-town-faq/` | Done |
| Self storage units | `/self-storage-units-cape-town/` | Coming next |
| Vehicle and boat storage | `/vehicle-boat-storage/` | Coming next |
| Business warehousing | `/warehousing-for-businesses-cape-town/` | Coming next |
| About us | `/about-us/` | Coming next |
| Price guarantee | `/price-guarantee/` | Coming next |
| Rental agreement | `/rental-agreement/` | Coming next |
| Contact us | `/contact-us/` | Coming next |

Menu links to pages that aren't built yet open `404.html`, which says the page is being redesigned.

## SEO built in

- Titles, meta descriptions and canonical links pointing at the live storageguys.co.za URLs.
- Schema: `SelfStorage` business details on every page, an `OfferCatalog` of unit prices on the prices page, `FAQPage` on the FAQ page, and breadcrumbs on inner pages.
- Keyword-led headings, chosen from SE Ranking data, for example "Storage prices in Cape Town" and "What size storage unit do I need?".

## Preview it on GitHub Pages

1. In this repository, go to **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**, pick `main` and `/ (root)`, then **Save**.
3. After a minute or two the preview is live at `https://info-savvy.github.io/storage-guys/`.

The page carries `noindex, nofollow` so the preview doesn't compete with the live site in Google. Remove that line when the design goes live.

## What the page does

- **Lead form, step 1:** "I'm storing … and need it … Can you …?"
  - Choosing *a vehicle*, *business stock* or *something else* adds a "please specify" box.
  - Choosing *on an exact date* adds a date box with a calendar.
- **Lead form, step 2:** "Where can we reach you?" recaps step 1 with a **Change** link, then asks for suburb, first name and WhatsApp number.
- **Sending:** "WhatsApp me sizes and prices" opens WhatsApp to 065 345 8145 with the customer's full details written out. A developer can point this at the CRM or email instead.
- **Unit cards:** each is a swipe of three slides (diagram, empty, full).
- **Phones:** a sticky WhatsApp us and Call us bar.
- **Footer:** Google map of Storage Guys.

## Waiting on content from Storage Guys

These show as placeholders, exactly as in the approved design:

- **Photos:** Medium Unit (empty and full), Large Unit (full), Warehouse Bay (full). A larger warehouse photo is needed too: the current one is only 230 px wide. Drop new photos into `assets/images/` and swap the dashed boxes in `index.html` for `<img>` tags like the other slides.
- **Google reviews:** the three review cards are placeholders for a live Google reviews widget.

## Before launch

- Unit sliders: add next and back arrows for desktop mouse users.
- Map: use the embed code from the Storage Guys Google Business Profile so it pins the exact building.
- SEO: keyword H1, a "Storage in Cape Town" text section, longer FAQs, LocalBusiness and FAQ schema, and keep or 301 the current URLs.
- Official WhatsApp logo from Meta's brand pack, and a vector Storage Guys logo.
- Remove the `noindex` line.
