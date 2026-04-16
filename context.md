# Current Technical Context

## Database Schema (Prisma 7)

We have a PostgreSQL schema with:

- `Board` (id, title, backgroundColor)
- `List` (id, title, orderIndex, boardId)
- `Card` (id, title, description, orderIndex, dueDate, listId)

## Backend State

- Express server is at `http://localhost:5000`.
- API endpoints available:
  - GET `/api/board` (Returns full nested board)
  - POST `/api/cards` (Create card)
  - PATCH `/api/cards/:id` (Update title, listId, or orderIndex)

## Frontend State

- Using Next.js (Client Components).
- Need to replace local state with `useEffect` fetch from backend.
- Need to sync `onDragEnd` with `PATCH /api/cards/:id`.
