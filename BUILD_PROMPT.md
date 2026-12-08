# Zeleni Horizont – Full-Stack Website Build Prompt

## Operating Rules for the Implementing AI

You are implementing a production-ready full-stack website for **Zeleni Horizont**. Follow this prompt exactly. Do not improvise missing business facts. Do not add unnecessary libraries, visual gimmicks, or generic AI patterns. Build with care, restraint, and maintainability.

### Non-Negotiable Global Rules

1. **Zero Hallucination Policy**
   - Never invent prices, phone numbers, street addresses, opening hours, awards, years in business, client names, testimonials, review counts, project counts, statistics, certifications, delivery fees, social links, or legal/business registration details.
   - Use visible `[PLACEHOLDER_*]` markers for missing data.
   - Use `[POTVRDITI]` markers for any business claim that appears plausible but is not explicitly confirmed by the client brief.
   - If a section depends on missing real content, implement the section structure and hide it by default or render a clearly marked placeholder state as instructed.

2. **Anti-AI-Slop / Anti-Vibe-Coded Aesthetic**
   - Do **not** use harsh gradients, neon colors, rainbow palettes, purple-and-black themes, glowing radial orbs, dot-grid backgrounds, floating blobs, heavy drop shadows everywhere, overused glassmorphism/liquid glass, `rounded-2xl` on everything, generic icon-in-a-circle grids, or repetitive centered-heading + three-identical-cards layouts.
   - Do **not** use generic bento-grid templates as a default layout shortcut.
   - Use intentional asymmetry, varied section rhythms, editorial whitespace, calm composition, subtle hairline dividers, and restrained micro-interactions.
   - The visual result must feel like a crafted nursery/landscape studio brand, not a generic SaaS or startup template.

3. **Typography & Copy Guardrails**
   - Avoid generic AI-default fonts such as `Inter`, `Geist`, and `Space Grotesk` unless explicitly requested by the user later. This project should prefer the brief's intended typography: **Fraunces** (or Lora/Playfair Display if needed) for headings and **Plus Jakarta Sans** for UI/body.
   - Ensure full Latin Extended support for Serbian Latin characters: `č, ć, đ, š, ž, Č, Ć, Đ, Š, Ž`.
   - All public-facing website copy must be in **natural Serbian Latin (ekavica)**. Latin plant names must appear in *italics* where botanically appropriate.
   - Ban: `"It's not X, it's Y"` phrasing, `"Welcome to our website"`, em dashes in body copy where unnatural, emojis as UI icons, checkmark-bullet spam, fake terminal windows, fake reviews/testimonials, invented 3-tier pricing tables, and aggressive pop-up patterns.

4. **Implementation Discipline**
   - Prefer simple, maintainable solutions. Do not add libraries for problems solvable with platform APIs or small local utilities.
   - Keep core content readable and navigable with progressive enhancement where practical. Client-side interactivity may enhance the experience, but critical content/routes should not depend on fragile effects.
   - All code, comments, README, and developer-facing documentation may be in English; user-facing site copy must be in Serbian Latin (ekavica).

---

## Block 1: Brand Identity & Project Context

### Brand / Business
- **Brand/site name:** Zeleni Horizont
- **Industry/niche:** Rasadnik sadnica i studio za pejzažnu arhitekturu i uređenje dvorišta.
- **Business model:** B2C and B2B.
- **Site language:** Serbian, Latin script, ekavica. All UI labels, navigation, buttons, forms, metadata descriptions, policy text, and content must be written in natural Serbian Latin. Ensure proper rendering of diacritics: `č, ć, đ, š, ž`.
- **Botanical naming rule:** Latin/scientific plant names must be rendered in italics (e.g., `<em>Lavandula angustifolia</em>` or equivalent semantic styling).

### Tone of Voice
- Calm, organic, professional, trustworthy, warm, and grounded.
- Confident but never aggressive or salesy.
- Copy should feel like an experienced nursery and landscape studio: clear, helpful, and locally natural.
- Avoid startup jargon, hype, "AI voice", and generic marketing clichés.

### Target Audience
- Homeowners planning or improving a yard/garden.
- Plant enthusiasts looking for quality nursery stock and care guidance.
- B2B clients such as investors, contractors, hospitality venues, or property managers needing planting/landscape services `[POTVRDITI scope of B2B services]`.

### Known Business / Contact Details
Use only the facts below. Everything missing must remain a placeholder.

- **City:** `[PLACEHOLDER_CITY]`
- **Street address:** `[PLACEHOLDER_ADDRESS]`
- **Phone:** `[PLACEHOLDER_PHONE]` (render as clickable `tel:` link)
- **Email:** `[PLACEHOLDER_EMAIL]` (render as clickable `mailto:` link)
- **Working hours:** `[PLACEHOLDER_WORKING_HOURS]`
- **Domain:** `[PLACEHOLDER_DOMAIN]`
- **Instagram:** `[PLACEHOLDER_INSTAGRAM_URL]`
- **Facebook:** `[PLACEHOLDER_FACEBOOK_URL]`
- **Viber:** `[PLACEHOLDER_VIBER_LINK]`
- **WhatsApp:** `[PLACEHOLDER_WHATSAPP_LINK]`
- **Map/location embed:** `[PLACEHOLDER_MAP_QUERY_OR_COORDINATES]`
- **Footer credit line:** `[PLACEHOLDER_FOOTER_CREDIT]` (if not provided, omit the credit line rather than inventing one)

