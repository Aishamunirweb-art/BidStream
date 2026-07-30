import { useState, useEffect, useMemo } from 'react';
import PageHeader      from '../../components/layout/PageHeader';
import BidSummaryCards from '../../components/bids/BidSummaryCards';
import BidFilters      from '../../components/bids/BidFilters';
import BidTable        from '../../components/bids/BidTable';
import EmptyBids       from '../../components/bids/EmptyBids';
import Spinner         from '../../components/ui/Spinner';
import { bidsApi }     from '../../api/bids.api';
import { Link }        from 'react-router-dom';

const DEFAULT_FILTERS = {
  search: '',
  status: 'all',
  sort:   'newest',
};

const STATUS_URGENCY = { ending_soon: 0, outbid: 1, winning: 2, won: 3, lost: 4 };

function applySort(list, sort) {
  const arr = [...list];
  switch (sort) {
    case 'oldest':
      return arr.sort((a, b) => (a.id > b.id ? 1 : -1));
    case 'highest_bid':
      return arr.sort((a, b) => b.yourBid - a.yourBid);
    case 'lowest_bid':
      return arr.sort((a, b) => a.yourBid - b.yourBid);
    case 'ending_soon':
      return arr.sort((a, b) => (STATUS_URGENCY[a.status] ?? 9) - (STATUS_URGENCY[b.status] ?? 9));
    case 'newest':
    default:
      return arr.sort((a, b) => (b.id > a.id ? 1 : -1));
  }
}

function MyBids() {
  const [bids, setBids] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  const fetchBids = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await bidsApi.getMyBids();
      const raw = res.data?.bids || res.bids || [];

      const formatted = raw.map((b) => {
        const auc = b.auction || {};
        const isEnded = auc.status === 'ended';
        const status = isEnded
          ? (b.isHighest ? 'won' : 'lost')
          : (b.isHighest ? 'winning' : 'outbid');

        return {
          id: b._id,
          auctionId: auc._id,
          auctionTitle: auc.title || 'Auction Item',
          category: auc.category?.name || 'General',
          seller: auc.seller?.name || 'Seller',
          sellerAvatar: (auc.seller?.name || 'S').substring(0, 2).toUpperCase(),
          currentBid: auc.currentPrice || auc.startingPrice || 0,
          yourBid: b.amount || 0,
          status,
          timeLeft: isEnded ? 'Ended' : (auc.endTime ? new Date(auc.endTime).toLocaleDateString() : 'Active'),
          gradient: 'from-secondary-600 to-primary-700',
        };
      });

      setBids(formatted);
    } catch (err) {
      setError(err.message || 'Failed to fetch your bids');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBids();
  }, []);

  const handleChange = (key, value) => setFilters((prev) => ({ ...prev, [key]: value }));
  const handleClear  = () => setFilters(DEFAULT_FILTERS);

  const hasActive =
    filters.search !== DEFAULT_FILTERS.search ||
    filters.status !== DEFAULT_FILTERS.status ||
    filters.sort   !== DEFAULT_FILTERS.sort;

  const filtered = useMemo(() => {
    let list = [...bids];

    if (filters.search.trim()) {
      const q = filters.search.toLowerCase();
      list = list.filter((b) =>
        b.auctionTitle.toLowerCase().includes(q) ||
        b.seller.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q)
      );
    }

    if (filters.status !== 'all') {
      list = list.filter((b) => b.status === filters.status);
    }

    return applySort(list, filters.sort);
  }, [bids, filters]);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="My Bids"
        subtitle="Track all of your active, won and lost bids."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Dashboard', href: '/dashboard' }, { label: 'My Bids' }]}
        actions={
          <Link
            to="/auctions"
            className="inline-flex items-center gap-2 rounded-xl bg-secondary-600 px-4 py-2 text-sm font-semibold text-white shadow-card transition-all duration-150 hover:bg-secondary-500 no-underline"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
            Place New Bid
          </Link>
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
          <BidSummaryCards bids={bids} />

          <BidFilters
            filters={filters}
            onChange={handleChange}
            onClear={handleClear}
            hasActive={hasActive}
          />

          {filtered.length > 0 && (
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">
                Showing <span className="font-semibold text-primary-900">{filtered.length}</span> of{' '}
                <span className="font-semibold text-primary-900">{bids.length}</span> bids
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

          {filtered.length === 0 ? (
            <EmptyBids onReset={handleClear} />
          ) : (
            <BidTable bids={filtered} />
          )}
        </>
      )}
    </div>
  );
}

export default MyBids;
