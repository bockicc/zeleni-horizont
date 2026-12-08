# IMPECCABLE_TASTE_AUDIT.md

**Project:** Zeleni Horizont (`client/src`)  
**Date:** 2026-12-03  
**Audit lens:** Impeccable (`audit` + `critique` workflow) + `design-taste-frontend` standards  
**Method:** Source inspection of key frontend files, live Playwright MCP inspection on running dev servers (`http://localhost:5173`, API `http://localhost:4000`), DOM snapshots, viewport/responsive diagnostics at 320/390/768/1024/1440, and accessibility/interaction checks via Playwright evaluate. Screenshot files were captured to `.tmp-audit/` for manual visual review, but this model cannot visually inspect image pixels; findings below rely on code + live DOM/behavior evidence.

---

## Executive Summary

The site already has a strong, calm baseline: warm natural palette, appropriate serif/sans pairing, readable Serbian Latin copy, restrained motion, and no obvious “AI slop” neon/glass/blob aesthetic. The main risks are **functional UX breakage on product detail**, **small tap targets / accessibility gaps**, and **a few generic/repetitive layout patterns** that can be refined without changing brand direction or data/contracts.

**Impeccable-style health (web audit, 0-4):**

| Dimension | Score | Key finding |
|---|---:|---|
| Accessibility | 2/4 | Several interactive targets below 44px, footer links 20px tall, some focus/semantic refinements needed |
| Performance | 3/4 | Lightweight baseline, lazy images/explicit dims mostly good; monitor image weight and route-level error states |
| Theming | 4/4 | Tokens/CSS variables/Tailwind theme are consistent and coherent |
| Responsive Design | 3/4 | No horizontal overflow detected at 320-1440; some tap-target and spacing rhythm issues remain |
| Implementation Integrity | 3/4 | Coherent product-specific system; one critical client/API route mismatch breaks product detail UX |

**Total:** 15/20 (Good - address critical functional issue and a11y gaps before polish pass).

---

## Constraints Respected (No-change zones for fixes)

Any fixes must preserve:
- Catalog filters, search/debounce, pagination, query params (`q,category,group,light,minPrice,maxPrice,inStock,sort,page`), category/group behavior, chips/reset, result counts.
- Cart logic/contracts: `zh_cart_v1`, `CartContext` API, stock cap rules (`stockQty > 0 ? stockQty : 9999`), out-of-stock inquiry behavior, `INSUFFICIENT_STOCK`/atomic backend behavior.
- Routes and backend/API contracts: `checkoutSchema`, `POST /api/orders`, UTM capture/submission, `/hvala?order=`, inquiry flow.
- Serbian Latin copy with diacritics (`č, ć, đ, š, ž`) and no raw `[PLACEHOLDER_*]` in visible UI.
- Existing plant/catalog data bindings and display/fallback helpers.

---

## Evidence Highlights

- **Home:** `http://localhost:5173/` loads; hero/header overlay, featured products, FAQ, footer present. Console reported 2 errors/2 warnings on initial snapshot (not fully diagnosed; recheck during fix pass).
- **Catalog:** `http://localhost:5173/katalog?page=1` loads; 196 results, filters, chips, pagination visible.
- **Contact:** `http://localhost:5173/kontakt` loads; form fields and consent checkbox present.
- **Checkout:** `http://localhost:5173/porudzbina` loads; empty-cart summary and form structure present.
- **Product detail:** `http://localhost:5173/katalog/mini-ruza-bela-mini-white-mini` renders error state: “Ruta nije pronađena.” Live API check shows `GET /api/plants/mini-ruza-bela-mini-white-mini` returns 404, while `GET /api/plants/slug/mini-ruza-bela-mini-white-mini` returns 200. `PlantDetailPage.tsx` fetches `/plants/${slug}`; server route is `/plants/slug/:slug`.
- **404:** custom 404 page renders correctly.
- **Responsive overflow:** Playwright evaluate at 1440/1024/768/390/320 reported no positive horizontal overflow (`overflow: 0` or `-15`).
- **Tap targets:** Desktop nav links measured ~36px height; footer nav/utility links ~20px height; some footer CTAs ~40px height; mobile logo link 40px height. Several elements fall below 44px recommended target size.