### Emotional / Commercial Goal
- Build trust in Zeleni Horizont as a credible nursery and landscape partner.
- Help visitors discover plants, understand care conditions, and confidently inquire or order.
- Generate qualified leads for landscape consultations/site visits.
- Support direct online ordering for nursery products with guest checkout.
- Make the admin workflow practical for managing catalog, stock, orders, and inquiries.

### Confirmed / Unconfirmed Claims Rule
- The brief includes example trust metrics ("npr. 15+ godina iskustva, 400+ uređenih dvorišta, 100% domaća proizvodnja"). These are **not confirmed facts**. Do not publish them as real numbers. If used as layout examples, mark them `[POTVRDITI]` or keep the trust strip hidden until confirmed.

---

## Block 2: Tech Stack & Strict Constraints

### Required Stack
- **Frontend:** React + TypeScript + Tailwind CSS.
- **Routing:** React Router (or an equivalent React routing solution compatible with prerender/SSR strategy if chosen; keep it simple and documented).
- **Backend:** Node.js + Express + TypeScript.
- **Database:** Relational database. Support **SQLite** for local development and **PostgreSQL** for production-ready deployment. Use a clear data access layer; Prisma, Drizzle, Knex, or carefully structured SQL queries are acceptable if kept minimal and documented. Do not add an ORM unless it materially simplifies the schema/migrations.
- **Validation:** Shared or mirrored validation rules on client and server. Use a small validation library only if necessary; otherwise implement clear explicit validation.
- **Email:** Implement email notification hooks/service abstraction. Actual provider credentials must come from environment variables. Do not hardcode secrets.

### Allowed Supporting Tools (Only If Needed)
- Vite for frontend build tooling.
- A lightweight image/upload handling solution for admin media.
- A date utility only if necessary.
- A simple icon set as SVG components (custom inline SVG preferred; no emoji icons).

### Explicit Bans / Dependency Rules
- No Next.js/Nuxt/Vue/Angular/Svelte/jQuery/Bootstrap.
- No UI kits that impose a generic look (MUI, Chakra, Ant, shadcn default styling left untouched as a template aesthetic, etc.) unless the user explicitly requests them later.
- No heavy animation libraries unless absolutely necessary; prefer CSS transitions and small IntersectionObserver utilities.
- No CMS dependency unless requested.
- No fake authentication shortcuts in production code; admin auth must be real, session/JWT based, and documented.
- No storing plaintext passwords.
- No client-only stock enforcement; inventory changes must be validated server-side.

### Project Constraints
- **Mobile-first** implementation.
- **Multipage experience** with clean URLs: `/`, `/katalog`, `/katalog/:slug`, `/usluge`, `/o-nama`, `/kontakt`, `/porudzbina`, `/admin`, etc.
- Public pages should be crawlable and SEO-ready. If using plain Vite React SPA, document SEO limitations and implement prerender/SSR/static generation where feasible for public routes. Prefer a solution that gives real HTML for public pages.
- Core content and navigation should remain understandable with minimal JS where the chosen rendering strategy allows it. Do not hide critical content behind JS-only interactions.
- Use environment variables for secrets, DB config, email provider, admin seed credentials, and base URLs. Provide `.env.example`.

### Deployment / Hosting
- Provide deployment-ready configuration and documentation.
- Include security headers (CSP where feasible, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, frame protection as appropriate).
- Configure asset caching for hashed static assets and sensible no-cache for HTML/API responses.
- Ensure clean 404 handling and SPA/prerender route fallback as appropriate.
- Document local dev, build, migration, seed, and production deployment steps.

---

## Block 3: File & Folder Architecture

### Required Public Routes / Pages
- `/` - Početna
- `/katalog` - Katalog biljaka
- `/katalog/:slug` - Detalj biljke
- `/usluge` - Usluge i pejzažno uređenje
- `/o-nama` - O rasadniku
- `/kontakt` - Kontakt
- `/porudzbina` - Checkout / završetak porudžbine
- `/hvala` - Thank You / potvrda porudžbine (can also support query state like `?order=...`; do not expose sensitive data)
- `/politika-privatnosti` - Privacy Policy
- `/uslovi-koriscenja` - Terms of Service
- `*` - Custom 404

### Required Admin Routes
- `/admin/login` - Admin login
- `/admin` - Dashboard
- `/admin/kategorije` - Category management
- `/admin/biljke` - Plant/product management
- `/admin/porudzbine` - Order management
- `/admin/upiti` - Inquiry management

### Recommended Folder Structure

