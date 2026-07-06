import { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';

// ─── Route → page title map ───────────────────────────────────────────────────

const PAGE_TITLES = {
  '/dashboard':     'Dashboard',
  '/auctions':      'Auctions',
  '/bids':          'My Bids',
  '/watchlist':     'Watchlist',
  '/messages':      'Messages',
  '/notifications': 'Notifications',
  '/profile':       'Profile',
  '/settings':      'Settings',
};

// ─── Icon buttons ─────────────────────────────────────────────────────────────

function IconBtn({ label, badge, onClick, children }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-500 shadow-card transition-all duration-150 hover:border-gray-300 hover:text-primary-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-500/40"
    >
      {children}
      {badge > 0 && (
        <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-danger px-1 text-[10px] font-bold text-white">
          {badge > 9 ? '9+' : badge}
        </span>
      )}
    </button>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────

/**
 * @param {function} onMenuToggle – opens mobile sidebar drawer
 */
function Navbar({ onMenuToggle }) {
  const { pathname } = useLocation();
  const [searchFocused, setSearchFocused] = useState(false);
  const [avatarOpen, setAvatarOpen]       = useState(false);

  const pageTitle = PAGE_TITLES[pathname] ?? 'BidStream';

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-4 border-b border-gray-200 bg-white px-4 lg:px-6">

      {/* ── Hamburger — mobile only ── */}
      <button
        type="button"
        aria-label="Open menu"
        onClick={onMenuToggle}
        className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 lg:hidden focus-visible:outline-none"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <line x1="3" y1="6"  x2="21" y2="6"  />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>

      {/* ── Page title ── */}
      <h1 className="hidden text-lg font-bold text-primary-900 lg:block">{pageTitle}</h1>

      {/* ── Search ── */}
      <div className="flex flex-1 items-center">
        <div className={[
          'relative flex w-full max-w-sm items-center',
          'rounded-xl border bg-gray-50 transition-all duration-150',
          searchFocused
            ? 'border-secondary-600 bg-white shadow-card ring-2 ring-secondary-500/20'
            : 'border-gray-200',
        ].join(' ')}>
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="absolute left-3 text-gray-400"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="search"
            placeholder="Search auctions, bids…"
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            className="w-full bg-transparent py-2 pl-9 pr-4 text-sm text-gray-900 placeholder:text-gray-400 outline-none"
          />
        </div>
      </div>

      {/* ── Right actions ── */}
      <div className="flex items-center gap-2">

        {/* Messages */}
        <IconBtn label="Messages" badge={5}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        </IconBtn>

        {/* Notifications */}
        <IconBtn label="Notifications" badge={8}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
        </IconBtn>

        {/* ── Avatar dropdown ── */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setAvatarOpen((v) => !v)}
            aria-label="User menu"
            aria-expanded={avatarOpen}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-secondary-600 to-primary-700 text-sm font-bold text-white shadow-card transition-all duration-150 hover:shadow-dropdown focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-500/40"
          >
            A
          </button>

          {avatarOpen && (
            <>
              {/* Click-outside backdrop */}
              <div
                className="fixed inset-0 z-10"
                onClick={() => setAvatarOpen(false)}
                aria-hidden="true"
              />

              {/* Dropdown panel */}
              <div className="absolute right-0 top-full z-20 mt-2 w-52 rounded-xl border border-gray-200 bg-white py-1.5 shadow-dropdown">
                {/* User info */}
                <div className="border-b border-gray-100 px-4 py-3">
                  <p className="text-sm font-semibold text-primary-900">Ayesha Muneer</p>
                  <p className="text-xs text-gray-400">ayesha@example.com</p>
                </div>

                {/* Links */}
                {[
                  { to: '/profile',  label: 'View Profile' },
                  { to: '/settings', label: 'Settings' },
                ].map(({ to, label }) => (
                  <Link
                    key={to}
                    to={to}
                    onClick={() => setAvatarOpen(false)}
                    className="flex items-center px-4 py-2.5 text-sm text-gray-600 transition-colors duration-150 hover:bg-gray-50 hover:text-primary-900 no-underline"
                  >
                    {label}
                  </Link>
                ))}

                <div className="my-1 border-t border-gray-100" />

                <button
                  type="button"
                  onClick={() => setAvatarOpen(false)}
                  className="flex w-full items-center px-4 py-2.5 text-sm text-danger transition-colors duration-150 hover:bg-red-50"
                >
                  Sign Out
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
