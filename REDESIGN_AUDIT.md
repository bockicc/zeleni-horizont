# Zeleni Horizont – Complete Redesign Audit & Blueprint

**Status:** Proposal only – no application code modified.  
**Scope:** Fresh layout structure, visual identity, color palette, typography, spacing system, component hierarchy, and UX flows across all pages and views.  
**Primary views:** Home, Catalog, Plant Detail, Cart Drawer, Checkout, Navigation, Footer, Cards.  
**Supporting views covered:** Services, About, Contact, Thank You, 404, Privacy Policy, Terms, Admin shell (light guidance only; admin flows/data unchanged).

---

## 1. Redesign Goals

- **Bold, cohesive, high-craft:** Move from a refined MVP to a distinctive botanical editorial experience that feels intentional, calm, and premium.
- **Preserve substance:** Keep every existing plant/catalog/informational content field and all current data bindings intact.
- **Preserve commerce logic:** Keep existing cart, stock validation, checkout payload, order/API flows, and routing behavior intact.
- **Improve usability:** Clearer hierarchy, stronger purchase confidence, better scanability, and polished interactive feedback.
- **Accessible by default:** WCAG 2.2 AA contrast, visible focus, keyboard/focus-trap behavior, reduced-motion support, semantic landmarks.

---

## 2. Non-Negotiable Preservation Contract

### 2.1 Data & Content Bindings (Must Keep)

| Area | Existing binding/content to preserve |
|---|---|
| **Catalog/Plant data** | `nameSr`, `latinName`, `slug`, `description`, `shortDescription`, `images[]`, `category`, `lightRequirement`, `watering`, `frostResistance`, `maxHeight`, `maxWidth`, `variants[]` (`id`, `label`, `heightRange`, `sku`, `priceRsd`, `stockQty`), `relatedPlants`, `minPriceRsd`, `totalStock`. |
| **Catalog filters/URL** | Query params and behavior: `q`, `category`, `group`, `light`, `minPrice`, `maxPrice`, `inStock`, `sort`, `page`. Debounced search, category/group interaction, pagination, reset. |
| **Cart** | `CartItem` shape and storage key behavior (`zh_cart_v1`): `plantId, variantId, slug, nameSr, latinName, variantLabel, sku, unitPriceRsd, quantity, imageUrl, stockQty`. `CartContext` API: `items, count, subtotal, addItem, updateQty, removeItem, clear`. |
| **Stock rules** | Stock-aware caps: if `stockQty > 0` cap by stock, else fallback cap `9999`; out-of-stock blocks add and shows inquiry path; backend remains source of truth (`INSUFFICIENT_STOCK`, atomic decrement). |
| **Checkout/Order** | Existing `checkoutSchema` and `POST /api/orders` payload: customer/contact/delivery fields, `paymentMethod`, `acceptTerms`, `items[{variantId,quantity}]`, UTM fields. Existing order confirmation route `/hvala?order=...`. |
| **Routes** | Keep current public routes: `/`, `/katalog`, `/katalog/:slug`, `/usluge`, `/o-nama`, `/kontakt`, `/porudzbina`, `/hvala`, `/politika-privatnosti`, `/uslovi-koriscenja`, `*`; admin routes unchanged. |
| **Content sources** | Keep `siteConfig`, FAQ/services/navigation/legal data, category/group constants, Serbian Latin copy, placeholders/`[POTVRDITI]` rules (no invented business facts; no raw placeholder display in UI). |

### 2.2 Functional Flows (Must Keep)

- **Browse → Filter → Detail → Add to cart → Checkout → Thank you** remains intact.
- **Cart persistence** in localStorage and cart drawer behavior remain intact.
- **Variant selection** drives price/SKU/stock/quantity max.
- **Out-of-stock inquiry** path to contact with item/variant context remains intact.
- **Checkout validation** (client + shared schema) and server order creation/stock checks remain intact.
- **UTM capture** and submission remain intact.
- **Admin/API contracts** unchanged; redesign targets public storefront first.

---

## 3. Visual Direction: “Botanical Atlas”

A high-craft editorial nursery identity: part field guide, part design studio, part trusted local grower. The interface should feel like a carefully composed catalog printed on warm paper, brought to life with modern motion and precise commerce UX.

### Design Principles

