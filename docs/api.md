# API Overview (Phase 2)

Base URL (dev): `http://localhost:4000/api`

All responses use JSON. Errors follow:

```json
{
  "error": {
    "message": "Human-readable message",
    "code": "ERROR_CODE",
    "details": []
  }
}
```

Auth-protected admin endpoints require `Authorization: Bearer <token>`.

## Health
- `GET /api/health` - API + DB health.

## Auth
- `POST /api/auth/login` - admin login (`{ email, password }`), returns `{ token, user }`.
- `GET /api/auth/me` - current admin user (protected).
- `POST /api/auth/logout` - stateless logout hook (protected).

## Categories
- `GET /api/categories` - public active categories.
- `GET /api/categories/slug/:slug` - public category by slug.
- `GET /api/categories/admin/all` - all categories (admin).
- `POST /api/categories` - create category (admin).
- `PUT /api/categories/:id` - update category (admin).
- `DELETE /api/categories/:id` - delete/deactivate category (admin; deactivates if referenced).

## Plants
- `GET /api/plants` - public catalog list with filters (`q`, `category`, `light`, `inStock`, `minPrice`, `maxPrice`, `sort`, `page`, `pageSize`).
- `GET /api/plants/slug/:slug` - public plant detail with variants/images/related.
- `GET /api/plants/admin/all` - admin list including inactive.
- `GET /api/plants/admin/slug/:slug` - admin detail including inactive.
- `POST /api/plants` - create plant (admin).
- `PUT /api/plants/:id` - update plant (admin).
- `DELETE /api/plants/:id` - delete/deactivate plant (admin; deactivates if referenced by orders).

## Variants
- `GET /api/variants/plant/:plantId` - list plant variants (admin).
- `POST /api/variants/plant/:plantId` - create variant (admin).
- `PUT /api/variants/:id` - update variant (admin).
- `DELETE /api/variants/:id` - delete/deactivate variant (admin; deactivates if referenced by orders).

## Uploads
- `POST /api/uploads/image` - upload image file, multipart field `file` (admin). Returns `{ url }`.
- `POST /api/uploads/plants/:plantId/images` - create plant image record (admin).
- `DELETE /api/uploads/plants/images/:imageId` - delete image record/local file (admin).
- Static files served from `/uploads/*` (dev local storage).

## Orders
- `POST /api/orders` - guest checkout (public, rate-limited). Validates stock, creates order/items in transaction, decrements stock atomically, sends email hooks.
- `GET /api/orders/number/:orderNumber` - public order confirmation lookup.
- `GET /api/orders` - list orders (admin).
- `GET /api/orders/:id` - order detail (admin).
- `PUT /api/orders/:id/status` - update status (admin). Cancelling restores stock; un-cancelling re-decrements stock safely.

## Inquiries
- `POST /api/inquiries` - contact/consultation submission (public, rate-limited, honeypot supported).
- `GET /api/inquiries` - list inquiries (admin).
- `GET /api/inquiries/:id` - inquiry detail (admin).
- `PUT /api/inquiries/:id` - update status/internal note (admin).

## Dashboard
- `GET /api/dashboard` - admin summary: order/inquiry counts, recent orders/inquiries, low-stock/out-of-stock alerts.