---

## Findings by Priority

## Critical

### C1. Product detail page is broken for public slugs (functional UX blocker)
- **Where:** `client/src/pages/PlantDetailPage.tsx` (fetch at `api<any>(\`/plants/${slug}\`)`), `server/src/modules/plants/plants.routes.ts` (public route is `GET /slug/:slug`), observed on `/katalog/mini-ruza-bela-mini-white-mini`.
- **Evidence:** Browser page shows `ErrorState` “Ruta nije pronađena.”; `fetch('/api/plants/mini-ruza-bela-mini-white-mini')` returns 404 `NOT_FOUND`; PowerShell `GET http://localhost:4000/api/plants/slug/mini-ruza-bela-mini-white-mini` returns product data.
- **Impact:** Users cannot open product details from catalog/home cards; blocks core browse-to-purchase/inquiry flow and harms trust/SEO.
- **How to fix (no contract break):**
  1. In `PlantDetailPage.tsx`, change fetch to the existing public endpoint: `api<any>(\`/plants/slug/${slug}\`)` (or use a shared endpoint constant). Keep response unwrapping and existing state logic.
  2. Add a small defensive check: if API returns 404, render a product-not-found message with CTA back to `/katalog`; reserve generic error for non-404 failures.
  3. Verify route still works for slugs with diacritics/Latin names and that `Seo` title/description updates after load.
  4. Add/adjust a smoke test in `tests/` or a manual checklist item for “catalog card -> detail page loads”.
- **Design/UX note:** While fixing, ensure the error state keeps layout rhythm and offers recovery actions (back to catalog, contact) without changing visual system.

## High

### H1. Tap targets below 44px in navigation/footer reduce mobile and accessibility usability
- **Where:** `client/src/components/layout/Header.tsx` (desktop nav links `px-3.5 py-2 text-sm` ~36px tall), `client/src/components/layout/Footer.tsx` (footer links `text-sm` with no min-height/padding; ~20px tall), footer CTA chips/buttons `min-h-[40px]` in places.
- **Evidence:** Playwright evaluate reported small targets at all tested widths; examples include desktop nav 36px height and footer links 20px height at 320-1440.
- **Impact:** Harder tap/click on touch devices; WCAG 2.5.8 AA risk and lower usability for motor-impaired users.
- **How to fix:**
  1. In `Header.tsx`, increase nav link hit area: add `min-h-[44px] inline-flex items-center` (keep visual spacing similar by adjusting padding).
  2. In `Footer.tsx`, make all footer text links `inline-flex min-h-[44px] items-center` or add `py-2` + block layout; ensure vertical spacing remains intentional.
  3. Standardize footer small buttons/chips to `min-h-[44px]`.
  4. Re-run viewport audit at 320/390/768 and keyboard tab-through; confirm no layout shift/crowding.

### H2. Focus visibility is present but inconsistent across custom controls
- **Where:** Global `*:focus-visible` in `client/src/styles/index.css` is good; but some components use custom borders/backgrounds where focus ring may be visually weak or clipped depending on context (`Header` overlay buttons, `FilterChip` remove button, catalog selects/inputs rely on `ui-control` focus border only, quantity inputs in cart).
- **Evidence:** Code inspection shows global outline, but many controls also have strong custom hover/active styling; no explicit `focus-visible:ring`/offset strategy per component. Overlay header controls have translucent backgrounds over imagery.
- **Impact:** Keyboard users may lose orientation, especially on hero overlay and compact controls.
- **How to fix:**
  1. Keep global `*:focus-visible` as baseline; add component-level `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2` (or `ring-offset-bg-*`) for buttons/links/inputs where needed.
  2. For overlay header state (`Header.tsx`), use light ring/offset on dark background (e.g., `ring-white/80 ring-offset-bg-deep/40`) to maintain contrast.
  3. Ensure `FilterChip` remove button, cart qty +/- buttons, pagination buttons, and mobile menu close button have clear focus states.
  4. Add a keyboard QA pass: Tab from skip link through header, hero CTAs, catalog filters, product cards, cart drawer, checkout form.