1. **Rooted, not rustic cliché:** Natural materials, but sharp composition and modern clarity.
2. **Editorial confidence:** Large type, strong grids, deliberate asymmetry, generous breathing room.
3. **Tactile calm:** Warm surfaces, subtle grain/paper texture, soft shadows, no neon/glossy AI effects.
4. **Commerce clarity:** Buying actions, stock, price, and quantity are always obvious.
5. **Living imagery:** Plant photography is the hero; UI frames it, never competes with it.

### What to Avoid

- Generic SaaS green gradients, purple accents, glassmorphism overload, fake 3D blobs.
- Default card-grid-everywhere layouts with identical radii and shadows.
- Loud badges, too many borders, tiny gray text, cramped filter panels.
- Decorative icons that add noise without meaning.

---

## 4. Color Palette & Tokens

### 4.1 Core Palette (Fresh, Bold, Natural)

| Token | Hex | Use | Notes |
|---|---:|---|---|
| `--bg-canvas` | `#F4F1EA` | Page background | Warm paper, primary canvas |
| `--bg-surface` | `#FFFDFC` | Cards, inputs, drawers | Clean elevated surface |
| `--bg-muted` | `#EAE4D8` | Section alternates, chips | Stone/sand |
| `--bg-deep` | `#1E2B22` | Footer/feature bands/overlays | Deep forest ink |
| `--text-primary` | `#1B241D` | Primary text | High contrast |
| `--text-secondary` | `#596258` | Secondary text | AA on light surfaces |
| `--text-inverse` | `#F7F4EE` | Text on deep backgrounds | AA on deep |
| `--brand-forest` | `#2F5B3A` | Primary brand/actions/links | Mature green |
| `--brand-forest-hover` | `#244A2F` | Hover/active | Darker, clear |
| `--accent-clay` | `#C96B4B` | Primary CTA accent, highlights | Warm terracotta |
| `--accent-clay-hover` | `#B45C3F` | Hover/active | |
| `--accent-moss` | `#7A8C5A` | Secondary botanical accent | Use sparingly |
| `--border-soft` | `#DDD5C8` | Default borders | Warm, low contrast |
| `--border-strong` | `#B8AEA0` | Focused/active borders | |
| `--success` | `#2E7D32` | In stock/success | Existing semantic intent preserved |
| `--warning` | `#C77700` | Low stock/warnings | Slightly warmer |
| `--danger` | `#B3261E` | Errors/out of stock | Clear but not neon |

### 4.2 Usage Rules

- **60 / 30 / 10:** Canvas/surfaces 60%, deep forest/muted stone 30%, clay accent 10%.
- **CTA rule:** One primary clay CTA per major section; secondary actions use forest outline/ghost.
- **Dark sections:** Use `bg-deep` with inverse text and restrained clay/moss accents.
- **No pure black/white:** Use ink/paper tones for warmth.
- **Contrast:** All body text >= 4.5:1; large text/UI icons >= 3:1; verify over imagery.

---

## 5. Typography

### 5.1 Typeface System

| Role | Font | Weight/Style | Why |
|---|---|---|---|
| Display / H1-H2 | **Newsreader** (variable, serif) | 400–700, optical sizes, occasional italic accent | Editorial, botanical, premium; strong personality |
| Headings / UI emphasis | **Newsreader** or compact serif use | 500–600 | Cohesive hierarchy |
| Body / UI / Controls | **Plus Jakarta Sans** (variable) | 400–700 | Clean, readable, already in project, Latin Extended compatible |
| Numeric/price emphasis (optional) | Plus Jakarta Sans tabular/semibold | 600 | Clear commerce values |

**Fallbacks:** `Newsreader: Georgia, 'Times New Roman', serif`; `Plus Jakarta Sans: system-ui, -apple-system, sans-serif`.  
**Requirement:** Latin Extended (`č ć đ š ž`) for all used fonts and weights.

### 5.2 Type Scale (Fluid)

| Token | Desktop | Mobile | Use |
|---|---:|---:|---|
| `display` | 72/0.95 | 44/1.0 | Home hero |
| `h1` | 56/1.02 | 36/1.08 | Page hero |
| `h2` | 40/1.1 | 30/1.15 | Section heading |
| `h3` | 28/1.2 | 24/1.25 | Card/subsection |
| `h4` | 22/1.3 | 20/1.35 | Minor heading |
| `body-lg` | 18/1.7 | 17/1.7 | Lead paragraphs |
| `body` | 16/1.7 | 16/1.7 | Default body |
| `body-sm` | 14/1.6 | 14/1.6 | Metadata/support |
| `caption` | 12/1.5 | 12/1.5 | Labels, chips, legal/meta |

