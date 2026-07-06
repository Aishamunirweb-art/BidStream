import { useState, useMemo } from 'react';

import PageHeader      from '../../components/layout/PageHeader';
import BidSummaryCards from '../../components/bids/BidSummaryCards';
import BidFilters      from '../../components/bids/BidFilters';
import BidTable        from '../../components/bids/BidTable';
import EmptyBids       from '../../components/bids/EmptyBids';
import BIDS            from '../../data/bids/BIDS_DATA';

// ─── Default filter state ─────────────────────────────────────────────────────

const DEFAULT_FILTERS = {
  search: '',
  status: 'all',
  sort:   'newest',
};

// ─── Sort helper ──────────────────────────────────────────────────────────────

const STATUS_URGENCY = { ending_soon: 0, outbid: 1, winning: 2, won: 3, lost: 4 };

function applySort(list, sort) {
  const arr = [...list];
  switch (sort) {
    case 'oldest':
      return arr.sort((a, b) => a.id - b.id);
    case 'highest_bid':
      return arr.sort((a, b) => b.yourBid - a.yourBid);
    case 'lowest_bid':
      return arr.sort((a, b) => a.yourBid - b.yourBid);
    case 'ending_soon':
      return arr.sort((a, b) => (STATUS_URGENCY[a.status] ?? 9) - (STATUS_URGENCY[b.status] ?? 9));
    case 'newest':
    default:
      return arr.sort((a, b) => b.id - a.id);
  }
}

// ─── MyBids page ──────────────────────────────────────────────────────────────

function MyBids() {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  const handleChange = (key, value) => setFilters((prev) => ({ ...prev, [key]: value }));
  const handleClear  = () => setFilters(DEFAULT_FILTERS);

  const hasActive =
    filters.search !== DEFAULT_FILTERS.search ||
    filters.status !== DEFAULT_FILTERS.status ||
    filters.sort   !== DEFAULT_FILTERS.sort;

  const filtered = useMemo(() => {
    let list = [...BIDS];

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
  }, [filters]);

  return (
    <div className="flex flex-col gap-6">

      {/* ── Page header ── */}
      <PageHeader
        title="My Bids"
        subtitle="Track all of your active, won and lost bids."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Dashboard', href: '/dashboard' }, { label: 'My Bids' }]}
        actions={
          <a
            href="/auctions"
            className="inline-flex items-center gap-2 rounded-xl bg-secondary-600 px-4 py-2 text-sm font-semibold text-white shadow-card transition-all duration-150 hover:bg-secondary-500 no-underline"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
            Place New Bid
          </a>
        }
      />

      {/* ── Summary cards ── */}
      <BidSummaryCards bids={BIDS} />

      {/* ── Filters ── */}
      <BidFilters
        filters={filters}
        onChange={handleChange}
        onClear={handleClear}
        hasActive={hasActive}
      />

      {/* ── Results info ── */}
      {filtered.length > 0 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-500">
            Showing{' '}
            <span className="font-semibold text-primary-900">{filtered.length}</span>
            {' '}of{' '}
            <span className="font-semibold text-primary-900">{BIDS.length}</span>
            {' '}bids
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
          {filters.status !== 'all' && (
            <span className="hidden items-center gap-1 rounded-full border border-secondary-600/30 bg-secondary-100 px-2.5 py-1 text-xs font-medium text-secondary-600 sm:flex">
              {filters.status.replace('_', ' ')}
              <button
                type="button"
                onClick={() => handleChange('status', 'all')}
                aria-label="Remove status filter"
                className="ml-0.5 hover:text-secondary-700 focus-visible:outline-none"
              >
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
                  <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </span>
          )}
        </div>
      )}

      {/* ── Table or empty state ── */}
      {filtered.length === 0 ? (
        <EmptyBids onReset={handleClear} />
      ) : (
        <BidTable bids={filtered} />
      )}

    </div>
  );
}

export default MyBids;
