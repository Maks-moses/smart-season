# SmartSeason Field Monitoring System

SmartSeason is a technical assessment project for monitoring agricultural fields with clear ownership, lifecycle tracking, and explainable status logic.

The goal is not to over-engineer the system. The goal is to design a clean system, implement core business logic
and build a usable interface.

## Stack

- Frontend: Next.js App Router, TypeScript, Tailwind CSS
- Frontend data layer: React Query with custom hooks + Axios service functions
- Backend: NestJS, TypeScript
- Database: PostgreSQL
- ORM: Prisma
- Architecture: Monorepo with `apps/frontend` and `apps/backend`

## Monorepo Structure

```text
apps/
  backend/
    prisma/
    src/
      auth/
      users/
      fields/
      field-updates/
      dashboard/
      common/
  frontend/
    src/
      app/
      components/
      lib/
```

## Why This Architecture

This project uses a simple layered backend:

- Controllers handle HTTP concerns only
- Services hold business logic
- Prisma handles database access directly inside services

This is intentionally simple for an internship-level system. A repository layer or domain-event architecture would add more ceremony than value here.

The frontend uses:

- Axios for all HTTP calls
- a small service layer in `lib/api/services`
- React Query hooks in `lib/hooks`

This keeps responsibilities clear:

- services know how to talk to the API
- hooks know how to cache, refetch, and invalidate
- components focus on rendering and form interaction

## Backend Modules

### `auth`

Responsibilities:

- login with JWT
- store the JWT in an HTTP-only cookie
- logout
- return the current authenticated user
- protect routes with JWT and role guards

Why:

- JWT is simple and easy to explain
- HTTP-only cookies are safer than storing tokens in `localStorage`
- this gives a production-minded auth story without introducing refresh-token complexity

### `users`

Responsibilities:

- admin-created users
- list field agents for assignment

Why:

- the assessment uses admin-managed accounts
- public signup would add approval, onboarding, and validation flows that are out of scope

### `fields`

Responsibilities:

- create, read, update, delete fields
- assign a field to one field agent
- filter fields by search, stage, and computed status

Why:

- `Field` is the main operational aggregate in the system
- storing `currentStage` on the field keeps queries and dashboards simple

### `field-updates`

Responsibilities:

- append notes to a field
- optionally advance the field lifecycle stage
- refresh `lastActivityAt`

Why:

- updates are append-only history
- they provide a clean audit trail without event sourcing or extra infrastructure

### `dashboard`

Responsibilities:

- admin summary data
- agent summary data
- recent updates and attention lists

Why:

- dashboard aggregation is read-focused logic
- keeping it in a dedicated module avoids leaking reporting concerns into CRUD services

## Domain Model

### User

- `ADMIN`
- `FIELD_AGENT`

### Field

Core data:

- name
- location
- crop type
- planted date
- expected harvest date
- current lifecycle stage
- assigned agent
- last activity date

### FieldUpdate

Each update stores:

- field reference
- author reference
- note
- optional stage update
- created timestamp

## Database Design

### `users`

- `id`
- `fullName`
- `email` unique
- `passwordHash`
- `role`
- `createdAt`
- `updatedAt`

### `fields`

- `id`
- `name`
- `location`
- `cropType`
- `plantedAt`
- `expectedHarvestDate`
- `currentStage`
- `assignedAgentId`
- `createdById`
- `lastActivityAt`
- `createdAt`
- `updatedAt`

### `field_updates`

- `id`
- `fieldId`
- `authorId`
- `note`
- `stage`
- `createdAt`

### Relationships

- one admin/agent can author many field updates
- one agent can be assigned many fields
- one field has many updates
- one field has one current assignee

### Why one assignee per field

This was chosen to keep ownership explicit and easy to reason about. A many-to-many assignment model is possible, but it complicates the schema, API, and dashboard logic without improving the core assessment.

## Field Lifecycle

The field lifecycle is persisted directly on the field:

`PLANTED -> GROWING -> READY -> HARVESTED`

Lifecycle rules:

- stage can move forward
- stage cannot move backward
- stage changes happen through field updates, not field metadata edits

This is easy to explain because metadata changes and operational changes are kept separate.

## Status Logic

`status` is **not stored** in the database.

It is computed in the backend service layer from real field data.

### Rules

- `COMPLETED`: when `currentStage = HARVESTED`
- `AT_RISK`: when the field is not harvested and either:
  - `expectedHarvestDate < today`
  - or `lastActivityAt` is older than 7 days
