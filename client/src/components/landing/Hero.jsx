import { Link } from 'react-router-dom';

// ─── Mock auction cards used in the illustration panel ───────────────────────

const ILLUSTRATION_CARDS = [
  {
    id: 1,
    label: 'Vintage Camera',
    bid: '$1,240',
    tag: 'Photography',
    gradient: 'from-secondary-600 to-blue-400',
    top: 'top-0 left-0',
  },
  {
    id: 2,
    label: 'Rare Sneakers',
    bid: '$3,800',
    tag: 'Fashion',
    gradient: 'from-accent-600 to-yellow-300',
    top: 'top-16 right-0',
  },
  {
    id: 3,
    label: 'Sport Watch',
    bid: '$960',
    tag: 'Luxury',
    gradient: 'from-primary-700 to-primary-600',
    top: 'bottom-0 left-8',
  },
];

// ─── Stat pill ────────────────────────────────────────────────────────────────

function StatPill({ value, label }) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-white/20 bg-white/10 px-6 py-3 backdrop-blur-sm">
      <span className="text-2xl font-bold text-white">{value}</span>
      <span className="text-xs font-medium text-gray-300">{label}</span>
    </div>
  );
}

// ─── Illustration card ────────────────────────────────────────────────────────

function IllustrationCard({ label, bid, tag, gradient }) {
  return (
    <div className="w-52 overflow-hidden rounded-2xl border border-white/10 bg-white/10 shadow-modal backdrop-blur-md">
      {/* Colour swatch */}
      <div className={`h-28 w-full bg-gradient-to-br ${gradient} opacity-90`} />
      <div className="p-3">
        <span className="inline-block rounded-full bg-white/20 px-2 py-0.5 text-xs font-medium text-white">
          {tag}
        </span>
        <p className="mt-1.5 text-sm font-semibold text-white">{label}</p>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-xs text-gray-300">Current bid</span>
          <span className="text-sm font-bold text-accent-500">{bid}</span>
        </div>
        <div className="mt-2.5 flex h-7 items-center justify-center rounded-lg bg-secondary-600 text-xs font-semibold text-white">
          Bid Now
        </div>
      </div>
    </div>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className="relative overflow-hidden bg-primary-900 pt-24 pb-20 lg:pt-32 lg:pb-28">

      {/* Background glow blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-32 h-[500px] w-[500px] rounded-full bg-secondary-600/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -right-16 h-[400px] w-[400px] rounded-full bg-accent-600/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* ── Left: copy ── */}
          <div className="flex flex-col items-start">

            {/* Eyebrow */}
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-secondary-600/40 bg-secondary-600/10 px-4 py-1.5 text-sm font-medium text-secondary-500">
              <span className="h-1.5 w-1.5 rounded-full bg-secondary-500" />
              Live Auctions Happening Now
            </span>

            {/* Headline */}
            <h1 className="font-display text-5xl font-bold leading-tight tracking-tight text-white lg:text-6xl">
              Buy. Sell.{' '}
              <span className="bg-gradient-to-r from-secondary-500 to-accent-500 bg-clip-text text-transparent">
                Bid with
              </span>
              <br />
              Confidence.
            </h1>

            {/* Subtitle */}
            <p className="mt-6 max-w-md text-lg leading-relaxed text-gray-400">
              The premium auction platform built for buyers and sellers who demand transparency, speed, and security in every transaction.
            </p>

            {/* CTA buttons */}
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                to="/auctions"
                className="inline-flex items-center gap-2 rounded-xl bg-secondary-600 px-6 py-3 text-base font-semibold text-white shadow-dropdown transition-all duration-150 hover:bg-secondary-500 hover:-translate-y-0.5 no-underline"
              >
                Explore Auctions
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="3" y1="8" x2="13" y2="8" />
                  <polyline points="9 4 13 8 9 12" />
                </svg>
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-base font-semibold text-white backdrop-blur-sm transition-all duration-150 hover:bg-white/10 hover:-translate-y-0.5 no-underline"
              >
                Start Selling
              </Link>
            </div>

            {/* Stats row */}
            <div className="mt-12 flex flex-wrap gap-4">
              <StatPill value="48K+" label="Active Bidders" />
              <StatPill value="$2M+" label="Total Sales" />
              <StatPill value="99.4%" label="Satisfaction" />
            </div>
          </div>

          {/* ── Right: illustration ── */}
          <div className="relative mx-auto h-[480px] w-full max-w-md lg:mx-0">

            {/* Outer glow ring */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-secondary-600/30 via-transparent to-accent-600/20 blur-2xl" />

            {/* Central platform badge */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm shadow-modal w-64 text-center">
                <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary-600">
                  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                    <path d="M6 22L14 6l8 16H6z" fill="white" />
                  </svg>
                </div>
                <p className="text-xs font-medium text-gray-400">Platform Volume</p>
                <p className="mt-1 text-3xl font-bold text-white">$2.4M</p>
                <div className="mt-3 flex items-center justify-center gap-1.5 text-xs font-medium text-success">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="2 8 6 4 10 8" />
                  </svg>
                  +18.4% this month
                </div>
              </div>
            </div>

            {/* Floating cards */}
            <div className="absolute top-0 left-0 -translate-x-4 -translate-y-2 rotate-[-6deg]">
              <IllustrationCard {...ILLUSTRATION_CARDS[0]} />
            </div>
            <div className="absolute top-12 right-0 translate-x-4 rotate-[5deg]">
              <IllustrationCard {...ILLUSTRATION_CARDS[1]} />
            </div>
            <div className="absolute bottom-0 left-6 translate-y-2 rotate-[-3deg]">
              <IllustrationCard {...ILLUSTRATION_CARDS[2]} />
            </div>

            {/* Live ping dot */}
            <div className="absolute top-6 right-6 flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1.5 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
              </span>
              <span className="text-xs font-medium text-white">Live Now</span>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
