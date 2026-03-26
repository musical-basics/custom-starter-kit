'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

// Update this list with your app's standard routes
const COMMON_ROUTES = [
  { name: 'Home', path: '/' },
  { name: 'Dashboard', path: '/dashboard' },
  { name: 'Settings', path: '/settings' },
  { name: 'Admin', path: '/admin' },
];

export function DevSidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // Only render in development
  if (process.env.NODE_ENV !== 'development') {
    return null;
  }

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 left-4 z-[9999] rounded-full bg-slate-800 p-3 text-white shadow-lg transition-transform hover:scale-110"
        title="Open Dev Tools"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/></svg>
      </button>
    );
  }

  return (
    <div className="fixed bottom-0 left-0 top-0 z-[9999] flex w-64 flex-col border-r border-slate-700 bg-slate-900 p-4 text-slate-300 shadow-2xl">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-lg font-bold text-white">Dev Tools</h2>
        <button 
          onClick={() => setIsOpen(false)}
          className="rounded hover:bg-slate-800 p-1"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">Quick Nav</h3>
        <ul className="space-y-1">
          {COMMON_ROUTES.map((route) => (
            <li key={route.path}>
              <Link
                href={route.path}
                className={`block rounded px-3 py-2 text-sm transition-colors ${
                  pathname === route.path 
                    ? 'bg-blue-600/20 text-blue-400 font-medium' 
                    : 'hover:bg-slate-800 hover:text-white'
                }`}
              >
                {route.name}
              </Link>
            </li>
          ))}
        </ul>
        
        <div className="mt-8">
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">Actions</h3>
          <div className="space-y-2">
            <button className="w-full rounded bg-slate-800 px-3 py-2 text-sm text-left hover:bg-slate-700">
              Clear LocalStorage
            </button>
            <button className="w-full rounded bg-slate-800 px-3 py-2 text-sm text-left hover:bg-slate-700">
              Toggle Theme
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
