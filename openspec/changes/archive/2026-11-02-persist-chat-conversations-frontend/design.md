# Design

## Context

See proposal.md for motivation and the three capability specs for behavior. The backend already exposes cursor-based conversation and message lists, conversation create/rename/delete, and SSE chat/retry/edit endpoints. The frontend uses Next.js, React, Redux Toolkit, and shadcn/ui primitives.

## Goals / Non-Goals

**Goals:**
- Keep the backend as the source of truth for saved conversation and message IDs.
- Keep request orchestration in feature hooks and services; dispatch plain Redux actions after API results arrive, without Redux thunk.
- Preserve reading position while older messages are prepended.
- Make the feature layout and endpoint choices easy to recover in a later coding session.

**Non-Goals:**
- Change backend endpoints or persistence behavior.
- Support chat cancellation or continuation.
- Add search or a different message page size.

## Decisions

### Feature boundaries

`src/features/conversations` owns sidebar components, the history hook, API service, wire types, and response mappers. `src/features/chat` owns chat components, the chat hook, SSE client, domain types, and the shared chat slice. Route files only mount the chat screen; `src/components/ui` remains the primitive layer.

### API and Redux flow

Hooks call services directly and dispatch plain actions with returned data. The slice stores conversations, active ID, sidebar cursor, and per-conversation message cursor, loading state, and error state. A shared in-flight set prevents concurrent chat/retry/edit requests for the same conversation; it does not cancel requests. This keeps async work outside Redux while giving desktop and mobile sidebar instances one state.

### Backend endpoints

The conversation client uses `GET /api/v1/conversations?limit=20&cursor=...`, `GET /api/v1/conversation/:id`, `POST /api/v1/conversation`, `PATCH /api/v1/conversation/:id`, `DELETE /api/v1/conversation/:id`, and `GET /api/v1/conversation/:id/messages?limit=20&cursor=...`. The SSE client uses `POST /api/v1/chat`, `POST /api/v1/retry/:assistantId`, and `PATCH /api/v1/chat/messages/:messageId/edit`. The retry route is `/api/v1/retry/:id` in the current backend.

### Ordering and cursor handling

The backend returns newest messages first. The initial page is reversed for chronological rendering. Older pages are reversed, deduplicated by message ID, and prepended. The next opaque cursor and `hasMore` flag are stored per conversation. A stale older-page response is ignored when its request cursor no longer matches current state. The chat screen measures scroll height before the request and restores the viewport offset after React renders the prepended page. A load button covers short viewports that cannot scroll.

### Stream reconciliation

SSE events provide deltas and a completion response ID, but not the persisted user and assistant message row IDs. The UI displays temporary messages during streaming, then reloads the newest saved 20 messages after chat, retry, or edit completes or fails. Retry calls the endpoint with the persisted failed assistant ID. Edit calls the endpoint with the persisted user ID; after acceptance, the UI removes later turns and shows the replacement stream. The previous frontend `/api/chat` OpenAI route is no longer used.

## Risks / Trade-offs

- [Refreshing the newest page can discard previously loaded older pages] → The older-page cursor resets; the user can load history again. This avoids retaining messages that the edit endpoint deleted.
- [A direct URL may reference a conversation absent from the sidebar page] → Fetch that conversation by ID before loading its messages.
- [Multiple sidebar instances or rapid scroll events can repeat a request] → Share in-flight list and per-conversation message request guards.
- [The backend can fail after a stream begins] → Refresh saved messages and expose the persisted failure state for retry.

## Migration Plan

The frontend uses `NEXT_PUBLIC_BACKEND_URL` for backend requests. Remove the old mock history, frontend OpenAI chat route, and stop/abort UI. Existing saved conversations remain in the backend; no data migration is required. Rollback consists of reverting the frontend change; backend data is unaffected.