- `ACTIVE`: otherwise

### Why compute instead of store

If `status` were stored, it could become stale and inconsistent. For example:

- a field could become overdue without anyone updating it
- a field could stay marked `ACTIVE` even after long inactivity

By computing it in the backend:

- the rule stays centralized
- list pages and dashboards stay consistent
- the logic is easier to defend in an interview

### Why use `plantedAt` as the initial activity baseline

If a field has no updates yet, the system still needs a deterministic activity date. Using `plantedAt` avoids fake data and makes the inactivity rule explainable from day one.

## API Overview

### Auth

- `POST /auth/login`
- `POST /auth/logout`
- `GET /auth/me`

### Users

- `POST /users`
- `GET /users/agents`

### Fields

- `POST /fields`
- `GET /fields`
- `GET /fields/:id`
- `PATCH /fields/:id`
- `DELETE /fields/:id`
- `POST /fields/:id/assign`

### Field Updates

- `GET /fields/:id/updates`
- `POST /fields/:id/updates`

### Dashboard

- `GET /dashboard/admin`
- `GET /dashboard/agent`

## Frontend Design

### Pages

- `/login`
- `/dashboard`
- `/fields`
- `/fields/[id]`

### Data Flow

1. Axios service functions call the Nest API
2. React Query hooks wrap those services
3. Components consume hooks and render UI
4. Mutations invalidate related queries

### Why React Query + custom hooks

This keeps the UI simple:

- loading and error states are standardized
- refetching is automatic after mutations
- cache invalidation is centralized and predictable

It also avoids placing business logic in components.

### Why Axios

Axios gives a simple HTTP client with:

- a shared `baseURL`
- `withCredentials` for the auth cookie
- a consistent place to add interceptors later if needed

## Access Control

### Admin

- full access to all fields
- can create users
- can assign fields
- can edit and delete fields
- can see admin dashboard insights

### Field Agent

- can only read assigned fields
- can only add updates to assigned fields
- can see agent dashboard insights

## Dashboard Logic

### Admin dashboard

- total fields
- status breakdown
- recent updates

Why:

- this gives fast operational visibility without building a full analytics system

### Agent dashboard

- assigned field count
- at-risk field count
- fields needing attention
- recent updates on assigned fields

Why:

- this keeps the agent focused on immediate daily work

## Setup

### 1. Install dependencies

```bash
pnpm install --no-frozen-lockfile
```

### 2. Create environment files

Copy the example files:

- `apps/backend/.env.example` -> `apps/backend/.env`
- `apps/frontend/.env.example` -> `apps/frontend/.env.local`

### 3. Start PostgreSQL

```bash
docker compose up -d
```

### 4. Generate Prisma client

```bash
pnpm --filter @smartseason/backend prisma:generate
```

### 5. Run migrations

```bash
pnpm --filter @smartseason/backend prisma:migrate
```

### 6. Seed demo users

```bash
pnpm --filter @smartseason/backend prisma:seed
```

### 7. Start the apps

Backend:

```bash
pnpm --filter @smartseason/backend dev
```

Frontend:

```bash
pnpm --filter @smartseason/frontend dev
```

## Demo Accounts

- Admin: `admin@smartseason.dev` / `Password123!`
- Agent: `agent@smartseason.dev` / `Password123!`

## Test Commands

Backend:

```bash
pnpm --filter @smartseason/backend test
```

Frontend:

```bash
pnpm --filter @smartseason/frontend test
```

Type-check:

```bash
pnpm type-check
```

## Assumptions

- users are admin-managed
- one field has one current assignee
- fields may exist before assignment
- hard delete is acceptable for this assessment
- the inactivity threshold is fixed at 7 days
- pagination is not implemented because the expected dataset is small

## Trade-offs

### Simplicity over abstraction

Prisma is used directly in services instead of hiding it behind repositories. This is faster to understand and easier to maintain in a small assessment.

### Derived status over stored status

This avoids stale data and keeps the core business rule in one place.

### Cookie-based auth over localStorage JWT

This is safer and closer to production practice, but it introduces CORS and credential configuration between frontend and backend.

### One assignee over many assignees

This limits flexibility slightly, but it makes ownership, permissions, and dashboards much clearer.

## Live Deployment

- Frontend (Vercel): https://smart-season-flame.vercel.app
- Backend API: http://74.208.197.163:8002

Note:
The backend is deployed on a VPS using a public IP. A domain and HTTPS can be configured if required.
