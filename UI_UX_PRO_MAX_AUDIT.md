# UI/UX Pro Max Audit — Zeleni Horizont (Broad General Audit)

**Date:** 2026-12-03  
**Scope:** Broad general UI/UX, layout, content, responsiveness, and animation audit for the entire Zeleni Horizont site.  
**Method:** UI/UX Pro Max skill guidance (`ui-ux-pro-max`), targeted UX searches, and code-level inspection of the current React + TypeScript + Tailwind frontend.  
**Constraint:** Audit only. **No application code or other files modified.** This document overwrites the previous audit.

---

## 0) Preservation Constraints (Non-Negotiable)

Any future implementation based on this audit must preserve:

- **Data bindings:** plant/catalog fields (`nameSr`, `latinName`, `slug`, `description`, `shortDescription`, `images[]`, `category`, `lightRequirement`, `watering`, `frostResistance`, `maxHeight`, `maxWidth`, `variants[]`, `relatedPlants`, `minPriceRsd`, `totalStock`) and `displayValue`/`isPlaceholder` behavior.
- **Catalog behavior:** query params/filters `q`, `category`, `group`, `light`, `minPrice`, `maxPrice`, `inStock`, `sort`, `page`; debounce search; category/group relationship; active chips/reset; pagination; result count.
- **Cart/stock/order logic:** `zh_cart_v1`, `CartContext` API (`items`, `count`, `subtotal`, `addItem`, `updateQty`, `removeItem`, `clear`), stock cap `stockQty > 0 ? stockQty : 9999`, out-of-stock inquiry path, backend stock source of truth (`INSUFFICIENT_STOCK`, atomic decrement).
- **Routes/contracts:** existing public/admin routes, `checkoutSchema`, `POST /api/orders`, UTM capture/submission, `/hvala?order=`, inquiry flow/contracts.
- **Content/language:** Serbian Latin copy and diacritics (`č, ć, đ, š, ž`); no invented facts; no raw `[PLACEHOLDER_*]`/`[POTVRDITI]` in public UI.
- **Accessibility baseline:** visible focus, keyboard support, 44px touch targets where applicable, `prefers-reduced-motion` respect, semantic labels/errors, and no hidden content behind fixed UI.

---

## 1) Hero Direction (Key Change)

### New direction

**Place the hero background image behind the hero content and navigation**, rather than using a side-by-side split panel. The hero should feel immersive and premium, but content legibility is the first priority.

### How to make it work cleanly

| Element | Direction | Readability rule |
|---|---|---|
| **Background image** | Full-width/large hero image behind content; choose crops with natural “quiet areas” for text (sky, soft foliage, depth blur, or darker/lighter uniform zones). | Never rely on raw photo contrast. Assume any part of the image can become bright/busy on different crops/devices. |
| **Navigation/header** | Header sits over the hero only with a controlled surface behind it: solid/translucent bar, gradient scrim, or compact nav panel with blur used sparingly and backed by sufficient opacity. On scroll, transition to solid header. | Nav links, logo, cart, and CTA must maintain strong contrast at all times. Avoid thin white text directly on photo. |
| **Hero copy block** | Place headline, lead, CTAs, and proof points inside a controlled surface layer: soft scrim behind text, glass/paper panel with high opacity, or gradient fade from left/right/bottom. | Text never sits directly on busy/dark/bright image areas without a dedicated contrast layer. Target WCAG AA minimum; aim higher for headline/CTA. |
| **Scrim/surface layering** | Use layered treatment: image → subtle color wash/gradient scrim → content surface/panel → text. Scrim should be directional and restrained, not a heavy black blanket. | Verify composed contrast (image + scrim + surface + text), not just token colors. |
| **CTAs** | Primary CTA remains solid clay accent with clear text contrast; secondary CTA on solid/light or clearly bounded surface. | No ghost CTA with thin border/text directly over unpredictable image areas. |
| **Responsive behavior** | On mobile, keep the same behind-image concept but increase surface opacity/area behind text; consider placing content lower or in a stronger panel. | 320–375px must remain readable without zooming; avoid tiny text over image details. |
| **Motion** | Optional very subtle image zoom/fade on load only when reduced-motion is not requested. | No parallax or aggressive motion that harms readability or causes motion discomfort. |

