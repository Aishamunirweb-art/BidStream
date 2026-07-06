import { SELLER_AUCTIONS } from '../../data/seller/SELLER_DASHBOARD_DATA';

// ─── Status badge config ──────────────────────────────────────────────────────

const STATUS_CONFIG = {
  live:        { label: 'Live',         cls: 'bg-success text-white',          dot: true  },
  ending_soon: { label: 'Ending Soon',  cls: 'bg-danger text-white',           dot: true  },
  upcoming:    { label: 'Upcoming',     cls: 'bg-accent-600 text-white',       dot: false },
  sold:        { label: 'Sold',         cls: 'bg-gray-500 text-white',         dot: false },
};

function StatusBadge({ status }) {
  const cfg = STATUS_CONFIG[status] ?? STATUS_CONFIG.sold;
  return (
    <span className={['inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold', cfg.cls].join(' ')}>
      {cfg.dot && (
        <span className="relative flex h-1.5 w-1.5 shrink-0">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-60" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white" />
        </span>
      )}
      {cfg.label}
    </span>
  );
}

// ─── RecentOrdersTable ────────────────────────────────────────────────────────

/**
 * Scrollable table of the seller's recent auction listings.
 */
function RecentOrdersTable() {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white shadow-card">

      {/* Table header row */}
      <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
        <div>
          <h3 className="text-base font-bold text-primary-900">Your Auctions</h3>
          <p className="text-xs text-gray-400">Current and recent auction listings</p>
        </div>
        <a
          href="/seller/auctions"
          className="text-sm font-medium text-secondary-600 transition-colors duration-150 hover:text-secondary-500 no-underline"
        >
          Manage all →
        </a>
      </div>

      {/* Scrollable table */}
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse">
          <thead>
            <tr className="bg-gray-50">
              {['Auction', 'Current Bid', 'Highest Bidder', 'Time Remaining', 'Status', 'Action'].map((h) => (
                <th
                  key={h}
                  scope="col"
                  className="border-b border-gray-100 px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-400"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {SELLER_AUCTIONS.map((row, i) => (
              <tr
                key={row.id}
                className={[
                  'transition-colors duration-150 hover:bg-gray-50',
                  i !== SELLER_AUCTIONS.length - 1 ? 'border-b border-gray-100' : '',
                ].join(' ')}
              >
                {/* Auction */}
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className={`h-10 w-10 shrink-0 rounded-xl bg-gradient-to-br ${row.gradient}`} />
                    <div className="min-w-0">
                      <p className="max-w-[180px] truncate text-sm font-semibold text-primary-900">{row.title}</p>
                      <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-medium text-gray-500">{row.category}</span>
                    </div>
                  </div>
                </td>

                {/* Current bid */}
                <td className="px-5 py-4">
                  <p className="text-sm font-bold text-primary-900">${row.currentBid.toLocaleString()}</p>
                  <p className="text-[10px] text-gray-400">{row.bids} bids</p>
                </td>

                {/* Highest bidder */}
                <td className="px-5 py-4">
                  {row.highestBidder ? (
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-secondary-600 to-primary-700 text-[10px] font-bold text-white">
                        {row.bidderAvatar}
                      </span>
                      <span className="text-sm text-gray-700">{row.highestBidder}</span>
                    </div>
                  ) : (
                    <span className="text-sm text-gray-400">—</span>
                  )}
                </td>

                {/* Time remaining */}
                <td className="px-5 py-4">
                  <span className={[
                    'text-sm font-medium',
                    row.status === 'ending_soon' ? 'text-danger' :
                    row.status === 'sold'        ? 'text-gray-400' :
                    'text-gray-600',
                  ].join(' ')}>
                    {row.timeLeft}
                  </span>
                </td>

                {/* Status */}
                <td className="px-5 py-4">
                  <StatusBadge status={row.status} />
                </td>

                {/* Action */}
                <td className="px-5 py-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-700 transition-all duration-150 hover:border-secondary-600/40 hover:text-secondary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-500/40"
                    >
                      View
                    </button>
                    {row.status !== 'sold' && (
                      <button
                        type="button"
                        className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-700 transition-all duration-150 hover:border-accent-600/40 hover:text-accent-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500/40"
                      >
                        Edit
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default RecentOrdersTable;
