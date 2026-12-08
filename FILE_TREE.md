# Zeleni Horizont – Project File Tree

This document defines the proposed folder and file structure for the Zeleni Horizont full-stack project, based on the approved `BUILD_PROMPT.md`. It is an implementation blueprint; no application code has been written yet.

## Proposed File Tree

```text
zeleni-horizont/
├── .gitignore
├── .editorconfig
├── .nvmrc
├── package.json                        # Workspace root scripts (dev/build/lint/typecheck/db)
├── package-lock.json                   # Or pnpm-lock.yaml / yarn.lock; pick one and commit it
├── tsconfig.base.json                  # Shared TS compiler options extended by client/server/shared
├── README.md                           # Setup, env, migrations, seed, deploy, placeholder checklist
├── BUILD_PROMPT.md                     # Approved project specification
├── AGENTS.md                           # Existing workspace instructions
├── zh - brief.txt                      # Existing client brief
│
├── .env.example                        # All required env vars, no secrets
├── .env                                # Local-only, gitignored
│
├── docs/
│   ├── deployment.md                   # SQLite dev / PostgreSQL prod, hosting, backups
│   ├── content-placeholders.md         # [PLACEHOLDER_*] / [POTVRDITI] inventory and resolution notes
│   └── api.md                          # REST endpoint summary for frontend/admin integration
│
├── scripts/
│   ├── dev.mjs                         # Runs client + server concurrently in development
│   ├── seed.ts                         # Calls server seed logic with safe dev/sample data
│   └── check-placeholders.mjs          # Scans repo for unresolved [PLACEHOLDER / [POTVRDITI]
│
├── shared/
│   ├── package.json                    # Optional package boundary for shared types/constants/validation
│   ├── tsconfig.json
│   └── src/
│       ├── index.ts                    # Barrel exports for shared modules
│       ├── constants/
│       │   ├── routes.ts               # Canonical route paths/slugs used by client and server
│       │   ├── categories.ts           # Category keys/labels, light options, service types
│       │   ├── order-status.ts         # Order/inquiry status enums and Serbian labels
│       │   └── stock.ts                # Low-stock threshold (1-4), stock status helpers
│       ├── types/
│       │   ├── api.ts                  # API response/error envelopes
│       │   ├── auth.ts                 # Admin user/session payload types
│       │   ├── catalog.ts              # Category, Plant, PlantVariant, PlantImage types
│       │   ├── cart.ts                 # Cart item, cart state, checkout payload types
│       │   ├── order.ts                # Order, order item, payment/delivery types
│       │   ├── inquiry.ts              # Contact/consultation inquiry types
│       │   └── cms.ts                  # FAQ, service, project, seasonal note content types
│       └── validation/
│           ├── contact.ts              # Contact form schema/rules
│           ├── checkout.ts             # Checkout schema/rules
│           ├── catalog.ts              # Admin catalog/variant validation rules
│           └── auth.ts                 # Login/password validation rules
│
├── client/
│   ├── package.json
│   ├── tsconfig.json
│   ├── tsconfig.node.json
│   ├── vite.config.ts                  # Vite config, aliases, API proxy, build output
│   ├── postcss.config.js
│   ├── tailwind.config.ts              # Brand tokens mapped to Tailwind theme
│   ├── index.html                      # HTML shell, font preload hooks, root metadata defaults
│   │
│   ├── public/
│   │   ├── favicon.svg
│   │   ├── favicon-180x180.png
│   │   ├── icon-192x192.png
│   │   ├── icon-512x512.png
│   │   ├── site.webmanifest
│   │   ├── robots.txt
│   │   ├── sitemap.xml                 # Generated/static initial sitemap; build script can refresh
│   │   ├── og-default.webp              # 1200x630 placeholder/[PLACEHOLDER_OG_IMAGE]
│   │   └── images/
│   │       ├── hero/
│   │       │   └── .gitkeep
│   │       ├── catalog/
│   │       │   └── .gitkeep
│   │       ├── services/
│   │       │   └── .gitkeep
│   │       ├── projects/
│   │       │   └── .gitkeep
│   │       └── placeholders/
│   │           ├── plant-placeholder.svg
│   │           ├── project-placeholder.svg
│   │           └── avatar-placeholder.svg
│   │
│   └── src/
│       ├── main.tsx                    # React entry, router/provider/bootstrap
│       ├── App.tsx                     # Top-level route composition
│       ├── vite-env.d.ts
│       │
│       ├── routes/
│       │   ├── index.tsx               # Public route definitions
│       │   ├── admin.tsx               # Admin route definitions
│       │   └── ProtectedRoute.tsx      # Auth guard for /admin routes
│       │
│       ├── pages/
│       │   ├── HomePage.tsx
│       │   ├── CatalogPage.tsx
│       │   ├── PlantDetailPage.tsx
│       │   ├── ServicesPage.tsx
│       │   ├── AboutPage.tsx
│       │   ├── ContactPage.tsx
│       │   ├── CheckoutPage.tsx
│       │   ├── ThankYouPage.tsx
│       │   ├── PrivacyPolicyPage.tsx
│       │   ├── TermsPage.tsx
│       │   ├── NotFoundPage.tsx
│       │   └── admin/
│       │       ├── AdminLoginPage.tsx
│       │       ├── AdminDashboardPage.tsx
│       │       ├── AdminCategoriesPage.tsx
│       │       ├── AdminPlantsPage.tsx
│       │       ├── AdminOrdersPage.tsx
│       │       └── AdminInquiriesPage.tsx
│       │
│       ├── components/
│       │   ├── layout/
│       │   │   ├── SiteLayout.tsx      # Public shell: skip link, header, main, footer, mobile bar
│       │   │   ├── AdminLayout.tsx     # Admin shell: side/top nav, auth-aware layout
│       │   │   ├── Header.tsx
│       │   │   ├── Footer.tsx
│       │   │   ├── MobileMenu.tsx
│       │   │   ├── MobileActionBar.tsx
│       │   │   ├── SkipLink.tsx
│       │   │   └── BackToTopButton.tsx
│       │   ├── ui/
│       │   │   ├── Button.tsx
│       │   │   ├── Input.tsx
│       │   │   ├── Select.tsx
│       │   │   ├── Textarea.tsx
│       │   │   ├── Checkbox.tsx
│       │   │   ├── Badge.tsx
│       │   │   ├── Dialog.tsx          # Accessible dialog primitive/focus trap wrapper
│       │   │   ├── Drawer.tsx
│       │   │   ├── Skeleton.tsx
│       │   │   ├── Toast.tsx
│       │   │   ├── EmptyState.tsx
│       │   │   ├── ErrorState.tsx
│       │   │   └── SectionHeading.tsx
│       │   ├── seo/
│       │   │   ├── Seo.tsx             # Per-page title/meta/canonical/OG
│       │   │   └── JsonLd.tsx          # Structured data injection
│       │   ├── catalog/
│       │   │   ├── ProductCard.tsx
│       │   │   ├── ProductGrid.tsx
│       │   │   ├── CatalogFilters.tsx
│       │   │   ├── CatalogSort.tsx
│       │   │   ├── VariantSelector.tsx
│       │   │   ├── StockBadge.tsx
│       │   │   ├── CareTable.tsx
│       │   │   └── RelatedPlants.tsx
│       │   ├── cart/
│       │   │   ├── CartDrawer.tsx
│       │   │   ├── CartItem.tsx
│       │   │   └── CartSummary.tsx
│       │   ├── forms/
│       │   │   ├── ContactForm.tsx
│       │   │   ├── CheckoutForm.tsx
│       │   │   ├── AdminLoginForm.tsx
│       │   │   └── FormField.tsx
│       │   ├── content/
│       │   │   ├── HeroSection.tsx
│       │   │   ├── TrustStrip.tsx      # Hidden/placeholder-ready until verified facts exist
│       │   │   ├── CategoryTiles.tsx
│       │   │   ├── ServicesPreview.tsx
│       │   │   ├── SeasonalNote.tsx
│       │   │   ├── FaqAccordion.tsx
│       │   │   ├── ProjectGallery.tsx
│       │   │   ├── ProcessSteps.tsx
│       │   │   ├── TestimonialsSection.tsx  # Hidden by default
│       │   │   └── PromoBanner.tsx          # Hidden by default
│       │   └── admin/
│       │       ├── AdminStatCard.tsx
│       │       ├── AdminTable.tsx
│       │       ├── CategoryForm.tsx
│       │       ├── PlantForm.tsx
│       │       ├── VariantEditor.tsx
│       │       ├── ImageUploader.tsx
│       │       ├── OrderStatusSelect.tsx
│       │       └── InquiryStatusSelect.tsx
│       │
│       ├── features/
│       │   ├── cart/
│       │   │   ├── CartContext.tsx
│       │   │   ├── cartStorage.ts      # localStorage persistence/hydration
│       │   │   └── cartUtils.ts
│       │   ├── catalog/
│       │   │   ├── catalogApi.ts
│       │   │   ├── useCatalogFilters.ts
│       │   │   └── catalogUtils.ts
│       │   ├── checkout/
│       │   │   ├── checkoutApi.ts
│       │   │   └── utm.ts
│       │   ├── inquiries/
│       │   │   └── inquiriesApi.ts
│       │   └── auth/
│       │       ├── AuthContext.tsx
│       │       ├── authApi.ts
│       │       └── authStorage.ts
│       │
│       ├── data/
│       │   ├── navigation.ts           # Public/admin nav labels and paths
│       │   ├── services.ts             # 4 core services content placeholders/editable data
│       │   ├── faq.ts                  # FAQ items with [POTVRDITI] where needed
│       │   ├── site.ts                 # Brand/contact placeholders, social links, footer config
│       │   └── legal.ts                # Privacy/terms metadata and last-updated placeholders
│       │
│       ├── lib/
│       │   ├── api.ts                  # Fetch wrapper, base URL, error handling
│       │   ├── formatters.ts           # RSD price formatting, date formatting
│       │   ├── seo.ts                  # Default SEO values, canonical helpers
│       │   ├── analytics.ts            # Optional analytics hook, disabled by default
│       │   └── media.ts                # Image URL/placeholder helpers
│       │
│       ├── hooks/
│       │   ├── useMediaQuery.ts
│       │   ├── useScrollLock.ts
│       │   ├── useFocusTrap.ts
│       │   └── useToast.ts
│       │
│       ├── styles/
│       │   └── index.css               # Tailwind directives, CSS variables, base styles, print styles
│       │
│       ├── assets/
│       │   ├── fonts/
│       │   │   ├── Fraunces-*.woff2
│       │   │   └── PlusJakartaSans-*.woff2
│       │   └── icons/                  # Inline SVG icon components or raw SVGs
│       │
│       └── types/
│           └── index.ts                # Client-only UI types; domain types imported from shared
│
├── server/
│   ├── package.json
│   ├── tsconfig.json
│   ├── nodemon.json or tsx config      # Dev runner config
│   │
│   ├── uploads/                        # Dev/local upload target; gitignored except .gitkeep
│   │   └── .gitkeep
│   │
│   └── src/
│       ├── index.ts                    # Server bootstrap, port listen
│       ├── app.ts                      # Express app, middleware, route mounting
│       │
│       ├── config/
│       │   ├── env.ts                  # Env parsing/validation
│       │   ├── db.ts                   # SQLite/Postgres connection abstraction
│       │   ├── cors.ts
│       │   └── upload.ts               # Upload limits, allowed mime types, storage path
│       │
│       ├── db/
│       │   ├── migrations/
│       │   │   ├── 001_init.sql        # Or timestamped migration files / ORM migrations
│       │   │   └── ...
│       │   ├── seeds/
│       │   │   ├── seed-dev.ts         # Clearly marked sample/dev data only
│       │   │   └── seed-admin.ts       # Initial admin bootstrap from env, no hardcoded secrets
│       │   ├── schema.ts               # Optional query helpers / schema metadata
│       │   └── client.ts               # DB client/knex/prisma instance
│       │
│       ├── modules/
│       │   ├── auth/
│       │   │   ├── auth.controller.ts
│       │   │   ├── auth.service.ts
│       │   │   ├── auth.routes.ts
│       │   │   └── password.ts
│       │   ├── categories/
│       │   │   ├── categories.controller.ts
│       │   │   ├── categories.service.ts
│       │   │   ├── categories.routes.ts
│       │   │   └── categories.repository.ts
│       │   ├── plants/
│       │   │   ├── plants.controller.ts
│       │   │   ├── plants.service.ts
│       │   │   ├── plants.routes.ts
│       │   │   └── plants.repository.ts
│       │   ├── variants/
│       │   │   ├── variants.controller.ts
│       │   │   ├── variants.service.ts
│       │   │   └── variants.repository.ts
│       │   ├── uploads/
│       │   │   ├── uploads.controller.ts
│       │   │   ├── uploads.service.ts
│       │   │   └── uploads.routes.ts
│       │   ├── orders/
│       │   │   ├── orders.controller.ts
│       │   │   ├── orders.service.ts    # Transactional stock check/decrement/restore
│       │   │   ├── orders.routes.ts
│       │   │   └── orders.repository.ts
│       │   ├── inquiries/
│       │   │   ├── inquiries.controller.ts
│       │   │   ├── inquiries.service.ts
│       │   │   ├── inquiries.routes.ts
│       │   │   └── inquiries.repository.ts
│       │   ├── dashboard/
│       │   │   ├── dashboard.controller.ts
│       │   │   ├── dashboard.service.ts
│       │   │   └── dashboard.routes.ts
│       │   └── email/
│       │       ├── email.service.ts    # Provider abstraction
│       │       ├── templates.ts        # Order/inquiry email templates
│       │       └── email.types.ts
│       │
│       ├── middleware/
│       │   ├── auth.ts                 # Admin auth/session/JWT guard
│       │   ├── validate.ts             # Request validation middleware
│       │   ├── errorHandler.ts         # Central error mapping
│       │   ├── notFound.ts
│       │   ├── rateLimit.ts
│       │   └── requestLogger.ts
│       │
│       ├── routes/
│       │   └── index.ts                # Mounts /api routes
│       │
│       ├── utils/
│       │   ├── asyncHandler.ts
│       │   ├── slug.ts
│       │   ├── orderNumber.ts
│       │   ├── pagination.ts
│       │   └── httpError.ts
│       │
│       └── types/
│           └── express.d.ts            # Express request augmentation for auth user
│
└── tests/                              # Optional but recommended; can start minimal
    ├── client/
    │   └── smoke.test.tsx              # Key route/component smoke tests
    └── server/
        ├── orders.test.ts              # Stock transaction/order rules
        └── validation.test.ts          # Contact/checkout validation
```

