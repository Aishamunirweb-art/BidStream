import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function NotFound() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const homePath = user?.role === 'seller' ? '/seller/dashboard' : user?.role === 'admin' ? '/admin/dashboard' : '/dashboard';

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center text-center px-4">
      <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-3xl bg-secondary-50 text-secondary-600 shadow-card">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M16 16s-1.5-2-4-2-4 2-4 2" />
          <line x1="9" y1="9" x2="9.01" y2="9" />
          <line x1="15" y1="9" x2="15.01" y2="9" />
        </svg>
      </div>

      <h1 className="text-4xl font-extrabold tracking-tight text-primary-900 mb-2">404 — Page Not Found</h1>
      <p className="max-w-md text-sm text-gray-500 mb-8 leading-relaxed">
        The page you are looking for doesn't exist, was removed, or you don't have permission to access it.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="rounded-xl border border-gray-200 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 shadow-card transition-all duration-150 hover:border-gray-300 hover:bg-gray-50"
        >
          Go Back
        </button>
        <Link
          to={homePath}
          className="rounded-xl bg-secondary-600 px-5 py-2.5 text-sm font-semibold text-white shadow-card transition-all duration-150 hover:bg-secondary-500 no-underline"
        >
          Return to Dashboard
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
