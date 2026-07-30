import { useState, useEffect, useMemo } from 'react';
import PageHeader              from '../../components/layout/PageHeader';
import SellerAuctionSummary    from '../../components/seller/SellerAuctionSummary';
import SellerAuctionFilters    from '../../components/seller/SellerAuctionFilters';
import SellerAuctionTable      from '../../components/seller/SellerAuctionTable';
import EmptyAuctions           from '../../components/seller/EmptyAuctions';
import Spinner                 from '../../components/ui/Spinner';
import { auctionsApi }          from '../../api/auctions.api';
import { Link }                from 'react-router-dom';

const DEFAULT_FILTERS = {
  search:   '',
  category: 'All',
  status:   'all',
  sort:     'newest',
};

const STATUS_URGENCY = { ending_soon: 0, live: 1, upcoming: 2, draft: 3, sold: 4 };

function applySort(list, sort) {
  const arr = [...list];
  switch (sort) {
    case 'oldest':
      return arr.sort((a, b) => (a.id > b.id ? 1 : -1));
    case 'highest_bid':
      return arr.sort((a, b) => b.currentBid - a.currentBid);
    case 'ending_soon':
      return arr.sort((a, b) => (STATUS_URGENCY[a.status] ?? 9) - (STATUS_URGENCY[b.status] ?? 9));
    case 'most_bids':
      return arr.sort((a, b) => b.bids - a.bids);
    case 'newest':
    default:
      return arr.sort((a, b) => (b.id > a.id ? 1 : -1));
  }
}

function MyAuctions() {
  const [auctions, setAuctions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  const fetchSellerAuctions = async () => {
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
          reservePrice: a.reservePrice || 0,
          bids: a.totalBids || 0,
          highestBidder: a.highestBidder?.name || 'None',
          status: isEnded ? 'sold' : (a.status || 'live'),
          timeLeft: isEnded ? 'Ended' : (a.endTime ? new Date(a.endTime).toLocaleDateString() : 'Active'),
          views: a.views || 0,
          watchers: a.watchersCount || 0,
          createdAt: a.createdAt ? new Date(a.createdAt).toLocaleDateString() : 'Recently',
        };
      });

      setAuctions(formatted);
    } catch (err) {
      setError(err.message || 'Failed to fetch your auctions');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSellerAuctions();
  }, []);

  const handleChange = (key, value) => setFilters((prev) => ({ ...prev, [key]: value }));
  const handleClear  = () => setFilters(DEFAULT_FILTERS);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to cancel / delete this auction listing?')) return;
    try {
      await auctionsApi.deleteAuction(id);
      setAuctions((prev) => prev.filter((a) => a.id !== id));
    } catch (err) {
      alert(err.message || 'Failed to delete auction');
    }
  };

  const hasActive =
    filters.search   !== DEFAULT_FILTERS.search   ||
    filters.category !== DEFAULT_FILTERS.category ||
    filters.status   !== DEFAULT_FILTERS.status   ||
    filters.sort     !== DEFAULT_FILTERS.sort;

  const filtered = useMemo(() => {
    let list = [...auctions];

    if (filters.search.trim()) {
      const q = filters.search.toLowerCase();
      list = list.filter(
        (a) =>
          a.title.toLowerCase().includes(q)    ||
          a.category.toLowerCase().includes(q) ||
          (a.highestBidder ?? '').toLowerCase().includes(q)
      );
    }

    if (filters.category !== 'All') {
      list = list.filter((a) => a.category === filters.category);
    }

    if (filters.status !== 'all') {
      list = list.filter((a) => a.status === filters.status);
    }

    return applySort(list, filters.sort);
  }, [auctions, filters]);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="My Auctions"
        subtitle="Manage all your auctions from one place."
        breadcrumbs={[
          { label: 'Home',             href: '/'                 },
          { label: 'Seller Dashboard', href: '/seller/dashboard' },
          { label: 'My Auctions'                                 },
        ]}
        actions={
          <div className="flex items-center gap-2">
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
          </div>
        }
      />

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
          <SellerAuctionSummary auctions={auctions} />

          <SellerAuctionFilters
            filters={filters}
            onChange={handleChange}
            onClear={handleClear}
            hasActive={hasActive}
          />

          {auctions.length > 0 && filtered.length > 0 && (
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">
                Showing <span className="font-semibold text-primary-900">{filtered.length}</span> of{' '}
                <span className="font-semibold text-primary-900">{auctions.length}</span> auctions
                {hasActive && (
                  <button
                    type="button"
                    onClick={handleClear}
                    className="ml-2 text-secondary-600 hover:text-secondary-500 focus-visible:outline-none"
                  >
                    (clear filters)
                  </button>
                )}
              </p>
            </div>
          )}

          {auctions.length === 0 ? (
            <EmptyAuctions allGone />
          ) : filtered.length === 0 ? (
            <EmptyAuctions onReset={handleClear} />
          ) : (
            <SellerAuctionTable auctions={filtered} onDelete={handleDelete} />
          )}
        </>
      )}
    </div>
  );
}

export default MyAuctions;
