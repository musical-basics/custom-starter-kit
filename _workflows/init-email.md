---
description: Scaffolds the Resend App Router Email Utilities (Batched send + SID tracking)
---

# Init Resend Email Workflow

When requested to setup emails or Resend, perform the following:

1. Create `src/lib/email-utils.ts` mapping to the provided `_custom-starter-kit/lib/email-utils.ts`.
2. Ensure you remind the user to run `pnpm install resend` if it is not in the `package.json`.
3. Inform the user they must add `RESEND_API_KEY=` into `.env.local`.
4. Leave a brief reminder explaining that to send blast emails, they must define `generateHtml` so that `appendSID()` can automatically inject `?SID=` parameters onto their primary Call To Action buttons for explicit user click tracking.
