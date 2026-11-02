# Proposal

## Why

Chat, edit, retry, and new conversation requests can change the backend's conversation order or metadata while the sidebar still shows an older list. Refreshing the first page after these events keeps the sidebar aligned with saved backend state.

## What Changes

- Request the first conversation page again after a new conversation is created.
- Request the first conversation page again when chat, retry, or edit finishes, including an error response.
- Merge returned conversations into the sidebar state without losing already loaded conversation messages or duplicate IDs.
- Ignore list responses that became stale because a newer refresh started.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `conversation-history`: Refresh the sidebar list after chat activity.

## Impact

The conversation history hook, chat hook, chat Redux slice, and the existing `GET /api/v1/conversations` endpoint. No backend API change is required.
