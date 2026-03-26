'use client';

import { useState } from 'react';
import { useAuth } from '@clerk/nextjs';

interface ImpersonateButtonProps {
  userIdToImpersonate: string; // The Clerk User ID (e.g., user_2XyZ...)
  buttonText?: string;
}

export function ImpersonateButton({ userIdToImpersonate, buttonText = "Impersonate User" }: ImpersonateButtonProps) {
  const { session, isLoaded } = useAuth();
  const [isImpersonating, setIsImpersonating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isLoaded || !session) return null;

  const handleImpersonate = async () => {
    setIsImpersonating(true);
    setError(null);
    
    try {
      const response = await fetch('/api/admin/impersonate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ userId: userIdToImpersonate }),
      });

      if (!response.ok) {
        throw new Error('Failed to get impersonation token. Are you an admin?');
      }

      const { token } = await response.json();
      
      // Clerk's built-in sign-in helper to swap the active session
      // Typically requires `@clerk/nextjs` window redirection
      // A more robust implementation involves creating an Actor Token via Clerk REST API (done in the backend)
      // and authenticating it on the frontend.
      
      // Assumes your backend returned a valid Clerk ticket/token URL to redirect to
      if (token && typeof window !== 'undefined') {
         window.location.href = token; 
      }
    } catch (err: any) {
      console.error('Impersonation Error:', err);
      setError(err.message);
    } finally {
      setIsImpersonating(false);
    }
  };

  return (
    <div className="flex flex-col gap-1 items-start">
      <button
        onClick={handleImpersonate}
        disabled={isImpersonating}
        className="flex items-center gap-2 rounded bg-amber-600 px-3 py-1.5 text-xs font-semibold text-white shadow hover:bg-amber-700 disabled:opacity-50"
        title={`Logs you in as ${userIdToImpersonate}`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
        {isImpersonating ? 'Switching...' : buttonText}
      </button>
      {error && <span className="text-[10px] text-red-500">{error}</span>}
    </div>
  );
}

// NOTE FOR WORKFLOW:
/**
 * TO MAKE THIS WORK, YOU NEED A BACKEND ROUTE AT /api/admin/impersonate:
 * 
 * import { auth, clerkClient } from '@clerk/nextjs/server';
 * export async function POST(req) {
 *   const { userId: adminId } = auth();
 *   // Verify adminId is actually an admin!
 *   const { userId } = await req.json();
 *   try {
 *     const response = await clerkClient.signInTokens.createSignInToken({
 *       userId,
 *       expiresInSeconds: 60 * 60, // 1 hr
 *     });
 *     return NextResponse.json({ token: response.url });
 *   } catch (e) { ... }
 * }
 */
