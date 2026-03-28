# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Frontend**: React + Vite (Wouter routing, React Query, Framer Motion)

## Structure

```text
artifacts-monorepo/
├── artifacts/              # Deployable applications
│   ├── api-server/         # Express API server
│   └── mango-store/        # React Vite mango e-commerce frontend
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts (single workspace package)
│   └── src/                # Individual .ts scripts
├── pnpm-workspace.yaml     # pnpm workspace
├── tsconfig.base.json      # Shared TS options
├── tsconfig.json           # Root TS project references
└── package.json            # Root package with hoisted devDeps
```

## Mango Store Application

### Features
- Homepage with hero banner, featured products, testimonials
- Products page with category filters (Mangoes / Aamba Poli) and search
- Shopping cart with localStorage persistence
- Checkout form with India-based delivery details
- WhatsApp order integration (phone: +91 98765 43210)
- Customer reviews with star ratings
- Contact page with address and phone
- Admin panel at `/admin` (password: `mango123`)

### Admin Panel
- Password: `mango123`
- Manage products (add/edit/delete)
- View and update order statuses
- Approve/reject customer reviews

### Database Tables
- `products` - Product catalog (mangoes and aamba poli)
- `orders` - Customer orders with delivery details and JSON items array
- `reviews` - Customer reviews with approval workflow

### API Endpoints
All endpoints under `/api`:
- `GET /products` - List products (optional `?category=` filter)
- `POST /products` - Create product
- `PUT /products/:id` - Update product
- `DELETE /products/:id` - Delete product
- `GET /orders` - List all orders (admin)
- `POST /orders` - Create order
- `PUT /orders/:id` - Update order status
- `GET /reviews` - List approved reviews
- `GET /reviews/all` - List all reviews (admin)
- `POST /reviews` - Submit review
- `PUT /reviews/:id/approve` - Approve review
- `DELETE /reviews/:id` - Delete review

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all packages as project references.

## Packages

### `artifacts/api-server` (`@workspace/api-server`)
Express 5 API server. Routes in `src/routes/`.

### `artifacts/mango-store` (`@workspace/mango-store`)
React + Vite frontend. Key libraries: Wouter, React Query, Framer Motion, React Hook Form.

### `lib/db` (`@workspace/db`)
Drizzle ORM with PostgreSQL. Run `pnpm --filter @workspace/db run push` for migrations.

### `lib/api-spec` (`@workspace/api-spec`)
OpenAPI spec in `openapi.yaml`. Run `pnpm --filter @workspace/api-spec run codegen` for codegen.