### H3. Home hero content density and overlay dependency can reduce readability in edge cases
- **Where:** `client/src/pages/HomePage.tsx` hero section (image + multiple gradient overlays + text shadows), `client/src/components/layout/Header.tsx` overlay mode.
- **Evidence:** Code uses strong scrims (`from-bg-deep/88...`) and text shadows, which is good; however readability still depends on image crop/asset brightness and has many layered gradients. Snapshot confirms dense first-screen content (eyebrow, H1, paragraph, 2 CTAs, 3 feature columns).
- **Impact:** On small/mobile heights or different hero images, text can feel heavy or compete with background; future asset swaps may regress contrast.
- **How to fix:**
  1. Keep behind-image hero concept, but simplify scrim stack to 2 purposeful layers (horizontal readability + bottom grounding) and verify contrast with actual hero asset.
  2. In `HomePage.tsx`, consider collapsing the 3 hero feature items into 2 on very small widths or reducing `mt-10 pt-7` spacing below 390px to preserve first-screen breathing room.
  3. Add explicit min contrast check for hero text tokens over image (`#f3f7ef`, `#dce8cf`, white) against darkest/lightest expected hero areas; if needed, slightly increase scrim opacity behind text column only.
  4. Ensure `Header` overlay-to-solid transition threshold aligns with hero height so nav never sits on ambiguous background.

### H4. Product detail SEO/error handling degrades when data fails
- **Where:** `client/src/pages/PlantDetailPage.tsx` loading/error branches; observed page title “Zeleni Horizont” on error.
- **Evidence:** When detail fetch fails, page renders generic error section but no product-specific recovery; title fallback observed in snapshot.
- **Impact:** Poor recovery UX, weak SEO/indexing signals, confusing dead-end for users arriving from shared links.
- **How to fix:**
  1. In error branch, set `Seo` with `noindex` and descriptive title like “Proizvod nije pronađen | Zeleni Horizont” for 404, or “Greška pri učitavanju | Zeleni Horizont” for other errors.
  2. Add clear recovery CTAs: back to `/katalog`, contact/inquiry link, and retry.
  3. Preserve existing `ErrorState` component API if possible; extend it with optional secondary action/link props.

## Medium

### M1. Repetitive card/section pattern language risks generic feel
- **Where:** `HomePage.tsx` “Zašto mi” cards, service cards, category cards; `ProductCard.tsx`; repeated rounded asymmetric card motif.
- **Evidence:** Multiple sections use similar bordered rounded cards with icon/title/description or image/title/CTA. The style is cohesive, but rhythm becomes predictable.
- **Impact:** Page feels templated in places; less memorable than the brand/material direction could be.
- **How to fix (design-taste-frontend aligned, no AI-slop):**
  1. Vary section composition, not tokens: keep one card grid max per viewport sequence; convert one section (e.g., “Zašto mi” or services) to an editorial split list with ruled lines and larger typographic markers.
  2. In `ProductCard.tsx`, reduce hover lift/shadow on desktop to subtle border/color shift; keep image zoom minimal and respect reduced motion (already globally handled).
  3. Use asymmetry intentionally: alternate media/text alignment between Home sections, but keep clear reading order and mobile stack behavior.
  4. Avoid adding new decorative effects; use spacing, type scale, and layout contrast.

