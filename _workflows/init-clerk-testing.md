---
description: Scaffolds 1-click Clerk login testing components for multi-tenant applications
---

# Init Clerk Testing Workflow

When requested to initialize the Clerk testing tools, please perform the following steps:

1. Ask the user whether this project is a Dual-Tenant (Admin/User) or Triple-Tenant (Admin/Teacher/Student) application.
2. If Dual-Tenant, copy `_custom-starter-kit/components/dev-tools/DualTenantLogin.tsx` into the project's equivalent components folder (e.g. `src/components/dev-tools/`).
3. If Triple-Tenant, copy `_custom-starter-kit/components/dev-tools/TripleTenantLogin.tsx` into the project's equivalent components folder.
4. Open the project's root page (e.g., `src/app/page.tsx` or `src/app/layout.tsx`) and render the chosen login component. Note that it will automatically hide itself in production.
5. Remind the user to populate `.env.local` with their Clerk test accounts:
   ```env
   # Dual Tenant Test Accounts
   NEXT_PUBLIC_TEST_ADMIN_EMAIL=
   NEXT_PUBLIC_TEST_ADMIN_PASSWORD=
   NEXT_PUBLIC_TEST_USER_EMAIL=
   NEXT_PUBLIC_TEST_USER_PASSWORD=

   # Triple Tenant (if applicable)
   NEXT_PUBLIC_TEST_TEACHER_EMAIL=
   NEXT_PUBLIC_TEST_TEACHER_PASSWORD=
   NEXT_PUBLIC_TEST_STUDENT_EMAIL=
   NEXT_PUBLIC_TEST_STUDENT_PASSWORD=
   ```
6. Briefly remind the user that they must manually create these mock accounts in their Clerk Dashboard first.
