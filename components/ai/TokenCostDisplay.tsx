'use client';

interface TokenUsage {
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
  costEstimateUsd: number;
}

interface TokenCostDisplayProps {
  usage: TokenUsage | null;
}

export function TokenCostDisplay({ usage }: TokenCostDisplayProps) {
  if (!usage || usage.totalTokens === 0) return null;

  // Format cost appropriately (often fractions of a cent)
  const formattedCost = usage.costEstimateUsd < 0.001 
    ? '< $0.001' 
    : `$${usage.costEstimateUsd.toFixed(4)}`;

  return (
    <div className="inline-flex items-center gap-3 rounded-full border border-green-200 bg-green-50 px-3 py-1.5 shadow-sm text-xs font-medium text-green-800">
      <div className="flex items-center gap-1" title="Tokens In (Prompt)">
        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="rotate-90 text-green-600"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></svg>
        <span>{usage.promptTokens.toLocaleString()}</span>
      </div>
      
      <div className="h-3 w-px bg-green-300"></div>
      
      <div className="flex items-center gap-1" title="Tokens Out (Completion)">
        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="-rotate-90 text-green-600"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></svg>
        <span>{usage.completionTokens.toLocaleString()}</span>
      </div>
      
      <div className="h-3 w-px bg-green-300"></div>
      
      <div className="flex items-center gap-1 font-mono tracking-tight" title="Estimated USD Cost">
        <span className="text-green-600/80">$</span>
        <span>{formattedCost}</span>
      </div>
    </div>
  );
}
