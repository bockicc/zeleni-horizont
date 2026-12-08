# REDESIGN AUDIT V3 — Zeleni Horizont
## Principal Frontend Redesign Audit & Architectural Blueprint

**Status:** Audit/blueprint only. **No application code modified.**  
**Authoring lens:** Principal frontend engineer — flagship luxury commerce, high-conversion UX, design-system rigor, accessibility, and maintainable component architecture.  
**Objective:** Replace the remaining MVP/generic layout patterns with a high-craft, cohesive, commercially polished visual system across every public view, while preserving all existing behavior and data contracts.

---

## 0. Executive Decision

### What stays
Only the following are immutable in this redesign phase:
- **Plant/catalog data bindings** and rendered fields: `nameSr`, `latinName`, `slug`, `description`, `shortDescription`, `images[]`, `category`, `lightRequirement`, `watering`, `frostResistance`, `maxHeight`, `maxWidth`, `variants[]` (`id`, `label`, `heightRange`, `sku`, `priceRsd`, `stockQty`), `relatedPlants`, `minPriceRsd`, `totalStock`.
- **Catalog filters/query params and behavior:** `q`, `category`, `group`, `light`, `minPrice`, `maxPrice`, `inStock`, `sort`, `page`; debounced search, category/group relationship, active chips, reset, pagination, result count.
- **Cart logic and contract:** `CartItem` shape, `zh_cart_v1` localStorage key/behavior, `CartContext` API (`items`, `count`, `subtotal`, `addItem`, `updateQty`, `removeItem`, `clear`).
- **Stock validation rules:** add/qty clamp by real `stockQty` when `stockQty > 0`, fallback max `9999` when stock is not a positive constraint; out-of-stock blocks add and routes to inquiry path; backend remains source of truth (`INSUFFICIENT_STOCK`, atomic decrement).
- **Routes:** `/`, `/katalog`, `/katalog/:slug`, `/usluge`, `/o-nama`, `/kontakt`, `/porudzbina`, `/hvala`, `/politika-privatnosti`, `/uslovi-koriscenja`, `*`; admin routes unchanged.
- **Serbian Latin copy/content sources:** existing copy, `siteConfig`, navigation, FAQ/services/about/projects/legal data, `displayValue`/`isPlaceholder` behavior. No invented facts. No raw `[PLACEHOLDER_*]` or `[POTVRDITI]` exposed in public UI.
- **Backend order/API contracts:** `checkoutSchema`, `POST /api/orders` payload, UTM capture/submission, `/hvala?order=` confirmation, inquiry form contract, existing endpoints and response handling.

### What changes
Everything visual and structural: layout composition, block order, section rhythm, grids, cards, surfaces, typography, spacing, iconography treatment, motion, states, component API styling patterns, and page-level information hierarchy.

---

## 1. Strict Rules (Non-Negotiable)

### Rule 1 — Hero composition & first-screen legibility
- **Keep the user’s chosen hero composition** on Home: editorial split, strong brand statement, primary/secondary CTA, supporting proof/value cues.
- **Cleanly separate navigation and hero text/CTAs from the background photo.** No nav links, headings, subtitles, or CTAs may sit over busy/dark image areas.
- **Implementation direction:** header remains on a solid, high-contrast surface. Home hero uses a solid text panel (canvas/surface) and a separate image panel/media frame. Any text over image is forbidden except non-essential decorative caption placed inside a solid/blurred chip with AA contrast — preferably avoid entirely.
- **First-screen contrast target:** WCAG AA minimum; aim for AAA on primary nav/headline/CTA. Verify against light/dark photo variance by never depending on photo.

### Rule 2 — Complete structural redesign across every page
- Redesign **layout structure, block order, cards, grids, and visual hierarchy** across all public views: Home below hero, Catalog, ProductCard, Plant Detail, Cart Drawer, Checkout, Navigation, Footer, Services, About, Contact, Thank You, 404, Privacy, Terms.
- No section should feel like the old MVP “stacked card blocks”. Every page gets intentional composition, clear hierarchy, and commercial polish.

