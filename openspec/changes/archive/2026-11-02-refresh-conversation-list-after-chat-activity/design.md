# Design

## Context

See proposal.md for motivation. The chat hook already creates conversations and runs chat, retry, and edit streams. The history hook owns cursor pagination, and the chat slice holds the sidebar list alongside per-conversation messages.

## Goals / Non-Goals

**Goals:**
- Refresh backend conversation metadata after chat activity without delaying the chat stream.
- Keep loaded conversation objects and their message arrays intact during a sidebar refresh.
- Prevent an older list request from replacing a newer refresh result.

**Non-Goals:**
- Change backend endpoints or add polling.
- Refresh the list for a rejected conversation creation, since no conversation was created.

## Decisions

### Refresh orchestration

An exported history function requests `GET /api/v1/conversations?limit=20` and dispatches a plain action with the returned records and pagination. The new-conversation path starts this request immediately after creation. Chat, retry, and edit run it in `finally` after refreshing saved messages, covering both completed and failed streams. The refresh catches its own request error so it does not turn a completed chat into a chat failure.

### Merge and cursor behavior

The Redux action updates titles and timestamps by conversation ID, adds unseen conversations, and sorts by `updatedAt`. It preserves existing message arrays. If only the first sidebar page was loaded, the refreshed page replaces its cursor. If older sidebar pages were loaded, the older-page cursor remains the pagination boundary, avoiding redundant refetches of already loaded pages.

### Request ordering

A module-level revision increments for each refresh. Initial or older list loads capture the current revision and discard their result if a newer refresh began. Concurrent refreshes also compare revisions so only the latest result updates Redux. A failed refresh keeps loaded history visible and exposes a retry action.

## Risks / Trade-offs

- [Two rapid events can cause two first-page requests] → Both requests are intentional; only the newest response is applied.
- [Loaded older records might remain after an external deletion] → This change reconciles activity initiated by this frontend; deletion initiated here already removes its record directly.
- [A backend cursor could become stale if the boundary record moves] → The cursor remains a stable timestamp/ID position for older records; a future server contract change would require revisiting this choice.