**Typographic rules:** Use serif italics sparingly for botanical/poetic emphasis; keep UI labels in sans; prices in semibold sans; avoid all-caps everywhere except tiny eyebrows/chips.

---

## 6. Spacing, Layout & Grid

### 6.1 Spacing Scale (8px base)

| Token | Value | Use |
|---|---:|---|
| `space-1` | 4px | micro gaps |
| `space-2` | 8px | tight inline |
| `space-3` | 12px | compact |
| `space-4` | 16px | default |
| `space-5` | 24px | card padding |
| `space-6` | 32px | block gap |
| `space-7` | 48px | section inner |
| `space-8` | 64px | section |
| `space-9` | 96px | major hero/section desktop |

### 6.2 Layout

- **Container:** `max-width: 1320px`, side padding 16/24/32px.
- **Grid:** 12-column desktop, 8-column tablet, 4-column mobile.
- **Section rhythm:** Hero 96–120px top/bottom, standard sections 72–96px, compact 48–64px.
- **Cards:** Default padding 24px, compact 16px, roomy 32px.
- **Border radii:** `sm 6px` (chips), `md 10px` (inputs/buttons), `lg 16px` (cards), `xl 24px` (feature/media), `pill 999px`. Keep selective asymmetry only on signature feature cards/images (one corner treatment), not every element.

### 6.3 Elevation & Surfaces

| Token | Value | Use |
|---|---|---|
| `shadow-none` | none | flat/inline |
| `shadow-soft` | `0 8px 24px rgba(27,36,29,.06)` | cards |
| `shadow-lift` | `0 20px 50px rgba(27,36,29,.10)` | hover/floating |
| `shadow-overlay` | `0 24px 80px rgba(27,36,29,.18)` | drawers/modals |

---

## 7. Component Hierarchy & Design System

### 7.1 Foundations

- **Tokens:** color, type, spacing, radius, shadow, motion, z-index, container.
- **Primitives:** `Button`, `IconButton`, `LinkButton`, `Input`, `Textarea`, `Select`, `Checkbox`, `RadioCard`, `Badge`, `Chip`, `Price`, `StockStatus`, `QuantityStepper`, `Skeleton`, `Toast`, `Dialog/Drawer`.
- **Layout:** `Container`, `Section`, `SectionHeading`, `Split`, `MediaFrame`, `Grid`.

### 7.2 Commerce Components

- **ProductCard:** image, category/light chips, name, latin name, stock, price-from, CTA. Preserves existing plant fields.
- **VariantSelector:** pill/button group with selected, hover, focus, disabled/unavailable states.
- **QuantityStepper:** `- / value / +`, min 1, max stock/9999 fallback, helper text, disabled states.
- **CartLineItem:** thumbnail, name, latin, variant, unit price, line total, qty stepper, remove.
- **OrderSummary:** line items, subtotal, delivery note, total for items, support/contact.
- **CheckoutSection:** heading, description, fields/content, error summary hook.

### 7.3 Content Components

- **HeroEditorial**, **CategoryTile**, **ServiceCard**, **FAQAccordion**, **CareSpecGrid**, **Testimonial/Proof block** (only with real content), **ContactCard**, **LegalContent**.

### 7.4 Component State Matrix

| Component | Default | Hover | Focus-visible | Active/Pressed | Disabled | Loading | Error/Empty |
|---|---|---|---|---|---|---|---|
| Primary Button | Clay bg, inverse text | darker clay, slight lift | 2px forest outline, offset 3 | pressed, no jump | 45% opacity, no pointer action | spinner + aria-busy | n/a |
| Secondary Button | Forest outline | muted green fill | same outline | pressed | muted | spinner | n/a |
| Input/Select/Textarea | surface bg, soft border | border strong | forest outline | n/a | muted bg | skeleton/disabled | red border + message |
| ProductCard | soft shadow | image zoom 1.03, lift shadow | outline around card/link | pressed | n/a | skeleton | empty state |
| Qty Stepper | bordered control | button hover bg | outline on button/input | pressed | +/- disabled at bounds | disabled | inline limit msg |
| Filter Chip | muted stone | darker border | outline | pressed | n/a | n/a | removable X |

