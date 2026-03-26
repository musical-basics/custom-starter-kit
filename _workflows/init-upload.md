---
description: Scaffolds the robust Cloudflare upload system for handling large files safely.
---

# Init Upload Workflow

When requested to setup uploads, please perform the following steps exactly as written:

1. Create a `src/components/upload` directory if it does not exist.
2. Copy `_custom-starter-kit/components/upload/CloudflareUploader.tsx` into `src/components/upload/`.
3. Create `src/app/api/upload/route.ts` and copy the code from `_custom-starter-kit/app/api/upload/route.ts` into it.
4. Add the following to `.env.local` to remind the user to configure Cloudflare:
   ```
   # Cloudflare R2 Config
   CF_ACCOUNT_ID=
   CF_ACCESS_KEY_ID=
   CF_SECRET_ACCESS_KEY=
   CF_R2_BUCKET_NAME=
   NEXT_PUBLIC_CLOUDFLARE_R2_PUBLIC_URL=
   ```
5. Note to the user that they will need to `pnpm install @aws-sdk/client-s3 @aws-sdk/s3-request-presigner` and uncomment the actual S3 client code inside `app/api/upload/route.ts` for it to function correctly against R2.
