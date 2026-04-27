# 🚀 Demo CRM — Config-Driven App Generator

> **Write a JSON config. Get a fully working app — forms, tables, auth, APIs, database. All of it.**

This is a demonstration of a mini app generator platform (inspired by [base44.com](https://base44.com)).
The CRM is just the example — the real thing is the engine underneath that turns JSON into a live application.

---

## 🔗 Live Demo
**[democrm-live.vercel.app](https://democrm-live.vercel.app)**

> ⚠️ This is a demo application. Data is user-scoped and stored in a real database (Supabase), but the app is not intended for production use.

---

## 🏗️ Architecture

```mermaid
flowchart LR
    A([🗂️ config/app.json]) -->|defines| B([⚛️ PageRenderer])
    B --> C([📝 FormRenderer])
    B --> D([📊 TableRenderer])
    B --> E([📁 CSVImport])
    C & D & E -->|CRUD| F([🔌 API Route])
    F -->|stores data| G[(🐘 Supabase DB)]
    F -->|sends email| H([📧 Resend])
    I([🔐 Supabase Auth]) -->|protects| F
    I -->|guards| B
```

---

## ✨ What Makes It Interesting

- **Config-driven** — change `config/app.json` and the entire UI, API, and data layer updates automatically. No code changes needed.
- **Resilient** — broken or incomplete config? The app won't crash. `safeConfig()` sanitizes every field at every level with sensible fallbacks.
- **Extensible** — add a new component type by adding one `case` in `PageRenderer`. The core logic doesn't change.

---

## ⚙️ Features

| Feature | Details |
|---|---|
| 🧩 Config-driven UI | Forms, tables, pages rendered from JSON |
| 🛡️ Auth | Email/password via Supabase |
| 🔒 Data isolation | Row Level Security — users see only their data |
| 📁 CSV Import | Upload → preview → bulk import |
| 📧 Email notifications | Triggered on every new record creation |
| 📱 Mobile responsive | Fully responsive via Tailwind CSS |
| 💥 Error resilience | Handles missing fields, unknown components gracefully |

---

## 🚀 Stack

- **Frontend** — Next.js 16, TypeScript, Tailwind CSS
- **Backend** — Next.js API Routes
- **Database** — Supabase (PostgreSQL)
- **Auth** — Supabase Auth
- **Email** — Resend
- **Deployment** — Vercel
