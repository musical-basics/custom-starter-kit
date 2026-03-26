---
description: Scaffolds dynamic AI Model selection and cost tracking dashboards UI wrapper
---

# Init AI Stack Workflow

When requested to initialize the AI tools/stack, perform exactly the following:

1. Create a `src/components/ai` directory.
2. Copy `ModelSelector.tsx` and `TokenCostDisplay.tsx` from `_custom-starter-kit/components/ai/` to `src/components/ai/`.
3. Create a `src/lib` directory if it does not exist, and copy `_custom-starter-kit/lib/ai-utils.ts` into it.
4. Copy `_custom-starter-kit/app/api/ai/models/route.ts` to `src/app/api/ai/models/route.ts` inside the project.
5. In whichever page the user requested the AI feature, import `ModelSelector` and place it at the top of the interaction layout so the user can control the underlying AI provider.
6. Ensure any LLM API call outputs are passed through the `trackAIUsage()` utility in `ai-utils.ts` and returned to the client, so `TokenCostDisplay` can reliably show the exact fraction-of-a-cent cost of the LLM inference.
