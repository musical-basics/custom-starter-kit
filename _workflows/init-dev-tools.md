---
description: Scaffolds development tools including floating logger and quick navigation sidebar
---

# Init Dev Tools Workflow

When requested to initialize the dev tools, please perform the following steps:

1. Copy `DevSidebar.tsx` and `FloatingLogger.tsx` from `_custom-starter-kit/components/dev-tools` into the project's equivalent components folder (e.g. `src/components/dev-tools` or `components/dev-tools`).
2. Open `src/app/layout.tsx` (or the root layout file).
3. Import both components.
4. Render both `<DevSidebar />` and `<FloatingLogger />` somewhere inside the `<body>` tag. Note: Both components already have environment checks internal to them, so they are safe to render without `{process.env.NODE_ENV === 'development' && ...}` wrapping.
5. Remind the user that these tools are now active and will only be visible locally.
