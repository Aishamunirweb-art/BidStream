import { useState, useMemo } from 'react';

import PageHeader    from '../../components/layout/PageHeader';
import AuctionFilters from '../../components/auctions/AuctionFilters';
import AuctionCard   from '../../components/auctions/AuctionCard';
import EmptyState    from '../../components/auctions/EmptyState';
import AUCTIONS      from '../../components/auctions/AUCTIONS_DATA';

// ─── Default filter state ─────────────────────────────────────────────────────

const DEFAULT_FILTERS = {
  search:   '',
  category: 'All',
  status:   'all',
  sort:     'newest',
};

// ─── Sort comparators ─────────────────────────────────────────────────────────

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
      return arr.sort((a, b) => a.id - b.id);
  }
}

// ─── Summary stats ────────────────────────────────────────────────────────────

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

// ─── Auctions page ────────────────────────────────────────────────────────────

function Auctions() {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  // Single updater — keeps change handlers tiny in children
  const handleChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleClear = () => setFilters(DEFAULT_FILTERS);

  const hasActive =
    filters.search   !== DEFAULT_FILTERS.search   ||
    filters.category !== DEFAULT_FILTERS.category ||
    filters.status   !== DEFAULT_FILTERS.status   ||
    filters.sort     !== DEFAULT_FILTERS.sort;

  // Derived filtered + sorted list
  const filtered = useMemo(() => {
    let list = [...AUCTIONS];

    // Search
    if (filters.search.trim()) {
      const q = filters.search.toLowerCase();
      list = list.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.seller.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q)
      );
    }

    // Category
    if (filters.category !== 'All') {
      list = list.filter((a) => a.category === filters.category);
    }

    // Status
    if (filters.status !== 'all') {
      list = list.filter((a) => a.status === filters.status);
    }

    return applySort(list, filters.sort);
  }, [filters]);

  // Summary counts (based on full unfiltered list)
  const liveCount      = AUCTIONS.filter((a) => a.status === 'live').length;
  const endingSoonCount = AUCTIONS.filter((a) => a.status === 'ending_soon').length;

  return (
    <div className="flex flex-col gap-6">

      {/* ── Page header ── */}
      <PageHeader
        title="Auctions"
        subtitle="Browse and bid on active auctions."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Auctions' }]}
        actions={
          <SummaryBar
            total={AUCTIONS.length}
            live={liveCount}
            endingSoon={endingSoonCount}
          />
        }
      />

      {/* ── Filter bar ── */}
      <AuctionFilters
        filters={filters}
        onChange={handleChange}
        onClear={handleClear}
        hasActive={hasActive}
      />

      {/* ── Results header ── */}
      {filtered.length > 0 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-500">
            Showing{' '}
            <span className="font-semibold text-primary-900">{filtered.length}</span>
            {' '}of{' '}
            <span className="font-semibold text-primary-900">{AUCTIONS.length}</span>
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

          {/* Active filter chips */}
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

      {/* ── Grid or empty state ── */}
      {filtered.length === 0 ? (
        <EmptyState onReset={handleClear} />
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((auction) => (
            <AuctionCard key={auction.id} auction={auction} />
          ))}
        </div>
      )}

    </div>
  );
}

export default Auctions;
