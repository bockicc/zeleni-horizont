# Zeleni Horizont – UI/UX Audit

Audit scope: visual design, layout, typography, spacing, color, imagery presentation, navigation, home, catalog, plant detail, cart/checkout, and shared cards/components.  
Method: static code review of key pages/components (`client/src/pages/*`, `client/src/components/*`, `client/tailwind.config.ts`, `client/src/styles/index.css`), followed by targeted Priority 1 UI/UX implementation.

## Summary

The site has a solid foundation: warm natural palette, readable fonts with Latin Extended support, restrained motion, good semantic basics, and several thoughtful touches (sticky header behavior, reveal animations, stock badges, skeletons, lightbox, focus trap/scroll lock). The main gap is **polish and consistency**: some areas feel like a refined MVP, while others (especially checkout, cart, some UI primitives, and footer/content details) feel generic or unfinished. The biggest opportunities are stronger visual hierarchy, tighter component consistency, more premium product/commerce flows, and cleaner trust/content presentation.

## Status update (implemented)

- **P1.1 Checkout:** Addressed in `client/src/pages/CheckoutPage.tsx` - form grouped into sections (Kontakt podaci, Adresa isporuke, Način plaćanja, Pregled i potvrda), payment options styled as selectable cards, sticky order review with thumbnails/line totals/delivery note/support fallback, placeholder legal text replaced with clean Serbian consent copy linking to uslovi/politika.
- **P1.2 Cart drawer:** Addressed in `client/src/components/cart/CartDrawer.tsx` - +/- quantity controls with max-stock clamp/disable, stock limit feedback, clickable image/title to product detail, line totals/subtotal/delivery summary, empty-state CTA and “Nastavi kupovinu”.
- **P1.3 Footer:** Addressed in `client/src/components/layout/Footer.tsx` - removed “Privremeni podaci za prikaz” and invented fallback contact data; missing fields omitted and neutral “Kontakt informacije uskoro” shown when no contact data is available; contact CTA kept.
- **P1.4 Plant detail:** Addressed in `client/src/pages/PlantDetailPage.tsx` - added clear stock limit hint near quantity input and post-add inline confirmation with “Idi na porudžbinu” action; existing add-to-cart/stock logic preserved.
- **P2.1 Buttons/form controls:** Addressed (scoped) in `client/src/components/ui/Button.tsx`, `Input.tsx`, `Select.tsx`, `client/src/styles/index.css` - shared `.ui-control`/token-based control styling, consistent focus/error/disabled behavior, Button variants normalized with min height.
- **P2.2 Tokens/surfaces:** Addressed (scoped) in `client/tailwind.config.ts`, `client/src/styles/index.css`, `ProductCard.tsx` - added semantic shadow token (`shadow-soft`, `shadow-lift`), shared UI component classes (`ui-control`, `ui-chip`), reduced some hardcoded values in touched components while preserving brand palette/asymmetry.
- **P2.3 Product cards:** Addressed in `client/src/components/catalog/ProductCard.tsx` - sharper price hierarchy (“Cena od” label + prominent amount), consistent 4/3 framing, tokenized lift/surface styling.
- **P2.4 Catalog filters/cards:** Addressed in `client/src/pages/CatalogPage.tsx` - removable active filter chips with “Ukloni sve”, min>max price range sanity feedback, mobile filter toggle/collapsible panel, shared control styling; desktop layout structure preserved.
- **P3.1 Navigation/mobile bar:** Addressed (scoped) in `Header.tsx`/`MobileMenu.tsx`/`MobileActionBar.tsx`/`SiteLayout.tsx` - mobile action bar hidden on checkout to avoid competing with form CTA, mobile menu active-route feedback strengthened with indicator, layout padding adjusted accordingly.
- **P3.2 Micro-interactions/feedback:** Addressed (scoped) in `Button.tsx`, `Textarea.tsx`, `CheckoutPage.tsx`, `PlantDetailPage.tsx` - Button supports loading state (`aria-busy`, spinner, disabled), form controls unified, add-to-cart feedback includes clear post-add actions (“Idi na porudžbinu”, “Nastavi kupovinu”).
- **P3.3 QA/polish:** Addressed (scoped) - removed visible `[POTVRDITI]` placeholder text from legal pages, verified no raw placeholder/debug UI text in client components/pages, kept focus-visible/global a11y baseline; client/shared builds pass.

