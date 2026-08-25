<<<<<<< HEAD
# Full-Stack Authentication System

A full-stack authentication system built with **Next.js** (frontend), **NestJS** (backend), and **PostgreSQL** (database).

## Features

- User registration with hashed passwords (bcrypt) and duplicate-email prevention
- Login with credential validation and JWT-based authentication
- Protected home page — requires a valid session, persists across page refreshes, fully revoked on logout
- Complete password reset flow (request + confirm)
- Client-side form validation on all forms
- PostgreSQL persistence via Prisma ORM

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js (App Router), React, TypeScript |
| Backend | NestJS, TypeScript |
| Database | PostgreSQL |
| ORM | Prisma (with `@prisma/adapter-pg`) |
| Auth | JWT (`@nestjs/jwt`, `passport-jwt`), bcrypt password hashing |

## Prerequisites

Install these before starting:

- **Node.js** (LTS version) — [nodejs.org](https://nodejs.org)
- **PostgreSQL** — [postgresql.org](https://www.postgresql.org/download/) (pgAdmin is included in the installer and is used below)
- **npm** (comes with Node.js)

Verify installs:
```bash
node -v
npm -v
```

## Project Structure

```
task1/
├── backend/     # NestJS API
└── frontend/    # Next.js app
```

## 1. Database Setup

1. Open **pgAdmin**, connect to your local PostgreSQL server.
2. Right-click **Databases** → **Create** → **Database**. Name it `auth_db` (or your own name — just make sure it matches your `.env` value in the backend setup below).
3. Right-click the new `auth_db` database (not the default `postgres` one) → **Query Tool**.
4. Run the following SQL to create the schema:

```sql
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(120) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  token_version INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS password_reset_tokens (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token_hash TEXT NOT NULL UNIQUE,
  expires_at TIMESTAMPTZ NOT NULL,
  used_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_password_reset_tokens_user_id
  ON password_reset_tokens(user_id);
```

## 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in `backend/` with:

```env
DATABASE_URL="postgresql://postgres:1234@localhost:5432/auth_db"
JWT_SECRET="life-isnt-worth-it-just-tolerate-it"
PORT=3000
```



Generate the Prisma client (pulls schema from the database created above):

```bash
npx prisma db pull
npx prisma generate
```

Run the backend:

```bash
npm run start:dev
```

The API will run at `http://localhost:3000`.

### API Endpoints

| Method | Route | Description |
|---|---|---|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Log in, returns a JWT |
| GET | `/users/me` | Get current user (requires `Authorization: Bearer <token>`) |
| POST | `/auth/forgot-password` | Request a password reset token |
| POST | `/auth/reset-password` | Reset password using a valid token |

## 3. Frontend Setup

Open a **new terminal** (keep the backend running in the first one):

```bash
cd frontend
npm install
```

Create a `.env.local` file in `frontend/` with:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

This must point to wherever the backend is running.

Run the frontend:

```bash
npm run dev
```

If port 3000 is already taken by the backend, Next.js will automatically offer an alternate port (e.g. 3001) — accept it, or run explicitly:

```bash
npm run dev -- -p 3001
```

**Important:** if you create or edit `.env.local` while the dev server is already running, restart it (`Ctrl+C` then `npm run dev` again) — Next.js only reads environment variables at startup.

The app will run at `http://localhost:3001` (or whichever port was assigned).

### Pages

| Route | Description |
|---|---|
| `/register` | Create an account |
| `/login` | Log in |
| `/` | Protected home page (redirects to `/login` if not authenticated) |
| `/forgot-password` | Request a password reset |
| `/reset-password?token=...` | Set a new password |

## 4. Running the Full App

You need **two terminals running simultaneously**:

1. Terminal 1: `cd backend && npm run start:dev`
2. Terminal 2: `cd frontend && npm run dev`

Then visit the frontend URL in your browser and test the flow: register → login → home page → refresh (still logged in) → logout → confirm home page is inaccessible → forgot password → reset password → log in with new password.

## Notes / Scope Decisions

- **Email sending is mocked.** In a production setup, the password reset flow would email a reset link to the user. For local development/demo purposes, the reset token is returned directly in the `/auth/forgot-password` API response and displayed on the `/forgot-password` page instead of being emailed.
- **Session storage:** the JWT is stored in the browser's `localStorage` after login and sent as a `Bearer` token on protected requests. This is what persists the session across page refreshes.
- **Password hashing:** bcrypt with a cost factor of 10.
- **Password reset tokens** are hashed (SHA-256) before being stored in the database — even a database leak would not expose usable reset tokens — and expire after 1 hour.

## Troubleshooting

- **"Could not reach the server" on the frontend:** usually means `.env.local` wasn't loaded (restart `npm run dev`) or the backend isn't running.
- **CORS errors in the browser console:** confirm `app.enableCors(...)` in `backend/src/main.ts` allows the exact origin your frontend is running on.
- **`EADDRINUSE` error on backend start:** another process is already using port 3000. Find and stop it:
  ```bash
  netstat -ano | findstr :3000
  taskkill /PID <PID_FROM_ABOVE> /F
  ```
=======
# Task1
>>>>>>> 9fe53a90cb37e2f9db6550b9870944816f36a42a