### Rule 3 — Cursor discipline
| Element state | Cursor |
|---|---|
| Links, buttons, icon buttons, clickable cards, chips, accordions/summaries, tabs, selects, checkboxes, radios, qty +/- controls | `pointer` |
| Text inputs, textarea, number/search/email/tel/password fields | `text` |
| Static headings, paragraphs, labels, metadata, badges, prices, images, decorative icons | `default` |
| Disabled interactive controls | `not-allowed` |
| Drag handles (future/admin only) | `grab` / `grabbing` |

Enforce via global base rules + component classes; children of interactive elements inherit.

### Rule 4 — Preserve behavior and contracts
No changes to data fetching contracts, query param names, cart/storage logic, stock validation, route paths, Serbian Latin copy, or backend order/API payloads. Visual redesign may recompose UI, but must wire into existing hooks, handlers, schemas, and data.

---

## 2. Design Audit — Current State (What to Replace)

### Global
- **MVP rhythm:** repeated rounded bordered cards, similar section paddings, predictable two-column blocks.
- **Insufficient premium signal:** surfaces and typography are improved but still feel component-library default in places.
- **Commerce hierarchy:** price, stock, variant, and CTA need stronger decision architecture, especially on detail and checkout.
- **Catalog:** functional filters but still conventional sidebar + grid; needs stronger merchandising, active-state clarity, and editorial framing.
- **Cart/Checkout:** clean but utilitarian; needs luxury retail confidence, clearer progress/summary, and better reassurance.

### Page-specific
- **Home below hero:** category/featured/services/FAQ/CTA are coherent but still modular blocks; need stronger narrative flow and visual anchors.
- **Catalog:** product grid and filter rail need sharper hierarchy, better card media ratio, stronger result toolbar, refined empty/loading states.
- **Plant Detail:** purchase panel should feel like a considered product decision surface; care/specs and related products need richer editorial layout.
- **Cart Drawer:** needs premium line-item layout, clearer totals/stock messaging, and better empty state.
- **Checkout:** needs stronger step/section structure, trust/reassurance, payment card polish, and summary clarity.
- **Supporting pages:** should share the same system but not look templated; each needs a distinct hero/content composition.

---

## 3. V3 Visual System — “Botanical Atelier”

### 3.1 Design principles
1. **Editorial commerce:** catalog as curated collection, not database dump.
2. **Tactile calm:** paper/linen surfaces, fine borders, restrained shadow, natural depth.
3. **Confident hierarchy:** one dominant action per surface; obvious price/stock/variant/CTA.
4. **Living photography:** plants are hero content; UI frames, never competes.
5. **Trust through craft:** precise spacing, alignment, states, and copy presentation.

### 3.2 Color tokens
| Token | Value | Use | Contrast note |
|---|---:|---|---|
| `--bg-canvas` | `#F5F1E8` | main background | warm paper |
| `--bg-surface` | `#FCFAF6` | cards, panels, inputs | primary surface |
| `--bg-muted` | `#EBE3D5` | alternate sections, chips | subtle contrast |
| `--bg-deep` | `#1C2A21` | footer, dark CTA, overlays | inverse text |
| `--bg-deep-2` | `#24362A` | deep hover/gradient | inverse |
| `--text-primary` | `#19231B` | main text | AA+ on canvas/surface |
| `--text-secondary` | `#596359` | secondary text | AA on light surfaces |
| `--text-inverse` | `#F6F2EA` | text on deep | AA+ |
| `--brand` | `#2F5C39` | brand, links, active | AA on light |
| `--brand-hover` | `#244A2F` | hover/active | |
| `--accent` | `#C86A4A` | primary CTA | white text AA |
| `--accent-hover` | `#B55B3E` | CTA hover | |
| `--moss` | `#7C8F63` | secondary accent | decorative/limited text |
| `--border` | `#D9CFC0` | default borders | |
| `--border-strong` | `#BFB3A2` | active/focus-adjacent | |
| `--success` | `#2E7D32` | in stock | |
| `--warning` | `#C77700` | low stock | |
| `--danger` | `#B3261E` | error/out of stock | |

**Rules:** 60% canvas/surface, 30% muted/deep structure, 10% clay/moss accent. No pure black/white. No gradients behind body text.

### 3.3 Typography
| Role | Family | Usage |
|---|---|---|
| Display / H1-H2 / key prices optional | Newsreader, Georgia, serif | editorial authority, Latin Extended |
| UI / body / controls / metadata | Plus Jakarta Sans, system-ui, sans-serif | clarity and commerce |