### M2. Catalog filter controls have good structure but need stronger mobile ergonomics
- **Where:** `client/src/pages/CatalogPage.tsx` filter sidebar (`aside#catalog-filters`), mobile toggle button, price inputs.
- **Evidence:** Filters collapse on mobile and are accessible by `aria-expanded`/`aria-controls`; however all controls stack in one long block, and min/max price has only `sr-only` labels (acceptable) but no visible helper for format.
- **Impact:** On small screens, filter interaction can feel long and requires scrolling; users may miss active state context when panel is collapsed.
- **How to fix:**
  1. Keep existing filter logic/params intact. Add active-filter summary text on mobile toggle (already partly there: `Filteri (n)`) and optionally a compact “active chips” row above results (chips already exist below toolbar - consider also showing count near toggle when collapsed).
  2. Add `inputMode="numeric"` to price inputs and a subtle helper “RSD” / example range; keep validation message.
  3. Ensure filter panel on mobile gets `scroll-margin-top` or opens with focus moved to heading/first control for keyboard/screen reader users.
  4. On 320px, verify select/input padding and font size prevent iOS zoom and maintain 44px height.

### M3. Contact/Checkout forms are functional but can improve clarity and accessibility feedback
- **Where:** `client/src/pages/ContactPage.tsx` (snapshot shows form), `client/src/pages/CheckoutPage.tsx` (large form structure), `client/src/components/ui/Input.tsx`, `client/src/components/ui/Textarea.tsx`, `client/src/components/ui/Checkbox.tsx` (not read here but used).
- **Evidence:** Inputs have labels; error/hint pattern exists in `Input.tsx` with `aria-invalid` and `aria-describedby`. Snapshot truncation limits full checkout review; live checkout showed many sections and empty cart summary.
- **Impact:** Users may miss required-field expectations, error recovery, or status updates during submit, especially on mobile.
- **How to fix:**
  1. Add clear required-field legend near top of forms (“Polja označena * su obavezna”) and ensure asterisks are text, not color-only.
  2. Ensure all form errors are announced: add `role="status"`/`aria-live="polite"` for submit-level error summaries; keep inline field errors.
  3. Verify checkbox/radio groups (payment method in checkout) use `fieldset`/`legend` and visible focus rings.
  4. In checkout empty-cart state, provide primary CTA to catalog and secondary to contact; disable submit with clear explanation (if not already).

### M4. Visual hierarchy in footer/contact fallback is intentionally quiet but slightly under-informative
- **Where:** `client/src/components/layout/Footer.tsx`, `client/src/data/site.ts` (placeholders), contact page info block.
- **Evidence:** Footer shows “Kontakt informacije uskoro...” fallback when placeholders present. Contact page similarly relies on available data.
- **Impact:** Trust and conversion can drop when contact details are missing; fallback text is honest but can be more actionable.
- **How to fix:**
  1. Keep no-hallucination rule. When phone/email/address missing, show clear CTA buttons: “Pošalji upit” and “Pogledaj katalog/usluge”, plus a short note that contact details will be published after confirmation.
  2. In `site.ts`/rendering, avoid empty containers; render only available contact rows.
  3. Add optional `[POTVRDITI]` markers in internal docs/admin, never in visible UI.

## Polish

### P1. Motion and micro-interactions are tasteful but can be further refined for “quiet confidence”
- **Where:** `client/src/styles/index.css` reveal animation, `HomePage.tsx`/`ProductCard.tsx` hover scale/lift, `Header` transitions.
- **Evidence:** Reveal uses opacity+translateY 18px, 0.55s; hover scale 1.03/1.035. Reduced-motion media query disables animations globally - good.
- **Impact:** Minor: motion is acceptable, but can feel slightly generic/template-like.
- **How to fix:**
  1. Reduce translate distance to 8-12px and duration to ~350-450ms; keep stagger small.
  2. Avoid scaling images on hover where layout is content-heavy; prefer subtle contrast/border change + underline/arrow shift.
  3. Ensure `prefers-reduced-motion` also disables smooth scroll behavior already present (it does) and any JS-driven stagger delays become zero.

