# Tasks

## 1. Feature structure and backend clients

- [x] 1.1 Organize chat and conversation components, hooks, services, types, and Redux slice under their feature folders; verify route and store imports resolve with `npx tsc --noEmit`.
- [x] 1.2 Add conversation and SSE clients for the current `/api/v1` routes; verify request paths and payloads against backend routes and schemas.
- [x] 1.3 Remove mock history, the frontend OpenAI route, and unused local context builders; verify no active imports reference them with a source search.

## 2. Conversation history and messages

- [x] 2.1 Load sidebar conversations in cursor pages of 20 and handle loading, exhaustion, and retry; verify a subsequent request uses the returned cursor.
- [x] 2.2 Support conversation selection, direct URLs, rename, and delete; verify the sidebar and chat header update and deleting the active chat returns to a new chat.
- [x] 2.3 Load the newest 20 messages on selection, dispatch them to Redux, and render chronologically; verify the API request limit and order mapping.
- [x] 2.4 Load older messages by cursor on upward scroll, deduplicate, preserve scroll position, and offer a short-viewport load control; verify repeated pages continue until `hasMore` is false.

## 3. Chat operations

- [x] 3.1 Create a backend conversation before the first chat message and stream the reply; verify the created ID is used in the chat request and saved messages are refreshed afterward.
- [x] 3.2 Retry using the persisted failed assistant ID and edit using the completed user message ID; verify both streams refresh saved messages after completion or failure.
- [x] 3.3 Remove the stop chat control, abort controller, abort signal, and cancelled state while retaining duplicate-request protection; verify no stop/abort references remain in `src`.

## 4. Integration check

- [x] 4.1 Run `npx tsc --noEmit`, `npx eslint src`, and `git diff --check`; verify they complete without source errors.

## Workflow follow-up

- Sync the three delta specs into main specs, validate them, and archive this completed change.
