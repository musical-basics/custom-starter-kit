---
description: Master workflow to initialize a new project by asking the user which starter-kit modules they need.
---

# Master Project Initialization Questionnaire

When the user asks you to "init project", "setup my starter kit", or runs this workflow, **DO NOT** install anything immediately. 

Instead, present the user with the following questionnaire exactly as written below, so they can choose which modules they want in this specific project.

***

### 🚀 Custom Starter Kit Setup

Welcome to your new project! Which modules would you like me to install? Please reply with the numbers of the features you need (e.g., "1, 3, 5").

**1. 🛠️ Dev Tools (Floating Logger & Nav Sidebar)**
- Injects a Dev Sidebar and an in-UI terminal log interceptor that only shows up in `development`.

**2. ☁️ Cloudflare R2 Uploads**
- Adds the XMLHTTPRequest chunked uploader component and the presigned URL backend route to bypass server timeouts.

**3. 🤖 AI Stack & Cost Tracking**
- Adds the dynamic Model Selector UI, accurate fraction-of-a-cent Token Cost Display, and the backend utility wrapper for AI API calls.

**4. 🧪 Clerk Role-Based Testing (1-Click Login)**
- Adds the Dual-Tenant (Admin/User) or Triple-Tenant (Admin/Teacher/Student) 1-click login buttons for testing auth without passwords.

**5. 🏢 SaaS Core (Webhooks, RoleProtect, Error UI)**
- Adds the Clerk Svix Webhook -> DB sync route, `<RoleProtect>` wrapper, Admin Impersonation button, and Global Error/Empty State UI components.

**6. 📧 Resend Email Core (Batched sending & SID clicking)**
- Adds the `resend` utilities, which forces bulk emails to loop 1-by-1 (preventing blast blockages) and includes the URL parameter `?SID=` generic link tracker.

***

### AI Instructions for Processing the Answer:
Once the user replies with their chosen numbers, you must execute the corresponding workflows located in the `_custom-starter-kit/_workflows/` directory:

- If **1**, read and execute `init-dev-tools.md`
- If **2**, read and execute `init-upload.md`
- If **3**, read and execute `init-ai-stack.md`
- If **4**, read and execute `init-clerk-testing.md`
- If **5**, read and execute `init-saas-core.md`
- If **6**, read and execute `init-email.md`

Execute them sequentially, and when you are completely finished, give the user a summary of what was copied and what `.env` variables they still need to fill out.
