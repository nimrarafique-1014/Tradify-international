# Tradify International — Agency Website

Production-grade full-stack web platform for **Tradify International** (Faisalabad, Pakistan — serving global markets).

## Architecture

```text
├── frontend/   # Next.js (App Router, TypeScript, Tailwind CSS v4, GSAP)
├── backend/    # Fastify + TypeScript + Drizzle ORM + PostgreSQL
└── docs/       # Project plan & brand documentation
```

## Quick Start

### 1. Frontend
```bash
cd frontend
npm install
npm run dev
```

### 2. Backend
```bash
cd backend
npm install
# Update DATABASE_URL in backend/.env first
npm run db:push
npm run dev
```

## Environment Files
Separate gitignored `.env` files live inside `frontend/.env` and `backend/.env`.
Update `NEXT_PUBLIC_WHATSAPP_NUMBER` and `DATABASE_URL` before production deployment.
