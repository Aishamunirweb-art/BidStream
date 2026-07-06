import PageHeader   from '../../components/layout/PageHeader';
import DashboardCard from '../../components/layout/DashboardCard';

// ─── Static mock data ─────────────────────────────────────────────────────────

const STATS = [
  {
    label:    'Total Bids Placed',
    value:    '248',
    trend:    '+14.2%',
    trendDir: 'up',
    iconBg:   'bg-secondary-100',
    iconColor:'text-secondary-600',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
  },
  {
    label:    'Auctions Won',
    value:    '37',
    trend:    '+8.7%',
    trendDir: 'up',
    iconBg:   'bg-green-100',
    iconColor:'text-success',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
  },
  {
    label:    'Total Spent',
    value:    '$12,480',
    trend:    '-3.1%',
    trendDir: 'down',
    iconBg:   'bg-accent-100',
    iconColor:'text-accent-600',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
  },
  {
    label:    'Watchlist Items',
    value:    '19',
    trend:    '+5',
    trendDir: 'up',
    period:   'added this week',
    iconBg:   'bg-red-50',
    iconColor:'text-danger',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
  },
];

const RECENT_AUCTIONS = [
  { id: 1, item: 'Vintage Leica M6 Camera',   category: 'Photography', yourBid: '$1,240', status: 'winning',  endsIn: '2h 14m',  image: 'from-blue-500 to-cyan-400'    },
  { id: 2, item: 'Air Jordan 1 Retro OG',      category: 'Fashion',     yourBid: '$3,650', status: 'outbid',   endsIn: '0h 38m',  image: 'from-orange-400 to-yellow-300' },
  { id: 3, item: 'Rolex Submariner 2023',       category: 'Luxury',      yourBid: '$12,000',status: 'winning',  endsIn: '4h 52m',  image: 'from-primary-700 to-secondary-600' },
  { id: 4, item: 'Gibson Les Paul Standard',   category: 'Music',       yourBid: '$2,000', status: 'won',      endsIn: 'Ended',   image: 'from-rose-500 to-fuchsia-400'  },
  { id: 5, item: 'Apple Mac Pro M2 Ultra',      category: 'Technology',  yourBid: '$6,500', status: 'outbid',   endsIn: '8h 20m',  image: 'from-slate-600 to-gray-500'    },
];

const RECENT_ACTIVITY = [
  { id: 1, text: 'You placed a bid of $1,240 on Vintage Leica M6 Camera',  time: '2 mins ago',   color: 'bg-secondary-600' },
  { id: 2, text: 'You were outbid on Air Jordan 1 Retro OG',               time: '18 mins ago',  color: 'bg-danger'        },
  { id: 3, text: 'You won the auction for Gibson Les Paul Standard',        time: '1 hour ago',   color: 'bg-success'       },
  { id: 4, text: 'Rolex Submariner added to your watchlist',                time: '3 hours ago',  color: 'bg-accent-500'    },
  { id: 5, text: 'Your account was verified successfully',                  time: 'Yesterday',    color: 'bg-primary-600'   },
];

const QUICK_ACTIONS = [
  {
    label: 'Browse Auctions',
    to: '/auctions',
    gradient: 'from-secondary-600 to-blue-400',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    ),
  },
  {
    label: 'My Active Bids',
    to: '/bids',
    gradient: 'from-accent-600 to-yellow-400',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
  },
  {
    label: 'View Watchlist',
    to: '/watchlist',
    gradient: 'from-rose-500 to-fuchsia-400',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
  },
  {
    label: 'Edit Profile',
    to: '/profile',
    gradient: 'from-primary-700 to-primary-600',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
];

// ─── Status badge ─────────────────────────────────────────────────────────────

function StatusBadge({ status }) {
  const map = {
    winning: { label: 'Winning',  cls: 'bg-green-100 text-success'        },
    outbid:  { label: 'Outbid',   cls: 'bg-red-100 text-danger'           },
    won:     { label: 'Won',      cls: 'bg-secondary-100 text-secondary-600' },
    ended:   { label: 'Ended',    cls: 'bg-gray-100 text-gray-500'        },
  };
  const { label, cls } = map[status] ?? map.ended;
  return (
    <span className={['inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold', cls].join(' ')}>
      {label}
    </span>
  );
}

// ─── Dashboard ────────────────────────────────────────────────────────────────

