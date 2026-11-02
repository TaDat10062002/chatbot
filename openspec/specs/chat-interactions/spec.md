# Chat Interactions Specification

## Purpose

Lets users create persistent chats, receive streamed assistant replies, retry failed replies, and edit completed user turns.

## Requirements

### Requirement: Persistent new chat
The system SHALL create a backend conversation before sending the first user message of a new chat.

#### Scenario: First message
- **WHEN** the user sends the first message of a new chat
- **THEN** the interface immediately shows the active conversation panel with the submitted message and a pending assistant reply, while the system creates a conversation from that message and sends the chat request with the returned conversation ID

#### Scenario: Conversation creation fails
- **WHEN** the backend cannot create the conversation
- **THEN** no chat request is sent, the new conversation panel returns with the original message restored in its composer, and the user sees an error

### Requirement: Streamed assistant response
The system SHALL display assistant text as it arrives and reconcile the conversation with saved backend messages after the stream ends.

#### Scenario: Chat stream succeeds
- **WHEN** the backend emits text deltas and a completion event
- **THEN** the assistant reply appears incrementally and the chat refreshes the newest saved messages

#### Scenario: Chat stream fails
- **WHEN** the backend rejects the request or emits an error
- **THEN** the user sees a failure state and the chat refreshes saved messages so a persisted failed reply can be retried

#### Scenario: Duplicate submission
- **WHEN** a chat request is already running for a conversation
- **THEN** the interface does not start another chat request for that conversation

#### Scenario: No stop action
- **WHEN** an assistant response is streaming
- **THEN** the interface does not offer a stop chat action

### Requirement: Retry failed assistant reply
The system SHALL let users retry a failed assistant message using that message's persisted ID.

#### Scenario: Retry succeeds
- **WHEN** the user retries a failed assistant reply
- **THEN** the backend retries that assistant message, streamed text is displayed, and the newest saved messages are refreshed

#### Scenario: Retry fails
- **WHEN** the backend rejects the retry or its stream fails
- **THEN** the reply remains failed and the user sees the failure state

### Requirement: Edit completed user turn
The system SHALL let users edit a user message whose assistant reply is completed and display the replacement streamed response.

#### Scenario: Edit succeeds
- **WHEN** the user submits a valid edit to a completed user turn
- **THEN** the edited user content and replacement assistant response are shown, later removed turns disappear, and saved messages are refreshed

#### Scenario: Edit rejected
- **WHEN** the backend rejects the edit
- **THEN** the chat reloads saved messages and shows an error