## Key Folder and File Roles

### Root
- **`.gitignore`, `.editorconfig`, `.nvmrc`**: Repository hygiene; ignore env/uploads/build artifacts, enforce consistent formatting, and pin the Node version.
- **`package.json` (root)**: Workspace orchestrator for scripts such as `dev`, `build`, `lint`, `typecheck`, `db:migrate`, `db:seed`, and `check:placeholders`.
- **`tsconfig.base.json`**: Shared strict TypeScript baseline extended by client, server, and shared packages.
- **`README.md`**: Handover documentation covering setup, env vars, SQLite/Postgres configuration, migrations, seed, admin bootstrap, deployment, and placeholder checklist.
- **`.env.example`**: Documents required configuration keys without exposing secrets.
- **`docs/`**: Operational documentation for deployment, API summary, and placeholder/[POTVRDITI] tracking.

### `shared/`
- **Purpose**: Single source of truth for domain contracts used by both frontend and backend.
- **`constants/`**: Status enums, route constants, stock thresholds, and category/light/service keys to prevent client/server drift.
- **`types/`**: Shared DTO/entity types for catalog, cart, orders, inquiries, auth, and CMS-like content.
- **`validation/`**: Reusable validation rules for contact, checkout, admin catalog, and auth. The server remains authoritative; the client reuses rules for immediate feedback.