## Priority 1 – High impact / trust / conversion

### 1. Checkout feels generic and lower-trust than the rest of the site (Addressed)
- **Files:** `client/src/pages/CheckoutPage.tsx`, `client/src/components/ui/Input.tsx`, `Textarea.tsx`, `Checkbox.tsx`
- **Issues:**
  - Checkout layout is functional but plain (`rounded-card`, simple stacked fields, minimal hierarchy) compared with the more crafted home/catalog/detail pages.
  - No clear step/section grouping (contact, delivery, payment, review) beyond a single form card.
  - Trust cues are weak: delivery note is small, no summary of what happens after submit, no visible support/contact fallback near submit, no order review emphasis.
  - Payment method radios and summary sidebar lack the premium/card treatment used elsewhere.
  - Legal checkbox contains visible placeholder text: `"[POTVRDITI pravni tekst]"` (`CheckoutPage.tsx:82`) - this is a trust/legal blocker before launch.
- **Improvements:**
  - Split form into clear sections with headings and short helper copy.
  - Redesign summary as a sticky “order review” card with thumbnails, line totals, subtotal, delivery note, and support link.
  - Add trust microcopy near CTA: secure handling, response/confirmation expectation, phone/contact fallback.
  - Style radio/payment options as selectable cards with active/focus states.
  - Replace placeholder legal copy with approved final text before production.

### 2. Cart drawer is usable but not commerce-grade (Addressed)
- **Files:** `client/src/components/cart/CartDrawer.tsx`, `client/src/features/cart/CartContext.tsx`
- **Issues:**
  - Quantity control is a raw number input; no +/- controls, no immediate stock feedback, no max-stock hint, no disabled state at max.
  - Item rows have minimal hierarchy; image is small and product metadata/price could be clearer.
  - No thumbnail-to-product link, no “continue shopping” affordance, no empty-state CTA.
  - Drawer footer only shows subtotal and delivery note; no clear separation of subtotal vs. confirmed delivery, no trust/support cue.
  - Close/remove controls are functional but visually plain.
- **Improvements:**
  - Add quantity stepper with accessible labels, max-stock clamp feedback, and disable/+ state at limit.
  - Make item image/name clickable to product detail; add clearer price × qty and line total.
  - Improve empty state with illustration/icon, short copy, and CTA to catalog.
  - Add footer summary structure and secondary action (“Nastavi kupovinu”).
  - Consider subtle item count/total emphasis and better visual spacing between rows.

### 3. Footer contains placeholder/fallback content that undermines credibility (Addressed)
- **Files:** `client/src/components/layout/Footer.tsx`, `client/src/data/site.ts` usage
- **Issues:**
  - Footer shows “Privremeni podaci za prikaz” and hardcoded fallback phone/email/address/hours when placeholders exist (`Footer.tsx:68-85`). This can conflict with the project’s no-hallucination rule and creates trust/legal confusion.
  - Contact block styling is good, but the temporary-data label signals unfinished production state.
  - Footer has many links/actions; hierarchy is decent, but it can feel dense on smaller screens.
- **Improvements:**
  - Remove invented fallback contact data from UI. If data is missing, show a neutral “Kontakt informacije uskoro” state or hide specific fields and keep `/kontakt` CTA.
  - Remove “Privremeni podaci za prikaz” before launch; never expose placeholder/internal copy.
  - Add optional business registration/legal line only if verified.

### 4. Product detail purchase flow needs clearer stock/quantity affordances (Addressed)
- **Files:** `client/src/pages/PlantDetailPage.tsx`, `client/src/components/catalog/StockBadge.tsx`
- **Issues:**
  - Quantity input now clamps on blur (good), but there is no inline helper like “Maksimum: X kom.” or stepper controls.
  - Stock is shown as text in details box and also implied by CTA; the state could be clearer when low stock vs. available.
  - Variant selector is simple; for products with many variants/sizes it may become crowded.
  - Price is shown as a single large number; no unit/context where relevant (e.g., per sadnica/variant already selected, but can be made clearer).
  - “Dodaj u korpu” gives toast feedback; consider also opening cart drawer or providing a stronger confirmation with next action.
