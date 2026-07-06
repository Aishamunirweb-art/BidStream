// ─── ProfileStats ─────────────────────────────────────────────────────────────

/**
 * Horizontal row of 4 stat tiles derived from profile data.
 *
 * @param {object} stats – { auctionsJoined, auctionsWon, watchlistItems, messages }
 */
function ProfileStats({ stats }) {
  const TILES = [
    {
      label: 'Auctions Joined',
      value: stats.auctionsJoined,
      iconBg: 'bg-secondary-100',
      iconColor: 'text-secondary-600',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      ),
    },
    {
      label: 'Auctions Won',
      value: stats.auctionsWon,
      iconBg: 'bg-green-100',
      iconColor: 'text-success',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
      ),
    },
    {
      label: 'Watchlist Items',
      value: stats.watchlistItems,
      iconBg: 'bg-red-50',
      iconColor: 'text-danger',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      ),
    },
    {
      label: 'Messages',
      value: stats.messages,
      iconBg: 'bg-primary-100',
      iconColor: 'text-primary-700',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      {TILES.map(({ label, value, iconBg, iconColor, icon }) => (
        <div
          key={label}
          className="flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-5 shadow-card transition-all duration-150 hover:-translate-y-0.5 hover:shadow-dropdown"
        >
          <div className="flex items-start justify-between gap-2">
            <p className="text-xs font-medium text-gray-500">{label}</p>
            <span className={['flex h-9 w-9 shrink-0 items-center justify-center rounded-xl', iconBg, iconColor].join(' ')}>
              {icon}
            </span>
          </div>
          <p className="text-3xl font-bold tracking-tight text-primary-900">{value}</p>
        </div>
      ))}
    </div>
  );
}

export default ProfileStats;
