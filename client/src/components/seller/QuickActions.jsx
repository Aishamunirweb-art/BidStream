import { Link } from 'react-router-dom';

const ACTIONS = [
  {
    id: 'create',
    label: 'Create Auction',
    href: '/seller/auctions/new',
    gradient: 'from-secondary-600 to-primary-700',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
      </svg>
    ),
  },
  {
    id: 'auctions',
    label: 'My Auctions',
    href: '/seller/auctions',
    gradient: 'from-primary-900 to-primary-700',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
      </svg>
    ),
  },
  {
    id: 'orders',
    label: 'Orders',
    href: '/seller/orders',
    gradient: 'from-emerald-600 to-teal-500',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
      </svg>
    ),
  },
  {
    id: 'analytics',
    label: 'Analytics',
    href: '/seller/analytics',
    gradient: 'from-accent-600 to-amber-500',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </svg>
    ),
  },
];

function QuickActions() {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white shadow-card">
      <div className="border-b border-gray-100 px-6 py-4">
        <h3 className="text-base font-bold text-primary-900">Quick Actions</h3>
        <p className="text-xs text-gray-400">Jump to common tasks</p>
      </div>
      <div className="grid grid-cols-2 gap-3 p-5">
        {ACTIONS.map(({ id, label, href, gradient, icon }) => (
          <Link
            key={id}
            to={href}
            className={[
              'flex flex-col items-center justify-center gap-2.5 rounded-2xl p-5 text-white',
              `bg-gradient-to-br ${gradient}`,
              'transition-all duration-150 hover:-translate-y-1 hover:shadow-dropdown no-underline',
            ].join(' ')}
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/20">
              {icon}
            </span>
            <span className="text-center text-xs font-semibold leading-tight">{label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default QuickActions;