---

## 8. Interaction, Motion & Cursor Rules

### 8.1 Motion

- **Duration:** 150–200ms micro, 280–400ms layout/image, 500–700ms hero/reveal.
- **Easing:** `cubic-bezier(.2,.8,.2,1)` for UI; no bouncy overshoot.
- **Reveal:** subtle fade + 12–16px translateY, once per section, IntersectionObserver.
- **Reduced motion:** disable transforms/parallax/smooth scroll; keep instant state changes.

### 8.2 Cursor Rules (Required)

| Element | Cursor |
|---|---|
| Links, buttons, clickable cards, chips, tabs, accordions, selects, checkboxes/radios, qty +/- | `cursor: pointer` |
| Text inputs, textarea, number input text area | `cursor: text` |
| Static headings, paragraphs, labels (non-clickable), images, badges, metadata | `cursor: default` |
| Disabled controls | `cursor: not-allowed` |
| Draggable/sortable (future admin) | `cursor: grab` / `grabbing` |

**Implementation note:** apply via base component classes so behavior is consistent; do not rely on browser defaults for custom card overlays.

---

## 9. Page-by-Page Blueprint

## 9.1 Navigation (Header + Mobile Menu)

### Desktop Header
- **Structure:** transparent over hero on top; solid paper surface after scroll. Left: logo/wordmark. Center: primary nav. Right: search/icon optional, cart, primary clay CTA “Zakaži konsultacije”.
- **Nav items:** existing public nav labels/routes preserved.
- **Cart:** icon button with count badge; opens Cart Drawer; `aria-label` includes count.
- **Active state:** text forest + subtle 2px bottom indicator or background pill (consistent).
- **Sticky:** compact height after scroll; no layout jump.

### Mobile Menu
- Full-height right drawer, focus trap, scroll lock, Esc close.
- Large tap targets (>=44px), clear active indicator, contact CTA at bottom.
- Keep menu clean: primary nav + optional contact shortcut.

### UX Flow
`Any page -> open cart drawer` or `navigate via nav` without losing context.

## 9.2 Home

### Layout
1. **Hero (editorial split):** large serif headline, short lead, primary/secondary CTA, hero image with organic mask/frame; proof strip below (real data only or omitted).
2. **Category Atlas:** 4 featured groups as asymmetric mosaic tiles with image, label, short note, CTA. Uses existing `PLANT_GROUPS` and links to catalog group filters.
3. **Featured Plants:** 4 product cards from existing newest in-stock query; “Svi proizvodi” link.
4. **Services/Studio:** split layout - image/process + service cards; links to `/usluge`.
5. **Guidance/FAQ:** accordion using existing FAQ data; side contact card.
6. **Closing CTA band:** deep forest background, strong copy, catalog/contact CTAs.

### UX Flow
`Land on hero -> explore categories or featured plants -> open detail or go to catalog -> add to cart / inquire`.

## 9.3 Catalog

### Layout
- **Page hero:** compact editorial heading, result context, optional category/group intro.
- **Desktop:** left sticky filter rail (280–320px), right result grid. 
- **Mobile:** filter button opening bottom sheet/drawer with Apply/Reset; chips visible above results.
- **Result bar:** result count, active chips, sort select.
- **Grid:** responsive auto-fill cards, consistent 4/3 image framing, skeletons.
- **Empty/error:** helpful message, clear reset/retry.

### Filter UX
- Keep all existing params/bindings.
- Active chips removable individually + “Ukloni sve”.
- Price range sanity feedback when min > max; keep UI helpful, non-blocking unless needed.
- Preserve debounced search and page reset on filter changes.

### UX Flow
`Search/filter -> scan cards -> open detail` or `adjust chips/sort/pagination`.

## 9.4 Plant Detail

### Layout
- **Breadcrumb/back:** preserve back behavior.
- **Above fold:** gallery left, purchase panel right. Gallery: main 4/3 image, thumbnails, lightbox/zoom.
- **Purchase panel:** category/light metadata, name, latin, price, stock badge, variant selector, quantity stepper, add-to-cart CTA or inquiry CTA, stock limit hint.
- **Post-add feedback:** toast + inline confirmation with “Idi na porudžbinu” / “Nastavi kupovinu”.
- **Details below:** care spec grid, description, related plants.

