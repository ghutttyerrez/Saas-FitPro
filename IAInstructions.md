# Blueprint de Engenharia para Aplicação de Personal Trainer

## Objetivo do Projeto
Construir uma aplicação full-stack web profissional e escalável para personal trainers. A aplicação permitirá que um personal trainer (o "inquilino") gerencie seus alunos, crie planos de treino, acompanhe o progresso e se comunique com os alunos.

## Pilha de Tecnologia
- **Front-end:** Vite com React e TypeScript.
- **Back-end:** Node.js com Express e TypeScript.
- **Banco de Dados:** PostgreSQL.
- **ORM:** Prisma ORM.
- **Validação:** Zod.

## Arquitetura
- **Repositório:** Monorepo.
- **Estrutura:** `apps/frontend`, `apps/backend`, `packages/shared-types`.
- **Multi-tenancy:** Abordagem de separação lógica de dados, com a coluna `tenant_id` em todas as tabelas de negócio.

## Ferramentas de Engenharia
- **Qualidade de Código:** ESLint e TypeScript em modo estrito.
- **Testes:** Vitest para testes unitários e de integração.
- **Auditoria de Segurança:** `npm audit` e `Trivy`.
- **CI/CD:** GitHub Actions com gatilhos baseados em caminhos.

## Modelo de Dados
- **personal_trainers:** `id`, `name`, `email`, `password_hash`, `tenant_id`.
- **students:** `id`, `name`, `email`, `tenant_id` (fk).
- **workout_plans:** `id`, `name`, `description`, `created_by_trainer_id` (fk), `tenant_id` (fk).
- **exercises:** `id`, `name`, `description`, `video_url`, `workout_plan_id` (fk), `tenant_id` (fk).
- **progress_tracking:** `id`, `date`, `weight`, `reps`, `notes`, `photo_url`, `student_id` (fk), `tenant_id` (fk).
- **messages:** `id`, `sender_id`, `receiver_id`, `content`, `timestamp`, `tenant_id` (fk).
- **payments:** `id`, `amount`, `date`, `status`, `student_id` (fk), `trainer_id` (fk).