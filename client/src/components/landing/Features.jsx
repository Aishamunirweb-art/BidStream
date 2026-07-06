// ─── Feature data ─────────────────────────────────────────────────────────────

const FEATURES = [
  {
    id: 1,
    title: 'Secure Payments',
    description:
      'Every transaction is protected by bank-grade encryption and multi-layer fraud detection. Your money is always safe.',
    gradient: 'from-secondary-600 to-blue-400',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    ),
    stat: '256-bit SSL',
    statLabel: 'Encryption',
  },
  {
    id: 2,
    title: 'Live Bidding',
    description:
      'Real-time bid updates with sub-second latency. Never miss a winning moment — every bid lands exactly when you place it.',
    gradient: 'from-accent-600 to-yellow-400',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
    stat: '<100ms',
    statLabel: 'Latency',
  },
  {
    id: 3,
    title: 'Verified Sellers',
    description:
      'Every seller goes through a rigorous identity and product verification process before listing. Buy with complete confidence.',
    gradient: 'from-primary-700 to-primary-600',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
    stat: '100%',
    statLabel: 'ID Verified',
  },
];

// ─── Feature card ─────────────────────────────────────────────────────────────

function FeatureCard({ title, description, gradient, icon, stat, statLabel }) {
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white p-8 shadow-card transition-all duration-300 hover:-translate-y-2 hover:shadow-modal hover:border-transparent">

      {/* Top gradient bar */}
      <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${gradient} opacity-0 transition-opacity duration-300 group-hover:opacity-100`} />

      {/* Icon container */}
      <div className={`mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${gradient} text-white shadow-dropdown`}>
        {icon}
      </div>

      {/* Text */}
      <h3 className="mb-3 text-xl font-bold text-primary-900">
        {title}
      </h3>
      <p className="flex-1 text-base leading-relaxed text-gray-500">
        {description}
      </p>

      {/* Stat chip */}
      <div className="mt-8 flex items-center gap-3">
        <span className={`rounded-full bg-gradient-to-r ${gradient} px-3 py-1 text-sm font-bold text-white`}>
          {stat}
        </span>
        <span className="text-sm font-medium text-gray-400">{statLabel}</span>
      </div>

      {/* Bottom glow on hover */}
      <div className={`pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t ${gradient} opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-5`} />
    </div>
  );
}

// ─── Features ─────────────────────────────────────────────────────────────────

function Features() {
  return (
    <section id="features" className="bg-gray-50 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        {/* Section header */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="mb-4 inline-block rounded-full border border-secondary-600/30 bg-secondary-100 px-4 py-1.5 text-sm font-semibold text-secondary-600">
            Why BidStream?
          </span>
          <h2 className="font-display text-4xl font-bold tracking-tight text-primary-900 lg:text-5xl">
            Everything you need to{' '}
            <span className="bg-gradient-to-r from-secondary-600 to-accent-500 bg-clip-text text-transparent">
              bid and win
            </span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-gray-500">
            BidStream is engineered for performance, trust, and a seamless experience — whether you're placing your first bid or running your hundredth auction.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <FeatureCard key={feature.id} {...feature} />
          ))}
        </div>

        {/* Bottom trust bar */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-10">
          {[
            { value: '48,000+', label: 'Active users'      },
            { value: '$2.4M+',  label: 'Total auction volume' },
            { value: '12,000+', label: 'Items sold'         },
            { value: '99.4%',   label: 'Positive feedback' },
          ].map(({ value, label }) => (
            <div key={label} className="flex flex-col items-center gap-1">
              <span className="text-3xl font-bold text-primary-900">{value}</span>
              <span className="text-sm font-medium text-gray-400">{label}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Features;
