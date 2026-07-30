import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PageHeader   from '../../components/layout/PageHeader';
import DashboardCard from '../../components/layout/DashboardCard';
import Spinner from '../../components/ui/Spinner';
import { useAuth } from '../../context/AuthContext';
import { bidsApi } from '../../api/bids.api';
import { watchlistApi } from '../../api/watchlist.api';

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

function Dashboard() {
  const { user } = useAuth();
  const [bids, setBids] = useState([]);
  const [watchlist, setWatchlist] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [bidsRes, watchRes] = await Promise.all([
          bidsApi.getMyBids().catch(() => ({ data: { bids: [] } })),
          watchlistApi.getWatchlist().catch(() => ({ data: { watchlist: [] } })),
        ]);

        setBids(bidsRes.data?.bids || bidsRes.bids || []);
        setWatchlist(watchRes.data?.watchlist || watchRes.watchlist || []);
      } catch (err) {
        console.error('Error loading dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const totalBidsCount = bids.length;
  const auctionsWonCount = bids.filter((b) => b.auction?.status === 'ended' && b.isHighest).length;
  const totalSpent = bids
    .filter((b) => b.auction?.status === 'ended' && b.isHighest)
    .reduce((sum, b) => sum + (b.amount || 0), 0);
  const watchlistCount = watchlist.length;

  const STATS = [
    {
      label: 'Total Bids Placed',
      value: totalBidsCount.toString(),
      trend: '+ live',
      trendDir: 'up',
      iconBg: 'bg-secondary-100',
      iconColor: 'text-secondary-600',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      ),
    },
    {
      label: 'Auctions Won',
      value: auctionsWonCount.toString(),
      trend: '+ won',
      trendDir: 'up',
      iconBg: 'bg-green-100',
      iconColor: 'text-success',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
      ),
    },
    {
      label: 'Total Spent',
      value: `$${totalSpent.toLocaleString()}`,
      trend: 'lifetime',
      trendDir: 'up',
      iconBg: 'bg-accent-100',
      iconColor: 'text-accent-600',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="1" x2="12" y2="23" />
          <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
        </svg>
      ),
    },
    {
      label: 'Watchlist Items',
      value: watchlistCount.toString(),
      trend: 'saved',
      trendDir: 'up',
      iconBg: 'bg-red-50',
      iconColor: 'text-danger',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      ),
    },
  ];

  const QUICK_ACTIONS = [
    {
      label: 'Browse Auctions',
      to: '/auctions',
      gradient: 'from-secondary-600 to-blue-400',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      ),
    },
    {
      label: 'My Active Bids',
      to: '/bids',
      gradient: 'from-accent-600 to-yellow-400',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      ),
    },
    {
      label: 'View Watchlist',
      to: '/watchlist',
      gradient: 'from-rose-500 to-fuchsia-400',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      ),
    },
    {
      label: 'Edit Profile',
      to: '/profile',
      gradient: 'from-primary-700 to-primary-600',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
        </svg>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Dashboard"
        subtitle={`Welcome back, ${user?.name || 'User'}. Here is your auction activity.`}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Dashboard' }]}
        actions={
          <Link
            to="/auctions"
            className="inline-flex items-center gap-2 rounded-xl bg-secondary-600 px-4 py-2 text-sm font-semibold text-white shadow-card transition-all duration-150 hover:bg-secondary-500 no-underline"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            Browse Auctions
          </Link>
        }
      />

      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary-900 via-primary-700 to-secondary-600 p-6 lg:p-8">
        <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="mb-1 text-sm font-medium text-blue-200">
              {new Date().toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
            <h2 className="font-display text-2xl font-bold text-white lg:text-3xl">
              Hello, {user?.name || 'User'} 👋
            </h2>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-blue-200">
              You have <span className="font-semibold text-white">{bids.filter((b) => b.auction?.status === 'live').length} active bids</span> and{' '}
              <span className="font-semibold text-white">{watchlist.length} saved auctions</span>.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              to="/bids"
              className="rounded-xl border border-white/30 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-150 hover:bg-white/20 no-underline"
            >
              View My Bids
            </Link>
            <Link
              to="/auctions"
              className="rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-primary-900 transition-all duration-150 hover:bg-gray-100 no-underline"
            >
              Browse Now
            </Link>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex min-h-[200px] items-center justify-center">
          <Spinner size="lg" />
        </div>
      ) : (
        <>
          {/* Stat cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {STATS.map((stat) => (
              <DashboardCard key={stat.label} {...stat} />
            ))}
          </div>

          {/* Middle row: table + right column */}
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_320px]">
            {/* Recent Auctions table */}
            <div className="rounded-2xl border border-gray-200 bg-white shadow-card">
              <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
                <div>
                  <h3 className="text-base font-bold text-primary-900">Recent Bids</h3>
                  <p className="text-xs text-gray-400">Your latest bidding activity</p>
                </div>
                <Link
                  to="/bids"
                  className="text-sm font-medium text-secondary-600 transition-colors duration-150 hover:text-secondary-500 no-underline"
                >
                  View all &rarr;
                </Link>
              </div>

              <div className="overflow-x-auto">
                <table className="min-w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-50 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">
                      <th className="px-5 py-3">Item</th>
                      <th className="px-5 py-3">Category</th>
                      <th className="px-5 py-3">Your Bid</th>
                      <th className="px-5 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {bids.slice(0, 5).map((b) => {
                      const auc = b.auction || {};
                      const status = auc.status === 'ended'
                        ? (b.isHighest ? 'won' : 'ended')
                        : (b.isHighest ? 'winning' : 'outbid');
                      return (
                        <tr key={b._id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-5 py-3.5">
                            <Link to={`/auctions/${auc._id}`} className="font-semibold text-primary-900 hover:text-secondary-600 no-underline truncate max-w-[200px] block">
                              {auc.title || 'Auction Item'}
                            </Link>
                          </td>
                          <td className="px-5 py-3.5 text-xs text-gray-600">
                            {auc.category?.name || 'General'}
                          </td>
                          <td className="px-5 py-3.5 font-bold text-primary-900">
                            ${b.amount?.toLocaleString()}
                          </td>
                          <td className="px-5 py-3.5">
                            <StatusBadge status={status} />
                          </td>
                        </tr>
                      );
                    })}
                    {bids.length === 0 && (
                      <tr>
                        <td colSpan={4} className="py-8 text-center text-xs text-gray-400">
                          No bids placed yet. <Link to="/auctions" className="text-secondary-600 underline">Start bidding now!</Link>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Right column */}
            <div className="flex flex-col gap-6">
              {/* Quick Actions */}
              <div className="rounded-2xl border border-gray-200 bg-white shadow-card">
                <div className="border-b border-gray-100 px-5 py-4">
                  <h3 className="text-base font-bold text-primary-900">Quick Actions</h3>
                  <p className="text-xs text-gray-400">Jump to a section</p>
                </div>
                <div className="grid grid-cols-2 gap-3 p-4">
                  {QUICK_ACTIONS.map(({ label, to, gradient, icon }) => (
                    <Link
                      key={to}
                      to={to}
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
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Dashboard;
