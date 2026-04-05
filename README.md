# Mango Market Place

A modern e-commerce platform for selling mangoes and mango-based products like Aamba Poli. Built with TypeScript, React, Express, and PostgreSQL using Drizzle ORM.

## ✨ Features

- **Product Catalog**: Browse mango varieties and products by category (mango, aamba-poli)
- **Shopping Cart**: Add items to cart with quantity management
- **Order Placement**: Checkout with delivery details (name, phone, address, etc.)
- **Customer Reviews**: Submit and view approved reviews (1-5 star rating)
- **Admin Panel**: Manage products, orders, and review approvals
- **Responsive UI**: Built with shadcn/ui components and Tailwind CSS
- **Modern Stack**: Full TypeScript, API-first design with OpenAPI spec

## 🏗️ Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | React 19, Vite, TypeScript, TanStack Query, shadcn/ui, Tailwind CSS, framer-motion |
| **Backend** | Express 5, TypeScript, Pino logging, Helmet security |
| **Database** | PostgreSQL, Drizzle ORM & Kit |
| **API** | OpenAPI 3.1 spec, generated Zod schemas & React Query client |
| **Workspace** | pnpm monorepo |

## 📁 Project Structure

```
Mango-Market-Place/
├── artifacts/
│   ├── api-server/          # Express API server
│   ├── mango-store/         # React frontend
│   └── mockup-sandbox/      # UI mockups
├── lib/
│   ├── db/                 # Drizzle schema & DB utils
│   ├── api-spec/           # OpenAPI YAML spec
│   ├── api-zod/            # Generated Zod schemas
│   └── api-client-react/   # Generated React Query hooks
├── drizzle/                # DB migrations
└── package.json            # Root workspace
```

## 🚀 Quick Start

### Prerequisites
- Node.js 20+
- PostgreSQL database
- pnpm

### 1. Clone & Install
```bash
git clone <repo>
cd Mango-Market-Place
pnpm install
```

### 2. Setup Database
```bash
# Copy env example (create .env with DB_URL)
cp .env.example .env

# Generate & push schema
pnpm lib:db push
```

### 3. Development

**Frontend** (port 5173):
```bash
pnpm --filter @workspace/mango-store dev
```

**Backend** (port 3000):
```bash
pnpm --filter @workspace/api-server dev
```

**Full Build**:
```bash
pnpm build
```

## 🌐 API

Base URL: `http://localhost:3000/api`

Generated from [OpenAPI spec](lib/api-spec/openapi.yaml). Endpoints:

| Endpoint | Method | Description | Auth |
|----------|--------|-------------|------|
| `/healthz` | GET | Health check | - |
| `/products` | GET/POST | List/Create products | Admin (POST) |
| `/products/{id}` | GET/PUT/DELETE | Product CRUD | Admin (PUT/DELETE) |
| `/orders` | GET/POST | List/Create orders | Admin (GET) |
| `/reviews` | GET/POST | List/Submit reviews | Admin (some) |

## 📱 Pages

- `/` - Home (featured products)
- `/products` - Product catalog
- `/checkout` - Place order
- `/reviews` - Customer reviews
- `/admin` - Admin dashboard
- `/contact` - Contact page

## 🛠️ Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Run all dev servers |
| `pnpm build` | Build all packages |
| `pnpm typecheck` | TypeScript check |
| `pnpm lib:db push` | Push DB schema |

## 🔗 Environment Variables

```
DB_URL=postgresql://user:pass@localhost:5432/mango_store
PORT=3000
```

## 🤝 Contributing

1. Fork & clone
2. `pnpm install`
3. Create feature branch
4. `pnpm typecheck`
5. Submit PR

## 📄 License

MIT

---

⭐ **Built for mango lovers!** Fresh code for fresh produce.

<img width="1827" height="903" alt="m1" src="https://github.com/user-attachments/assets/551b610d-7649-49d4-a8d0-9bcc9db44bfd" />
<img width="1841" height="912" alt="M2" src="https://github.com/user-attachments/assets/044bb421-6259-4bf7-8bae-b1da461d1efd" />
<img width="1816" height="906" alt="M3" src="https://github.com/user-attachments/assets/affbb078-03c4-4aa1-ba95-a0134a1f0fb5" />
<img width="1827" height="911" alt="M4" src="https://github.com/user-attachments/assets/8651b17c-109c-473d-b1f8-093ef9f77098" />
<img width="1835" height="902" alt="M5" src="https://github.com/user-attachments/assets/7c2ced3f-1329-4dba-aaeb-d22c68550ee6" />
<img width="1777" height="912" alt="M6" src="https://github.com/user-attachments/assets/193468ee-4685-464d-916c-6a4436ffef46" />
<img width="1780" height="933" alt="M7" src="https://github.com/user-attachments/assets/d8f39a00-6c52-4fc3-9aae-f198700d04f4" />
<img width="1688" height="802" alt="M8" src="https://github.com/user-attachments/assets/cc499c87-d317-4be7-8496-46b63dc1b7ee" />
<img width="1708" height="910" alt="M9" src="https://github.com/user-attachments/assets/856efba8-19cc-4507-aa06-3bd2d00b626c" />
