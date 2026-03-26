/**
 * A utility class to wrap AI calls and accurately calculate total token usage prices.
 * Prices should be updated periodically as providers drop them.
 * Current as of Mid-2024.
 */

// Prices per 1M tokens in USD
const MODEL_PRICING: Record<string, { prompt: number; completion: number }> = {
  'gpt-4o': { prompt: 5.0, completion: 15.0 },
  'gpt-4-turbo': { prompt: 10.0, completion: 30.0 },
  'gpt-3.5-turbo': { prompt: 0.5, completion: 1.5 },
  'claude-3-opus-20240229': { prompt: 15.0, completion: 75.0 },
  'claude-3-sonnet-20240229': { prompt: 3.0, completion: 15.0 },
  'claude-3-haiku-20240307': { prompt: 0.25, completion: 1.25 }
};

export function calculateCostEstimate(modelId: string, promptTokens: number, completionTokens: number): number {
  const pricing = MODEL_PRICING[modelId];
  if (!pricing) {
    console.warn(`No pricing found for model ${modelId}. Returning 0.`);
    return 0;
  }

  const promptCost = (promptTokens / 1_000_000) * pricing.prompt;
  const completionCost = (completionTokens / 1_000_000) * pricing.completion;

  return promptCost + completionCost;
}

export function trackAIUsage(modelId: string, usageResponse: { prompt_tokens: number; completion_tokens: number; total_tokens: number }) {
  const cost = calculateCostEstimate(modelId, usageResponse.prompt_tokens, usageResponse.completion_tokens);
  
  return {
    promptTokens: usageResponse.prompt_tokens,
    completionTokens: usageResponse.completion_tokens,
    totalTokens: usageResponse.total_tokens,
    costEstimateUsd: cost
  };
}
