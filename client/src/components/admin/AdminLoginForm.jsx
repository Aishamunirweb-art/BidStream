import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

function EyeOpen() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function EyeOff() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  );
}

const inputBase = [
  'w-full rounded-xl border border-gray-200 bg-white',
  'px-4 py-2.5 text-sm text-gray-900',
  'placeholder:text-gray-400',
  'transition-colors duration-150',
  'outline-none',
  'focus:border-primary-700 focus:ring-2 focus:ring-primary-700/20',
  'disabled:bg-gray-50 disabled:cursor-not-allowed',
].join(' ');

function AdminLoginForm() {
  const navigate = useNavigate();
  const { login, logout } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const user = await login({ email, password });
      // Strictly enforce admin role
      if (user?.role !== 'admin') {
        // Clear any auth tokens/state so non-admin user isn't logged in on admin side
        await logout();
        setError('Invalid credentials');
        return;
      }
      navigate('/admin/dashboard');
    } catch (err) {
      setError('Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600">
          {error}
        </div>
      )}

      <div className="flex items-center justify-center gap-2 rounded-xl border border-primary-600/30 bg-primary-100 px-4 py-3">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1E2A4A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
        <span className="text-xs font-bold tracking-wide uppercase text-primary-900">
          Restricted Portal Access
        </span>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="admin-email" className="text-sm font-medium text-gray-700">
          Admin Email
        </label>
        <input
          id="admin-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          placeholder="admin@bidstream.com"
          className={inputBase}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="admin-password" className="text-sm font-medium text-gray-700">
          Master Password
        </label>
        <div className="relative">
          <input
            id="admin-password"
            type={showPassword ? 'text' : 'password'}
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            placeholder="••••••••"
            className={[inputBase, 'pr-11'].join(' ')}
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 transition-colors duration-150 hover:text-gray-600 focus-visible:outline-none"
          >
            {showPassword ? <EyeOff /> : <EyeOpen />}
          </button>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className={[
          'mt-2 w-full rounded-xl px-5 py-3 text-sm font-semibold text-white',
          'bg-primary-900 hover:bg-primary-800 shadow-dropdown',
          'transition-all duration-150 hover:-translate-y-0.5 disabled:opacity-50',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-900 focus-visible:ring-offset-1',
        ].join(' ')}
      >
        {loading ? 'Authenticating...' : 'Sign In to Portal'}
      </button>

      <p className="mt-2 text-center text-xs text-gray-400">
        Unauthorized access attempts are monitored and logged.
      </p>
    </form>
  );
}

export default AdminLoginForm;
