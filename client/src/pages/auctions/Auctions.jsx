import { useState, useEffect, useMemo } from 'react';
import PageHeader    from '../../components/layout/PageHeader';
import AuctionFilters from '../../components/auctions/AuctionFilters';
import AuctionCard   from '../../components/auctions/AuctionCard';
import EmptyState    from '../../components/auctions/EmptyState';
import AUCTIONS_FALLBACK from '../../components/auctions/AUCTIONS_DATA';
import { auctionsApi } from '../../api/auctions.api';
import { useSocket } from '../../context/SocketContext';

const DEFAULT_FILTERS = {
  search:   '',
  category: 'All',
  status:   'all',
  sort:     'newest',
};

const STATUS_URGENCY = { ending_soon: 0, live: 1, upcoming: 2, sold: 3 };

function applySort(list, sort) {
  const arr = [...list];
  switch (sort) {
    case 'ending_soon':
      return arr.sort((a, b) => (STATUS_URGENCY[a.status] ?? 9) - (STATUS_URGENCY[b.status] ?? 9));
    case 'highest_bid':
      return arr.sort((a, b) => (b.currentBid || 0) - (a.currentBid || 0));
    case 'lowest_bid':
      return arr.sort((a, b) => (a.currentBid || 0) - (b.currentBid || 0));
    case 'most_popular':
      return arr.sort((a, b) => (b.bidCount || b.bids || 0) - (a.bidCount || a.bids || 0));
    case 'newest':
    default:
      return arr.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
  }
}

function SummaryBar({ total, live, endingSoon }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {[
        { value: total,      label: 'Total',       dot: 'bg-gray-400'  },
        { value: live,       label: 'Live Now',     dot: 'bg-success'   },
        { value: endingSoon, label: 'Ending Soon',  dot: 'bg-danger'    },
      ].map(({ value, label, dot }) => (
        <span
          key={label}
          className="flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3 py-1 text-xs font-medium text-gray-600 shadow-card"
        >
          <span className={['h-1.5 w-1.5 rounded-full', dot].join(' ')} />
          <span className="font-bold text-primary-900">{value}</span>
          {label}
        </span>
      ))}
    </div>
  );
}

function Auctions() {
  const { socket } = useSocket();
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [auctions, setAuctions] = useState(AUCTIONS_FALLBACK);
  const [loading, setLoading] = useState(true);

  const fetchAuctions = async () => {
    try {
      const res = await auctionsApi.getAuctions();
      if (res.auctions && res.auctions.length > 0) {
        setAuctions(res.auctions);
      }
    } catch (err) {
      console.error('Failed to fetch auctions from server, using fallback', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAuctions();
  }, []);

  // Listen to socket for new bids in real-time
  useEffect(() => {
    if (!socket) return;
    const handleNewBid = (bidData) => {
      setAuctions((prev) =>
        prev.map((auc) => {
          if (auc._id === bidData.auctionId || auc.id === bidData.auctionId) {
            return {
              ...auc,
              currentBid: bidData.currentBid,
              bidCount: bidData.bidCount,
              bids: bidData.bidCount,
              endsAt: bidData.endsAt,
            };
          }
          return auc;
        })
      );
    };

    socket.on('bid:new', handleNewBid);
    return () => {
      socket.off('bid:new', handleNewBid);
    };
  }, [socket]);

  const handleChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleClear = () => setFilters(DEFAULT_FILTERS);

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
          (a.title && a.title.toLowerCase().includes(q)) ||
          (a.seller && (typeof a.seller === 'string' ? a.seller : a.seller.name)?.toLowerCase().includes(q)) ||
          (a.categoryName || a.category)?.toString().toLowerCase().includes(q)
      );
    }

    if (filters.category !== 'All') {
      list = list.filter((a) => (a.categoryName || a.category?.name || a.category) === filters.category);
    }

    if (filters.status !== 'all') {
      list = list.filter((a) => a.status === filters.status);
    }

    return applySort(list, filters.sort);
  }, [filters, auctions]);

  const liveCount      = auctions.filter((a) => a.status === 'live').length;
  const endingSoonCount = auctions.filter((a) => a.status === 'ending_soon').length;

  return (
    <div className="flex flex-col gap-6">

      <PageHeader
        title="Auctions"
        subtitle="Browse and bid on active auctions in real-time."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Auctions' }]}
        actions={
          <SummaryBar
            total={auctions.length}
            live={liveCount}
            endingSoon={endingSoonCount}
          />
        }
      />

      <AuctionFilters
        filters={filters}
        onChange={handleChange}
        onClear={handleClear}
        hasActive={hasActive}
      />

      {filtered.length > 0 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-500">
            Showing{' '}
            <span className="font-semibold text-primary-900">{filtered.length}</span>
            {' '}of{' '}
            <span className="font-semibold text-primary-900">{auctions.length}</span>
            {' '}auctions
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

          <div className="hidden items-center gap-2 sm:flex">
            {filters.category !== 'All' && (
              <span className="flex items-center gap-1 rounded-full border border-secondary-600/30 bg-secondary-100 px-2.5 py-1 text-xs font-medium text-secondary-600">
                {filters.category}
                <button
                  type="button"
                  onClick={() => handleChange('category', 'All')}
                  aria-label={`Remove ${filters.category} filter`}
                  className="ml-0.5 hover:text-secondary-700"
                >
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6"  y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </span>
            )}
            {filters.status !== 'all' && (
              <span className="flex items-center gap-1 rounded-full border border-primary-600/20 bg-primary-100 px-2.5 py-1 text-xs font-medium text-primary-700">
                {filters.status.replace('_', ' ')}
                <button
                  type="button"
                  onClick={() => handleChange('status', 'all')}
                  aria-label="Remove status filter"
                  className="ml-0.5 hover:text-primary-900"
                >
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6"  y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </span>
            )}
          </div>
        </div>
      )}

      {filtered.length === 0 ? (
        <EmptyState onReset={handleClear} />
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((auction) => (
            <AuctionCard key={auction._id || auction.id} auction={auction} />
          ))}
        </div>
      )}

    </div>
  );
}

export default Auctions;
