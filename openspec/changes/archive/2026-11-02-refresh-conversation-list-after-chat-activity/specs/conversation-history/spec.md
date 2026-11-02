# Spec Delta

## ADDED Requirements

### Requirement: Refresh history after chat activity
The system SHALL request the newest conversation list page after a conversation is created or a chat, edit, or retry request ends, and reconcile the returned records with the displayed history.

#### Scenario: New conversation created
- **WHEN** the backend creates a new conversation
- **THEN** the frontend requests the first conversation list page again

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
- **THEN** the sidebar shows current backend titles and ordering without duplicate conversations or loss of already loaded chat messages

#### Scenario: Older response arrives late
- **WHEN** an earlier history request finishes after a newer refresh started
- **THEN** the earlier response does not overwrite the newer history result

#### Scenario: Refresh fails
- **WHEN** the refreshed list request fails
- **THEN** the already loaded history remains visible and the user can retry the refresh