```text
zeleni-horizont/
  README.md
  .env.example
  package.json
  pnpm-workspace.yaml or npm/yarn workspaces (optional)
  client/
    index.html
    package.json
    vite.config.ts
    tailwind.config.ts
    postcss.config.js
    tsconfig.json
    public/
      favicon.svg
      favicon-180x180.png
      icon-192x192.png
      icon-512x512.png
      site.webmanifest
      robots.txt
      sitemap.xml
      og-default.webp
    src/
      main.tsx
      App.tsx
      routes/
      pages/
        HomePage.tsx
        CatalogPage.tsx
        PlantDetailPage.tsx
        ServicesPage.tsx
        AboutPage.tsx
        ContactPage.tsx
        CheckoutPage.tsx
        ThankYouPage.tsx
        PrivacyPolicyPage.tsx
        TermsPage.tsx
        NotFoundPage.tsx
        admin/
          AdminLoginPage.tsx
          AdminDashboardPage.tsx
          AdminCategoriesPage.tsx
          AdminPlantsPage.tsx
          AdminOrdersPage.tsx
          AdminInquiriesPage.tsx
      components/
        layout/
          SiteLayout.tsx
          AdminLayout.tsx
          Header.tsx
          Footer.tsx
          MobileActionBar.tsx
          SkipLink.tsx
        ui/
        catalog/
        cart/
        forms/
        admin/
      features/
        cart/
        catalog/
        checkout/
        inquiries/
        auth/
      data/
        navigation.ts
        services.ts
        faq.ts
        categories.seed.ts (optional dev seed/fallback)
      lib/
        api.ts
        formatters.ts
        validators.ts
        analytics.ts
        seo.ts
      styles/
        index.css
      types/
      assets/
        fonts/
        images/
  server/
    package.json
    tsconfig.json
    src/
      index.ts
      app.ts
      config/
        env.ts
        db.ts
      db/
        schema.sql or migrations/
        seed.ts
      modules/
        auth/
        categories/
        plants/
        variants/
        uploads/
        orders/
        inquiries/
        dashboard/
        email/
      middleware/
        auth.ts
        errorHandler.ts
        validate.ts
        rateLimit.ts
      routes/
      utils/
  shared/
    types/
    validation/
    constants/
```

Adjust the structure if needed, but keep clear separation of concerns, shared types/validation where useful, and consistent naming.

### Architecture Rules
- Use a shared layout for all public pages with identical header/footer/mobile bar behavior.
- Use a separate admin layout with protected navigation.
- Do not duplicate navigation/footer markup across pages; use components.
- Keep Tailwind class usage organized; extract repeated patterns into components or small class utilities where it improves clarity.
- Backend must expose RESTful JSON endpoints under `/api/*`.
- All admin endpoints must require authentication and authorization.

---

## Block 4: Design System (Colors, Typography & Vibe)

### Visual Atmosphere
- Calm, organic, editorial, and trustworthy.
- Warm natural light, breathable spacing, tactile botanical/material cues.
- Plenty of white/warm space; no dense or aggressive visual noise.
- The site should feel like a refined nursery and landscape studio, not a tech product.

### Color Palette (Use Exact Values as Tokens)
Map these to CSS custom properties and Tailwind theme tokens.

| Token | Hex | Usage |
|---|---|---|
| `--color-bg-primary` | `#F9F8F6` | Main page background (warm cream/alabaster) |
| `--color-bg-secondary` | `#F0EDE6` | Secondary background, cards, filters, subtle sections |
| `--color-brand` | `#2D5A27` | Primary brand, headings, primary buttons, active links, key icons |
| `--color-brand-hover` | `#1E3F1A` | Brand hover/active state |
| `--color-accent` | `#C86D51` | Primary CTA accent, important badges/highlights |
| `--color-accent-hover` | `#B05A3F` | Accent hover/active state |
| `--color-accent-secondary` | `#E9D758` | Subtle detail only: sunny plant tag, small highlight, star/rating marker if ever used; always pair with dark text and use sparingly |
| `--color-text-primary` | `#1C241B` | Main text |
| `--color-text-secondary` | `#5A6558` | Secondary/muted text |
| `--color-border` | `#E2DDD5` | Borders, dividers, input borders |
| `--color-success` | `#2E7D32` | In stock / success |
| `--color-warning` | `#ED6C02` | Low stock / warning |
| `--color-danger` | `#C62828` | Out of stock / error / destructive |

Additional UI tokens:
- `--color-surface`: `#FFFFFF` or a very subtle warm surface only where needed for contrast.
- `--shadow-soft`: very subtle, low-opacity shadow; no dramatic elevation.
- `--radius-card`: `12px`
- `--radius-image`: `10px`
- `--radius-button`: `8px`
- `--radius-input`: `8px`

### Typography
- **Headings:** `Fraunces` (primary choice), fallback `Lora`, then serif fallback. Elegant, calm, editorial.
- **Body/UI:** `Plus Jakarta Sans`, fallback sans-serif. Clean and readable.
- **Do not use Inter/Geist/Space Grotesk.**
- Self-host WOFF2 fonts in `/client/src/assets/fonts/` or `/client/public/fonts/` with `font-display: swap`.
- Include Latin Extended subset/support for Serbian diacritics.
- Use fluid type with `clamp()` for major headings and comfortable body line-height (1.5–1.7 for body).
- H1 should be distinctive but not oversized to the point of breaking mobile layout.

### Accessibility / Contrast
- Meet WCAG 2.2 AA contrast for text and interactive controls.
- Never place light text on `#E9D758`; use dark text if that accent is used.
- Focus states must be clearly visible against both cream and sand backgrounds.

### Theme Behavior
- No dark/light theme toggle by default. Design a polished light, warm theme only.
- Do not implement aggressive popups, modal newsletter interruptions, or chat widgets.

