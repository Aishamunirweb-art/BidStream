// ─── Step data ────────────────────────────────────────────────────────────────

const STEPS = [
  {
    number: '01',
    title: 'Create an Account',
    description:
      'Sign up in under 60 seconds. Verify your identity once and unlock full access to every auction on the platform.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
    gradient: 'from-secondary-600 to-blue-400',
    bgLight: 'bg-secondary-100',
    textAccent: 'text-secondary-600',
  },
  {
    number: '02',
    title: 'Browse Auctions',
    description:
      'Explore thousands of verified listings across dozens of categories — from luxury watches to rare collectibles.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    ),
    gradient: 'from-accent-600 to-yellow-400',
    bgLight: 'bg-accent-100',
    textAccent: 'text-accent-600',
  },
  {
    number: '03',
    title: 'Place Your Bid',
    description:
      'Submit your bid in real time. Instant confirmation, live counter-bids, and automatic outbid alerts keep you in control.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
    gradient: 'from-primary-700 to-primary-600',
    bgLight: 'bg-primary-100',
    textAccent: 'text-primary-700',
  },
  {
    number: '04',
    title: 'Win & Receive',
    description:
      'Highest bidder wins automatically. Secure payment is processed instantly and your item ships tracked and insured.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
    gradient: 'from-emerald-600 to-teal-400',
    bgLight: 'bg-green-100',
    textAccent: 'text-success',
  },
];

// ─── Step card ────────────────────────────────────────────────────────────────

function StepCard({ number, title, description, icon, gradient, bgLight, textAccent, isLast }) {
  return (
    <div className="relative flex flex-col items-start">

      {/* Horizontal connector line (hidden on last item and on mobile) */}
      {!isLast && (
        <div
          aria-hidden="true"
          className="absolute top-7 left-full hidden w-full -translate-y-1/2 lg:block"
          style={{ width: 'calc(100% - 3.5rem)', left: '3.5rem' }}
        >
          <div className="relative h-px w-full">
            {/* Static track */}
            <div className="absolute inset-0 bg-gray-200" />
            {/* Gradient fill */}
            <div className={`absolute inset-0 w-1/2 bg-gradient-to-r ${gradient} opacity-60`} />
            {/* Arrow tip */}
            <svg
              width="8"
              height="8"
              viewBox="0 0 8 8"
              fill="none"
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1"
              aria-hidden="true"
            >
              <path d="M1 1l6 3-6 3" stroke="#CBD5E1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      )}

      {/* Icon circle */}
      <div className={`relative mb-6 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${gradient} text-white shadow-dropdown`}>
        {icon}
        {/* Step number badge */}
        <span className={`absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white ${bgLight} text-xs font-bold ${textAccent}`}>
          {number.replace('0', '')}
        </span>
      </div>

      {/* Text */}
      <p className={`mb-2 text-xs font-bold uppercase tracking-widest ${textAccent}`}>
        Step {number}
      </p>
      <h3 className="mb-3 text-xl font-bold text-primary-900">{title}</h3>
      <p className="text-base leading-relaxed text-gray-500">{description}</p>
    </div>
  );
}

// ─── HowItWorks ───────────────────────────────────────────────────────────────

function HowItWorks() {
  return (
    <section id="how-it-works" className="relative overflow-hidden bg-white py-24 lg:py-32">

      {/* Subtle background pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(37,99,235,0.05),transparent)]"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">

        {/* Section header */}
        <div className="mx-auto mb-20 max-w-2xl text-center">
          <span className="mb-4 inline-block rounded-full border border-primary-600/20 bg-primary-100 px-4 py-1.5 text-sm font-semibold text-primary-700">
            Simple Process
          </span>
          <h2 className="font-display text-4xl font-bold tracking-tight text-primary-900 lg:text-5xl">
            Up and bidding in{' '}
            <span className="bg-gradient-to-r from-secondary-600 to-accent-500 bg-clip-text text-transparent">
              four steps
            </span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-gray-500">
            Getting started on BidStream takes minutes. Here's exactly how it works from account creation to winning your first auction.
          </p>
        </div>

        {/* Steps grid */}
        <div className="relative grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {STEPS.map((step, index) => (
            <StepCard
              key={step.number}
              {...step}
              isLast={index === STEPS.length - 1}
            />
          ))}
        </div>

        {/* Bottom CTA strip */}
        <div className="mt-20 flex flex-col items-center gap-5">
          <p className="text-base font-medium text-gray-500">
            Ready to get started? It only takes a minute.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="/register"
              className="inline-flex items-center gap-2 rounded-xl bg-secondary-600 px-7 py-3 text-sm font-semibold text-white shadow-dropdown transition-all duration-150 hover:bg-secondary-500 hover:-translate-y-0.5 no-underline"
            >
              Create Free Account
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="3" y1="8" x2="13" y2="8" />
                <polyline points="9 4 13 8 9 12" />
              </svg>
            </a>
            <a
              href="/auctions"
              className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-7 py-3 text-sm font-semibold text-primary-700 shadow-card transition-all duration-150 hover:border-secondary-600 hover:text-secondary-600 no-underline"
            >
              Browse Auctions
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}

export default HowItWorks;