- **Improvements:**
  - Add quantity stepper, stock limit hint, and validation message when user tries to exceed stock.
  - Make stock state more prominent near CTA (badge + short availability text).
  - Add “U korpi: X” or post-add CTA (“Idi na porudžbinu” / “Nastavi kupovinu”).
  - For variants, add selected-variant summary and clearer disabled/unavailable styling if needed.

## Priority 2 – Visual consistency / perceived quality

### 5. Design system is defined but not consistently applied (Partially addressed)
- **Files:** `tailwind.config.ts`, `client/src/styles/index.css`, many components
- **Issues:**
  - Tokens exist, but components frequently use hardcoded colors/values (`#F9F8F6`, `#C86D51`, `#fffdfa`, custom rgba shadows) instead of semantic tokens.
  - Border radii vary widely (12px tokens, but also `1.5rem_0.75rem...`, `2.5rem_0.9rem...`, pills, custom asymmetric shapes). The asymmetry is on-brand, but needs clearer rules.
  - Button styling is split between shared `Button` and many custom `Link/button` classes, causing inconsistent hover/focus/sizing.
  - Input styling differs between `Input.tsx`, `CatalogPage` selects/inputs, and cart/checkout controls.
- **Improvements:**
  - Introduce semantic Tailwind/tokens for surface, surface-alt, accent CTA, overlay, and elevation levels.
  - Define radius/elevation recipes: “card”, “feature card”, “hero/media”, “control”.
  - Reuse `Button`/`Input`/`Select` primitives or shared class recipes for all CTAs and form controls.
  - Audit hardcoded hex values and replace with design tokens where possible.

### 6. Spacing and section rhythm are good in places, uneven in others
- **Files:** `HomePage.tsx`, `CatalogPage.tsx`, `PlantDetailPage.tsx`, `CheckoutPage.tsx`
- **Issues:**
  - Home has strong section rhythm; catalog and detail are mostly good; checkout feels tighter and less intentional.
  - Some cards use `p-5/p-6/p-7` mixes without a clear density system.
  - Mobile spacing can feel stacked/heavy in sections with many bordered cards (services, FAQ, detail care grid).
  - `SectionHeading` is simple; it works, but some pages use custom hero heading patterns instead, creating mild inconsistency.
- **Improvements:**
  - Standardize vertical section spacing scale (e.g., hero / major section / subsection / card padding).
  - Define card density variants (compact, default, roomy).
  - Ensure mobile-first spacing reduces border/card fatigue; consider fewer nested boxes on small screens.

### 7. Typography hierarchy is pleasant, but a few areas need refinement (Partially addressed)
- **Files:** global styles, `SectionHeading.tsx`, page headings
- **Issues:**
  - Fraunces + Plus Jakarta Sans fits the brand; good choice.
  - Some UI labels are very small/all-caps and repeated often; can feel busy (`eyebrow`, badges, meta labels).
  - Price and key commerce values could have stronger typographic hierarchy.
  - Body text color is generally fine, but some secondary text on tinted backgrounds may need contrast checks in final QA.
- **Improvements:**
  - Establish type scale for display/section/card/body/meta/price.
  - Make product price and primary CTA text more prominent.
  - Reduce overuse of tiny uppercase tracking where not needed; keep it for true section eyebrows.
  - Run WCAG contrast pass on white/secondary text over image overlays and tinted surfaces.

### 8. Imagery presentation is strong on home, less curated in commerce views (Partially addressed)
- **Files:** `HomePage.tsx`, `ProductCard.tsx`, `PlantDetailPage.tsx`, `CartDrawer.tsx`
- **Issues:**
  - Hero and category imagery on home feel intentional and atmospheric.
  - Product cards are clean, but all cards look similar; no visual distinction for featured/new/low stock beyond small badge.
  - Plant detail gallery supports one main image + thumbnails, but thumbnails are small and gallery behavior is basic.
  - Cart images are very small (`72x72`) and can feel utilitarian.
  - Image aspect ratios/cropping should be checked across real plant photos for consistency (some plants may need different focal treatment).
- **Improvements:**
  - Add consistent image art direction rules (aspect ratio, background, focal crop, fallback style).
  - Improve gallery: larger thumbnails/active state, swipe/mobile behavior, zoom cue consistency.
  - Consider subtle category/color framing or “featured” treatment only where meaningful.
  - Increase cart thumbnail size slightly and improve alignment.

