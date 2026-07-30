import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import PageHeader from '../../components/layout/PageHeader';
import { auctionsApi } from '../../api/auctions.api';
import { bidsApi } from '../../api/bids.api';
import { watchlistApi } from '../../api/watchlist.api';
import { useSocket } from '../../context/SocketContext';
import AUCTIONS_FALLBACK from '../../components/auctions/AUCTIONS_DATA';
import SELLER_MY_AUCTIONS from '../../data/seller/SELLER_AUCTIONS_DATA';

function AuctionDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { socket } = useSocket();

  const [auction, setAuction] = useState(null);
  const [bidsList, setBidsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [inWatchlist, setInWatchlist] = useState(false);

  // Bid form state
  const [bidAmount, setBidAmount] = useState('');
  const [bidding, setBidding] = useState(false);
  const [bidError, setBidError] = useState('');
  const [bidSuccess, setBidSuccess] = useState('');

  const loadAuctionData = async () => {
    setLoading(true);
    try {
      const res = await auctionsApi.getById(id);
      if (res.auction) {
        setAuction(res.auction);
      } else {
        throw new Error('Not found in server API');
      }
    } catch (err) {
      // Fallback lookup
      const found = [...AUCTIONS_FALLBACK, ...SELLER_MY_AUCTIONS].find(
        (a) => a._id === id || a.id === id
      );
      if (found) {
        setAuction({
          ...found,
          _id: found._id || found.id,
          description:
            found.description ||
            `Full specs and high-resolution details for ${found.title}. Inspected and authenticated by BidStream specialists with full seller warranty included.`,
        });
      } else {
        setAuction({
          _id: id,
          title: `Auction Item #${id}`,
          category: 'Collectibles',
          seller: 'Verified Seller',
          currentBid: 1250,
          startingPrice: 500,
          bids: 14,
          bidCount: 14,
          status: 'live',
          timeLeft: '3h 45m',
          minBidIncrement: 25,
          gradient: 'from-primary-900 to-secondary-900',
          description: 'This is an authentic auction item hosted on BidStream. Place your bid below to enter the live room.',
        });
      }
    } finally {
      setLoading(false);
    }

    // Fetch bid history
    try {
      const bidsRes = await bidsApi.getAuctionBids(id);
      if (bidsRes.bids) setBidsList(bidsRes.bids);
    } catch {
      // Fallback mock bids
      setBidsList([
        { _id: 'b1', bidderName: 'Ayesha M.', amount: 1250, createdAt: new Date(Date.now() - 1000 * 60 * 10).toISOString() },
        { _id: 'b2', bidderName: 'Omar F.', amount: 1200, createdAt: new Date(Date.now() - 1000 * 60 * 45).toISOString() },
        { _id: 'b3', bidderName: 'Bilal C.', amount: 1100, createdAt: new Date(Date.now() - 1000 * 60 * 120).toISOString() },
      ]);
    }
  };

  useEffect(() => {
    if (id) loadAuctionData();
  }, [id]);

  // Socket listener for live bids
  useEffect(() => {
    if (!socket || !id) return;

    const handleNewBid = (data) => {
      if (data.auctionId === id || data.auctionId === auction?._id) {
        setAuction((prev) =>
          prev
            ? {
                ...prev,
                currentBid: data.currentBid,
                bidCount: data.bidCount,
                bids: data.bidCount,
              }
            : prev
        );
        setBidsList((prev) => [
          {
            _id: Date.now().toString(),
            bidderName: data.bidderName || 'Recent Bidder',
            amount: data.currentBid,
            createdAt: new Date().toISOString(),
          },
          ...prev,
        ]);
      }
    };

    socket.on('bid:new', handleNewBid);
    return () => socket.off('bid:new', handleNewBid);
  }, [socket, id, auction?._id]);

  const toggleWatchlist = async () => {
    const targetId = auction?._id || id;
    try {
      if (!inWatchlist) {
        await watchlistApi.add(targetId);
        setInWatchlist(true);
      } else {
        await watchlistApi.remove(targetId);
        setInWatchlist(false);
      }
    } catch (err) {
      setInWatchlist(!inWatchlist);
    }
  };

  const handleBidSubmit = async (e) => {
    e.preventDefault();
    setBidError('');
    setBidSuccess('');

    const currentHigh = auction?.currentBid || auction?.startingPrice || 0;
    const increment = auction?.minBidIncrement || 10;
    const minNext = currentHigh > 0 ? currentHigh + increment : auction?.startingPrice || 10;
    const val = Number(bidAmount);

    if (!val || val < minNext) {
      setBidError(`Minimum bid required is $${minNext.toLocaleString()}`);
      return;
    }

    setBidding(true);
    try {
      await bidsApi.placeBid({ auctionId: id, amount: val });
      setBidSuccess(`Your bid of $${val.toLocaleString()} was successfully placed!`);
      setAuction((prev) => ({
        ...prev,
        currentBid: val,
        bidCount: (prev?.bidCount || prev?.bids || 0) + 1,
        bids: (prev?.bids || 0) + 1,
      }));
      setBidsList((prev) => [
        { _id: Date.now().toString(), bidderName: 'You', amount: val, createdAt: new Date().toISOString() },
        ...prev,
      ]);
      setBidAmount('');
    } catch (err) {
      setBidError(err?.response?.data?.message || err.message || 'Failed to place bid');
    } finally {
      setBidding(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-secondary-600 border-t-transparent" />
      </div>
    );
  }

  if (!auction) {
    return (
      <div className="py-12 text-center">
        <h2 className="text-2xl font-bold text-gray-900">Auction not found</h2>
        <Link to="/auctions" className="mt-4 inline-block text-secondary-600 hover:underline font-semibold">
          ← Back to Auctions
        </Link>
      </div>
    );
  }

  const currentHigh = auction.currentBid || auction.startingPrice || 0;
  const increment = auction.minBidIncrement || 10;
  const minNextBid = currentHigh > 0 ? currentHigh + increment : auction.startingPrice || 10;
  const displaySeller = typeof auction.seller === 'object' ? auction.seller.name : auction.seller;
  const displayCategory = typeof auction.category === 'object' ? auction.category.name : auction.category;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={auction.title}
        subtitle={`Hosted by ${displaySeller || 'Verified Seller'}`}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Auctions', href: '/auctions' },
          { label: auction.title },
        ]}
        actions={
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 shadow-card hover:bg-gray-50"
          >
            ← Back
          </button>
        }
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Column: Media & Details */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className={`relative h-80 w-full overflow-hidden rounded-2xl bg-gradient-to-br ${auction.gradient || 'from-primary-900 to-secondary-900'} shadow-card`}>
            <div className="absolute inset-0 bg-black/10" />
            <div className="absolute inset-0 flex items-center justify-center opacity-20">
              <svg width="120" height="120" viewBox="0 0 80 80" fill="none">
                <path d="M14 66 L40 14 L66 66 Z" fill="white" />
              </svg>
            </div>
            <div className="absolute top-4 left-4">
              <span className="rounded-full bg-success px-3 py-1 text-xs font-bold text-white shadow-card">
                {auction.status?.toUpperCase() || 'LIVE'}
              </span>
            </div>
            <button
              type="button"
              onClick={toggleWatchlist}
              className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md hover:bg-white/40"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill={inWatchlist ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" className={inWatchlist ? 'text-red-400' : 'text-white'}>
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </button>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-card">
            <h3 className="text-lg font-bold text-primary-900 mb-3">Item Description</h3>
            <p className="text-sm leading-relaxed text-gray-600">{auction.description}</p>

            <div className="mt-6 grid grid-cols-2 gap-4 border-t border-gray-100 pt-6 sm:grid-cols-3">
              <div>
                <p className="text-xs font-medium text-gray-400">Category</p>
                <p className="text-sm font-semibold text-gray-800">{displayCategory || 'General'}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-gray-400">Seller</p>
                <p className="text-sm font-semibold text-gray-800">{displaySeller || 'Verified Seller'}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-gray-400">Min Increment</p>
                <p className="text-sm font-semibold text-gray-800">${increment}</p>
              </div>
            </div>
          </div>

          {/* Bid History Table */}
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-card">
            <h3 className="text-lg font-bold text-primary-900 mb-4">Bid History ({bidsList.length})</h3>
            {bidsList.length === 0 ? (
              <p className="text-sm text-gray-500 py-4 text-center">No bids placed yet. Be the first to bid!</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-100 text-sm">
                  <thead>
                    <tr className="text-left text-xs font-semibold uppercase text-gray-400">
                      <th className="py-2.5">Bidder</th>
                      <th className="py-2.5">Amount</th>
                      <th className="py-2.5 text-right">Time</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {bidsList.map((b) => (
                      <tr key={b._id}>
                        <td className="py-3 font-medium text-gray-800">{b.bidderName || b.bidder?.name || 'Anonymous'}</td>
                        <td className="py-3 font-bold text-primary-900">${(b.amount || 0).toLocaleString()}</td>
                        <td className="py-3 text-right text-xs text-gray-400">
                          {new Date(b.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Place Bid Card */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="sticky top-20 rounded-2xl border border-gray-200 bg-white p-6 shadow-card">
            <div className="mb-6 flex items-center justify-between border-b border-gray-100 pb-4">
              <div>
                <p className="text-xs font-medium text-gray-400">Current Highest Bid</p>
                <p className="text-3xl font-extrabold tracking-tight text-primary-900 mt-1">
                  ${currentHigh.toLocaleString()}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs font-medium text-gray-400">Time Left</p>
                <p className="text-sm font-bold text-danger mt-1">{auction.timeLeft || 'Live'}</p>
              </div>
            </div>

            {bidError && (
              <div className="mb-4 rounded-xl bg-red-50 p-3 text-xs font-medium text-red-600">
                {bidError}
              </div>
            )}
            {bidSuccess && (
              <div className="mb-4 rounded-xl bg-green-50 p-3 text-xs font-semibold text-green-700">
                {bidSuccess}
              </div>
            )}

            <form onSubmit={handleBidSubmit} className="flex flex-col gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Enter Your Bid (Min: ${minNextBid.toLocaleString()})
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-2.5 text-gray-400 font-bold">$</span>
                  <input
                    type="number"
                    step="1"
                    min={minNextBid}
                    value={bidAmount}
                    onChange={(e) => setBidAmount(e.target.value)}
                    placeholder={minNextBid.toString()}
                    className="w-full rounded-xl border border-gray-300 py-2.5 pl-8 pr-4 text-sm font-semibold text-gray-900 focus:border-secondary-600 focus:outline-none"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={bidding || auction.status === 'sold'}
                className="w-full rounded-xl bg-secondary-600 py-3 text-sm font-bold text-white shadow-card hover:bg-secondary-500 disabled:opacity-50 transition-all duration-150"
              >
                {bidding ? 'Submitting Bid...' : 'Place Bid Now'}
              </button>
            </form>

            <div className="mt-6 border-t border-gray-100 pt-4 text-xs text-gray-400 leading-relaxed">
              By placing a bid, you agree to BidStream's Buyer Terms & Guarantee. All bids are binding.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AuctionDetail;
