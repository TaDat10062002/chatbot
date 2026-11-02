# AGENTS.md

This project uses shadcn/ui with Tailwind CSS v4 as its UI component system.

Generated shadcn primitives live in `src/components/ui`. Application components
used in more than one place live in `src/components/shared`; single-use feature
components live in their feature directory. They should compose primitives from
`src/components/ui` whenever possible.

## Core UI Rules

1. Use an existing shadcn/ui component first.
2. If shadcn/ui provides the required primitive, do not recreate it with raw
   HTML, custom Tailwind markup, or another UI library.
3. Add new primitives with the shadcn CLI, for example:

   ```bash
   npx shadcn@latest add <component>
   ```

4. Do not add another UI component library unless explicitly requested.
5. Business components are allowed, but they must compose shadcn/ui primitives
   whenever a suitable primitive exists.
6. Use Tailwind CSS primarily for layout, spacing, responsive behavior,
   sizing, positioning, and application-specific presentation.
7. Use the shared `cn()` helper from `@/src/lib/utils` when combining conditional
   or caller-provided class names.
8. Keep theme values in the CSS variables defined in
   `src/app/globals.css`; prefer semantic tokens such as
   `bg-background`, `text-foreground`, `bg-muted`, and `text-muted-foreground`.
9. Do not add a second UI component library or duplicate shadcn/ui primitives.

## Accessibility Rules

- Prefer semantic HTML and the accessibility behavior provided by shadcn/ui
  and its Radix primitives.
- Icon-only buttons must include an accessible `aria-label` or an equivalent
  visually hidden label.
- Interactive controls must have visible focus styles and disabled states.
- Dialogs and sheets must have an accessible title, even when the title is
  visually hidden.
- Preserve keyboard behavior and focus management when replacing a primitive.

## Component Boundaries

Generic reusable primitives belong in `src/components/ui` and should normally be
generated or adapted from shadcn/ui.

Application components used in multiple places belong in `src/components/shared`.
Keep components used only by one feature in that feature's `components` directory.
Examples of shared application components:

- `ChatLayout`
- `ChatScreen`
- `ChatComposer`
- `ChatSidebarContent`

Do not create generic wrappers such as `CustomButton` or `BaseCard` unless the
wrapper adds meaningful shared behavior, domain semantics, or project-wide
configuration.

## Required Decision Process

Before implementing a UI element:

```text
Does shadcn/ui provide the primitive?
        |
       Yes
        |
Use the shadcn/ui component
        |
       No
        |
Can it be composed from shadcn/ui components?
        |
       Yes
        |
Compose the existing components
        |
       No
        |
Create a small custom implementation
```

## Planning Before Implementation

For architecture, refactoring, or implementation suggestions, provide a
proposed plan and wait for the user's explicit approval before modifying
files. Do not implement based solely on a question asking whether an approach
should be used.

## Chat Feature Context

Before changing chat or conversation behavior, read the current contracts in
`openspec/specs/chat-interactions/spec.md`,
`openspec/specs/conversation-history/spec.md`, and
`openspec/specs/conversation-messages/spec.md`. The implementation decisions
and endpoint map are recorded in
`openspec/changes/archive/2026-11-02-persist-chat-conversations-frontend/design.md`.
The conversation-list refresh after chat activity is recorded in
`openspec/changes/archive/2026-11-02-refresh-conversation-list-after-chat-activity/design.md`.