### What to avoid

- No split hero as the default direction for this audit’s recommendation.
- No text directly on photo without a controlled scrim/surface.
- No low-opacity “glass” panel where background detail makes text hard to read.
- No bright white nav links over bright sky/foliage without a backing surface.
- No carousel/slider hero that adds complexity without clear conversion value.

---

## 2) Broad General Audit — Whole Site

## 2.1 Visual Composition, Depth, and Character

### Current diagnosis

The site is clean and consistent but visually conservative. It uses warm botanical tokens and tidy cards, yet depth is limited by similar light surfaces, repeated border/radius patterns, predictable section cadence, and cautious image composition.

### Direction

- **Surface system:** use four clear planes — canvas (`bg-primary`), raised surface (`bg-surface`), muted/inset (`bg-secondary`), and deep anchor (`bg-deep`). Use deep surfaces sparingly for high-value CTA/proof/footer moments.
- **Depth without noise:** create depth through tonal layering, spacing, matte image frames, subtle shadows, and restrained scrims. Avoid heavy glassmorphism, neon gradients, blobs, or decorative AI patterns.
- **Proportion and tension:** mix 12-column asymmetry (7/5, 8/4, 5/7) with calm full-width moments. Not every section should be a card grid.
- **Typography hierarchy:** Newsreader for editorial/display moments, Plus Jakarta Sans for UI/body. Use stronger display scale sparingly, tighter heading tracking, and comfortable body line length.
- **Image treatment:** images should feel curated and natural. Use consistent crops, strong alt text, and occasional detail/support images. Never place critical text over unprotected photos.

## 2.2 Section Structure and Rhythm

### Recommended section rhythm

Each page should follow a clear narrative: **orient → build trust → present options → resolve action**.

| Section type | Purpose | Add | Keep minimal | Avoid |
|---|---|---|---|---|
| **Hero** | Immediate value and action | One clear headline, short lead, primary + secondary CTA, 1–3 proof cues | Extra paragraphs, sliders, many badges | Text over raw image, multiple competing CTAs |
| **Proof/trust** | Reduce uncertainty | Delivery/stock/contact/support cues, real process/value points | Long marketing claims | Invented awards, fake reviews, fake counters |
| **Category/collection** | Help users choose path | Clear category cards, short notes, direct links | Decorative overlays, too much metadata | Identical 3-card template repeated everywhere |
| **Featured products/services** | Show concrete offer | Curated selection, price/stock/status, clear CTA | Too many items at once | Dense grids without hierarchy |
| **Process/support** | Explain next step | Simple 3–4 step flow, support/contact card | Long process essays | Generic “how it works” filler |
| **FAQ/objection handling** | Answer real concerns | Short, practical answers | Duplicate questions | Fabricated policies/prices |
| **Closing CTA** | Convert | One clear action, calm reassurance | Multiple parallel CTAs | Aggressive banners, noisy backgrounds |

## 2.3 Content, Microcopy, and Messaging

### Add

- **Clear action microcopy:** “Dodaj u korpu”, “Pošalji upit”, “Nastavi na porudžbinu”, “Pogledaj detalje”.
- **Stock/delivery reassurance:** keep existing stock labels/rules; add calm microcopy like availability and delivery-confirmation notes where already supported.
- **Form guidance:** short hints for required fields, format expectations, and privacy/terms context.
- **Empty/error/success states:** specific, human, actionable messages.
- **Context chips/metadata:** category, light, availability, price-from — only when useful for decision-making.

### Shorten

- Long hero leads; keep to 1–2 short sentences.
- Repeated section descriptions that say the same thing as headings.
- Dense card descriptions; favor scannable titles and one supporting sentence.
- Legal/support copy where it becomes repetitive; keep it clear and structured.

### Avoid

- Generic phrases: “Dobrodošli na naš sajt”, “U svetu…”, “rešenje po meri” without specificity.
- Invented facts, prices, testimonials, years, counts, certifications, or partner claims.
- Raw placeholders in UI.
- Overly long paragraphs in cards or mobile hero areas.
- Duplicate CTAs with same label in the same viewport unless there is a clear reason.