---

## Block 5: Anti-AI-Slop & Anti-Vibe-Coded Rules

### Explicit Visual Bans
- No harsh gradients, neon colors, rainbow palettes, purple/black clichés.
- No glowing radial orbs, dot-grid backgrounds, floating blobs, particle backgrounds.
- No heavy drop shadows, glassmorphism/liquid glass panels, frosted neon UI.
- No `rounded-2xl`/`rounded-3xl` everywhere; use the specified radius system.
- No generic icon-in-circle feature grids.
- No stock-photo collage chaos; imagery should feel intentional and calm.

### Explicit Layout / Content Bans
- No repetitive "centered heading + 3 identical cards" pattern for every section.
- No generic bento-grid template.
- No "Welcome to our website" copy.
- No `"It's not X, it's Y"` sentence construction.
- No em dashes in body copy where unnatural; use commas, periods, or parentheses.
- No emojis as UI icons.
- No checkmark bullet spam.
- No fake testimonials, fake client logos, fake ratings, fake counters, or invented pricing tiers.
- No aggressive popups.

### Required Design Direction
- Use deliberate asymmetry and varied section compositions.
- Vary image ratios, text column widths, and section rhythm.
- Use subtle borders, warm surfaces, and botanical photography as the primary visual language.
- Micro-interactions must be restrained: soft hover color shifts, image scale within bounds, understated reveal transitions.
- Give the catalog and admin interfaces a clean, professional, utilitarian elegance, not a flashy marketing-dashboard aesthetic.

---

## Block 6: Navigation, Header & Mobile UX

### Public Header
- Include a **skip to content** link as the first focusable element.
- Optional top info bar on desktop/tablet for phone, city `[PLACEHOLDER_CITY]`, and working hours `[PLACEHOLDER_WORKING_HOURS]`; collapse gracefully on small screens.
- Sticky main header with:
  - Brand logo/name (text logo acceptable if no logo asset; do not invent a logo mark).
  - Primary nav: Početna, Katalog, Usluge, O nama, Kontakt.
  - Secondary CTA button: "Zakaži konsultacije" (links to `/kontakt` or consultation section).
  - Cart button with item count.
  - Subtle background/border/shadow change on scroll.
- Active route state must be visually clear and accessible (`aria-current="page"`).

### Mobile Navigation
- Accessible hamburger/menu button with `aria-expanded`, `aria-controls`, and clear label.
- Menu opens as a well-designed panel/drawer or overlay consistent with the brand.
- Close on `Escape`, close on route change, close on outside click/tap.
- Implement focus trap while open; return focus to toggle on close.
- All tap targets >= 44x44px.

### Mobile Bottom Action Bar
- Mobile-only sticky bottom bar with primary quick actions: **Pozovi** (`tel:[PLACEHOLDER_PHONE]`) and **Viber/WhatsApp** (`[PLACEHOLDER_VIBER_LINK]` or `[PLACEHOLDER_WHATSAPP_LINK]`; if unavailable, use "Pišite nam" linking to contact).
- Bar must not overlap content or footer; apply safe-area padding and bottom layout spacing.
- Hide or adapt appropriately on admin routes.

### Additional UX
- Back-to-top button appears after scrolling past 400px, keyboard accessible, with clear icon/text label.
- Cart opens as an accessible slide-over drawer from any public page.
- No intrusive popups. Cookie/privacy notice, if implemented, must be a non-blocking bottom banner with `localStorage` persistence.

---

## Block 7: Detailed Page-by-Page Structure

### A. Početna (`/`)

1. **Hero section**
   - Large, calm image of landscaped yard/nursery `[PLACEHOLDER_HERO_IMAGE]`.
   - Clear H1 in Serbian, e.g. a natural brand-specific headline (no generic welcome text).
   - Supporting subheadline explaining nursery + landscape architecture value.
   - Two CTAs: "Istraži katalog" (`/katalog`) and "Zakaži konsultacije" (`/kontakt`).
   - Include trust microcopy only if factual.

2. **Traka poverenja / key facts strip**
   - Layout prepared for 3–4 facts.
   - Brief examples from client are **not confirmed**. Implement as hidden/placeholder-ready or use `[POTVRDITI]` markers in development content only; do not publish invented numbers.
   - Suggested structure: years of experience `[POTVRDITI]`, completed yards `[POTVRDITI]`, domestic production `[POTVRDITI]`, or other verified facts.

3. **Izdvojene kategorije**
   - Visual entry cards/tiles for main plant groups: Četinari, Lišćari, Ukrasno šiblje, Perene i trajnice, Voćne sadnice, Mediteransko i začinsko bilje.
   - Each links to `/katalog?category=...`.
   - Use varied layout, not six identical icon circles.

4. **Najtraženije iz rasadnika**
   - 4–6 featured/bestselling plant cards from data (admin-marked or query-based).
   - Card includes photo, Serbian name, Latin name in italics, "od X RSD" starting price, stock status, quick variant selector when simple, and add-to-cart action.
   - If no data exists, show a clean empty state, not fake products.

5. **Pregled usluga**
   - Brief introduction to landscape services with links to `/usluge`.
   - Highlight four core services: projektovanje i 3D plan dvorišta, sadnja i formiranje zelenih površina, postavljanje tepih i sejanih travnjaka, automatski sistemi za navodnjavanje.

