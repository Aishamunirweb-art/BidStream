import { useState } from 'react';
import { Link } from 'react-router-dom';
import { watchlistApi } from '../../api/watchlist.api';
import { bidsApi } from '../../api/bids.api';
import { useAuth } from '../../context/AuthContext';

const STATUS_CONFIG = {
  live:        { label: 'Live',         cls: 'bg-success text-white',              dot: true  },
  ending_soon: { label: 'Ending Soon',  cls: 'bg-danger text-white',               dot: true  },
  upcoming:    { label: 'Upcoming',     cls: 'bg-accent-600 text-white',           dot: false },
  sold:        { label: 'Sold',         cls: 'bg-gray-500 text-white',             dot: false },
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

function AuctionCard({ auction }) {
  const { user } = useAuth();
  const [favorited, setFavorited] = useState(false);
  const [showBidModal, setShowBidModal] = useState(false);
  const [bidAmount, setBidAmount] = useState('');
  const [bidding, setBidding] = useState(false);
  const [bidError, setBidError] = useState('');
  const [bidSuccess, setBidSuccess] = useState('');

  const {
    _id, id,
    title = 'Auction Item',
    category = 'General',
    seller = 'Seller',
    sellerAvatar = 'S',
    currentBid = 0,
    startingPrice = 0,
    bids = 0,
    bidCount = bids,
    status = 'live',
    timeLeft = '2h 15m',
    gradient = 'from-primary-900 to-secondary-900',
    minBidIncrement = 10,
  } = auction;

  const auctionId = _id || id;
  const displaySeller = typeof seller === 'object' ? seller.name || 'Seller' : seller;
  const displaySellerAvatar = typeof seller === 'object' ? (seller.name ? seller.name.charAt(0) : 'S') : sellerAvatar;
  const displayCategory = typeof category === 'object' ? category.name || 'General' : category;

  const isSold     = status === 'sold';
  const isUpcoming = status === 'upcoming';
  const bidDisabled = isSold || isUpcoming;

  const minNextBid = currentBid > 0 ? currentBid + minBidIncrement : startingPrice;

  const toggleWatchlist = async () => {
    try {
      if (!favorited) {
        await watchlistApi.addToWatchlist(auctionId);
        setFavorited(true);
      } else {
        await watchlistApi.removeFromWatchlist(auctionId);
        setFavorited(false);
      }
    } catch (err) {
      setFavorited(!favorited);
    }
  };

  const handlePlaceBid = async (e) => {
    e.preventDefault();
    setBidError('');
    setBidSuccess('');

    const numAmount = Number(bidAmount);
    if (!numAmount || numAmount < minNextBid) {
      setBidError(`Bid must be at least $${minNextBid.toLocaleString()}`);
      return;
    }

    setBidding(true);
    try {
      await bidsApi.placeBid(auctionId, numAmount);
      setBidSuccess(`Success! Your bid of $${numAmount.toLocaleString()} was placed.`);
      setTimeout(() => {
        setShowBidModal(false);
        setBidSuccess('');
      }, 1500);
    } catch (err) {
      setBidError(err.message || 'Failed to place bid');
    } finally {
      setBidding(false);
    }
  };

  return (
    <>
      <article className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-card transition-all duration-200 hover:-translate-y-1.5 hover:border-gray-300 hover:shadow-modal">

        <div className={`relative h-48 w-full bg-gradient-to-br ${gradient || 'from-primary-900 to-secondary-900'} overflow-hidden`}>
          <div className="absolute inset-0 bg-black/10" />

          <div className="absolute inset-0 flex items-center justify-center opacity-20">
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none" aria-hidden="true">
              <path d="M14 66 L40 14 L66 66 Z" fill="white" />
            </svg>
          </div>

          <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3">
            <StatusBadge status={status} />

            <button
              type="button"
              onClick={toggleWatchlist}
              aria-label={favorited ? 'Remove from favourites' : 'Add to favourites'}
              aria-pressed={favorited}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-all duration-150 hover:bg-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill={favorited ? 'currentColor' : 'none'}
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={favorited ? 'text-red-400' : 'text-white'}
                aria-hidden="true"
              >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </button>
          </div>

          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-3">
            <span className={[
              'flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold backdrop-blur-sm',
              status === 'ending_soon'
                ? 'bg-danger/90 text-white'
                : status === 'sold'
                ? 'bg-gray-700/70 text-white'
                : 'bg-black/40 text-white',
            ].join(' ')}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              {timeLeft}
            </span>

            <span className="rounded-full bg-black/40 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
              {bidCount} bids
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600">
              {displayCategory}
            </span>
            <span className="flex items-center gap-1.5 text-xs text-gray-400">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-secondary-600 to-primary-700 text-[10px] font-bold text-white">
                {displaySellerAvatar}
              </span>
              {displaySeller}
            </span>
          </div>

          <Link to={`/auctions/${auctionId}`} className="no-underline">
            <h3 className="mb-4 line-clamp-2 text-base font-bold leading-snug text-primary-900 transition-colors duration-150 group-hover:text-secondary-600">
              {title}
            </h3>
          </Link>

          <div className="mb-5 flex items-end justify-between">
            <div>
              <p className="text-xs font-medium text-gray-400">Current Bid</p>
              <p className="mt-0.5 text-2xl font-bold tracking-tight text-primary-900">
                ${(currentBid || 0).toLocaleString()}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs font-medium text-gray-400">Starting</p>
              <p className="mt-0.5 text-sm font-semibold text-gray-500">
                ${(startingPrice || 0).toLocaleString()}
              </p>
            </div>
          </div>

          <div className="mt-auto flex gap-2">
            <button
              type="button"
              disabled={bidDisabled}
              onClick={() => {
                setBidAmount(minNextBid.toString());
                setShowBidModal(true);
              }}
              className={[
                'flex-1 rounded-xl py-2.5 text-sm font-semibold text-white',
                'transition-all duration-150',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-500/40',
                bidDisabled
                  ? 'cursor-not-allowed bg-gray-200 text-gray-400'
                  : 'bg-secondary-600 hover:bg-secondary-500 hover:-translate-y-0.5 shadow-card',
              ].join(' ')}
            >
              {isSold ? 'Sold' : isUpcoming ? 'Not Started' : 'Bid Now'}
            </button>
          </div>
        </div>
      </article>

      {/* Place Bid Modal */}
      {showBidModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-modal">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-bold text-primary-900">Place a Bid</h3>
              <button
                type="button"
                onClick={() => setShowBidModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>

            <p className="mb-2 text-sm text-gray-600 font-medium">{title}</p>
            <p className="mb-4 text-xs text-gray-500">
              Current highest bid: <span className="font-bold text-primary-900">${(currentBid || 0).toLocaleString()}</span> (Minimum next bid: ${minNextBid.toLocaleString()})
            </p>

            {bidError && (
              <div className="mb-3 rounded-lg bg-red-50 p-2.5 text-xs text-red-600">
                {bidError}
              </div>
            )}
            {bidSuccess && (
              <div className="mb-3 rounded-lg bg-green-50 p-2.5 text-xs text-green-700">
                {bidSuccess}
              </div>
            )}

            <form onSubmit={handlePlaceBid} className="flex flex-col gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Your Bid Amount ($)</label>
                <input
                  type="number"
                  step="1"
                  min={minNextBid}
                  value={bidAmount}
                  onChange={(e) => setBidAmount(e.target.value)}
                  className="w-full rounded-xl border border-gray-300 px-4 py-2 text-sm focus:border-secondary-600 focus:outline-none"
                  placeholder={minNextBid.toString()}
                  required
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowBidModal(false)}
                  className="flex-1 rounded-xl border border-gray-200 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={bidding}
                  className="flex-1 rounded-xl bg-secondary-600 py-2 text-sm font-semibold text-white hover:bg-secondary-500 disabled:opacity-50"
                >
                  {bidding ? 'Submitting...' : 'Confirm Bid'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default AuctionCard;
