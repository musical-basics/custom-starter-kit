'use client'; // Error boundaries must be Client Components

import { useEffect } from 'react';

export function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service like Sentry or to the floating logger
    console.error('Global Application Error:', error);
  }, [error]);

  return (
    <div className="flex min-h-[400px] w-full flex-col items-center justify-center rounded-xl border border-red-200 bg-red-50 p-8 text-center animate-in zoom-in duration-300">
      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-red-100 text-red-500">
        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>
      </div>

      <h2 className="mb-2 text-2xl font-bold text-red-900">Something went wrong!</h2>
      
      <p className="mb-8 max-w-md text-sm text-red-700/80">
        We encountered an unexpected error while trying to load this section. 
        Our engineering team has been notified.
      </p>

      {/* Internal Error details (Hide in true production if desired) */}
      <div className="mb-8 w-full max-w-xl cursor-text rounded border border-red-200 bg-white p-4 text-left font-mono text-xs text-red-800 shadow-sm overflow-auto max-h-48">
        <strong>Error message:</strong> {error.message || 'Unknown error'}
        {error.digest && <div className="mt-2 text-red-400">Digest: {error.digest}</div>}
      </div>

      <div className="flex gap-4">
        <button
          onClick={() => window.location.reload()}
          className="rounded-lg bg-white px-6 py-2.5 text-sm font-medium text-red-700 shadow-sm border border-red-200 hover:bg-red-50 transition-colors"
        >
          Reload Page
        </button>
        <button
          onClick={() => reset()}
          className="rounded-lg bg-red-600 px-6 py-2.5 text-sm font-medium text-white shadow hover:bg-red-700 transition-colors"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}