6. **Sezonski savet agronoma**
   - Editorial note block with season-appropriate care/planting advice.
   - Content must be editable in code/CMS-ready data structure; do not hardcode fake agronomist identity. Author can be "Tim agronoma Zeleni Horizont" or `[PLACEHOLDER_AGRONOMIST_NAME]` if a real person is later confirmed.

7. **Mini galerija / utisci klijenata (conditional)**
   - Gallery preview may show real project photos placeholders.
   - Client impressions/testimonials section must be hidden by default until real testimonials are provided.

8. **FAQ preview**
   - 3–5 expandable `<details>/<summary>` items with real, useful, non-invented answers. Use placeholders for policies/prices/delivery specifics where unknown.

9. **Final CTA band**
   - Calm, strong closing section inviting users to explore catalog or schedule consultation.

### B. Katalog biljaka (`/katalog`)

1. **Page intro**
   - H1, short descriptive text, and optional result context.
   - Designed for 80–150 initial items, scalable to thousands.

2. **Search and filters**
   - Search by Serbian and Latin name.
   - Category filter: Četinari, Lišćari, Ukrasno šiblje, Perene i trajnice, Voćne sadnice, Mediteransko i začinsko bilje, Supstrati i oprema.
   - Light filter: Sunce, Polusenka, Hlad.
   - Price range filter (based on variant prices).
   - "Samo na stanju" toggle.
   - Sort: Najnovije, Cena rastuće, Cena opadajuće, Po nazivu.
   - Accessible filter controls, clear/reset option, and `aria-live="polite"` result count.

3. **Product grid/list**
   - Responsive cards with image, Serbian name, italic Latin name, starting price "od X RSD", stock badge, and quick action.
   - Hover/focus image zoom must be subtle and within container bounds.
   - Pagination or infinite/load-more strategy documented for scale; for large catalogs prefer server-side pagination/filtering.

4. **Empty/loading/error states**
   - Skeleton loading, no-results state with reset filters action, and error state with retry.

### C. Detalj biljke (`/katalog/:slug`)

1. **Breadcrumbs** - Početna / Katalog / Kategorija / Biljka.
2. **Gallery** - Main image + thumbnails; keyboard accessible; click opens lightbox/dialog.
3. **Product summary**
   - Serbian H1 name, italic Latin name.
   - Variant selector (size/pot height), e.g. 2L (25-30 cm), 5L (50-60 cm), 10L (80-100 cm) as data-driven options.
   - Changing variant updates price, SKU, stock state, and available quantity limits live.
   - Stock status: "Na stanju", "Još samo X na stanju" for 1–4, "Rasprodato" for 0.
   - Quantity picker and "Dodaj u korpu".
   - If out of stock, disable add-to-cart and show inquiry option: "Pošalji upit" linking to contact with `?item=slug&variant=sku`.

4. **Detailed description** - Editable rich/plain text content.
5. **Care table** - Position/light, watering, frost resistance, max height, max width; render only known fields, use `[POTVRDITI]`/placeholder for unknown.
6. **Related plants** - Same category, excluding current item.
7. **SEO/Product schema** - Product/Offer data only when real values exist.

### D. Usluge (`/usluge`)

1. **Intro hero/header** - Clear value proposition for landscape architecture services.
2. **Four key services** - Detailed blocks/cards for:
   - Projektovanje i 3D plan dvorišta
   - Sadnja i formiranje zelenih površina
   - Postavljanje tepih i sejanih travnjaka
   - Automatski sistemi za navodnjavanje
   Each with short description, what's included `[POTVRDITI]`, and CTA.
3. **Project gallery** - Filterable grid by project type if data exists; lightbox/fullscreen-capable dialog with image, caption, and project description. Use placeholders if no real projects.
4. **Process 01–04** - Izlazak na teren, idejno rešenje/plan, sadnja/izvođenje, održavanje/podrška `[POTVRDITI final wording]`.
5. **Consultation CTA** - Direct link to contact form/consultation booking.

### E. O nama (`/o-nama`)

- Nursery story, cultivation approach, and agronomist/team philosophy.
- No invented history, years, certifications, or team member bios. Use placeholders for team members/photos until real data is provided.
- Include image + text sections with varied layout.

### F. Kontakt (`/kontakt`)

- Contact form for consultation/site visit:
  - Ime i prezime (required)
  - Telefon (required)
  - Email (required, validated)
  - Mesto/opština (required)
  - Vrsta usluge (select)
  - Opis/poruka (required)
  - Optional preferred date/time `[POTVRDITI]` only if useful; otherwise omit.
  - Privacy/GDPR consent checkbox (required)
  - Honeypot field (hidden)
- Contact details panel with phone/email/address/hours placeholders.
- Click-to-load map: show static placeholder/address card and "Prikaži mapu" button; load iframe only after user action.
- Copy-to-clipboard buttons for phone and email with accessible confirmation feedback.

### G. Korpa i Checkout (`CartDrawer` + `/porudzbina`)

