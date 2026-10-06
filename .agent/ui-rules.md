# UI Rules

## 1. HeroUI Is the Default UI Library

All reusable UI primitives must use HeroUI when HeroUI provides an equivalent component.

Do not manually recreate components that already exist in HeroUI.

Examples include:

- buttons
- inputs
- textareas
- selects
- checkboxes
- radio groups
- switches
- tabs
- modals
- drawers
- popovers
- tooltips
- dropdowns
- cards
- tables
- pagination
- avatars
- badges
- chips
- alerts
- loading indicators
- accordions
- breadcrumbs

---

## 2. Do Not Rebuild HeroUI Components

Do not implement UI like this:

```tsx
<button className="rounded-lg bg-blue-500 px-4 py-2 text-white">Send</button>
```

if HeroUI provides a `Button`.

Use:

```tsx
<Button>Send</Button>
```

The same rule applies to other HeroUI primitives.

Do not recreate:

```text
Input
Select
Modal
Drawer
Popover
Tooltip
Dropdown
Tabs
Accordion
Table
Pagination
Checkbox
RadioGroup
Switch
Card
Avatar
Alert
Spinner
Skeleton
```

using raw HTML or custom Tailwind styling if HeroUI already provides them.

---

## 3. HeroUI Composition First

If HeroUI does not provide the exact final business component, compose it using HeroUI primitives.

Example:

```text
ChatMessage
├── Avatar
├── Card / Surface
├── Button
├── Tooltip
└── Dropdown
```

`ChatMessage` itself can be a custom React component.

However, `Avatar`, `Button`, `Tooltip`, and `Dropdown` should use HeroUI.

---

## 4. Tailwind CSS Usage

Tailwind CSS is allowed for layout and presentation that HeroUI does not directly manage.

Recommended Tailwind usage:

- `flex`
- `grid`
- `gap`
- `padding`
- `margin`
- `width`
- `height`
- `min-width`
- `max-width`
- `min-height`
- `max-height`
- positioning
- alignment
- responsive breakpoints
- overflow
- containers
- spacing
- layout-specific sizing

Example:

```tsx
<div className="flex h-screen">
  <ChatSidebar />

  <main className="flex min-w-0 flex-1 flex-col">
    <Chat />
  </main>
</div>
```

This is allowed because Tailwind is being used for layout.

---

## 5. Tailwind Must Not Replace HeroUI

Tailwind must not be used to manually rebuild UI primitives that HeroUI already provides.

Avoid manually building things such as:

```text
custom button
custom checkbox
custom switch
custom select
custom modal
custom tabs
custom tooltip
custom dropdown
custom accordion
custom pagination
custom alert
custom spinner
```

when HeroUI provides the equivalent component.

---

## 6. Do Not Add Another UI Library

Do not install or use another UI component library unless explicitly requested.

Do not introduce:

- shadcn/ui
- Radix UI
- Material UI
- Ant Design
- Chakra UI
- Mantine
- Headless UI
- DaisyUI
- Bootstrap UI components

or similar UI libraries.

Utility libraries are not automatically prohibited, but they must not replace HeroUI primitives.

---

## 7. Do Not Duplicate HeroUI Behavior

Do not manually implement behaviors already handled by HeroUI, including:

- focus management
- keyboard navigation
- modal focus trapping
- overlay behavior
- dropdown interactions
- tooltip positioning
- popover positioning
- accessibility behavior
- ARIA interactions
- tab keyboard navigation
- accordion interaction
- select interaction

Prefer HeroUI's implementation.

---

## 8. Custom UI Is the Last Resort

Custom UI primitives may only be created when:

1. HeroUI does not provide an equivalent component.
2. The feature cannot reasonably be composed from existing HeroUI components.
3. The custom implementation is actually required by the product.

Do not create custom primitives simply for visual preference.

---

## 9. Existing HeroUI Component Should Be Extended

If HeroUI satisfies most of the requirement, customize or wrap it instead of replacing it.

Example:

```text
Requirement:
Special chat send button

Preferred:
HeroUI Button
+ icon
+ custom sizing
+ layout classes

Avoid:
Custom <button> implementation
```

---

## 10. UI Implementation Priority

Always follow:

```text
1. Existing project component
2. HeroUI component
3. Composition of multiple HeroUI components
4. Small customization
5. Custom UI primitive
```

Step 5 should be rare.
