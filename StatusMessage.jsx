import React from 'react';

/**
 * StatusMessage Component
 * Displays loading, error, or system notices in a clean, user-friendly container.
 * 
 * Props:
 * - type: String ('loading' | 'success' | 'error' | 'info')
 * - message: String containing the description text to show.
 */
export default function StatusMessage({ type = 'info', message }) {
  
  // Custom design classes depending on type
  const statusStyles = {
    loading: 'bg-white border-slate-200 text-slate-800 shadow-lg',
    success: 'bg-emerald-50 border-emerald-200 text-emerald-800',
    error: 'bg-rose-50 border-rose-200 text-rose-800',
    info: 'bg-indigo-50 border-indigo-200 text-indigo-800'
  };

  return (
    <div 
      className={`border rounded-xl p-6 max-w-md mx-auto text-center ${statusStyles[type] || statusStyles.info} transition-all`}
      role="status"
      aria-live="polite"
    >
      {/* 1. Loading Spinner and Text */}
      {type === 'loading' && (
        <div className="flex flex-col items-center justify-center gap-4">
          {/* Tailwind CSS-based animated circular spinner */}
          <div 
            className="w-10 h-10 border-4 border-slate-200 border-t-indigo-600 rounded-full animate-spin"
            aria-hidden="true"
          ></div>
          <p className="font-medium text-slate-700 tracking-wide text-sm">
            {message || 'Processing your request...'}
          </p>
        </div>
      )}

      {/* 2. Success Banner */}
      {type === 'success' && (
        <div className="flex flex-col items-center justify-center gap-3">
          <span className="text-3xl text-emerald-600" role="img" aria-label="Success Icon">
            ✅
          </span>
          <p className="font-semibold text-base">
            {message || 'Action completed successfully!'}
          </p>
        </div>
      )}

      {/* 3. Error Banner */}
      {type === 'error' && (
        <div className="flex flex-col items-center justify-center gap-3">
          <span className="text-3xl text-rose-600" role="img" aria-label="Error Icon">
            ❌
          </span>
          <p className="font-semibold text-base">
            {message || 'An error occurred. Please try again.'}
          </p>
        </div>
      )}

      {/* 4. Default / Info Banner */}
      {type === 'info' && (
        <div className="flex flex-col items-center justify-center gap-2">
          <span className="text-2xl text-indigo-500" role="img" aria-label="Information Icon">
            ℹ️
          </span>
          <p className="font-medium text-sm">
            {message}
          </p>
        </div>
      )}
    </div>
  );
}
