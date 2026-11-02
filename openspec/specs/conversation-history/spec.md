# Conversation History Specification

## Purpose

Keeps the sidebar synchronized with backend conversations and lets users revisit and manage their saved chats.

## Requirements

### Requirement: Paginated conversation history
The system SHALL load conversation history in pages of at most 20 records and request subsequent pages with the opaque cursor supplied by the backend.

#### Scenario: Initial sidebar load
- **WHEN** the chat sidebar first loads
- **THEN** it requests the first 20 conversations without a cursor and displays the returned records

#### Scenario: More history on scroll
- **WHEN** the user scrolls near the end of the loaded sidebar and the backend indicates more records
- **THEN** the next request includes the previous page's next cursor and appends new conversations without duplicate IDs

#### Scenario: History exhausted
- **WHEN** the backend indicates there are no more conversations
- **THEN** the sidebar stops requesting additional pages

#### Scenario: History request fails
- **WHEN** a history request fails
- **THEN** the sidebar shows an error and offers a retry

### Requirement: Conversation selection
The system SHALL let users open a saved conversation from the sidebar or by its direct URL.

#### Scenario: Sidebar selection
- **WHEN** the user selects a conversation
- **THEN** the chat route opens that conversation and loads its messages

#### Scenario: Direct URL
- **WHEN** the user opens a valid conversation URL directly
- **THEN** the conversation and its messages load even if that conversation is absent from the current sidebar page

### Requirement: Conversation title management
The system SHALL let users rename a saved conversation and display the saved title in both the sidebar and chat header.

#### Scenario: Rename succeeds
- **WHEN** the user submits a nonempty new title and the backend accepts it
- **THEN** the sidebar and chat header display the new title

#### Scenario: Rename fails
- **WHEN** the backend rejects a title change
- **THEN** the previous title remains visible and the user sees an error

### Requirement: Conversation deletion
The system SHALL require an explicit confirmation step before deleting a saved conversation.

#### Scenario: Delete succeeds
- **WHEN** the user confirms deletion and the backend accepts it
- **THEN** the conversation disappears from the sidebar

#### Scenario: Active conversation deleted
- **WHEN** the deleted conversation is currently open
- **THEN** the user returns to the new chat route

#### Scenario: Delete fails
- **WHEN** the backend rejects deletion
- **THEN** the conversation remains visible and the user sees an error

### Requirement: Refresh history after chat activity
The system SHALL move an existing conversation to the top of the displayed history when a chat, edit, or retry request begins, request the newest conversation list page when the stream becomes ready and again when it ends, and reconcile the returned records with the displayed history.

#### Scenario: New conversation created
- **WHEN** the backend creates a new conversation
- **THEN** the frontend requests the first conversation list page again

#### Scenario: Existing conversation activity begins
- **WHEN** the user sends a message, retries a reply, or edits a message in an existing conversation
- **THEN** the sidebar immediately moves that conversation to the top while preserving its loaded messages

#### Scenario: Stream becomes ready
- **WHEN** the backend accepts a chat, retry, or edit request and opens the stream
- **THEN** the frontend requests the first conversation list page without waiting for the stream to finish

#### Scenario: Request rejected before streaming
- **WHEN** the backend rejects a chat, retry, or edit request before the stream opens
- **THEN** the sidebar removes the temporary ordering and requests the latest backend list to reconcile any update the backend already saved

#### Scenario: Chat request ends
- **WHEN** a chat stream completes or fails
- **THEN** the frontend requests the first conversation list page again

#### Scenario: Retry request ends
- **WHEN** an assistant retry stream completes or fails
- **THEN** the frontend requests the first conversation list page again

#### Scenario: Edit request ends
- **WHEN** a user-message edit stream completes or fails
- **THEN** the frontend requests the first conversation list page again

#### Scenario: Refresh merges history
- **WHEN** the refreshed page arrives
- **THEN** the sidebar shows current backend titles and ordering without duplicate conversations or loss of already loaded chat messages, while an unrelated earlier list response cannot undo an activity still waiting for reconciliation

#### Scenario: Older response arrives late
- **WHEN** an earlier history request finishes after a newer refresh started
- **THEN** the earlier response does not overwrite the newer history result

#### Scenario: Refresh fails
- **WHEN** the refreshed list request fails
- **THEN** the already loaded history remains visible and the user can retry the refresh