## 2.4 What to Add vs. Remove/Keep Minimal

### Add

- Stronger hero scrim/surface system for behind-image composition.
- Section intro patterns with clear eyebrow/title/lead/action.
- Better empty/loading/error states with next steps.
- Subtle proof/support strips near commerce decisions.
- Consistent quantity/stock feedback in detail, drawer, and checkout.
- Optional “back to catalog” / recovery links on dead ends.

### Remove / Keep Minimal

- Remove repetitive decorative card wrappers where simple layout works.
- Keep motion minimal: no parallax, no autoplay carousels, no bouncing decorative elements.
- Keep badges/chips minimal and meaningful.
- Keep shadows soft; avoid heavy dark drop shadows.
- Keep icon usage purposeful; no icon-in-circle grid spam.
- Keep modal/drawer overlays simple and performant.

## 2.5 Animation and Micro-interaction Guidelines

### Principles

- **Purposeful:** motion should explain state change, hierarchy, or feedback.
- **Subtle:** 150–220ms micro, 280–420ms surface, 500–700ms major reveal only.
- **Reduced motion:** respect `prefers-reduced-motion`; provide non-motion equivalents. Global CSS reduction is a good baseline, but components should also avoid essential motion-only meaning.
- **Performance:** animate opacity/transform; avoid layout-thrashing properties. Use blur sparingly.

### Component guidance

| Interaction | Guideline |
|---|---|
| **Buttons/links** | Clear hover/focus/active/disabled/loading states. Color/outline change must not rely on hover alone. |
| **Cards** | Optional slight lift/image scale on hover; focus-visible ring equally clear. Entire card clickable only when semantics are clear. |
| **Reveal on scroll** | Use for major sections/cards, not every element. Stagger lightly. Disable movement for reduced motion. |
| **Drawers/modals/lightbox** | Fade/slide 200–320ms, focus trap, ESC close, overlay click, scroll lock, focus return to trigger. |
| **Form feedback** | Inline validation near field; submit loading state; success/error toast or inline status with `aria-live` where appropriate. |
| **Cart updates** | Immediate visible quantity/subtotal feedback; stock cap message calm and specific. |

## 2.6 Responsive Design Guidelines (Mobile, Tablet, Laptop, Wide)

### Breakpoint targets

Use verification at **320, 375, 768, 1024, 1280, 1440+**. Design behavior should be intentional at each range.

| Range | Layout behavior | Key checks |
|---|---|---|
| **Mobile 320–767** | Single-column flow; stacked CTAs; filters/drawers as overlays/sheets; cards full width or simple 2-up only when safe. | No horizontal overflow; 44px targets; readable hero text; form fields easy to tap; cart/checkout summary accessible. |
| **Tablet 768–1023** | 2-column where content is simple; complex purchase/form areas often remain stacked or 2-col with caution. | Avoid cramped 3-col cards; check header spacing; ensure image crops remain clean. |
| **Laptop 1024–1279** | Introduce sidebars/sticky summaries carefully; 3-up grids where card content fits. | Sticky offset below fixed header; line length control; no dense tiny metadata. |
| **Wide 1280–1440+** | 12-col compositions, 3–4 up product grids, generous rhythm inside 1320 container. | Prevent over-stretched text; maintain image quality; keep CTAs and key content anchored. |

### Responsive rules

- **No horizontal overflow** at any width. Test long Serbian product names, chips, prices, and form errors.
- **Line length:** body text ideally 45–75ch; do not let long paragraphs span full wide desktop columns.
- **Touch targets:** minimum 44x44px; at least 8px gap between adjacent tap targets.
- **Fixed UI:** header, mobile action bar, drawer footers, and sticky CTAs must not obscure content or focus.
- **Images:** use `width`/`height`, responsive `srcset/sizes` where appropriate, and crops tested at all breakpoints.
- **Content priority:** on mobile, show decision-critical content first (name, price, stock, CTA, key filters).

## 2.7 Accessibility and Cursor Rules

### Cursor rules