- **CartDrawer:** Available on all public pages. Shows line items, variant, unit price, quantity controls, remove action, subtotal, and checkout CTA. Persists in `localStorage` (and/or server if later extended), handles unavailable items gracefully.
- **Checkout:** Guest checkout, no mandatory registration.
  - Fields: ime i prezime, telefon, email, adresa, grad/opština, napomena za kurira, payment method, consent/terms checkbox.
  - Payment: Pouzećem and Uplata na račun (predračun).
  - Delivery note: "Cena dostave se potvrđuje pre slanja zbog gabarita i težine sadnica." Must be visible before confirmation.
  - Server validates stock and prices before creating order.
  - On success, redirect/show `/hvala` with order number; send confirmation emails.

### H. Thank You (`/hvala`)
- Clear confirmation state, order number if available, next steps, and contact CTA.
- No sensitive personal/order details in URL beyond a non-guessable reference if needed; prefer session/state + server lookup by secure token or minimal reference.

### I. Legal Pages
- `/politika-privatnosti` and `/uslovi-koriscenja`.
- Include visible "Poslednje ažuriranje: [PLACEHOLDER_DATE]" date.
- Provide clear template structure; mark legal text requiring lawyer/client confirmation with `[POTVRDITI]`.

### J. 404
- Branded, helpful 404 with links to home, catalog, and contact.

### K. Admin Panel (`/admin`)
- Protected by login (`/admin/login`, email + password).
- **Dashboard:** new orders, unread/new inquiries, low-stock/out-of-stock warnings.
- **Categories CRUD:** name, slug, description, image, order.
- **Plants CRUD:** Serbian name, Latin name, slug, category, short description, full description, care fields, light requirement, images, featured flag, active flag, SEO fields optional.
- **Variants:** size/pot label, height range, SKU, price RSD, stock quantity, active flag.
- **Orders:** list/detail views, customer/shipping data, items, totals, payment method, status changes (Nova, Potvrđeno / U pripremi, Poslato, Završeno, Otkazano), internal notes `[POTVRDITI]`.
- **Inquiries:** list/detail, status (Novo, Kontaktirano, Završeno), notes.
- Admin UI must be clean, accessible, responsive, and utilitarian; no decorative dashboard clutter.

---

## Block 8: Conditional Sections (Hidden by Default)

Implement these sections/components fully styled but **hidden by default** using a clear prop, feature flag, class, or data condition. Do not render fake content.

1. **Testimonials / Utisci klijenata**
   - Hidden unless real testimonials exist in data.
   - Schema/support fields: name `[POTVRDITI permission]`, quote, location/context, optional photo.
   - Never invent testimonials.

2. **Promotions / Sale items**
   - Hidden unless real promo data exists.
   - Support promo badge, old/new price `[POTVRDITI legal/pricing display]`, and validity dates.

3. **Partner brands / manufacturers**
   - Hidden unless real logos/names and permissions are provided.

4. **Downloadable PDF catalog**
   - Hidden unless a real PDF file/URL exists.
   - Button label example: "Preuzmi katalog (PDF)".

5. **Seasonal campaign banner**
   - Hidden by default; enable via config/data when real campaign exists.

Document how to enable each section in README and in code comments near the component.

---

## Block 9: Data & Content Model

### Database Entities (Relational)
Design migrations/schema for:

- `categories`: id, name_sr, slug, description, image_url, sort_order, is_active, timestamps.
- `plants`: id, category_id, name_sr, latin_name, slug, short_description, description, light_requirement, watering, frost_resistance, max_height, max_width, is_featured, is_active, seo_title, seo_description, timestamps.
- `plant_variants`: id, plant_id, label, height_range, sku, price_rsd, stock_qty, is_active, timestamps.
- `plant_images`: id, plant_id, url, alt_sr, sort_order, is_primary, timestamps.
- `orders`: id, order_number, customer_name, phone, email, address, city, courier_note, payment_method, delivery_note, subtotal_rsd, delivery_fee_rsd nullable/zero placeholder logic, total_rsd, status, utm_source, utm_medium, utm_campaign, utm_content, utm_term, created_at, updated_at.
- `order_items`: id, order_id, plant_id, variant_id, plant_name_snapshot, latin_name_snapshot, variant_label_snapshot, sku_snapshot, unit_price_rsd, quantity, line_total_rsd.
- `inquiries`: id, name, phone, email, city, service_type, message, item_slug nullable, variant_sku nullable, status, internal_note, utm fields, timestamps.
- `admin_users`: id, email, password_hash, name, role, last_login_at, timestamps.
- Optional: `admin_sessions` or JWT refresh/session store, `audit_logs`.

### Data Rules
- Prices stored as integer RSD (smallest unit not needed unless specified; RSD whole numbers are acceptable) or decimal with consistent handling. Document choice.
- Stock is tracked at **variant** level.
- Order creation must use a DB transaction: validate stock, create order, create order items, decrement stock safely. Never allow negative stock.
- If order is canceled, restore stock in a transaction and record status change.
- Low stock: 1–4 = "Još samo X na stanju"; 0 = "Rasprodato".
- Deleting categories/plants should be soft-delete/active-flag aware if they have historical orders; preserve order snapshots.

### Client Data / Search Behavior
- Public catalog should support search, filters, sort, and URL query params for shareable state.
- Server-side filtering/pagination is preferred for scalability; client-side is acceptable only for small seeded dev datasets but architecture must not block server-side scale.
- Use `aria-live="polite"` for result counts.
- Cart state persists in `localStorage`; validate against current server data before checkout.

