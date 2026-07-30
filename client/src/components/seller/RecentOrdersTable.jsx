import { Link } from 'react-router-dom';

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

function RecentOrdersTable({ auctions = [] }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white shadow-card">
      <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
        <div>
          <h3 className="text-base font-bold text-primary-900">Your Auctions</h3>
          <p className="text-xs text-gray-400">Current and recent auction listings</p>
        </div>
        <Link
          to="/seller/auctions"
          className="text-sm font-medium text-secondary-600 hover:text-secondary-500 no-underline"
        >
          Manage all →
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse">
          <thead>
            <tr className="bg-gray-50">
              {['Auction', 'Current Bid', 'Highest Bidder', 'Status', 'Action'].map((h) => (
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
            {auctions.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-sm text-gray-500">
                  No auctions created yet.
                </td>
              </tr>
            ) : (
              auctions.map((row, i) => (
                <tr
                  key={row.id}
                  className={[
                    'transition-colors duration-150 hover:bg-gray-50',
                    i !== auctions.length - 1 ? 'border-b border-gray-100' : '',
                  ].join(' ')}
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 shrink-0 rounded-xl bg-gradient-to-br from-secondary-600 to-primary-700" />
                      <div className="min-w-0">
                        <p className="max-w-[180px] truncate text-sm font-semibold text-primary-900">{row.title}</p>
                        <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-medium text-gray-500">{row.category}</span>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-bold text-primary-900">${row.currentBid?.toLocaleString()}</p>
                    <p className="text-[10px] text-gray-400">{row.bids} bids</p>
                  </td>

                  <td className="px-5 py-4">
                    <span className="text-sm text-gray-700">{row.highestBidder || '—'}</span>
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge status={row.status} />
                  </td>

                  <td className="px-5 py-4">
                    <Link
                      to={`/auctions/${row.id}`}
                      className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-700 hover:border-secondary-600/40 hover:text-secondary-600 no-underline"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default RecentOrdersTable;
