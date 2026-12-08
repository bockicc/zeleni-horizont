# Zeleni Horizont – Redesign Audit V2 (Botanical Atlas Refined)

**Status:** Audit first; implementation follows in same task.  
**Scope:** Full high-craft visual and structural frontend redesign.  
**Preserve ONLY:** existing plant/catalog data, filters, cart, stock rules, routes, Serbian Latin copy, and backend order/API logic.  
**Do not change:** database schema, API contracts, order creation/stock validation, cart storage contract, route paths, query params, shared validation/business rules.

## 1. Strict Layout Rules

1. **Hero composition kept, text/nav separated from photo.** The home hero retains its editorial split/composition intent, but navigation and hero text/CTAs must not sit over busy/dark photo areas. Use a dedicated solid/near-solid surface or a clean split panel for legibility; photo remains a strong visual field but never behind primary reading content. First-screen contrast must be crisp for nav links, headings, subtitles, and CTAs (WCAG AA+).
2. **Complete structural redesign below hero and across all other views.** Home sections below hero, Catalog, Plant Detail, Cart Drawer, Checkout, Footer, and supporting pages get fresh layout structure, section arrangement, spacing, surfaces, and visual hierarchy. No old MVP/generic AI template feel.
3. **Cursor rules enforced globally.** `cursor: pointer` on interactive elements; `cursor: default` on static headings/text/media/metadata. `cursor: not-allowed` for disabled; `cursor: text` for text inputs.

## 2. Preservation Contract

| Area | Must keep |
|---|---|
| Routes | `/`, `/katalog`, `/katalog/:slug`, `/usluge`, `/o-nama`, `/kontakt`, `/porudzbina`, `/hvala`, `/politika-privatnosti`, `/uslovi-koriscenja`, `*`, admin routes unchanged |
| Catalog data/bindings | `nameSr, latinName, slug, description, shortDescription, images, category, lightRequirement, watering, frostResistance, maxHeight, maxWidth, variants, relatedPlants, minPriceRsd, totalStock` |
| Catalog query params | `q, category, group, light, minPrice, maxPrice, inStock, sort, page`; debounce, pagination, active chips, reset behavior |
| Cart | `CartItem` shape, `zh_cart_v1`, `CartContext` API/behavior, drawer add/update/remove/clear/subtotal |
| Stock rules | `stockQty > 0 ? stockQty : 9999` cap, out-of-stock inquiry path, backend `INSUFFICIENT_STOCK`/atomic decrement |
| Checkout/order | `checkoutSchema`, `POST /api/orders` payload, UTM capture, `/hvala?order=` confirmation |
| Copy/content sources | Existing Serbian Latin copy, `siteConfig`, navigation, FAQ/services/legal/about/project data, `displayValue/isPlaceholder`, no invented facts, no raw placeholders |

## 3. Visual Direction V2

**“Field Journal / Botanical Atelier”** – warmer, more tactile, more editorial. Sharp layout, confident typography, calm premium commerce. Natural greens and clay remain, but surfaces gain paper/linen depth, structured borders, and deliberate composition.

### Palette (refined)
- Canvas: `#F5F1E8` paper, `#FBF8F2` surface, `#E8E0D2` muted stone
- Deep: `#1C2A21` forest ink, `#24362A` deep moss
- Brand: `#2F5C39` forest, `#244A2F` hover, `#7C8F63` moss accent
- Accent: `#C86A4A` clay CTA, `#B55B3E` hover
- Text: `#1A231C` primary, `#566257` secondary, `#F6F2EA` inverse
- Border: `#D9CFC0` soft, `#BFB3A2` strong
- Semantic: success `#2E7D32`, warning `#C77700`, danger `#B3261E`

### Typography
- Display/heading: **Newsreader** (Latin Extended), optical editorial feel.
- UI/body: **Plus Jakarta Sans** (Latin Extended), clear commerce/readability.
- Large serif headlines, restrained italic accents, sans UI labels/controls/prices.

### Spacing/Surface System
- 8px scale; generous section rhythm (72–112px desktop).
- Container max 1320px.
- Radii: 10/16/24px, selective asymmetric signature corners.
- Borders + soft shadows preferred over heavy shadow stacks.
- Subtle paper/grain/line textures; no glassmorphism/neon blobs.

## 4. Structural Redesign by View

### Navigation / First Screen
- Header on solid/translucent paper surface, never over unreadable photo. On home, hero sits below/alongside a clean nav band or uses a split with text on solid panel. 
- Nav links high contrast, clear active/hover/focus states, visible cart CTA, mobile menu with same clarity.
- Mobile: 44px targets, focus trap, scroll lock, clear active indicator.

### Home (below hero)
- **Hero:** composition preserved as editorial split; left/text panel solid `bg-primary/surface` with strong contrast; right/media panel photo. No text overlay on busy image.
- **Proof/value strip:** compact structured band with real value props.
- **Category Atlas:** redesigned mosaic with stronger editorial labels and clear click targets.
- **Featured plants:** product cards in refined grid; existing featured query/bindings.
- **Services/approach:** alternating split blocks with image + structured content.
- **FAQ + CTA:** clean accordion, deep forest CTA band with high contrast.

### Catalog
- New layout: strong page intro, filter rail/sheet, results toolbar, card grid, empty/error/skeleton. 
- Preserve all filter/query behavior. Improve scanability, active chips, price feedback, pagination.

### Plant Detail
- Two-column purchase layout: gallery/media + purchase decision panel. 
- Preserve variant selection, stock/qty rules, add-to-cart, inquiry path, lightbox, related plants, care rows.

### Cart Drawer
- Structured drawer: clear header, line items, qty controls, subtotal/delivery note, CTAs. 
- Preserve CartContext behavior and item bindings.

### Checkout
- Two-column desktop: form sections + sticky summary. 
- Preserve checkout schema, payment methods, UTM, order submit, error states.

### Footer
- Deep forest, high contrast, structured columns, real contact/social only, neutral fallback when missing.

### Supporting Pages
- Services, About, Contact, Thank You, 404, Privacy, Terms: same atlas system, redesigned section rhythm and surfaces, preserved copy/bindings/forms/routes.

## 5. Interaction & Accessibility

- Visible `:focus-visible` ring on all interactive controls.
- Hover/active/disabled/loading states consistent.
- `prefers-reduced-motion` respected.
- Semantic landmarks, one H1/page, aria labels/live regions where already used.
- Cursor rules: pointer interactive, default static text/headings, text inputs text cursor, disabled not-allowed.

## 6. Implementation Plan

1. Audit file created (this document).
2. Update global tokens/styles/cursor rules if needed for V2 clarity.
3. Redesign Header/MobileMenu for non-photo-overlap legibility; redesign Home hero split.
4. Redesign Home below-hero sections.
5. Redesign Catalog, ProductCard, StockBadge, filters/pagination surfaces.
6. Redesign Plant Detail, Cart Drawer, Checkout.
7. Redesign Footer and supporting pages.
8. Verify `npm run build --workspace shared` and `npm run build --workspace client`.