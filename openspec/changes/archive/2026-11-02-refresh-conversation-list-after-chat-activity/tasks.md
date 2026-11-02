# Tasks

## 1. History refresh

- [x] 1.1 Add a first-page refresh operation that merges backend records into Redux without discarding loaded messages; verify the slice preserves existing message arrays by ID.
- [x] 1.2 Ignore stale list responses and preserve the older-page cursor after a refresh when multiple pages were loaded; verify the revision and page-count guards in the history hook and slice.
- [x] 1.3 Show refresh errors without clearing loaded history and offer retry; verify the sidebar renders an error and retry control.

## 2. Chat event integration

- [x] 2.1 Refresh the first conversation page immediately after successful conversation creation; verify the chat hook calls the refresh after receiving the created ID.
- [x] 2.2 Refresh the first conversation page after chat, retry, and edit streams finish or fail; verify each operation's cleanup path calls the refresh.

## 3. Integration check

- [x] 3.1 Run `npx tsc --noEmit`, `npx eslint src`, and `git diff --check`; verify they complete without source errors.

## Workflow follow-up

- Sync the delta into the conversation-history main spec, validate, and archive this change.
