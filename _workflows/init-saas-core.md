---
description: Scaffolds the Core SaaS templates including Server side webhooks, Role routing, Impersonation and UX Error states
---

# Init SaaS Core Workflow

When requested to initialize the "SaaS Core" or "SaaS Boilerplate", perform all of the following:

## 1. Webhooks
1. Create `src/app/api/webhooks/clerk/route.ts` if it doesn't exist.
2. Copy the template from `_custom-starter-kit/app/api/webhooks/clerk/route.ts`.
3. Inform the user they must add `CLERK_WEBHOOK_SECRET=` to their `.env.local`.
4. Run `pnpm install svix` if it is not already in `package.json`.

## 2. Authorization & Impersonation Utils
1. Copy `_custom-starter-kit/components/auth/RoleProtect.tsx` into `src/components/auth/RoleProtect.tsx`.
2. Copy `_custom-starter-kit/components/auth/ImpersonateButton.tsx` into `src/components/auth/ImpersonateButton.tsx`.
3. Generate the backend route `src/app/api/admin/impersonate/route.ts` using the pseudo-code written at the bottom of the `ImpersonateButton.tsx` template, ensuring it verifies that the caller is an admin.

## 3. UI Fallbacks
1. Copy `_custom-starter-kit/components/ui/EmptyState.tsx` into `src/components/ui/EmptyState.tsx`.
2. Copy `_custom-starter-kit/components/ui/GlobalError.tsx` into `src/components/ui/GlobalError.tsx`.
3. Set up `src/app/error.tsx` to automatically return the `<GlobalError />` component whenever Next.js encounters a thrown exception.
