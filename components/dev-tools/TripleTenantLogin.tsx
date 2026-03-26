'use client';

import { useSignIn } from '@clerk/nextjs';
import { useState } from 'react';

// Required in .env.local:
// NEXT_PUBLIC_TEST_ADMIN_EMAIL=...
// NEXT_PUBLIC_TEST_ADMIN_PASSWORD=...
// NEXT_PUBLIC_TEST_TEACHER_EMAIL=...
// NEXT_PUBLIC_TEST_TEACHER_PASSWORD=...
// NEXT_PUBLIC_TEST_STUDENT_EMAIL=...
// NEXT_PUBLIC_TEST_STUDENT_PASSWORD=...

type Role = 'admin' | 'teacher' | 'student';

export function TripleTenantLogin() {
  const { signIn, setActive, isLoaded } = useSignIn();
  const [isLoggingIn, setIsLoggingIn] = useState<Role | null>(null);

  if (process.env.NODE_ENV !== 'development') return null;

  const handle1ClickLogin = async (role: Role) => {
    if (!isLoaded || !signIn) return;
    
    let email, password;
    switch (role) {
      case 'admin':
        email = process.env.NEXT_PUBLIC_TEST_ADMIN_EMAIL;
        password = process.env.NEXT_PUBLIC_TEST_ADMIN_PASSWORD;
        break;
      case 'teacher':
        email = process.env.NEXT_PUBLIC_TEST_TEACHER_EMAIL;
        password = process.env.NEXT_PUBLIC_TEST_TEACHER_PASSWORD;
        break;
      case 'student':
        email = process.env.NEXT_PUBLIC_TEST_STUDENT_EMAIL;
        password = process.env.NEXT_PUBLIC_TEST_STUDENT_PASSWORD;
        break;
    }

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
      } else {
        alert('Sign in incomplete. Check console.');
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
        Dev: Role Testing
      </h3>
      
      <button
        onClick={() => handle1ClickLogin('admin')}
        disabled={isLoggingIn !== null}
        className="rounded bg-rose-600 px-4 py-2 text-sm font-medium text-white hover:bg-rose-700 disabled:opacity-50"
      >
        {isLoggingIn === 'admin' ? '...' : 'Admin (Dev)'}
      </button>
      
      <button
        onClick={() => handle1ClickLogin('teacher')}
        disabled={isLoggingIn !== null}
        className="rounded bg-amber-600 px-4 py-2 text-sm font-medium text-white hover:bg-amber-700 disabled:opacity-50"
      >
        {isLoggingIn === 'teacher' ? '...' : 'Teacher'}
      </button>

      <button
        onClick={() => handle1ClickLogin('student')}
        disabled={isLoggingIn !== null}
        className="rounded bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-700 disabled:opacity-50"
      >
        {isLoggingIn === 'student' ? '...' : 'Student'}
      </button>
    </div>
  );
}