### Extensibility
- Provide seed data/scripts with clearly marked sample/dev data.
- Include commented copy-paste templates for adding a plant, variant, image, category, and service.
- Adding a new plant or category should not require layout changes.

---

## Block 10: Interactions, Modals & Micro-Animations

### Cart Drawer
- Accessible dialog/drawer with focus trap, `Escape` close, overlay click close, and body scroll lock.
- Quantity increment/decrement with min 1 and max available stock.
- Clear remove action and subtotal update.

### Lightbox / Dialogs
- Use native `<dialog>` where appropriate or an accessible React dialog pattern.
- Image lightbox: full image visible with `object-fit: contain`, caption/alt, close button, backdrop click close, `Escape` close.
- Optional Fullscreen API button for gallery images.
- Restore focus to triggering element on close.

### Motion
- Subtle fade/translate reveals on scroll, disabled under `prefers-reduced-motion`.
- Skeleton shimmer loaders for images/cards.
- Hover/focus states: gentle color/border/shadow/image-scale transitions.
- Optional scroll progress bar on long pages only if unobtrusive.
- No parallax overload, no autoplaying decorative video, no aggressive animation.

### Feedback / System States
- Toasts or inline status messages for add-to-cart, copy actions, form submit success/error. Keep them calm and accessible (`aria-live`).
- Non-blocking cookie/privacy banner with localStorage persistence if analytics/cookies are used.
- Clean `@media print` styles for key pages (plant detail, order confirmation, legal pages).

---

## Block 11: Images, Media & Missing File Handling

### Image Rules
- Every `<img>` must have explicit `width` and `height` (or aspect-ratio-safe container strategy) to prevent CLS.
- Hero/LCP image: `fetchpriority="high"`, preload if appropriate, no lazy loading.
- Below-the-fold images: `loading="lazy"` and `decoding="async"`.
- Use responsive images (`srcSet`/`sizes`) and modern formats (WebP/AVIF) with fallbacks where practical.
- Descriptive alt text in Serbian; decorative images use empty alt.
- Filenames lowercase, hyphenated, descriptive (e.g., `lavanda-angustifolia-5l.webp`).

### Media Folders
- `client/public/images/hero/`
- `client/public/images/catalog/`
- `client/public/images/services/`
- `client/public/images/projects/`
- `client/public/images/placeholders/`
- Admin uploads stored in a configured upload directory or object storage abstraction; document dev vs prod.

### Missing File Handling
- Never render broken image icons.
- Use branded placeholder frames matching expected aspect ratios (warm sand background, subtle border, plant/service icon or label).
- If project/gallery/testimonial images are missing, hide those specific items/sections by default.

---

## Block 12: Forms, Validation & Tracking

### Forms

1. **Contact / Consultation form**
   - Fields: ime i prezime, telefon, email, mesto/opština, vrsta usluge, opis/poruka, privacy consent.
   - Query prefill: `?service=`, `?item=`, `?variant=`, `?subject=` as applicable.
   - Honeypot anti-spam field.
   - Accessible inline errors and success/error states.

2. **Checkout form**
   - Guest checkout fields as defined in Block 7.
   - Payment method radio/select.
   - Delivery confirmation note visible.
   - UTM params captured from landing URL and stored with order.

3. **Admin login**
   - Email + password.
   - Generic error on invalid credentials (do not reveal whether email exists).
   - Rate limiting and secure session/JWT handling.

### Validation
- Client-side validation for immediate feedback; server-side validation as source of truth.
- Phone/email normalization and sensible Serbian-friendly formats.
- Do not block valid international emails/phone formats unnecessarily; document assumptions.
- All form controls must have labels, error `aria-describedby`, and `aria-invalid` when invalid.

### Tracking / Analytics
- Include privacy-friendly analytics hook/integration point (Plausible/Umami/GA4-ready) via env config; disabled by default if no ID provided.
- Capture UTM parameters on first visit and persist for checkout/inquiry attribution.
- No invasive tracking before consent if required by chosen analytics/legal setup `[POTVRDITI legal basis/cookie policy]`.

### Contact Utilities
- Copy buttons for email and phone with "Kopirano" feedback.
- Click-to-load map embed; no map iframe loaded until user clicks.

---

## Block 13: Responsiveness & Breakpoint Rules

### Breakpoints / Behavior
- Support **320px to 2560px** with zero horizontal overflow at any width.
- Mobile-first CSS/Tailwind utilities.
- Suggested breakpoints: `sm 640`, `md 768`, `lg 1024`, `xl 1280`, `2xl 1536`.

### Layout Expectations
- **Header:** desktop full nav; mobile menu drawer.
- **Hero:** stacked on mobile, split/editorial layout on desktop.
- **Category/featured grids:** 1 column mobile, 2 tablet, 3–4 desktop depending on content.
- **Catalog:** filters in drawer/accordion on mobile, sidebar or top bar on desktop; product grid responsive.
- **Product detail:** stacked gallery/content on mobile, two-column on desktop.
- **Admin tables:** responsive cards or horizontally scrollable containers with sticky key columns where needed; never break layout.
- All interactive targets >= 44x44px.
- Text remains readable without zooming; avoid fixed heights that cause overflow.

