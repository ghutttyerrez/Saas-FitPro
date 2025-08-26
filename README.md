# Saas-FitPro

This is a full-stack monorepo for the Saas-FitPro application.

## Structure

- `apps/frontend`: Vite + React + TypeScript frontend application.
- `apps/backend`: Node.js + Express + TypeScript backend application.
- `packages/shared-types`: Shared TypeScript types between the frontend and backend.

## How to run

### Frontend

```bash
npm run dev --workspace=apps/frontend
```

### Backend

```bash
npm run dev --workspace=apps/backend
```