| Token | Size/line | Use |
|---|---:|---|
| Display | clamp(2.75rem,6vw,5.4rem)/0.94 | Home hero |
| H1 | clamp(2.25rem,4.4vw,4rem)/1.02 | page hero |
| H2 | clamp(1.9rem,3vw,3rem)/1.1 | section |
| H3 | clamp(1.4rem,2vw,2rem)/1.2 | card/subsection |
| Body LG | 1.125rem/1.75 | leads |
| Body | 1rem/1.7 | default |
| Small | 0.875rem/1.6 | metadata |
| Micro | 0.75rem/1.5 | labels/chips, tracked |

**Rules:** short punchy headings; no generic AI phrasing; Serbian Latin diacritics flawless; numeric values tabular where helpful.

### 3.4 Spacing, grid, radius, elevation
- **Spacing scale:** 4/8/12/16/24/32/48/64/80/96/128.
- **Container:** 1320px max, 16/24/32/48px horizontal padding.
- **Grid:** 12-col desktop, 8-col tablet, 4-col mobile. Catalog 12-col with 3-col filter rail / 9-col results.
- **Radii:** 8 input/button/chip, 12 small card, 16 card, 24 media/feature, 999 pill. Signature asymmetric corner only for selected hero/media/feature surfaces.
- **Elevation:** border-first. `shadow-soft` for resting cards, `shadow-lift` for hover, `shadow-overlay` for drawer/modal. No heavy dark shadows.

### 3.5 Motion
- 150–220ms micro, 280–420ms surfaces, 500–700ms reveals.
- Easing: `cubic-bezier(.2,.8,.2,1)`.
- Hover: subtle lift + border/shadow/image scale <=1.03.
- `prefers-reduced-motion`: disable transforms/parallax/smooth reveal movement.

---

## 4. Component Architecture Blueprint

### 4.1 Foundations (refactor targets)
- `styles/index.css`: token CSS vars, base typography, focus, cursor rules, reduced motion, utility/component layers.
- `tailwind.config.ts`: map tokens, fonts, shadows, radii, container, spacing extensions if needed.
- `ui/`: primitives only, no page business logic.

### 4.2 Primitive/component map
| Component | Responsibility | Key states |
|---|---|---|
| `Button` | primary/secondary/ghost/danger/link variants, loading, icon | default/hover/focus/active/disabled/loading |
| `Input/Textarea/Select/Checkbox` | form controls with labels/errors/hints | default/hover/focus/error/disabled |
| `Badge/StockBadge` | status/metadata | in stock/low/out/default |
| `ProductCard` | merchandising card; binds plant list item fields | default/hover/focus/out-of-stock/loading skeleton |
| `QuantityStepper` | cart/detail qty control, min/max/stock cap | default/boundary/disabled/focus |
| `FilterChip` | removable active filter | default/hover/focus |
| `SectionHeading` | eyebrow/title/description/align | default |
| `EmptyState/ErrorState/Skeleton` | system states | default |
| `CartDrawer` | cart review/edit/CTA | open/closed/empty/stock-limited |
| `Toast` | feedback | success/error/info |
| `Lightbox` | gallery | open/nav/close/focus trap |

### 4.3 Data-binding preservation map
| UI area | Existing bindings/logic to wire unchanged |
|---|---|
| Catalog grid | `plants` query, `ProductCard` props, `minPriceRsd`, `totalStock`, `images[0]`, `category.nameSr`, `lightRequirement` |
| Catalog filters | URLSearchParams `q,category,group,light,minPrice,maxPrice,inStock,sort,page`, debounce, `PLANT_CATEGORIES/GROUPS/LIGHT_REQUIREMENTS` |
| Product detail | `api /plants/:slug`, variant selection, `qty` clamp by `stockQty/9999`, `addItem`, inquiry URL params, related plants, care rows |
| Cart drawer | `useCart()` items/count/subtotal/updateQty/removeItem, stock max, line totals, routes |
| Checkout | `checkoutSchema`, `PAYMENT_METHODS/LABELS`, `getUtm`, `api POST /orders`, clear cart, navigate `/hvala?order=` |
| Contact form | `inquirySchema`, `SERVICE_TYPES`, UTM, item/variant query params, `/inquiries` |
| Navigation/footer | `publicNav`, `siteConfig`, `displayValue/isPlaceholder` |

