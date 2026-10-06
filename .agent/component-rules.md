# Component Rules

## 1. Business Components Are Allowed

Custom React components are allowed and encouraged when they represent application-specific functionality.

Examples:

```text
ChatLayout
ChatSidebar
ChatHeader
ChatMessage
ChatMessageList
ChatInput
ConversationList
ConversationItem
PromptSuggestions
MessageActions
AttachmentList
EmptyChat
ModelSelector
```

These are business/application components, not UI primitives.

---

## 2. Business Components Should Compose HeroUI

A business component should use HeroUI primitives whenever an equivalent primitive exists.

Example:

```text
ChatInput
├── TextArea
├── Button
├── Tooltip
└── Dropdown
```

Do not manually recreate these primitives.

---

## 3. UI Primitive vs Business Component

### UI Primitive

Generic reusable UI element.

Examples:

```text
Button
Input
Modal
Drawer
Select
Checkbox
Tabs
Tooltip
Card
Dropdown
```

These should come from HeroUI.

### Business Component

Application-specific component that combines multiple primitives and business logic.

Examples:

```text
ChatMessage
ConversationItem
ChatComposer
ModelSelector
PromptSuggestion
AttachmentPreview
```

These can be created by the project.

---

## 4. Preferred Composition

Example:

```text
ConversationItem

HeroUI components:
├── Avatar
├── Button
├── Dropdown
└── Tooltip

Custom application logic:
├── conversation title
├── active state
├── rename action
├── delete action
└── navigation behavior
```

This is the preferred architecture.

---

## 5. Do Not Create Wrapper Components Without Purpose

Avoid unnecessary wrappers like:

```text
CustomButton
MyButton
AppButton
BaseButton
StyledButton
CustomInput
MyInput
```

if they simply wrap HeroUI without adding meaningful application behavior.

Directly use HeroUI when possible.

Create a wrapper only when it provides meaningful shared behavior such as:

- project-wide business logic
- repeated configuration
- domain-specific behavior
- application-specific semantics

---

## 6. Avoid Premature Abstraction

Do not extract every small piece of JSX into its own component.

Create a component when at least one of these applies:

- the UI is reused
- it contains meaningful business logic
- it represents a clear application concept
- extracting it improves readability substantially
- it needs independent state or lifecycle behavior

---

## 7. Naming

Business components should use application/domain names.

Good:

```text
ChatMessage
ConversationSidebar
MessageActions
PromptSuggestions
```

Avoid generic names that duplicate HeroUI concepts:

```text
CustomCard
CustomButton
MyModal
BaseDropdown
```

---

## 8. Final Rule

Think in two layers:

```text
Application Components
        ↓
Compose
        ↓
HeroUI Components
        ↓
DOM / Accessibility / Interaction
```

The project owns the application layer.

HeroUI owns the reusable UI primitive layer.