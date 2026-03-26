'use client';

import { useState, useEffect } from 'react';

interface AIModel {
  id: string;
  name: string;
  provider: 'openai' | 'anthropic' | 'gemini' | 'local';
}

interface ModelSelectorProps {
  onSelect: (modelId: string) => void;
  selectedModel?: string;
}

export function ModelSelector({ onSelect, selectedModel }: ModelSelectorProps) {
  const [models, setModels] = useState<AIModel[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchModels() {
      try {
        // Fetch the available models dynamically from the backend
        const res = await fetch('/api/ai/models');
        if (!res.ok) throw new Error('Failed to fetch models');
        
        const data = await res.json();
        setModels(data.models);
        
        // Auto-select the first one if none provided
        if (!selectedModel && data.models.length > 0) {
          onSelect(data.models[0].id);
        }
      } catch (err: any) {
        console.error(err);
        setError('Could not load AI models');
      } finally {
        setIsLoading(false);
      }
    }

    fetchModels();
  }, [onSelect, selectedModel]);

  if (isLoading) return <div className="text-sm text-slate-500 animate-pulse bg-slate-100 rounded p-2 text-center w-full max-w-[200px]">Loading models...</div>;
  if (error) return <div className="text-sm text-red-500 bg-red-50 p-2 rounded">{error}</div>;

  return (
    <div className="flex flex-col gap-1 w-full max-w-[300px]">
      <label htmlFor="ai-model-selector" className="text-xs font-semibold text-slate-600 uppercase tracking-wide">
        Active AI Model
      </label>
      <select
        id="ai-model-selector"
        value={selectedModel || models[0]?.id || ''}
        onChange={(e) => onSelect(e.target.value)}
        className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
      >
        {models.map((model) => (
          <option key={model.id} value={model.id}>
            {model.name} ({model.provider})
          </option>
        ))}
      </select>
    </div>
  );
}