---

## 5. Page-by-Page Structural Blueprint

## 5.1 Navigation (Header + Mobile Menu + Mobile Action Bar)
**Current issue:** functional but ordinary.  
**V3 structure:**
- Solid paper header, subtle border-bottom, compact on scroll. No transparency over hero images.
- Left: brand mark + wordmark + small descriptor. Center/right: nav links. Far right: cart icon + primary CTA.
- Nav active state: text brand + understated indicator line/background.
- Mobile menu: right drawer/sheet, large tap targets, clear sectioning, contact CTA, focus trap, ESC/overlay close.
- Mobile action bar: keep only where useful, never overlap checkout/footer; preserve current route logic.

**Acceptance:** nav links always readable on first screen; cart count announced; keyboard/focus correct.

## 5.2 Home (Below Hero, hero composition preserved)
**Hero (Rule 1):** keep editorial split composition. Left solid text panel: eyebrow, H1, lead, primary/secondary CTAs, proof strip. Right separate media panel: image only, rounded frame, optional solid caption chip outside image or below frame. No text over photo.
**Below hero redesign:**
1. **Value/Proof band** — 3 concise proof points in structured strip; solid surface.
2. **Category Atlas** — redesigned from overlay-heavy tiles to editorial collection cards: image top/media block, solid content area below or beside; clear category label, note, CTA. Preserve group links and data.
3. **Featured Plants** — curated 4-up grid with strong section header, “Svi proizvodi” action; use existing query/bindings.
4. **Services/Method** — alternating editorial split: image + structured service list/cards; preserve `services` data.
5. **FAQ + guidance** — two-column: FAQ accordion + support/contact card; preserve `faqItems`.
6. **Closing CTA** — deep forest solid surface, high contrast, no photo-behind-text requirement risk; optional decorative texture only.

## 5.3 Catalog (major redesign)
**Structure:**
- **Page intro:** compact editorial header with title, lead, and context/quick help panel; no decorative hero photo behind text.
- **Toolbar:** result count, active chips, sort, mobile filter trigger. Sticky only where it doesn’t crowd.
- **Filter rail:** desktop left rail (sticky). Mobile drawer/sheet with apply/reset. Preserve all params and behavior.
- **Product grid:** 2/3/4 responsive cards with consistent media, strong name/latin/price/stock hierarchy.
- **Pagination:** clear, accessible, preserves query.
- **Empty/error/loading:** premium calm states with clear next action.

**ProductCard V3:**
- Media: fixed ratio, clean frame, subtle hover zoom.
- Content: category/light chips, name, latin, stock, price-from/value, CTA.
- Hierarchy: name > price > stock > metadata.
- Entire card clickable to detail, but secondary controls remain explicit if added.
- Out-of-stock: visually muted but readable; no disabled dead-end.

## 5.4 Plant Detail (major redesign)
**Structure:**
- Breadcrumb/back + compact status.
- **Main purchase module:** gallery left, decision panel right. 
- **Gallery:** main image, thumbnails, lightbox; no cropping surprises.
- **Decision panel:** category/light, H1 name, latin, price, stock badge, variant selector, qty stepper, primary CTA or inquiry CTA, stock limit microcopy, post-add actions.
- **Knowledge section:** care/spec grid, description/lead, advice/support card.
- **Related plants:** curated grid, same ProductCard.

**Preserve:** variant/stock logic, `addItem` call shape, inquiry params, related plants, care fields.

## 5.5 Cart Drawer
**Structure:**
- Header: title, count, close.
- Scrollable line items: image, name/latin, variant, unit price, qty stepper, line total, remove.
- Footer: subtotal, delivery note, primary checkout, secondary continue shopping.
- Empty: elegant empty state with catalog CTA.
- Stock cap feedback inline, non-aggressive.

## 5.6 Checkout
**Structure:**
- Page intro with confidence copy.
- Two-column desktop: form flow left, sticky summary right. Single column mobile with summary after sections or collapsible summary pattern — but keep visible confidence.
- Sections: Contact, Delivery, Payment, Review/confirm.
- Payment as selectable cards with radio semantics.
- Summary: items, subtotal, delivery TBD, total for items, support block.
- Error handling: inline field errors + form-level error summary/alert.

