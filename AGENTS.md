# AGENTS.md

This project uses HeroUI as the primary and exclusive UI component library.

Before creating or modifying UI code, read and follow:

- `.agent/ui-rules.md`
- `.agent/heroui-components.md`
- `.agent/component-rules.md`

## Core UI Rules

1. Use HeroUI first.
2. If HeroUI already provides a component for a UI requirement, use that component.
3. Do not recreate existing HeroUI components using raw HTML, Tailwind CSS, or custom UI primitives.
4. Do not add another UI component library unless explicitly requested.
5. Custom business components are allowed, but they must compose HeroUI components whenever possible.
6. Tailwind CSS should primarily be used for layout, spacing, responsive behavior, sizing, and positioning.
7. Custom UI primitives are allowed only when HeroUI does not provide the required functionality and the UI cannot reasonably be composed from existing HeroUI components.

## Required Decision Process

Before implementing a UI element:

```text
Does HeroUI provide it?
        |
       Yes
        |
Use the HeroUI component
        |
       No
        |
Can it be composed from HeroUI components?
        |
       Yes
        |
Compose HeroUI components
        |
       No
        |
Create a custom implementation
```

## Default Rule

> Prefer HeroUI. Reuse HeroUI. Compose HeroUI. Custom UI primitives are the last resort.

## Planning Before Implementation

For architecture, refactoring, or implementation suggestions, provide a proposed plan and wait for the user's explicit approval before modifying files. Do not implement based solely on a question asking whether an approach should be used.
