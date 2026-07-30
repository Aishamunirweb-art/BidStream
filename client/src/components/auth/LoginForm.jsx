import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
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

function Field({ label, htmlFor, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-sm font-medium text-gray-700">
        {label}
      </label>
      {children}
    </div>
  );
}

function LoginForm({ role = 'buyer' }) {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const isAdmin = role === 'admin';

  const buttonLabel =
    role === 'buyer'  ? 'Login as Buyer'  :
    role === 'seller' ? 'Login as Seller' :
                        'Admin Login';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await login({ email, password });
      if (user.role === 'admin') {
        navigate('/admin/dashboard');
      } else if (user.role === 'seller') {
        navigate('/seller/dashboard');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      if (err.errors && Array.isArray(err.errors) && err.errors.length > 0) {
        setError(err.errors.map((e) => e.message || `${e.field}: invalid`).join(', '));
      } else {
        setError(err.message || 'Login failed. Please check your credentials.');
      }
    } finally {
      setLoading(false);
    }
  };

  const inputBase = [
    'w-full rounded-xl border border-gray-200 bg-white',
    'px-4 py-2.5 text-sm text-gray-900',
    'placeholder:text-gray-400',
    'transition-colors duration-150',
    'outline-none',
    'focus:border-secondary-600 focus:ring-2 focus:ring-secondary-500/20',
    'disabled:bg-gray-50 disabled:cursor-not-allowed',
  ].join(' ');

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600">
          {error}
        </div>
      )}

      {isAdmin && (
        <div className="flex items-center justify-center gap-2 rounded-xl border border-primary-600/30 bg-primary-100 px-4 py-3">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#1E2A4A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
          <span className="text-xs font-semibold text-primary-700">
            Administrator Access
          </span>
        </div>
      )}

      <Field label="Email Address" htmlFor="login-email">
        <input
          id="login-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          placeholder="you@example.com"
          className={inputBase}
        />
      </Field>

      <Field label="Password" htmlFor="login-password">
        <div className="relative">
          <input
            id="login-password"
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
      </Field>

      <div className="flex items-center justify-between">
        <label className="flex cursor-pointer items-center gap-2 select-none">
          <input
            type="checkbox"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            className="h-4 w-4 rounded border-gray-300 text-secondary-600 accent-secondary-600 focus:ring-secondary-500"
          />
          <span className="text-sm text-gray-600">Remember me</span>
        </label>

        <Link
          to="/forgot-password"
          className="text-sm font-medium text-secondary-600 transition-colors duration-150 hover:text-secondary-500 no-underline"
        >
          Forgot password?
        </Link>
      </div>

      <button
        type="submit"
        disabled={loading}
        className={[
          'mt-1 w-full rounded-xl px-5 py-3 text-sm font-semibold text-white',
          'transition-all duration-150 hover:-translate-y-0.5 disabled:opacity-50',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1',
          isAdmin
            ? 'bg-primary-700 hover:bg-primary-600 focus-visible:ring-primary-700 shadow-dropdown'
            : 'bg-secondary-600 hover:bg-secondary-500 focus-visible:ring-secondary-500 shadow-dropdown',
        ].join(' ')}
      >
        {loading ? 'Signing in...' : buttonLabel}
      </button>

      <div className="flex items-center gap-3" aria-hidden="true">
        <div className="h-px flex-1 bg-gray-200" />
        <span className="text-xs font-medium text-gray-400">or</span>
        <div className="h-px flex-1 bg-gray-200" />
      </div>

      {!isAdmin ? (
        <p className="text-center text-sm text-gray-500">
          Don&apos;t have an account?{' '}
          <Link
            to="/register"
            className="font-semibold text-secondary-600 transition-colors duration-150 hover:text-secondary-500 no-underline"
          >
            Create Account
          </Link>
        </p>
      ) : (
        <p className="text-center text-xs text-gray-400">
          Admin accounts are managed by the platform. Registration is not available.
        </p>
      )}
    </form>
  );
}

export default LoginForm;