### P2. Typography details: heading/body rhythm and diacritic consistency in source strings
- **Where:** `HomePage.tsx`, `Footer.tsx`, `CatalogPage.tsx`, some data/content strings use ASCII forms in code (e.g., “Pocetna”, “nasem”) while rendered UI often shows proper diacritics in snapshots.
- **Evidence:** Snapshot text shows “Početna”, “Zašto mi”, “Voćne sadnice” etc., but source contains mixed forms in some literals.
- **Impact:** Maintenance/i18n risk; possible inconsistency in future edits or metadata.
- **How to fix:**
  1. Audit user-facing strings in `client/src/pages`, `components`, `data`, `lib/seo` for Serbian Latin diacritics consistency.
  2. Keep keys/slugs/enum values unchanged; only update visible copy and tests expecting exact strings where appropriate.
  3. Add a simple lint/check script or documentation note for Serbian Latin copy review before release.

### P3. Small semantic/UX refinements
- **Where:** `Header.tsx` logo subtitle “Rasadnik & pejzaz” (missing diacritic in source), footer copyright uses `c {year}` in source but snapshot shows `©` (verify rendered char), `CatalogPage` price min/max labels sr-only only.
- **Evidence:** Code inspection.
- **Impact:** Minor polish/trust/accessibility.
- **How to fix:**
  1. Use proper “pejzaž” in source; use `©` entity consistently.
  2. Add visible or tooltip/helper context for price filters where helpful.
  3. Ensure all icon-only buttons have descriptive `aria-label` and visible tooltip is not required for understanding.

---

## Design-Taste / Impeccable Notes (Qualitative)

- **What works:** Calm, earthy palette; strong brand voice; no purple/neon/glassmorphism AI-slop; good use of serif headlines + clean sans body; consistent token system; reduced-motion support; image dimensions mostly present.
- **What to avoid in fixes:** Do not introduce generic 3-card-everywhere redesign, heavy gradients, glass cards, or overanimated hero effects. Keep the nursery/landscape identity tactile, natural, and editorial.
- **Hero/header:** Behind-image hero is the right direction; refine by simplification (fewer layers, clearer spacing), not by adding more visual effects.
- **Layout rhythm:** Introduce one or two intentional rhythm breaks (editorial list, pull quote/process strip, or asymmetric media block) while preserving content and route structure.

---

## Recommended Fix Order (Batch Plan)

1. **Batch A - Critical/functional recovery (first):** Fix `PlantDetailPage` slug endpoint mismatch, 404/error recovery UI, SEO/noindex for error states. Verify catalog/home card -> detail flow.
2. **Batch B - Accessibility & interaction:** Tap target sizes (header/footer/filter/pagination), focus-visible consistency, keyboard pass, form announcements/semantics.
3. **Batch C - Responsive/layout refinement:** Hero/header spacing and scrim tuning at 320-1440, catalog mobile filter ergonomics, checkout/contact clarity.
4. **Batch D - Visual polish:** Section rhythm variation, motion refinement, copy/diacritic consistency pass.

---

## Validation Checklist for Fix Implementation

- [ ] `/katalog` card click opens product detail successfully.
- [ ] No regression in catalog query params, debounce, chips/reset, pagination, counts.
- [ ] Cart add/update/remove, stock caps, out-of-stock inquiry, checkout submit/UTM/order flow unchanged.
- [ ] Keyboard tab order visible and logical on home, catalog, detail, contact, checkout, cart drawer, mobile menu.
- [ ] No horizontal overflow at 320/390/768/1024/1440.
- [ ] Interactive targets >= 44px where feasible; no critical 2.5.8 failures.
- [ ] `prefers-reduced-motion` disables non-essential animation.
- [ ] Serbian Latin diacritics correct in visible UI; no raw placeholders shown.

---

## Question for You

Do you want fixes applied **in batches** (recommended: Batch A first, then B/C/D), or do you want to start with a **specific page/section first** (e.g., Product Detail + Catalog, Home hero/header, or Contact/Checkout forms)? Reply with your preferred batch/page and I’ll implement only that scope while preserving all listed contracts.