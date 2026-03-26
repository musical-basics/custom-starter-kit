'use client';

import { useSignIn } from '@clerk/nextjs';
import { useState } from 'react';

// Make sure to add these to your .env.local file:
// NEXT_PUBLIC_TEST_ADMIN_EMAIL=admin@test.com
// NEXT_PUBLIC_TEST_ADMIN_PASSWORD=...
// NEXT_PUBLIC_TEST_USER_EMAIL=user@test.com
// NEXT_PUBLIC_TEST_USER_PASSWORD=...

export function DualTenantLogin() {
  const { signIn, setActive, isLoaded } = useSignIn();
  const [isLoggingIn, setIsLoggingIn] = useState<string | null>(null);

  // Only render in development
  if (process.env.NODE_ENV !== 'development') return null;

  const handle1ClickLogin = async (role: 'admin' | 'user') => {
    if (!isLoaded || !signIn) return;
    
    const email = role === 'admin' 
      ? process.env.NEXT_PUBLIC_TEST_ADMIN_EMAIL 
      : process.env.NEXT_PUBLIC_TEST_USER_EMAIL;
      
    const password = role === 'admin'
      ? process.env.NEXT_PUBLIC_TEST_ADMIN_PASSWORD
      : process.env.NEXT_PUBLIC_TEST_USER_PASSWORD;

    if (!email || !password) {
      alert(`Missing env variables for ${role} test account.`);
      return;
    }

    setIsLoggingIn(role);
    try {
      const result = await signIn.create({
        identifier: email,
        password: password,
      });

      if (result.status === 'complete') {
        await setActive({ session: result.createdSessionId });
        // Optional: window.location.href = '/dashboard';
      } else {
        console.warn('SignIn incomplete:', result);
        alert('Sign in requires additional steps (e.g. 2FA). Check console.');
      }
    } catch (err: any) {
      console.error('Test Login Error:', err);
      alert(`Login failed: ${err.message || 'Unknown error'}`);
    } finally {
      setIsLoggingIn(null);
    }
  };

  return (
    <div className="fixed bottom-4 left-4 z-[9999] flex flex-col gap-2 rounded-lg border border-slate-700 bg-slate-900 p-4 shadow-2xl">
      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
        Dev: Quick Login
      </h3>
      <button
        onClick={() => handle1ClickLogin('admin')}
        disabled={isLoggingIn !== null}
        className="flex items-center justify-center gap-2 rounded bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700 disabled:opacity-50"
      >
        {isLoggingIn === 'admin' ? 'Logging in...' : 'Login as Admin'}
      </button>
      <button
        onClick={() => handle1ClickLogin('user')}
        disabled={isLoggingIn !== null}
        className="flex items-center justify-center gap-2 rounded bg-slate-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-600 disabled:opacity-50"
      >
        {isLoggingIn === 'user' ? 'Logging in...' : 'Login as User'}
      </button>
    </div>
  );
}
