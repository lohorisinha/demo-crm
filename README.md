# Demo CRM — Config-Driven App Generator

> Write a JSON config. Get a working app.

## 🔗 Live Demo
[democrm-live.vercel.app](https://democrm-live.vercel.app)

## 🏗️ Architecture

```mermaid
flowchart TD
    A[config/app.json] --> B[PageRenderer]
    B --> C[FormRenderer]
    B --> D[TableRenderer]
    B --> E[CSVImport]
    C --> F[API Route - data table]
    D --> F
    E --> F
    F --> G[(Supabase PostgreSQL)]
    F --> H[Resend Email]
    I[Supabase Auth] --> F
    I --> B
```

## ⚙️ How It Works
1. `config/app.json` defines pages, components, and fields
2. `PageRenderer` reads the config and renders the correct components
3. All API endpoints are generated dynamically from config
4. `safeConfig()` ensures the app never crashes on bad/incomplete config

## 🚀 Stack
- **Frontend** — Next.js 16, TypeScript, Tailwind CSS
- **Database** — Supabase (PostgreSQL + Auth)
- **Email** — Resend
- **Deployment** — Vercel

## ✅ Features
- Config-driven UI — forms, tables, pages from JSON
- Resilient to broken/incomplete config
- CSV import with preview
- Email notifications on record creation
- Mobile responsive
- User-scoped data with Row Level Security
