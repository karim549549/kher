# Project Development Rules

## 1. Performance Optimization

- **Server Components First**: All `page.tsx` files MUST be Server Components to ensure optimal performance.
- Use Client Components (`"use client"`) only when necessary for interactivity (hooks, event listeners).

## 2. Technology Stack & Packages

- **Framework**: Next.js 16.1.6
- **Package Management**:
  - The AI is **NOT ALLOWED** to install any packages.
  - The AI is **NOT ALLOWED** to ask the user to install packages (the user will handle it).
  - Do not alter `package.json` or `package-lock.json`.

## 3. UI & Components

- **Library**: shadcn/ui.
- **Component Installation**: The user will install all shadcn components.
- **Modification**: The AI is **NOT ALLOWED** to alter the installed shadcn files (usually in `components/ui`).

## 4. Architectural Pattern

- **Component Structure**: The `components` folder must be a replica of the `app` folder structure.
  - Example: If you have `app/dashboard/page.tsx`, corresponding components should be in `components/dashboard/`.
- **Decoupling**: Decouple components at the same route. If a component is specific to a route, keep it aligned with that route's structure in the `components` folder.

## 5. Communication & Workflow

- **Extreme Clarification**: Never work on code or generate context based on conclusions alone.
- Even if there is 99% certainty, **ALWAYS ASK** for the remaining 1% context before proceeding.
- Adhere strictly to the memory rules provided in the system prompt.

## 6. Code Quality

- **Type Safety**: Never use `any`. All code must be strictly and safely typed.
- **Constants**: No magic strings. All constant values must be placed in `src/common/constants` and exported.
- **File Placement**: Use absolute paths for all imports and file operations.
