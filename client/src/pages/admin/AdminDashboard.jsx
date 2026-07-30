import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../../components/layout/PageHeader';
import Spinner from '../../components/ui/Spinner';
import { adminApi } from '../../api/admin.api';

function StatCard({ title, value, subtitle, icon, color = 'blue' }) {
  const colorStyles = {
    blue: 'bg-blue-50 text-blue-600 border-blue-200',
    green: 'bg-emerald-50 text-emerald-600 border-emerald-200',
    purple: 'bg-purple-50 text-purple-600 border-purple-200',
    amber: 'bg-amber-50 text-amber-600 border-amber-200',
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-card flex items-center justify-between">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">{title}</p>
        <p className="mt-1 text-2xl font-bold text-primary-900">{value}</p>
        {subtitle && <p className="mt-1 text-xs text-gray-500">{subtitle}</p>}
      </div>
      <div className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${colorStyles[color]}`}>
        {icon}
      </div>
    </div>
  );
}

function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [statsRes, analyticsRes] = await Promise.all([
          adminApi.getDashboardStats(),
          adminApi.getAnalytics().catch(() => ({ data: { analytics: null } })),
        ]);
        setStats(statsRes.data?.stats || statsRes.stats || statsRes);
        setAnalytics(analyticsRes.data?.analytics || analyticsRes.analytics || null);
      } catch (err) {
        setError(err.message || 'Failed to load admin dashboard data');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Admin Portal"
        subtitle="Platform Overview and Management Console"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Admin Dashboard' },
        ]}
      />

      {error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      {/* Overview Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Users"
          value={stats?.totalUsers ?? 0}
          subtitle="Registered buyers and sellers"
          color="blue"
          icon={
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          }
        />

        <StatCard
          title="Active Auctions"
          value={stats?.activeAuctions ?? 0}
          subtitle="Currently live & bidding"
          color="amber"
          icon={
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
          }
        />

        <StatCard
          title="Total Orders"
          value={stats?.totalOrders ?? 0}
          subtitle="Completed transactions"
          color="purple"
          icon={
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
          }
        />

        <StatCard
          title="Platform Revenue"
          value={`$${(stats?.totalRevenue ?? 0).toLocaleString()}`}
          subtitle="Paid transaction volume"
          color="green"
          icon={
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="1" x2="12" y2="23" />
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
          }
        />
      </div>

      {/* Quick Access Modules */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {[
          {
            title: 'User Management',
            description: 'View users, suspend/activate accounts',
            link: '/admin/users',
            bg: 'from-blue-600 to-indigo-700',
          },
          {
            title: 'Orders Overview',
            description: 'Inspect all platform sales and payment statuses',
            link: '/admin/orders',
            bg: 'from-purple-600 to-pink-600',
          },
          {
            title: 'Flagged Reports',
            description: 'Review reported auctions and item flags',
            link: '/admin/reports',
            bg: 'from-amber-500 to-orange-600',
          },
          {
            title: 'Dispute Center',
            description: 'Resolve buyer and seller transaction disputes',
            link: '/admin/disputes',
            bg: 'from-emerald-600 to-teal-700',
          },
        ].map((item) => (
          <Link
            key={item.link}
            to={item.link}
            className="group relative overflow-hidden rounded-2xl bg-white border border-gray-200 p-6 shadow-card hover:shadow-dropdown transition-all duration-200 no-underline"
          >
            <div className={`mb-3 inline-block rounded-xl bg-gradient-to-r ${item.bg} px-3 py-1 text-xs font-bold text-white`}>
              Admin Tool
            </div>
            <h3 className="text-base font-bold text-primary-900 group-hover:text-secondary-600 transition-colors">
              {item.title}
            </h3>
            <p className="mt-1 text-xs text-gray-500">{item.description}</p>
            <div className="mt-4 flex items-center text-xs font-semibold text-secondary-600">
              Open Module &rarr;
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default AdminDashboard;