| Element | Cursor |
|---|---|
| Links, buttons, icon buttons, clickable cards, chips, tabs, selects, checkboxes, radios, summaries, steppers | `pointer` |
| Text inputs, search, email, tel, number, password, textarea | `text` |
| Static text, headings, labels, metadata, badges, prices, images, decorative icons | `default` |
| Disabled controls | `not-allowed` |
| Drag handles (if ever used) | `grab` / `grabbing` |

### Accessibility rules

- One clear H1 per page; logical heading order.
- Visible `:focus-visible` styles with sufficient contrast.
- Form errors inline and programmatically associated; submit failures announced clearly.
- Dialogs/drawers/lightboxes: focus trap, ESC, overlay close, restore focus.
- Color never the only indicator for stock/error/success.
- `prefers-reduced-motion` respected.
- Contrast checked on composed hero surfaces, not just flat tokens.

---

## 3) Page-by-Page and Component Audit

## Home

- **Hero:** Replace split with behind-image hero. Image behind content/nav, controlled scrim/surface for headline, lead, proof cues, and CTAs. Keep primary CTA dominant; secondary CTA bounded and legible.
- **Structure:** Hero → proof/value strip → category paths → featured products → services/support → FAQ/objections → closing CTA. Avoid repeating same card block rhythm.
- **Content:** Short, specific lead. Add 1–3 proof cues only if true. Avoid generic welcome copy.
- **Responsive:** Hero text panel/scrim should expand on mobile. Featured grid 1/2/4 across breakpoints. FAQ accordion tap targets >=44px.
- **Animation:** Subtle hero reveal, restrained card hover, no parallax. Reduced motion disables transforms.

## Catalog

- **Hero/intro:** Use compact intro with clear title, result context, and optional subtle behind-image band only if text has protected surface. Better: clean editorial intro without risky image text.
- **Structure:** Intro → toolbar/result count → filters + product grid → pagination/empty/error states.
- **Content:** Keep filter labels plain and useful. Active filter chips should be removable and readable.
- **Responsive:** Mobile filters in drawer/sheet; desktop sticky rail only when viewport height allows. Grid 1/2/3/4 depending on card density.
- **Animation:** Filter drawer transition subtle; no animated layout jumps on filter change.

## ProductCard

- **Structure:** Image, category/light metadata, name, latin name, stock, price-from/value, clear detail CTA.
- **Content:** Keep existing bindings; show short decision metadata only. Avoid long descriptions in cards.
- **Responsive:** Price and CTA must not collide at 320px. Image ratio consistent across grid.
- **Animation:** Image scale <=1.03 and soft lift on hover/focus; focus ring visible.
- **Cursor:** Whole card/link pointer; non-interactive metadata default.

## Plant Detail

- **Structure:** Gallery → purchase decision panel → care/specs → description → related products/support CTA.
- **Content:** Preserve all plant bindings. Add concise purchase reassurance near qty/CTA; keep care rows scannable.
- **Responsive:** Stack gallery above purchase panel on mobile; thumbnails horizontally scrollable or wrapped with 44px targets. Sticky purchase panel only on large screens if safe.
- **Animation:** Lightbox fade/slide; thumbnail active state; add-to-cart feedback via toast/inline confirmation.
- **Commerce rules:** Keep variant selection, stock clamp, 9999 fallback, out-of-stock inquiry path, and addItem payload unchanged.

## Cart Drawer

- **Structure:** Header/count/close → line items → subtotal/delivery note → primary checkout CTA → secondary continue shopping.
- **Content:** Show name, latin, variant, unit price, line total, stock cap message. Keep delivery note factual.
- **Responsive:** Full-width on small mobile; max drawer width on desktop. Qty controls and remove button must have spacing.
- **Animation:** Slide-in from right with overlay fade; reduced motion uses instant or minimal fade.
- **Behavior:** Preserve CartContext API, stock caps, remove/update, and route to `/porudzbina`.

## Checkout

- **Structure:** Intro/reassurance → contact → delivery → payment → review/confirm → sticky summary.
- **Content:** Short step descriptions; clear error messages; trust microcopy near submit. Keep terms/privacy links.
- **Responsive:** Single column on mobile; summary below or collapsible but accessible. Two-column on laptop/wide with sticky summary.
- **Animation:** Minimal; focus movement on validation errors should be managed accessibly.
- **Contracts:** Preserve `checkoutSchema`, payment methods/labels, UTM, `POST /api/orders`, clear cart, navigate `/hvala?order=`.

