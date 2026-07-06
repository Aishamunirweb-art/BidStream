import BidStatusBadge from './BidStatusBadge';

// ─── Action buttons ───────────────────────────────────────────────────────────

function ActionButtons({ status }) {
  const canIncrease = status === 'outbid' || status === 'ending_soon';

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-700 transition-all duration-150 hover:border-secondary-600/40 hover:text-secondary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-500/40"
      >
        View
      </button>
      {canIncrease && (
        <button
          type="button"
          className="rounded-lg bg-secondary-600 px-3 py-1.5 text-xs font-semibold text-white shadow-card transition-all duration-150 hover:bg-secondary-500 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-500/40"
        >
          Increase
        </button>
      )}
    </div>
  );
}

// ─── Desktop table row ────────────────────────────────────────────────────────

function TableRow({ bid, isLast }) {
  const { auctionTitle, category, seller, sellerAvatar, currentBid, yourBid, status, timeLeft, gradient } = bid;

  const isOutbid   = status === 'outbid';
  const yourBidCls = isOutbid ? 'text-danger font-bold' : 'text-primary-900 font-bold';

  return (
    <tr className={['transition-colors duration-150 hover:bg-gray-50', !isLast ? 'border-b border-gray-100' : ''].join(' ')}>

      {/* Auction */}
      <td className="px-5 py-4">
        <div className="flex items-center gap-3">
          <div className={`h-10 w-10 shrink-0 rounded-xl bg-gradient-to-br ${gradient}`} />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-primary-900 max-w-[180px]">{auctionTitle}</p>
            <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-medium text-gray-500">{category}</span>
          </div>
        </div>
      </td>

      {/* Seller */}
      <td className="px-5 py-4">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-secondary-600 to-primary-700 text-[10px] font-bold text-white">
            {sellerAvatar}
          </span>
          <span className="text-sm text-gray-600">{seller}</span>
        </div>
      </td>

      {/* Current bid */}
      <td className="px-5 py-4 text-sm font-semibold text-primary-900">
        ${currentBid.toLocaleString()}
      </td>

      {/* Your bid */}
      <td className={['px-5 py-4 text-sm', yourBidCls].join(' ')}>
        ${yourBid.toLocaleString()}
        {isOutbid && (
          <p className="mt-0.5 text-[10px] font-medium text-danger">You were outbid</p>
        )}
      </td>

      {/* Status */}
      <td className="px-5 py-4">
        <BidStatusBadge status={status} />
      </td>

      {/* Time remaining */}
      <td className="px-5 py-4">
        <span className={[
          'text-sm font-medium',
          status === 'ending_soon' ? 'text-danger' :
          status === 'won' || status === 'lost' ? 'text-gray-400' :
          'text-gray-600',
        ].join(' ')}>
          {timeLeft}
        </span>
      </td>

      {/* Actions */}
      <td className="px-5 py-4">
        <ActionButtons status={status} />
      </td>
    </tr>
  );
}

// ─── Mobile bid card ──────────────────────────────────────────────────────────

function BidCard({ bid }) {
  const { auctionTitle, category, seller, sellerAvatar, currentBid, yourBid, status, timeLeft, gradient } = bid;

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-card transition-all duration-150 hover:shadow-dropdown">
      <div className="flex items-start gap-3">
        {/* Thumbnail */}
        <div className={`h-12 w-12 shrink-0 rounded-xl bg-gradient-to-br ${gradient}`} />

        <div className="flex-1 min-w-0">
          <div className="mb-1 flex items-start justify-between gap-2">
            <p className="line-clamp-1 text-sm font-bold text-primary-900">{auctionTitle}</p>
            <BidStatusBadge status={status} size="sm" />
          </div>

          <div className="flex items-center gap-1.5 text-xs text-gray-400">
            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-secondary-600 to-primary-700 text-[8px] font-bold text-white">
              {sellerAvatar}
            </span>
            {seller} · <span className="rounded-full bg-gray-100 px-1.5 py-0.5">{category}</span>
          </div>
        </div>
      </div>

      {/* Bid info row */}
      <div className="mt-3 grid grid-cols-3 gap-2 rounded-xl bg-gray-50 p-3">
        <div>
          <p className="text-[10px] font-medium text-gray-400">Current</p>
          <p className="text-sm font-bold text-primary-900">${currentBid.toLocaleString()}</p>
        </div>
        <div>
          <p className="text-[10px] font-medium text-gray-400">Your Bid</p>
          <p className={['text-sm font-bold', status === 'outbid' ? 'text-danger' : 'text-primary-900'].join(' ')}>
            ${yourBid.toLocaleString()}
          </p>
        </div>
        <div>
          <p className="text-[10px] font-medium text-gray-400">Time Left</p>
          <p className={['text-sm font-semibold', status === 'ending_soon' ? 'text-danger' : status === 'won' || status === 'lost' ? 'text-gray-400' : 'text-gray-700'].join(' ')}>
            {timeLeft}
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-3 flex gap-2">
        <button type="button" className="flex-1 rounded-xl border border-gray-200 py-2 text-xs font-semibold text-gray-700 transition-colors duration-150 hover:border-secondary-600/40 hover:text-secondary-600 focus-visible:outline-none">
          View Auction
        </button>
        {(status === 'outbid' || status === 'ending_soon') && (
          <button type="button" className="flex-1 rounded-xl bg-secondary-600 py-2 text-xs font-semibold text-white shadow-card transition-all duration-150 hover:bg-secondary-500 focus-visible:outline-none">
            Increase Bid
          </button>
        )}
      </div>
    </div>
  );
}

// ─── BidTable ─────────────────────────────────────────────────────────────────

const TABLE_HEADERS = ['Auction', 'Seller', 'Current Bid', 'Your Bid', 'Status', 'Time Left', 'Action'];

/**
 * Responsive bid table.
 * Desktop: <table>
 * Mobile: stacked <BidCard> grid
 *
 * @param {Array} bids – filtered bid records
 */
function BidTable({ bids }) {
  return (
    <>
      {/* ── Desktop table ── */}
      <div className="hidden overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-card md:block">
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse">
            <thead>
              <tr className="bg-gray-50">
                {TABLE_HEADERS.map((h) => (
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
              {bids.map((bid, i) => (
                <TableRow key={bid.id} bid={bid} isLast={i === bids.length - 1} />
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Mobile cards ── */}
      <div className="grid grid-cols-1 gap-4 md:hidden">
        {bids.map((bid) => (
          <BidCard key={bid.id} bid={bid} />
        ))}
      </div>
    </>
  );
}

export default BidTable;
