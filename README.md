# Storage Guys – new homepage (client preview)

The new storageguys.co.za homepage, built from the approved design. It is one static page with no build step.

- **One responsive page.** `index.html` is both the mobile and the desktop design: the layout adjusts to the screen width. Open it on a phone and on a laptop to see both.
- **Images** are in `assets/images/`. Fonts load from Google Fonts (Bricolage Grotesque).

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