function Dashboard() {
  return (
    <div className="flex flex-col gap-8">

      {/* ── Page header ── */}
      <PageHeader
        title="Dashboard"
        subtitle="Welcome back, Ayesha. Here's what's happening with your auctions."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Dashboard' }]}
        actions={
          <a
            href="/auctions"
            className="inline-flex items-center gap-2 rounded-xl bg-secondary-600 px-4 py-2 text-sm font-semibold text-white shadow-card transition-all duration-150 hover:bg-secondary-500 no-underline"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            Browse Auctions
          </a>
        }
      />

      {/* ── Welcome banner ── */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary-900 via-primary-700 to-secondary-600 p-6 lg:p-8">
        {/* Glow */}
        <div aria-hidden="true" className="pointer-events-none absolute -top-16 -right-16 h-64 w-64 rounded-full bg-secondary-600/20 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-12 -left-12 h-48 w-48 rounded-full bg-accent-600/15 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="mb-1 text-sm font-medium text-blue-200">Monday, 6 July 2026</p>
            <h2 className="font-display text-2xl font-bold text-white lg:text-3xl">
              Good morning, Ayesha 👋
            </h2>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-blue-200">
              You have <span className="font-semibold text-white">3 active bids</span> and{' '}
              <span className="font-semibold text-white">2 auctions ending</span> in the next hour. Stay on top of them!
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-3">
            <a
              href="/bids"
              className="rounded-xl border border-white/30 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-150 hover:bg-white/20 no-underline"
            >
              View My Bids
            </a>
            <a
              href="/auctions"
              className="rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-primary-900 transition-all duration-150 hover:bg-gray-100 no-underline"
            >
              Browse Now
            </a>
          </div>
        </div>
      </div>

      {/* ── Stat cards ── */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {STATS.map((stat) => (
          <DashboardCard key={stat.label} {...stat} />
        ))}
      </div>

      {/* ── Middle row: table + right column ── */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_320px]">

        {/* ── Recent Auctions table ── */}
        <div className="rounded-2xl border border-gray-200 bg-white shadow-card">
          {/* Table header */}
          <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
            <div>
              <h3 className="text-base font-bold text-primary-900">Recent Auctions</h3>
              <p className="text-xs text-gray-400">Your latest bidding activity</p>
            </div>
            <a
              href="/bids"
              className="text-sm font-medium text-secondary-600 transition-colors duration-150 hover:text-secondary-500 no-underline"
            >
              View all →
            </a>
          </div>

          {/* Scrollable table */}
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse">
              <thead>
                <tr className="bg-gray-50">
                  {['Item', 'Category', 'Your Bid', 'Status', 'Ends In'].map((h) => (
                    <th
                      key={h}
                      scope="col"
                      className="border-b border-gray-100 px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-400"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {RECENT_AUCTIONS.map((row, i) => (
                  <tr
                    key={row.id}
                    className={[
                      'transition-colors duration-150 hover:bg-gray-50',
                      i !== RECENT_AUCTIONS.length - 1 ? 'border-b border-gray-100' : '',
                    ].join(' ')}
                  >
                    {/* Item */}
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className={`h-9 w-9 shrink-0 rounded-lg bg-gradient-to-br ${row.image}`} />
                        <span className="max-w-[160px] truncate text-sm font-semibold text-primary-900">
                          {row.item}
                        </span>
                      </div>
                    </td>
                    {/* Category */}
                    <td className="px-5 py-3.5">
                      <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600">
                        {row.category}
                      </span>
                    </td>
                    {/* Bid */}
                    <td className="px-5 py-3.5 text-sm font-bold text-primary-900">
                      {row.yourBid}
                    </td>
                    {/* Status */}
                    <td className="px-5 py-3.5">
                      <StatusBadge status={row.status} />
                    </td>
                    {/* Timer */}
                    <td className="px-5 py-3.5 text-sm text-gray-500">{row.endsIn}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ── Right column ── */}
        <div className="flex flex-col gap-6">

          {/* Recent Activity */}
          <div className="rounded-2xl border border-gray-200 bg-white shadow-card">
            <div className="border-b border-gray-100 px-5 py-4">
              <h3 className="text-base font-bold text-primary-900">Recent Activity</h3>
              <p className="text-xs text-gray-400">Your latest actions</p>
            </div>
            <ul className="divide-y divide-gray-100">
              {RECENT_ACTIVITY.map((item) => (
                <li key={item.id} className="flex items-start gap-3 px-5 py-3.5">
                  <span className={['mt-1 h-2 w-2 shrink-0 rounded-full', item.color].join(' ')} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm leading-snug text-gray-700">{item.text}</p>
                    <p className="mt-0.5 text-xs text-gray-400">{item.time}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Actions */}
          <div className="rounded-2xl border border-gray-200 bg-white shadow-card">
            <div className="border-b border-gray-100 px-5 py-4">
              <h3 className="text-base font-bold text-primary-900">Quick Actions</h3>
              <p className="text-xs text-gray-400">Jump to a section</p>
            </div>
            <div className="grid grid-cols-2 gap-3 p-4">
              {QUICK_ACTIONS.map(({ label, to, gradient, icon }) => (
                <a
                  key={to}
                  href={to}
                  className={[
                    'flex flex-col items-center justify-center gap-2',
                    'rounded-xl bg-gradient-to-br p-4 text-white',
                    'transition-all duration-150 hover:-translate-y-0.5 hover:shadow-dropdown',
                    gradient,
                    'no-underline',
                  ].join(' ')}
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/20">
                    {icon}
                  </span>
                  <span className="text-center text-xs font-semibold leading-tight">{label}</span>
                </a>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Dashboard;