**Preserve:** all field names, validation schema, UTM, submit, clear/navigate, terms/privacy links.

## 5.7 Footer
- Deep forest background, high contrast, structured 4-column desktop / stacked mobile.
- Brand/story, navigation, legal/useful, contact.
- Real contact/social only; neutral fallback if missing. No invented facts.
- Bottom bar: copyright, descriptor, optional credit.

## 5.8 Supporting Pages
| Page | V3 structure | Preserve |
|---|---|---|
| Services | split hero, services grid, project/gallery proof, process, CTA | `services`, `projects`, lightbox behavior, copy/routes |
| About | split hero, story, values, team/approach, CTA | `values`, `approach`, copy/images/routes |
| Contact | intro + contact info/support card + form panel | `ContactForm` logic, `siteConfig` display/fallback behavior |
| Thank You | confirmation card, order number, next steps, CTAs | `order` query param, routes |
| 404 | recovery panel, helpful CTAs | routes/copy |
| Privacy/Terms | legal hero/header + readable content card | existing copy, noindex/path where set |

---

## 6. Interaction, State, and Accessibility Matrix

### 6.1 States
- **Buttons:** default, hover, focus-visible, active, disabled, loading. Loading uses spinner + `aria-busy`; preserves label context.
- **Inputs:** default, hover, focus, filled, error, disabled. Error text linked by `aria-describedby`.
- **Cards:** hover lift/zoom, focus-visible ring, active press.
- **Stepper:** boundary disables at min/max; live/visible stock cap message.
- **Drawer/modal/lightbox:** focus trap, ESC close, overlay click, scroll lock, return focus.
- **Filters:** active chip removable, clear-all, price invalid feedback.

### 6.2 Accessibility
- Landmarks: `header`, `nav`, `main`, `footer`.
- One H1 per page; logical heading levels.
- Skip link, visible focus, 44px targets, AA contrast.
- `aria-live="polite"` for result count/cart feedback where appropriate.
- `prefers-reduced-motion` honored.
- Form labels/errors/required states accessible.

---

## 7. Implementation Plan (when approved)

### Phase A — Foundation
1. Token pass in `tailwind.config.ts` and `styles/index.css`.
2. Normalize primitives: Button/Input/Textarea/Select/Checkbox/Badge/Skeleton/Toast/EmptyState/ErrorState.
3. Add/standardize QuantityStepper, FilterChip, Section shell patterns if needed.

### Phase B — Global shell
1. Header/MobileMenu/MobileActionBar/BackToTop/Footer/SiteLayout.
2. Ensure nav/hero first-screen legibility rule globally.

### Phase C — Commerce core
1. Catalog toolbar/filter rail/grid/pagination/states.
2. ProductCard + StockBadge.
3. Plant Detail gallery/purchase/info/related.
4. CartDrawer.
5. Checkout.

### Phase D — Content pages
1. Home below hero + CTA.
2. Services/About/Contact.
3. ThankYou/404/Privacy/Terms.

### Phase E — QA
1. `npm run build --workspace shared`
2. `npm run build --workspace client`
3. Responsive pass 320/375/768/1024/1440.
4. Keyboard/focus/contrast/reduced-motion pass.
5. Data-flow smoke: catalog filters, detail add-to-cart, stock cap, checkout submit, contact submit.

---

## 8. Risk Register & Guardrails

| Risk | Guardrail |
|---|---|
| Breaking cart/checkout contracts | No changes to context API, schema fields, payload, routes, storage key |
| Breaking catalog filters | Preserve query param names and URL behavior exactly |
| Visual regression on stock logic | Keep stock/9999 cap logic untouched; only restyle controls/messages |
| Placeholder/factual leakage | Keep `displayValue/isPlaceholder`, no invented content, no raw placeholders |
| First-screen unreadable text | Solid nav/text surfaces; no image-under-text in hero |
| Over-animation | Reduced-motion support, subtle durations |

---

## 9. Definition of Done

- REDESIGN_AUDIT_V3.md approved before code changes.
- All public pages redesigned with consistent V3 system.
- No regression in routes, data bindings, filters, cart, stock rules, order/contact flows.
- Cursor rules enforced.
- Shared/client builds pass.
- Responsive and accessibility baseline verified.