# Nox Properties — Static Website

A multi-page, dependency-free marketing website for **Nox Properties**, a fictional
real estate agency in Dhaka, Bangladesh. No build step, no framework — plain HTML,
CSS and vanilla JS that can be hosted anywhere (Netlify, GitHub Pages, cPanel, S3…).

## Quick start

```bash
# any static file server works, e.g.:
python3 -m http.server 8000
# then open http://localhost:8000
```

Opening `index.html` directly from disk also works (fonts load from Google Fonts).

## Pricing presentation (Bangladesh convention)

Purchase prices are **never published** on this site — following the convention of
Bangladesh's leading developers (e.g. The Structural Engineers Ltd, sel.com.bd):

- **Flat sizes in sft** are the headline figure on every card ("2,650 (sft)"),
  with beds/baths/floor as secondary facts. Land is shown in **katha**.
- Completion status is badged on every listing: **Ready to Move / Ongoing /
  New Launch** (rentals show a green **For Rent** badge).
- Sale listings carry a **"Rate on request"** note; the modal and the enquiry
  form invite a private call, the standard Dhaka sales flow.
- **Rentals are the exception** — monthly rent is always stated, as on the
  country's rental listings.
- Budget filters are therefore replaced by a **Status** filter (this also
  matches how developer sites filter: status / type / location).

## File structure

```
nox-properties/
├── index.html            Home: hero + search, stats, featured homes, services,
│                         areas, testimonials, CTA
├── properties.html       All 9 listings: live search/filters + detail modal
├── services.html         Six services in detail (buying → legal)
├── about.html            Story, promises, advisors, 4-step process
├── areas.html            Six neighbourhood guides + size/stock comparison table
├── contact.html          Office info, OpenStreetMap, validated form
├── favicon.svg           Brand mark
└── assets/
    ├── css/styles.css    Entire design system (sectioned, commented)
    ├── js/
    │   ├── data.js       ★ SINGLE SOURCE OF TRUTH for all listings
    │   ├── main.js       Shared: header, menu, cards, forms, toasts
    │   ├── home.js       Home page only: featured cards + testimonial slider
    │   └── properties.js Properties page only: grid, filters, modal
    └── img/              23 optimised photos (~7.6 MB total)
```

## Editing guide

| To change…                  | Edit…                                                       |
| --------------------------- | ----------------------------------------------------------- |
| Listings (add/remove/edit)  | `assets/js/data.js` — the `LISTINGS` array. Grids, filters, modals and the contact-form prefill all read from it |
| Contact details (phone, email, address) | Search the pages for `+880 1712 458 900` (appears in header, footer, CTA, modal and `data.js` agents) |
| Sizes, statuses, stats, testimonial text | The relevant section in each HTML page / `data.js` |
| Colours / fonts             | `:root` variables at the top of `assets/css/styles.css`    |
| Images                      | Drop files into `assets/img/` and update `data.js` / HTML  |

Listing fields worth knowing in `data.js`: `status` (`ready` / `ongoing` / `new` /
`rent`) drives the badge and the Status filter; `sizeLabel` is the card headline;
`katha` for land; `rentLabel` + `rentSuffix` for rentals (only listings with
`rentLabel` show a figure — everything else reads "Rate on request").

## Nice details worth knowing

- The hero search on `index.html` is a plain **GET form** → it hands off to
  `properties.html?loc=…&type=…&status=…`, which reads the URL and applies the filters.
- Deep links work: `properties.html?property=gul-cielo` opens that listing's modal
  directly; `contact.html?property=gul-cielo` pre-fills the enquiry message
  (including the size/status line and a request for the current rate).
- Footer "popular searches" are just pre-filled filter URLs (e.g. `?status=ready`).
- Status filtering counts rentals under "Ready to Move" (available now).

## Sample content notice

Phone numbers, email, the office address, listings, sizes, statuses and
testimonials are realistic placeholders for this demo — replace them before
going live. The contact form validates and confirms client-side but has no
backend; wire the submit handler in `assets/js/main.js` to your form service
or endpoint.
