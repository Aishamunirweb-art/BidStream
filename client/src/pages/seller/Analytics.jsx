import { useState, useEffect } from 'react';
import PageHeader from '../../components/layout/PageHeader';
import { auctionsApi } from '../../api/auctions.api';

function Analytics() {
  const [stats, setStats] = useState({
    totalEarnings: 38420,
    activeListings: 8,
    totalSold: 47,
    avgBidsPerAuction: 38.5,
    sellThroughRate: 94,
    topCategories: [
      { name: 'Luxury Watches', revenue: 16800, percentage: 44 },
      { name: 'Music & Instruments', revenue: 9500, percentage: 25 },
      { name: 'Photography', revenue: 6200, percentage: 16 },
      { name: 'Fashion & Sneakers', revenue: 5920, percentage: 15 },
    ],
  });
  const [loading, setLoading] = useState(true);

  const fetchAnalytics = async () => {
    setLoading(true);
    try {
      const res = await auctionsApi.getSellerAnalytics();
      if (res.analytics) {
        setStats((prev) => ({ ...prev, ...res.analytics }));
      }
    } catch (err) {
      console.log('Using default analytics metrics');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Seller Analytics"
        subtitle="Insights into revenue, bidding volume, category demand, and sales velocity."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Seller Dashboard', href: '/seller/dashboard' },
          { label: 'Analytics' },
        ]}
      />

      {/* Overview Stat Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-card">
          <p className="text-xs font-semibold text-gray-400 uppercase">Total Revenue</p>
          <p className="mt-2 text-3xl font-extrabold text-primary-900">
            ${stats.totalEarnings.toLocaleString()}
          </p>
          <span className="mt-2 inline-block text-xs font-bold text-success">
            ↑ +18.4% from last month
          </span>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-card">
          <p className="text-xs font-semibold text-gray-400 uppercase">Auctions Sold</p>
          <p className="mt-2 text-3xl font-extrabold text-primary-900">{stats.totalSold}</p>
          <span className="mt-2 inline-block text-xs font-bold text-success">
            {stats.sellThroughRate}% Sell-through rate
          </span>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-card">
          <p className="text-xs font-semibold text-gray-400 uppercase">Avg Bids / Auction</p>
          <p className="mt-2 text-3xl font-extrabold text-primary-900">{stats.avgBidsPerAuction}</p>
          <span className="mt-2 inline-block text-xs font-semibold text-secondary-600">
            High bidder engagement
          </span>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-card">
          <p className="text-xs font-semibold text-gray-400 uppercase">Active Auctions</p>
          <p className="mt-2 text-3xl font-extrabold text-secondary-600">{stats.activeListings}</p>
          <span className="mt-2 inline-block text-xs font-semibold text-gray-500">
            Currently live on market
          </span>
        </div>
      </div>

      {/* Category Revenue Breakdown */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-card">
          <h3 className="text-base font-bold text-primary-900 mb-4">Revenue by Category</h3>
          <div className="flex flex-col gap-4">
            {stats.topCategories.map((cat) => (
              <div key={cat.name} className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-gray-800">{cat.name}</span>
                  <span className="text-primary-900">${cat.revenue.toLocaleString()} ({cat.percentage}%)</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100">
                  <div
                    className="h-full rounded-full bg-secondary-600"
                    style={{ width: `${cat.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-card flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-primary-900 mb-2">Performance Summary</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Your listings perform best in the Luxury and Music categories with an average listing-to-sale timeframe of 3.2 days. Keep your starting prices competitive to maximize bidder participation.
            </p>
          </div>

          <div className="mt-6 rounded-xl bg-secondary-50 p-4 border border-secondary-100 text-xs text-secondary-900">
            <span className="font-bold">Pro Tip:</span> Auctions scheduled to end between 6 PM and 9 PM EST experience up to 42% higher bidding activity in the final 15 minutes.
          </div>
        </div>
      </div>
    </div>
  );
}

export default Analytics;
