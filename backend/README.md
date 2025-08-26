# Backend (Node.js + Express + MongoDB)

## Quick Start
1. `cp .env.example .env` and update values.
2. `npm install`
3. `npm run dev`

## API
- `POST /api/auth/signup` – { name, email, password }
- `POST /api/auth/login` – { email, password } => { token }
- `GET /api/tasks` (JWT) – optional query: `status`, `sortBy` = `dueDate|createdAt`
- `POST /api/tasks` (JWT) – { title, description?, status?, dueDate? }
- `PUT /api/tasks/:id` (JWT)
- `DELETE /api/tasks/:id` (JWT)
