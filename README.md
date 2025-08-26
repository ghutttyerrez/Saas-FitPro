# Saas-FitPro

This is a full-stack monorepo for the Saas-FitPro application.

## Technologies Used

*   **Frontend:** Vite, React, TypeScript
*   **Backend:** Node.js, Express, TypeScript
*   **Database:** PostgreSQL
*   **ORM:** Prisma ORM
*   **Validation:** Zod
*   **Testing:** Vitest
*   **Code Quality:** ESLint
*   **Containerization:** Docker, Docker Compose
*   **CI/CD:** GitHub Actions

## Project Implementation Steps

The project setup involved the following key steps:

1.  **Monorepo Structure:** Established a monorepo with `apps/frontend`, `apps/backend`, and `packages/shared-types` directories.
2.  **Project Initialization:** Initialized Vite for the frontend (React + TypeScript) and Node.js/Express for the backend (TypeScript).
3.  **Workspace Configuration:** Configured the root `package.json` to manage workspaces for seamless development.
4.  **Core Configuration Files:** Set up `.gitignore`, `tsconfig.json` (with strict mode across all relevant directories), and `.eslintrc.js` for consistent code quality.
5.  **Dependency Management:** Installed essential libraries including `zod` for validation, `prisma` for ORM, and `vitest` for testing.
6.  **Database Setup (Prisma):**
    *   Initialized Prisma with PostgreSQL as the database provider.
    *   Defined all data models (`PersonalTrainer`, `Student`, `WorkoutPlan`, `Exercise`, `Progress`, `Message`, `Payment`) in `schema.prisma`.
    *   Generated the Prisma client and applied the initial database migration.
7.  **Testing Framework Integration:** Configured Vitest for both frontend and backend testing environments.
8.  **CI/CD Pipeline:** Implemented a basic GitHub Actions workflow (`ci.yml`) to automate dependency installation, linting, testing, building, and `npm audit` checks.
9.  **Local Development Environment:** Provided a `docker-compose.yml` file to easily set up a local PostgreSQL database instance.

## Structure

*   `apps/frontend`: Vite + React + TypeScript frontend application.
*   `apps/backend`: Node.js + Express + TypeScript backend application.
*   `packages/shared-types`: Shared TypeScript types between the frontend and backend.

## How to run

### Start Local Database (Docker)

Navigate to the project root and run:

```bash
docker compose up -d
```

### Run Migrations (if schema changes)

From the `apps/backend` directory, run:

```bash
npx prisma migrate dev
```

### Frontend

```bash
npm run dev --workspace=apps/frontend
```

### Backend

```bash
npm run dev --workspace=apps/backend
```