---

## Block 14: Accessibility (WCAG 2.2 AA)

### Semantic / Structure
- Use semantic landmarks: `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`.
- Exactly one `<h1>` per page.
- Logical heading hierarchy; no skipping levels for visual convenience.
- Breadcrumbs use `<nav aria-label="Breadcrumb">` and ordered list.

### Keyboard / Focus
- Full keyboard operability for nav, filters, cart, dialogs, lightbox, forms, admin tables/actions.
- Visible `:focus-visible` styles with sufficient contrast.
- Focus trap in mobile menu, cart drawer, dialogs, and lightbox.
- Escape closes dismissible overlays.

### Forms / Feedback
- Labels tied to inputs; required fields clearly indicated.
- Inline errors linked via `aria-describedby`.
- Status messages use `aria-live` where appropriate.
- Do not rely on color alone for stock/status; include text labels/icons.

### Media / Motion
- Meaningful alt text for informative images.
- Respect `prefers-reduced-motion: reduce` for animations/transitions.
- Ensure contrast meets AA for all text, buttons, borders used as meaningful boundaries, and status badges.

---

## Block 15: Technical SEO, Performance & Hosting

### SEO
- Unique `<title>` and meta description per public page.
- Canonical URLs for all indexable pages.
- Open Graph and Twitter Card tags, including `og:image` 1200x630 default/share image `[PLACEHOLDER_OG_IMAGE]`.
- `og:locale` appropriate for Serbian Latin (e.g., `sr_RS` or project-confirmed locale) `[POTVRDITI]`.
- `theme-color` matching brand.
- Favicon set: SVG, 180x180 Apple touch, 192x192, 512x512; `site.webmanifest`.
- `robots.txt` and `sitemap.xml`; include public routes and product/category URLs.
- Structured data JSON-LD where valid:
  - `LocalBusiness` or `GardenStore`/`LandscapingBusiness` as appropriate `[POTVRDITI business type]`.
  - `BreadcrumbList` on catalog/detail/pages.
  - `Product`/`Offer` for plant variants where real data exists.
  - `ItemList` for catalog/category listings where appropriate.
- Clean slugs, semantic HTML, and crawlable links.

### Performance Targets
- Lighthouse 95+ on Performance, Accessibility, Best Practices, SEO for key public pages (with real images/content in place).
- Fast LCP: optimize hero image, preload critical fonts, avoid render-blocking bloat.
- Near-zero CLS: image dimensions, stable skeletons, reserved space.
- Minimal JS/CSS: code split routes, lazy-load admin and heavy components.
- Use server-side pagination/filtering for catalog scale.
- Cache static assets aggressively; use proper cache headers.

### Security / Backend / Hosting
- Validate and sanitize all input server-side.
- Use parameterized queries/ORM safeguards against SQL injection.
- CSRF protection strategy appropriate for auth model.
- Rate limit login, inquiry, and order endpoints.
- Secure password hashing (bcrypt/argon2).
- Store secrets in env vars; never commit `.env`.
- Admin routes protected by auth middleware.
- File uploads validated by type/size; store safely.
- Provide deployment docs for a Node/Express API + static/frontend build + PostgreSQL. SQLite acceptable for local dev only unless explicitly chosen for tiny deployment `[POTVRDITI production DB]`.

---

## Block 16: Truth Rules, Maintenance & Handover

### Truth Rules
- Do not fabricate business facts, prices, stock, delivery fees, testimonials, project counts, years in business, team members, certifications, or legal claims.
- Use `[PLACEHOLDER_*]` for missing data and `[POTVRDITI]` for unverified claims.
- Before launch, search codebase for `[PLACEHOLDER` and `[POTVRDITI]` and resolve every item.

### Copy-Paste Templates / Extensibility
Include clearly commented templates in code and README for:
- Adding a new category.
- Adding a new plant with variants and images.
- Adding a service/project gallery item.
- Enabling a hidden section.
- Adding FAQ items.

### README Must Include
- Project overview and stack.
- Local setup (Node version, install, env vars, DB setup, migrations, seed, run client/server).
- SQLite dev / PostgreSQL prod configuration.
- Admin account seed/setup instructions.
- How to add/edit plants, categories, variants, images.
- How to manage orders/inquiries statuses.
- How to enable hidden sections.
- Deployment/build instructions.
- Pre-launch checklist of all `[PLACEHOLDER]` and `[POTVRDITI]` items.

### Handover Checklist
- [ ] All placeholders replaced with real business data.
- [ ] All `[POTVRDITI]` claims verified or removed.
- [ ] Real contact details, map, social links, and legal dates added.
- [ ] Real product photos, project photos, and OG image added.
- [ ] Email provider configured and tested.
- [ ] Admin credentials rotated from seed defaults.
- [ ] DB backups/migrations verified.
- [ ] Accessibility, SEO, and performance audits run on real content.

### Final Instruction to Implementing AI
Build the complete Zeleni Horizont website and admin system according to this prompt. Keep the result calm, credible, organic, and maintainable. Where information is missing, make the gap visible with `[PLACEHOLDER]` or `[POTVRDITI]` rather than guessing.
