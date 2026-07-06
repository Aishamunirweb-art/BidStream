import { Link } from 'react-router-dom';

// ─── Auction data ─────────────────────────────────────────────────────────────

const AUCTIONS = [
  {
    id: 1,
    title: 'Vintage Leica M6 Camera',
    category: 'Photography',
    currentBid: '$1,240',
    bids: 18,
    timeLeft: '2h 14m',
    urgent: false,
    gradient: 'from-blue-600 via-blue-500 to-cyan-400',
    accent: 'bg-blue-100 text-blue-700',
  },
  {
    id: 2,
    title: 'Air Jordan 1 Retro OG',
    category: 'Fashion',
    currentBid: '$3,800',
    bids: 47,
    timeLeft: '0h 38m',
    urgent: true,
    gradient: 'from-orange-500 via-amber-400 to-yellow-300',
    accent: 'bg-amber-100 text-amber-700',
  },
  {
    id: 3,
    title: 'Rolex Submariner 2023',
    category: 'Luxury',
    currentBid: '$12,500',
    bids: 93,
    timeLeft: '4h 52m',
    urgent: false,
    gradient: 'from-primary-700 via-primary-600 to-secondary-600',
    accent: 'bg-primary-100 text-primary-700',
  },
  {
    id: 4,
    title: 'Gibson Les Paul Standard',
    category: 'Music',
    currentBid: '$2,150',
    bids: 31,
    timeLeft: '1h 05m',
    urgent: true,
    gradient: 'from-rose-600 via-pink-500 to-fuchsia-400',
    accent: 'bg-rose-100 text-rose-700',
  },
  {
    id: 5,
    title: 'Apple Mac Pro M2 Ultra',
    category: 'Technology',
    currentBid: '$6,900',
    bids: 62,
    timeLeft: '8h 20m',
    urgent: false,
    gradient: 'from-slate-700 via-slate-600 to-gray-500',
    accent: 'bg-gray-100 text-gray-700',
  },
  {
    id: 6,
    title: 'Original Banksy Print',
    category: 'Art',
    currentBid: '$8,400',
    bids: 74,
    timeLeft: '0h 22m',
    urgent: true,
    gradient: 'from-emerald-600 via-teal-500 to-cyan-400',
    accent: 'bg-emerald-100 text-emerald-700',
  },
];

// ─── Clock icon ───────────────────────────────────────────────────────────────

function ClockIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

// ─── Auction card ─────────────────────────────────────────────────────────────

function AuctionCard({ title, category, currentBid, bids, timeLeft, urgent, gradient, accent }) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-modal hover:border-gray-300">

      {/* Image placeholder — gradient swatch */}
      <div className={`relative h-48 w-full bg-gradient-to-br ${gradient}`}>

        {/* Category badge */}
        <span className="absolute top-3 left-3 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
          {category}
        </span>

        {/* Urgent / ending soon badge */}
        {urgent && (
          <span className="absolute top-3 right-3 flex items-center gap-1.5 rounded-full bg-danger px-3 py-1 text-xs font-semibold text-white">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white" />
            </span>
            Ending Soon
          </span>
        )}

        {/* Decorative pattern overlay */}
        <div className="absolute inset-0 bg-black/10" />

        {/* Abstract icon in centre */}
        <div className="absolute inset-0 flex items-center justify-center opacity-25">
          <svg width="72" height="72" viewBox="0 0 72 72" fill="none" aria-hidden="true">
            <path d="M12 60 L36 12 L60 60 Z" fill="white" />
          </svg>
        </div>
      </div>

      {/* Card body */}
      <div className="flex flex-1 flex-col p-5">

        {/* Title */}
        <h3 className="mb-1 line-clamp-1 text-base font-bold text-primary-900 transition-colors duration-150 group-hover:text-secondary-600">
          {title}
        </h3>

        {/* Bid info row */}
        <div className="mt-3 flex items-end justify-between">
          <div>
            <p className="text-xs font-medium text-gray-400">Current Bid</p>
            <p className="mt-0.5 text-xl font-bold text-primary-900">{currentBid}</p>
          </div>
          <div className="text-right">
            <p className="text-xs font-medium text-gray-400">Total Bids</p>
            <p className="mt-0.5 text-base font-semibold text-gray-700">{bids}</p>
          </div>
        </div>

        {/* Timer */}
        <div
          className={[
            'mt-4 flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold',
            urgent
              ? 'bg-red-50 text-danger'
              : 'bg-gray-50 text-gray-600',
          ].join(' ')}
        >
          <ClockIcon />
          {urgent ? `⚡ Only ${timeLeft} left` : `${timeLeft} remaining`}
        </div>

        {/* CTA */}
        <Link
          to="/auctions"
          className="mt-4 flex h-10 items-center justify-center rounded-xl bg-secondary-600 text-sm font-semibold text-white transition-all duration-150 hover:bg-secondary-500 no-underline"
        >
          Bid Now
        </Link>
      </div>
    </div>
  );
}

// ─── FeaturedAuctions ─────────────────────────────────────────────────────────

function FeaturedAuctions() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        {/* Section header */}
        <div className="mb-12 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <span className="mb-4 inline-block rounded-full border border-accent-600/30 bg-accent-100 px-4 py-1.5 text-sm font-semibold text-accent-600">
              Live Right Now
            </span>
            <h2 className="font-display text-4xl font-bold tracking-tight text-primary-900 lg:text-5xl">
              Featured{' '}
              <span className="bg-gradient-to-r from-secondary-600 to-accent-500 bg-clip-text text-transparent">
                Auctions
              </span>
            </h2>
            <p className="mt-4 text-lg text-gray-500">
              Hand-picked items ending soon. Place your bid before it's too late.
            </p>
          </div>

          <Link
            to="/auctions"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-2.5 text-sm font-semibold text-primary-900 shadow-card transition-all duration-150 hover:border-secondary-600 hover:text-secondary-600 no-underline"
          >
            View All Auctions
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="3" y1="8" x2="13" y2="8" />
              <polyline points="9 4 13 8 9 12" />
            </svg>
          </Link>
        </div>

        {/* Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {AUCTIONS.map((auction) => (
            <AuctionCard key={auction.id} {...auction} />
          ))}
        </div>

        {/* Bottom CTA banner */}
        <div className="mt-14 overflow-hidden rounded-2xl bg-gradient-to-r from-primary-900 via-primary-700 to-secondary-600 p-8 md:p-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <h3 className="text-2xl font-bold text-white">
                Ready to start bidding?
              </h3>
              <p className="mt-2 text-gray-300">
                Create your free account and join thousands of active bidders today.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link
                to="/register"
                className="rounded-xl bg-white px-6 py-3 text-sm font-semibold text-primary-900 transition-all duration-150 hover:bg-gray-100 no-underline"
              >
                Get Started Free
              </Link>
              <Link
                to="/auctions"
                className="rounded-xl border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-150 hover:bg-white/20 no-underline"
              >
                Browse Auctions
              </Link>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default FeaturedAuctions;
