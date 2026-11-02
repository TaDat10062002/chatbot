# Conversation Messages Specification

## Purpose

Shows a saved conversation's recent messages and lets users read older messages without losing their place in the chat.

## Requirements

### Requirement: Initial message history
The system SHALL request the newest 20 messages when a conversation opens and display them in chronological order.

#### Scenario: Open a saved conversation
- **WHEN** the user opens a saved conversation whose messages are not yet loaded
- **THEN** the system requests at most 20 newest messages and displays the oldest of that page first

#### Scenario: Reopen a loaded conversation
- **WHEN** the user returns to a conversation whose messages are already loaded
- **THEN** the system displays the cached messages without requesting the newest page again

#### Scenario: Initial request fails
- **WHEN** the initial message request fails
- **THEN** the chat displays an error and offers a retry

### Requirement: Older message pagination
The system SHALL load older messages in pages of at most 20 using the cursor returned by the preceding message page.

#### Scenario: Scroll upward
- **WHEN** the user scrolls near the top and more messages exist
- **THEN** the system requests the next older page with the saved cursor and prepends those messages in chronological order

#### Scenario: Short history viewport
- **WHEN** older messages exist but the current message list is too short to scroll
- **THEN** the user can request older messages with a visible load control

#### Scenario: Duplicate message
- **WHEN** an older page includes a message already displayed
- **THEN** the message appears only once in the chat

#### Scenario: No more messages
- **WHEN** the backend indicates that no older messages remain
- **THEN** the chat stops offering additional older-page requests

#### Scenario: Older page fails
- **WHEN** an older-page request fails
- **THEN** the chat shows the error and allows another attempt without discarding loaded messages

### Requirement: Stable reading position
The system SHALL preserve the user's visible reading position when older messages are inserted above the current viewport.

#### Scenario: Older messages arrive
- **WHEN** a requested older page is prepended
- **THEN** the messages previously visible remain at approximately the same viewport position

#### Scenario: Switch conversations
- **WHEN** the user switches to another conversation
- **THEN** the newly selected conversation opens at its most recent messages
