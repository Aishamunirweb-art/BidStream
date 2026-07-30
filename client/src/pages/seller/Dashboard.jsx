import { useState, useEffect } from 'react';
import PageHeader          from '../../components/layout/PageHeader';
import SellerOverviewCards  from '../../components/seller/SellerOverviewCards';
import RecentOrdersTable    from '../../components/seller/RecentOrdersTable';
import RecentActivity       from '../../components/seller/RecentActivity';
import QuickActions         from '../../components/seller/QuickActions';
import Spinner              from '../../components/ui/Spinner';
import { useAuth }           from '../../context/AuthContext';
import { auctionsApi }       from '../../api/auctions.api';
import { Link }             from 'react-router-dom';

function SellerDashboard() {
  const { user } = useAuth();
  const [auctions, setAuctions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchSellerData() {
      try {
        setLoading(true);
        setError('');
        const res = await auctionsApi.getSellerAuctions();
        const raw = res.data?.auctions || res.auctions || [];

        const formatted = raw.map((a) => {
          const isEnded = a.status === 'ended';
          return {
            id: a._id,
            title: a.title || 'Auction Item',
            category: a.category?.name || 'General',
            startingPrice: a.startingPrice || 0,
            currentBid: a.currentPrice || a.startingPrice || 0,
            bids: a.totalBids || 0,
            highestBidder: a.highestBidder?.name || 'None',
            status: isEnded ? 'sold' : (a.status || 'live'),
            timeLeft: isEnded ? 'Ended' : (a.endTime ? new Date(a.endTime).toLocaleDateString() : 'Active'),
          };
        });

        setAuctions(formatted);
      } catch (err) {
        setError(err.message || 'Failed to fetch seller dashboard data');
      } finally {
        setLoading(false);
      }
    }

    fetchSellerData();
  }, []);

  const activeAuctions = auctions.filter((a) => a.status === 'live').length;
  const itemsSold = auctions.filter((a) => a.status === 'sold').length;
  const revenue = auctions.reduce((sum, a) => sum + (a.status === 'sold' ? a.currentBid : 0), 0);
  const activeBidders = auctions.reduce((sum, a) => sum + a.bids, 0);

  const stats = {
    activeAuctions,
    itemsSold,
    revenue,
    activeBidders,
  };

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Seller Dashboard"
        subtitle="Manage your auctions and monitor sales."
        breadcrumbs={[
          { label: 'Home',             href: '/'                 },
          { label: 'Seller Dashboard'                           },
        ]}
        actions={
          <Link
            to="/seller/auctions/new"
            className="inline-flex items-center gap-2 rounded-xl bg-secondary-600 px-4 py-2 text-sm font-semibold text-white shadow-card transition-all duration-150 hover:bg-secondary-500 no-underline"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5"  y1="12" x2="19" y2="12" />
            </svg>
            Create Auction
          </Link>
        }
      />

      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary-900 via-primary-700 to-secondary-600 p-6 lg:p-8">
        <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="mb-1 text-sm font-medium text-blue-200">
              {new Date().toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
            <h2 className="font-display text-2xl font-bold text-white lg:text-3xl">
              Welcome back, {user?.name || 'Seller'} 👋
            </h2>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-blue-200">
              You have <span className="font-semibold text-white">{activeAuctions} active auctions</span> and{' '}
              <span className="font-semibold text-white">${revenue.toLocaleString()} in sales</span>.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              to="/seller/auctions"
              className="rounded-xl border border-white/30 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-150 hover:bg-white/20 no-underline"
            >
              Manage Auctions
            </Link>
            <Link
              to="/seller/auctions/new"
              className="rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-primary-900 transition-all duration-150 hover:bg-gray-100 no-underline"
            >
              + Create Auction
            </Link>
          </div>
        </div>
      </div>

      {error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex min-h-[300px] items-center justify-center">
          <Spinner size="lg" />
        </div>
      ) : (
        <>
          <SellerOverviewCards stats={stats} />

          <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_320px]">
            <RecentOrdersTable auctions={auctions} />
            <div className="flex flex-col gap-6">
              <QuickActions />
              <RecentActivity />
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default SellerDashboard;
