import { useState, useMemo } from 'react';

import PageHeader              from '../../components/layout/PageHeader';
import SellerAuctionSummary    from '../../components/seller/SellerAuctionSummary';
import SellerAuctionFilters    from '../../components/seller/SellerAuctionFilters';
import SellerAuctionTable      from '../../components/seller/SellerAuctionTable';
import EmptyAuctions           from '../../components/seller/EmptyAuctions';
import SELLER_MY_AUCTIONS      from '../../data/seller/SELLER_AUCTIONS_DATA';

// ─── Default filter state ─────────────────────────────────────────────────────

const DEFAULT_FILTERS = {
  search:   '',
  category: 'All',
  status:   'all',
  sort:     'newest',
};

// ─── Sort helper ──────────────────────────────────────────────────────────────

const STATUS_URGENCY = { ending_soon: 0, live: 1, upcoming: 2, draft: 3, sold: 4 };

function applySort(list, sort) {
  const arr = [...list];
  switch (sort) {
    case 'oldest':
      return arr.sort((a, b) => a.id.localeCompare(b.id));
    case 'highest_bid':
      return arr.sort((a, b) => b.currentBid - a.currentBid);
    case 'ending_soon':
      return arr.sort((a, b) => (STATUS_URGENCY[a.status] ?? 9) - (STATUS_URGENCY[b.status] ?? 9));
    case 'most_bids':
      return arr.sort((a, b) => b.bids - a.bids);
    case 'newest':
    default:
      return arr.sort((a, b) => b.id.localeCompare(a.id));
  }
}

// ─── MyAuctions page ──────────────────────────────────────────────────────────

function MyAuctions() {
  const [auctions, setAuctions] = useState(SELLER_MY_AUCTIONS);
  const [filters,  setFilters]  = useState(DEFAULT_FILTERS);

  const handleChange = (key, value) => setFilters((prev) => ({ ...prev, [key]: value }));
  const handleClear  = () => setFilters(DEFAULT_FILTERS);

  const handleDelete = (id) => setAuctions((prev) => prev.filter((a) => a.id !== id));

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

      {/* ── Page header ── */}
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
            <a
              href="/seller/auctions/new"
              className="inline-flex items-center gap-2 rounded-xl bg-secondary-600 px-4 py-2 text-sm font-semibold text-white shadow-card transition-all duration-150 hover:bg-secondary-500 no-underline"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5"  y1="12" x2="19" y2="12" />
              </svg>
              Create Auction
            </a>
          </div>
        }
      />

      {/* ── Summary cards — driven by live auctions array ── */}
      <SellerAuctionSummary auctions={auctions} />

      {/* ── Filters ── */}
      <SellerAuctionFilters
        filters={filters}
        onChange={handleChange}
        onClear={handleClear}
        hasActive={hasActive}
      />

      {/* ── Results info ── */}
      {auctions.length > 0 && filtered.length > 0 && (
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

          {/* Active filter chips */}
          <div className="hidden items-center gap-2 sm:flex">
            {filters.category !== 'All' && (
              <span className="flex items-center gap-1 rounded-full border border-secondary-600/30 bg-secondary-100 px-2.5 py-1 text-xs font-medium text-secondary-600">
                {filters.category}
                <button type="button" onClick={() => handleChange('category', 'All')} aria-label={`Remove ${filters.category} filter`} className="ml-0.5 hover:text-secondary-700 focus-visible:outline-none">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                </button>
              </span>
            )}
            {filters.status !== 'all' && (
              <span className="flex items-center gap-1 rounded-full border border-primary-600/20 bg-primary-100 px-2.5 py-1 text-xs font-medium text-primary-700">
                {filters.status.replace('_', ' ')}
                <button type="button" onClick={() => handleChange('status', 'all')} aria-label="Remove status filter" className="ml-0.5 hover:text-primary-900 focus-visible:outline-none">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                </button>
              </span>
            )}
          </div>
        </div>
      )}

      {/* ── Table or empty states ── */}
      {auctions.length === 0 ? (
        <EmptyAuctions allGone />
      ) : filtered.length === 0 ? (
        <EmptyAuctions onReset={handleClear} />
      ) : (
        <SellerAuctionTable auctions={filtered} onDelete={handleDelete} />
      )}

    </div>
  );
}

export default MyAuctions;
