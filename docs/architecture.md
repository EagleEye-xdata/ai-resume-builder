# Architecture

The app uses a modular Next.js architecture:

- `src/app`: routes, layouts, API route handlers, and route groups.
- `src/components`: shared UI, layout, providers, and common app components.
- `src/features`: business features with local components, services, validators, and types.
- `src/server`: server-only infrastructure such as database connection, models, middleware, and shared server services.
- `src/lib`: cross-cutting utilities and API clients.
- `src/hooks`: reusable client hooks.
- `src/types`: global TypeScript contracts.

Feature folders should own their UI and use service functions instead of calling database models directly from components.
