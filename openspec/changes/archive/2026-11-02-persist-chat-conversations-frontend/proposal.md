# Proposal

## Why

The frontend previously kept chat history only in mock or local Redux state. This change records the completed backend integration as durable requirements so future work can preserve the implemented behavior across sessions.

## What Changes

- Load conversation history in pages of 20, using the backend cursor for subsequent sidebar pages.
- Let users select, rename, and delete conversations.
- Load the newest 20 messages on selection, then load older messages in pages of 20 when scrolling upward.
- Create a backend conversation before the first chat request; stream chat, retry failed assistant messages, and edit completed user messages through backend endpoints.
- Keep API calls in hooks and services, then dispatch response data into Redux Toolkit without Redux thunk.
- Remove the frontend OpenAI route and the stop chat/abort flow.

## Capabilities

### New Capabilities

- `conversation-history`: Sidebar pagination, selection, rename, and deletion.
- `conversation-messages`: Initial and older message loading, ordering, cursor state, and scroll position.
- `chat-interactions`: Conversation creation, chat streaming, retry, edit, and Redux synchronization.

### Modified Capabilities

None.

## Impact

Frontend feature modules under `src/features/conversations` and `src/features/chat`, Redux store composition, route pages, and the backend API client. The frontend uses the existing backend endpoints under `/api/v1`; no backend contract changes are part of this change.