### UX Flow
`View images -> choose variant -> set quantity within stock -> add to cart -> continue shopping or checkout`; if out of stock `send inquiry with context`.

## 9.5 Cart Drawer

### Layout
- Right-side overlay drawer, focus trap, Esc/backdrop close.
- Header: “Korpa” + item count.
- Body: line items with clickable thumbnail/title, variant, unit price, line total, qty stepper, remove.
- Footer: subtotal, delivery note, primary “Nastavi na porudžbinu”, secondary “Nastavi kupovinu”.
- Empty state: calm illustration/icon, short copy, CTA to catalog.

### UX Flow
`Add item -> drawer confirms -> adjust qty/remove -> proceed to checkout or continue browsing`.

## 9.6 Checkout

### Layout
- **Desktop:** two-column: left form sections, right sticky order summary.
- **Sections:** Contact, Delivery, Payment, Review/Confirm.
- **Payment:** selectable radio cards with clear active/focus/error states.
- **Summary:** thumbnails, item name/variant/qty, line totals, subtotal, delivery note, total for items, support fallback.
- **Confirmation:** legal consent with links to existing policy/terms routes; clear submit loading state.

### UX Flow
`Review cart -> enter details -> choose payment -> accept terms -> submit -> /hvala?order=...`; errors shown inline and summarized.

## 9.7 Navigation, Footer & Supporting Pages

### Footer
- Deep forest background, inverse text, clear columns: brand/story, navigation, useful/legal, contact.
- No invented contact data; omit missing fields or show neutral “Kontakt informacije uskoro”.
- Social links only when real.

### Supporting Pages
- **Services/About/Contact:** same editorial system, strong hero, clear sections, real content bindings preserved.
- **Thank You:** order confirmation summary, next steps, support CTA.
- **404:** friendly recovery, search/catalog CTA.
- **Legal:** clean readable typography, no placeholder/debug text visible.

---

## 10. Key UX Flows (End-to-End)

```mermaid
flowchart LR
  A[Home / Landing] --> B[Catalog]
  A --> C[Plant Detail]
  B --> C
  C --> D{In stock?}
  D -- Yes --> E[Add to Cart]
  D -- No --> F[Contact Inquiry with item context]
  E --> G[Cart Drawer]
  G --> B
  G --> H[Checkout]
  H --> I[Order Submit / API]
  I --> J[Thank You]
```

### Flow-Specific Rules
- **Stock:** never allow checkout quantity above real stock; show clear limit feedback.
- **Errors:** inline + human-readable; preserve server error messages where useful.
- **Loading:** skeletons for catalog/detail lists; button loading for submit/add where async.
- **Success:** toast/inline confirmation with next action.

---

## 11. Accessibility & Quality Checklist

- Semantic landmarks, one H1 per page, logical heading order.
- Keyboard operable: nav, drawer, modal/lightbox, filters, steppers, checkout.
- Visible `:focus-visible` ring on all interactive controls.
- `aria-live` for catalog result count and cart/toast feedback where appropriate.
- Color contrast AA; do not rely on color alone for stock/error states.
- Touch targets >= 44px.
- `prefers-reduced-motion` respected.
- No raw placeholders/debug/`[POTVRDITI]` visible in public UI.

---

## 12. Implementation Mapping (When Approved)

| Blueprint area | Primary files/components |
|---|---|
| Tokens/theme | `client/tailwind.config.ts`, `client/src/styles/index.css` |
| Layout/nav | `components/layout/*`, `SiteLayout.tsx` |
| UI primitives | `components/ui/*` |
| Catalog/cards | `pages/CatalogPage.tsx`, `components/catalog/ProductCard.tsx`, `StockBadge.tsx` |
| Detail | `pages/PlantDetailPage.tsx`, gallery/lightbox/variant/qty components |
| Cart | `components/cart/CartDrawer.tsx`, `features/cart/*` |
| Checkout | `pages/CheckoutPage.tsx`, checkout form/summary components |
| Content pages | `HomePage.tsx`, `ServicesPage.tsx`, `AboutPage.tsx`, `ContactPage.tsx`, legal/thank-you/404 |

**Implementation guardrail:** redesign visuals/components incrementally while keeping data hooks, context, schema, and API calls unchanged. Add visual regression checks for key flows after each major section.