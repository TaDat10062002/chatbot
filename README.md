# Chatbot frontend

Next.js frontend for persistent conversations with streamed assistant replies. The backend stores conversations and messages; this app loads them through `/api/v1` and keeps the current view in Redux Toolkit.

## Run locally

Copy `.env.example` to `.env` and set `NEXT_PUBLIC_BACKEND_URL` to the backend origin (the example uses `http://localhost:3001`). Then run:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Use `npm run lint`, `npx tsc --noEmit`, and `npm run build` to check the frontend. Geist fonts are bundled locally, so the production build does not need Google Fonts access.

## Feature map

- `src/features/conversations`: sidebar, conversation metadata, cursor pagination, rename/delete, and list refresh.
- `src/features/messages`: saved message loading, older-page pagination, message display, and streaming message state.
- `src/features/chat`: selected conversation, send/retry/edit orchestration, and SSE client.
- `src/components/shared`: chat layout, screen, composer, and sidebar content used across routes.
- `src/components/ui`: shadcn/ui primitives.

The current behavior contracts are in `openspec/specs/chat-interactions`, `openspec/specs/conversation-history`, and `openspec/specs/conversation-messages`. API endpoints and request order are recorded in `openspec/changes/archive/2026-11-02-persist-chat-conversations-frontend/design.md`; conversation-list refresh is recorded in the adjacent refresh change.
