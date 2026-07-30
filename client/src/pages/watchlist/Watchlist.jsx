import { useState, useEffect, useMemo } from 'react';
import PageHeader            from '../../components/layout/PageHeader';
import WatchlistSummaryCards from '../../components/watchlist/WatchlistSummaryCards';
import WatchlistFilters      from '../../components/watchlist/WatchlistFilters';
import WatchlistCard         from '../../components/watchlist/WatchlistCard';
import EmptyWatchlist        from '../../components/watchlist/EmptyWatchlist';
import Spinner               from '../../components/ui/Spinner';
import { watchlistApi }      from '../../api/watchlist.api';
import { Link }              from 'react-router-dom';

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
      return arr.sort((a, b) => b.currentBid - a.currentBid);
    case 'lowest_bid':
      return arr.sort((a, b) => a.currentBid - b.currentBid);
    case 'most_popular':
      return arr.sort((a, b) => b.bids - a.bids);
    case 'newest':
    default:
      return arr.sort((a, b) => (b.id > a.id ? 1 : -1));
  }
}

function Watchlist() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  const fetchWatchlist = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await watchlistApi.getWatchlist();
      const raw = res.data?.watchlist || res.watchlist || [];

      const formatted = raw.map((w) => {
        const auc = w.auction || w;
        const isEnded = auc.status === 'ended';
        return {
          id: auc._id,
          title: auc.title || 'Auction Item',
          category: auc.category?.name || 'General',
          seller: auc.seller?.name || 'Seller',
          sellerAvatar: (auc.seller?.name || 'S').substring(0, 2).toUpperCase(),
          currentBid: auc.currentPrice || auc.startingPrice || 0,
          startingPrice: auc.startingPrice || 0,
          bids: auc.totalBids || 0,
          status: isEnded ? 'sold' : (auc.status || 'live'),
          timeLeft: isEnded ? 'Ended' : (auc.endTime ? new Date(auc.endTime).toLocaleDateString() : 'Active'),
          gradient: 'from-secondary-600 to-primary-700',
          addedAt: w.createdAt ? new Date(w.createdAt).toLocaleDateString() : 'Recently',
        };
      });

      setItems(formatted);
    } catch (err) {
      setError(err.message || 'Failed to load watchlist');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWatchlist();
  }, []);

  const handleChange = (key, value) => setFilters((prev) => ({ ...prev, [key]: value }));
  const handleClear  = () => setFilters(DEFAULT_FILTERS);

  const handleRemove = async (auctionId) => {
    try {
      await watchlistApi.removeFromWatchlist(auctionId);
      setItems((prev) => prev.filter((i) => i.id !== auctionId));
    } catch (err) {
      alert(err.message || 'Failed to remove from watchlist');
    }
  };

  const hasActive =
    filters.search   !== DEFAULT_FILTERS.search   ||
    filters.category !== DEFAULT_FILTERS.category ||
    filters.status   !== DEFAULT_FILTERS.status   ||
    filters.sort     !== DEFAULT_FILTERS.sort;

  const filtered = useMemo(() => {
    let list = [...items];

    if (filters.search.trim()) {
      const q = filters.search.toLowerCase();
      list = list.filter(
        (i) =>
          i.title.toLowerCase().includes(q)    ||
          i.seller.toLowerCase().includes(q)   ||
          i.category.toLowerCase().includes(q)
      );
    }

    if (filters.category !== 'All') {
      list = list.filter((i) => i.category === filters.category);
    }

    if (filters.status !== 'all') {
      list = list.filter((i) => i.status === filters.status);
    }

    return applySort(list, filters.sort);
  }, [items, filters]);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Watchlist"
        subtitle="Keep track of auctions you're interested in."
        breadcrumbs={[
          { label: 'Home',      href: '/'          },
          { label: 'Dashboard', href: '/dashboard' },
          { label: 'Watchlist' },
        ]}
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
          <WatchlistSummaryCards items={items} />

          <WatchlistFilters
            filters={filters}
            onChange={handleChange}
            onClear={handleClear}
            hasActive={hasActive}
          />

          {items.length > 0 && filtered.length > 0 && (
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">
                Showing <span className="font-semibold text-primary-900">{filtered.length}</span> of{' '}
                <span className="font-semibold text-primary-900">{items.length}</span> saved auctions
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

          {items.length === 0 ? (
            <EmptyWatchlist />
          ) : filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-white px-8 py-20 text-center">
              <h3 className="mb-2 text-lg font-bold text-primary-900">No results found</h3>
              <p className="mb-6 max-w-xs text-sm leading-relaxed text-gray-500">
                No watchlisted auctions match your filters.
              </p>
              <button
                type="button"
                onClick={handleClear}
                className="inline-flex items-center gap-2 rounded-xl bg-secondary-600 px-5 py-2.5 text-sm font-semibold text-white shadow-card hover:bg-secondary-500"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((item) => (
                <WatchlistCard key={item.id} item={item} onRemove={handleRemove} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default Watchlist;