### `client/`
- **Purpose**: React + TypeScript + Tailwind frontend for the public site and admin UI.
- **`public/`**: Static SEO/PWA/branding assets: favicons, manifest, robots, sitemap, OG image, and placeholder media.
- **`src/routes/`**: Central route map and admin auth guard; keeps URL structure explicit.
- **`src/pages/`**: Route-level screens that compose components and features; avoids bloated page files.
- **`src/components/layout/`**: Persistent shells and navigation primitives (site/admin layouts, header/footer, mobile menu/action bar, skip link, back-to-top).
- **`src/components/ui/`**: Small accessible primitives (button, input, dialog, drawer, toast, skeleton) to avoid UI-kit bloat.
- **`src/components/catalog|cart|forms|content|admin/`**: Domain components grouped by responsibility. Conditional sections live in `content/` and default to hidden.
- **`src/features/`**: Stateful domain logic: cart persistence, catalog filtering, checkout/UTM capture, inquiry submission, and auth.
- **`src/data/`**: Editable static/content data (navigation, services, FAQ, site placeholders, legal metadata) with clear placeholder markers.
- **`src/lib/`**: Infrastructure helpers: API client, formatters, SEO defaults, analytics gate, and media/placeholder helpers.
- **`src/hooks/`**: Reusable UI behavior hooks (focus trap, scroll lock, media query, toast).
- **`src/styles/index.css`**: Tailwind entry, CSS custom properties for brand tokens, base typography, focus styles, reduced-motion handling, and print rules.
- **`src/assets/fonts/`**: Self-hosted WOFF2 fonts with Latin Extended support.