## Services

- **Structure:** Hero/intro with protected image or solid editorial band → services grid → project/gallery proof → process → consultation CTA.
- **Content:** Keep service descriptions concrete. Project gallery captions short; indicate illustrative images where applicable.
- **Responsive:** Service cards 1/2-col; gallery 1/2/3-col. Lightbox controls must be touch-safe.
- **Animation:** Subtle card hover and lightbox transitions; no autoplay gallery.

## About

- **Structure:** Hero/intro → story → values → approach/team → closing CTA.
- **Content:** Keep authentic, calm tone. Avoid inflated claims. Use short paragraphs and strong headings.
- **Responsive:** Story image/text stack on mobile; values/approach 1/2/3-col depending on width.
- **Animation:** Minimal reveals only; content should read well without motion.

## Contact

- **Structure:** Intro → contact details/support expectations → inquiry form → optional map/location area if available and non-intrusive.
- **Content:** Add helpful “what to include in your message” microcopy. Keep response expectations realistic or omit if unknown.
- **Responsive:** Form and details stack on mobile; two columns on desktop. Inputs full width, clear labels/errors.
- **Animation:** Form submit loading/success/error feedback; no distracting field motion.

## Footer

- **Structure:** Brand/value statement → navigation → support/legal → contact/social → bottom bar.
- **Content:** Keep real contact/social only; neutral fallback when missing. No invented facts.
- **Responsive:** 4/2/1 column flow. Links and contact items must wrap cleanly.
- **Animation:** Simple color/focus transitions only.

## Supporting Pages

| Page | Audit direction |
|---|---|
| **Thank You (`/hvala`)** | Clear confirmation, order number from query param, next steps, and CTA back to catalog/contact. Keep calm, trustworthy layout. |
| **404** | Helpful recovery: home, catalog, contact. Short message, no dead end. |
| **Privacy Policy** | Readable long-form layout, max line length, clear section headings, last-updated/status copy preserved as-is. |
| **Terms** | Same readable legal pattern; clear purchase/delivery/reclamation sections, no legal inventions. |
| **Admin pages** | Out of public redesign scope except consistency awareness; do not break admin routes/bindings. |

---

## 4) Priority Roadmap

### P0 — Must address first

1. **Hero redesign direction:** implement behind-image hero with controlled scrim/surface layering and verified contrast for nav/text/CTAs.
2. **Responsive safety:** fix/verify overflow, tap targets, sticky offsets, and mobile readability at 320/375.
3. **Accessibility:** focus-visible, dialog behaviors, form errors, reduced motion, composed contrast checks.

### P1 — High-value improvements

1. **Section rhythm:** break repetitive card stacks; introduce clearer narrative flow.
2. **Commerce clarity:** strengthen ProductCard, Plant Detail, Cart Drawer, Checkout decision hierarchy.
3. **Content refinement:** shorten repetitive copy, add useful microcopy, remove filler.

### P2 — Polish

1. **Motion system:** consistent subtle transitions and state feedback.
2. **Visual depth:** richer but restrained surface/material layering.
3. **Content support blocks:** FAQ, trust/reassurance, and recovery states refined.

---

## 5) Final QA Checklist for Future Implementation

- [ ] Behind-image hero keeps nav/text/CTAs readable over bright/busy areas using controlled scrim/surface layering.
- [ ] No horizontal overflow at 320/375/768/1024/1280/1440+.
- [ ] Touch targets >=44px and adjacent spacing >=8px.
- [ ] Focus-visible, keyboard nav, focus trap/return for drawer/modal/lightbox.
- [ ] `prefers-reduced-motion` disables non-essential movement.
- [ ] Catalog filters/query params/pagination unchanged.
- [ ] CartContext/localStorage/stock clamp/9999 fallback unchanged.
- [ ] Checkout schema/UTM/POST `/api/orders`/`/hvala?order=` unchanged.
- [ ] Serbian Latin copy preserved; no invented facts; no raw placeholders.
- [ ] Empty/loading/error/success states are clear and actionable.