import { useState, useEffect } from 'react';
import { adminApi } from '../../api/admin.api';
import Spinner from '../../components/ui/Spinner';

function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadData = async () => {
    try {
      setLoading(true);
      setError('');
      const [statsRes, analyticsRes] = await Promise.all([
        adminApi.getDashboardStats(),
        adminApi.getAnalytics(),
      ]);
      setStats(statsRes);
      setAnalytics(analyticsRes);
    } catch (err) {
      console.error('Failed to load admin dashboard data:', err);
      setError('Failed to fetch dashboard metrics');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Platform Dashboard</h1>
          <p className="text-sm text-gray-400">
            Real-time aggregate telemetry and platform overview.
          </p>
        </div>
        <button
          onClick={loadData}
          className="self-start rounded-xl border border-gray-700 bg-gray-800 px-4 py-2 text-xs font-semibold text-gray-300 hover:bg-gray-700 hover:text-white transition-colors"
        >
          Refresh Data
        </button>
      </div>

      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
          {error}
        </div>
      )}

      {/* KPI Stat Cards */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-gray-800 bg-gray-900 p-5 shadow-card">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs font-bold uppercase tracking-wider">Total Users</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
              </svg>
            </span>
          </div>
          <div className="mt-4 text-3xl font-extrabold text-white">
            {stats?.totalUsers ?? 0}
          </div>
          <p className="mt-1 text-xs text-gray-500">Registered buyers and sellers</p>
        </div>

        <div className="rounded-2xl border border-gray-800 bg-gray-900 p-5 shadow-card">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs font-bold uppercase tracking-wider">Active Auctions</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            </span>
          </div>
          <div className="mt-4 text-3xl font-extrabold text-white">
            {stats?.activeAuctions ?? 0}
          </div>
          <p className="mt-1 text-xs text-gray-500">Live &amp; ending soon listings</p>
        </div>

        <div className="rounded-2xl border border-gray-800 bg-gray-900 p-5 shadow-card">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs font-bold uppercase tracking-wider">Total Volume</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10 text-amber-400">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="1" x2="12" y2="23" />
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
            </span>
          </div>
          <div className="mt-4 text-3xl font-extrabold text-white">
            ${(stats?.totalRevenue ?? 0).toLocaleString()}
          </div>
          <p className="mt-1 text-xs text-gray-500">Gross processed volume</p>
        </div>

        <div className="rounded-2xl border border-gray-800 bg-gray-900 p-5 shadow-card">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs font-bold uppercase tracking-wider">Open Reports</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-500/10 text-rose-400">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                <line x1="12" y1="9" x2="12" y2="13" />
              </svg>
            </span>
          </div>
          <div className="mt-4 text-3xl font-extrabold text-white">
            {stats?.openReports ?? 0}
          </div>
          <p className="mt-1 text-xs text-gray-500">Pending moderation review</p>
        </div>
      </div>

      {/* Analytics Breakdown */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-gray-800 bg-gray-900 p-6 shadow-card">
          <h3 className="text-base font-bold text-white mb-4">Auctions by Category</h3>
          <div className="flex flex-col gap-3">
            {analytics?.auctionsByCategory?.length > 0 ? (
              analytics.auctionsByCategory.map((cat, idx) => (
                <div key={idx} className="flex items-center justify-between rounded-xl bg-gray-950 p-3 border border-gray-800">
                  <span className="text-sm font-medium text-gray-300">{cat._id || 'Uncategorized'}</span>
                  <span className="rounded-lg bg-secondary-600/20 px-2.5 py-1 text-xs font-bold text-secondary-400">
                    {cat.count} auctions
                  </span>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-500">No category breakdown data available yet.</p>
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-gray-800 bg-gray-900 p-6 shadow-card">
          <h3 className="text-base font-bold text-white mb-4">Quick Management Shortcuts</h3>
          <div className="grid grid-cols-2 gap-3">
            <a
              href="/admin/users"
              className="flex flex-col items-center justify-center rounded-xl border border-gray-800 bg-gray-950 p-4 text-center hover:border-gray-700 hover:bg-gray-800/80 transition-all no-underline"
            >
              <span className="text-sm font-bold text-white">Users</span>
              <span className="text-xs text-gray-400 mt-1">Suspend or delete</span>
            </a>
            <a
              href="/admin/categories"
              className="flex flex-col items-center justify-center rounded-xl border border-gray-800 bg-gray-950 p-4 text-center hover:border-gray-700 hover:bg-gray-800/80 transition-all no-underline"
            >
              <span className="text-sm font-bold text-white">Categories</span>
              <span className="text-xs text-gray-400 mt-1">Add / Edit taxonomy</span>
            </a>
            <a
              href="/admin/auctions"
              className="flex flex-col items-center justify-center rounded-xl border border-gray-800 bg-gray-950 p-4 text-center hover:border-gray-700 hover:bg-gray-800/80 transition-all no-underline"
            >
              <span className="text-sm font-bold text-white">Auctions</span>
              <span className="text-xs text-gray-400 mt-1">Take down policy breaches</span>
            </a>
            <a
              href="/admin/reports"
              className="flex flex-col items-center justify-center rounded-xl border border-gray-800 bg-gray-950 p-4 text-center hover:border-gray-700 hover:bg-gray-800/80 transition-all no-underline"
            >
              <span className="text-sm font-bold text-white">Reports</span>
              <span className="text-xs text-gray-400 mt-1">Resolve disputes</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