### `server/`
- **Purpose**: Node.js/Express/TypeScript API for auth, DB access, validation, email, uploads, and business rules.
- **`src/config/`**: Environment parsing/validation and runtime config, including SQLite/Postgres switching and upload/security settings.
- **`src/db/migrations/`**: Versioned schema changes for all relational entities defined in Block 9.
- **`src/db/seeds/`**: Dev/sample seed data and admin bootstrap. Sample data must be clearly marked and never presented as real business content.
- **`src/modules/`**: Feature-oriented backend modules:
  - `auth`: admin login/session/JWT and password hashing.
  - `categories/plants/variants/uploads`: catalog CRUD and media handling.
  - `orders`: transactional checkout, stock validation/decrement/restore, status transitions, email triggers.
  - `inquiries`: contact/consultation submissions and admin status updates.
  - `dashboard`: aggregated admin metrics and warnings.
  - `email`: provider abstraction and order/inquiry templates.
- **`src/middleware/`**: Cross-cutting concerns: auth guard, request validation, rate limiting, errors, 404 handling, and logging.
- **`src/utils/`**: Small pure helpers (slugging, pagination, order numbers, async wrapper, HTTP errors).
- **`uploads/`**: Local dev upload storage; production can swap to object storage behind the uploads service abstraction.

### `tests/` (Recommended)
- **Purpose**: Minimal confidence net without overbuilding. Prioritize order stock transactions, validation rules, and key public/admin smoke flows.

## Intentional Design Decisions to Confirm

1. **Workspace shape**: Single repo with `client/`, `server/`, and `shared/`. Recommended default: npm workspaces for simplicity (pnpm/yarn also possible).
2. **Rendering/SEO**: Structure supports Vite React. For real SEO on public pages, decide during implementation whether to add prerendering for public routes or accept SPA-only limitations. Recommendation: prerender public routes.
3. **Database layer**: The structure leaves room for Prisma/Drizzle/Knex/SQL migrations. Recommendation: Drizzle or Knex + SQL migrations for clarity and SQLite/Postgres portability.
4. **Uploads**: Local `server/uploads/` in development, abstracted for future S3-compatible/object storage in production.
5. **Tests**: Minimal `tests/` skeleton included; recommended to keep at least server validation and order transaction tests.

## Implementation Note

This file tree is a planning artifact. Before implementation, confirm the workspace manager, rendering/SEO strategy, and database layer choice. After confirmation, implementation should follow `BUILD_PROMPT.md` and this structure without inventing missing business data.
