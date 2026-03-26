'use client';

import { useState, useEffect, useRef } from 'react';

type LogEntry = {
  id: string;
  type: 'log' | 'error' | 'warn' | 'info';
  message: string;
  timestamp: Date;
};

export function FloatingLogger() {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only intercept in dev environment
    if (process.env.NODE_ENV !== 'development') return;

    const originalConsoleLog = console.log;
    const originalConsoleError = console.error;
    const originalConsoleWarn = console.warn;
    const originalConsoleInfo = console.info;

    const addLog = (type: LogEntry['type'], ...args: any[]) => {
      const message = args.map(arg => {
        if (typeof arg === 'object') {
          try {
            return JSON.stringify(arg, null, 2);
          } catch (e) {
            return String(arg);
          }
        }
        return String(arg);
      }).join(' ');

      setLogs(prev => [...prev, {
        id: Math.random().toString(36).substring(7),
        type,
        message,
        timestamp: new Date()
      }].slice(-100)); // Keep last 100 logs
    };

    console.log = (...args) => {
      addLog('log', ...args);
      originalConsoleLog(...args);
    };

    console.error = (...args) => {
      addLog('error', ...args);
      originalConsoleError(...args);
    };

    console.warn = (...args) => {
      addLog('warn', ...args);
      originalConsoleWarn(...args);
    };

    console.info = (...args) => {
      addLog('info', ...args);
      originalConsoleInfo(...args);
    };

    return () => {
      console.log = originalConsoleLog;
      console.error = originalConsoleError;
      console.warn = originalConsoleWarn;
      console.info = originalConsoleInfo;
    };
  }, []);

  useEffect(() => {
    if (!isMinimized && isOpen) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs, isOpen, isMinimized]);

  if (process.env.NODE_ENV !== 'development') return null;

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 z-[9999] rounded-full bg-slate-800 p-3 text-white shadow-lg transition-transform hover:scale-110 flex items-center gap-2"
        title="Open Logger"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21 16-4 4-4-4"/><path d="M17 2v18"/><path d="m3 16 4 4 4-4"/><path d="M7 2v18"/></svg>
        {logs.length > 0 && (
          <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold">
            {logs.length > 99 ? '99+' : logs.length}
          </span>
        )}
      </button>
    );
  }

  return (
    <div className={`fixed bottom-4 right-4 z-[9999] flex flex-col border border-slate-700 bg-slate-900 shadow-2xl transition-all duration-300 rounded-lg overflow-hidden ${
      isMinimized ? 'h-12 w-64' : 'h-96 w-96 max-w-[90vw]'
    }`}>
      {/* Header */}
      <div className="flex items-center justify-between bg-slate-800 p-2 cursor-pointer select-none"
           onClick={() => setIsMinimized(!isMinimized)}>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-green-400">~/app-logs</span>
          <span className="rounded-full bg-slate-700 px-2 py-0.5 text-[10px] text-slate-300">
            {logs.length}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={(e) => { e.stopPropagation(); setLogs([]); }}
            className="text-slate-400 hover:text-white px-2 py-1 text-xs transition-colors"
          >
            Clear
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); setIsOpen(false); }}
            className="text-slate-400 hover:text-red-400 transition-colors p-1"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        </div>
      </div>

      {/* Log Content */}
      {!isMinimized && (
        <div className="flex-1 overflow-y-auto p-4 font-mono text-[11px] leading-relaxed">
          {logs.length === 0 ? (
            <div className="text-slate-500 italic flex h-full items-center justify-center">
              Listening for console logs...
            </div>
          ) : (
            logs.map(log => (
              <div 
                key={log.id} 
                className={`mb-2 border-l-2 pl-3 py-1 ${
                  log.type === 'error' ? 'border-red-500 text-red-400 bg-red-500/10' :
                  log.type === 'warn' ? 'border-yellow-500 text-yellow-400' :
                  log.type === 'info' ? 'border-blue-500 text-blue-400' :
                  'border-slate-600 text-slate-300'
                }`}
              >
                <div className="flex items-center gap-2 mb-1 opacity-50 text-[10px]">
                  <span>[{log.type.toUpperCase()}]</span>
                  <span>{log.timestamp.toLocaleTimeString()}</span>
                </div>
                <div className="whitespace-pre-wrap break-all">{log.message}</div>
              </div>
            ))
          )}
          <div ref={bottomRef} />
        </div>
      )}
    </div>
  );
}