## Priority 3 – UX refinements / completeness

### 9. Navigation and mobile behavior are mostly solid, with minor polish gaps (Partially addressed)
- **Files:** `Header.tsx`, `MobileMenu.tsx`, `MobileActionBar.tsx`, `SiteLayout.tsx`
- **Issues:**
  - Header behavior is thoughtful (transparent over hero, solid on scroll). Good.
  - Mobile action bar is useful, but it adds persistent bottom chrome; ensure it doesn’t compete with checkout CTAs or important content.
  - Mobile menu is clean, but could include quick contact/context (hours/location short) or active route indicator strength.
  - Cart icon button has good label; consider visible text on desktop for clarity if space allows.
- **Improvements:**
  - Add safe spacing checks for pages with sticky bottom actions/forms.
  - Consider hiding mobile action bar on checkout or adapting it to checkout context.
  - Add subtle active-route indicator and optional small contact row in mobile menu.

### 10. Catalog filters are functional but can be more usable (Partially addressed)
- **Files:** `CatalogPage.tsx`
- **Issues:**
  - Filters are clear, but all controls are basic native inputs/selects with minimal visual grouping.
  - No active filter chips/removable pills above results; users must scan sidebar to understand current state.
  - Price inputs have no currency/format hint beyond label; no validation for min>max.
  - Mobile filter experience may become long because sidebar stacks above results.
- **Improvements:**
  - Add active filter chips with one-click removal and “clear all”.
  - Validate price range (min <= max) with friendly feedback.
  - On mobile, consider collapsible filter drawer/accordion with result count and apply/reset actions.
  - Add empty/loading state copy that reflects active filters.

### 11. Micro-interactions and feedback are good, but incomplete in commerce flow (Partially addressed)
- **Files:** `Button.tsx`, `Toast.tsx`, cart/checkout/detail components
- **Issues:**
  - Reveal/hover transitions are tasteful and respect reduced motion.
  - Toast exists, but success actions after add-to-cart could be richer.
  - Form submit/loading states exist; field-level success/assistive behavior is basic.
  - No obvious skeleton/optimistic feedback in cart quantity updates (local only, but still can feel abrupt on large changes).
- **Improvements:**
  - Add consistent button loading spinners/disabled styles where async actions occur.
  - After add-to-cart, offer “Vidi korpu” action in toast or open drawer.
  - Add inline helper/error patterns consistently across all forms (contact, checkout, admin where relevant).

### 12. Accessibility and content QA polish (Partially addressed)
- **Files:** global/components/pages
- **Issues:**
  - Good baseline: skip link, focus-visible, aria labels, focus trap, reduced motion, semantic landmarks in many places.
  - Some `aria-label`s/titles are Serbian but ensure consistency and screen-reader usefulness (e.g., icon-only buttons).
  - Contrast should be verified for white text on hero overlays, accent buttons, and muted text on tinted backgrounds.
  - Visible placeholder/legal text in checkout and temporary footer data are content-QA issues, not just UX.
- **Improvements:**
  - Run keyboard-only and screen-reader pass on home, catalog filters, product modal/lightbox, cart drawer, checkout.
  - Verify contrast with final production imagery/overlays.
  - Add a pre-launch content QA checklist for placeholders, `[POTVRDITI]`, fallback contact data, and legal copy.

## Quick wins (can be done first)

1. **Remove footer fallback/temporary contact data** and placeholder legal copy visibility.
2. **Unify button/input styles** by routing custom CTAs/controls through shared primitives or tokenized classes.
3. **Add cart quantity stepper + max-stock hint** (uses existing stock logic).
4. **Add checkout section headings and sticky order summary polish** without changing backend flow.
5. **Add active filter chips** on catalog for clarity.

## What is already working well

- Warm, natural brand direction; avoids generic AI visual clichés.
- Good font pairing and Latin Extended setup.
- Hero/home storytelling is stronger than typical template sites.
- Product cards have nice structure, hover behavior, and image treatment.
- Accessibility basics are present: skip link, focus-visible, reduced-motion handling, semantic labels in key areas.
- Performance-minded basics: lazy/async images below fold, skeletons, WebP assets.