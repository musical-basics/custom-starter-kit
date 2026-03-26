import { NextResponse } from 'next/server';

export async function GET() {
  // Rather than hardcoding arrays in components everywhere, we define our supported AI models here.
  // In a robust implementation, you might ping OpenAI/Anthropic SDKs here to ensure the 
  // API keys are valid and dynamically fetch their model lists, 
  // but static arrays work great for controlled deployments.

  const models = [
    { id: 'gpt-4o', name: 'GPT-4o (Omni)', provider: 'openai' },
    { id: 'gpt-4-turbo', name: 'GPT-4 Turbo', provider: 'openai' },
    { id: 'gpt-3.5-turbo', name: 'GPT-3.5 Turbo', provider: 'openai' },
    { id: 'claude-3-opus-20240229', name: 'Claude 3 Opus', provider: 'anthropic' },
    { id: 'claude-3-sonnet-20240229', name: 'Claude 3 Sonnet', provider: 'anthropic' },
    { id: 'claude-3-haiku-20240307', name: 'Claude 3 Haiku', provider: 'anthropic' }
  ];

  return NextResponse.json({ models });
}
