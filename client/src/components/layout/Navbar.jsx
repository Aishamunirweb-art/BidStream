import { useState } from 'react';
import { Link } from 'react-router-dom';

const navLinks = [
  { label: 'Home',         to: '/'            },
  { label: 'Auctions',     to: '/auctions'    },
  { label: 'How it Works', to: '#how-it-works' },
  { label: 'Features',     to: '#features'    },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">

        {/* ── Logo ── */}
        <Link to="/" className="flex items-center gap-2 no-underline">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary-600">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 13L8 3l5 10H3z" fill="white" />
            </svg>
          </span>
          <span className="text-xl font-bold tracking-tight text-primary-900">
            Bid<span className="text-secondary-600">Stream</span>
          </span>
        </Link>

        {/* ── Desktop nav ── */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map(({ label, to }) => (
            <Link
              key={label}
              to={to}
              className="text-sm font-medium text-gray-600 transition-colors duration-150 hover:text-primary-900 no-underline"
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* ── Desktop CTA ── */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/login"
            className="rounded-lg px-4 py-2 text-sm font-medium text-primary-700 transition-colors duration-150 hover:bg-primary-100 no-underline"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="rounded-lg bg-secondary-600 px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-secondary-500 no-underline"
          >
            Register
          </Link>
        </div>

        {/* ── Mobile hamburger ── */}
        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-600 hover:bg-gray-100 md:hidden"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? (
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="3" y1="3" x2="15" y2="15" />
              <line x1="15" y1="3" x2="3" y2="15" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="2" y1="5"  x2="16" y2="5"  />
              <line x1="2" y1="9"  x2="16" y2="9"  />
              <line x1="2" y1="13" x2="16" y2="13" />
            </svg>
          )}
        </button>
      </div>

      {/* ── Mobile menu ── */}
      {menuOpen && (
        <div className="border-t border-gray-100 bg-white px-6 pb-5 pt-3 md:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map(({ label, to }) => (
              <Link
                key={label}
                to={to}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 no-underline"
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2">
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg border border-gray-200 px-4 py-2.5 text-center text-sm font-medium text-primary-700 hover:bg-gray-50 no-underline"
            >
              Login
            </Link>
            <Link
              to="/register"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg bg-secondary-600 px-4 py-2.5 text-center text-sm font-medium text-white hover:bg-secondary-500 no-underline"
            >
              Register
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
