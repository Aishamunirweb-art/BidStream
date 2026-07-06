import { SELLER_ACTIVITY } from '../../data/seller/SELLER_DASHBOARD_DATA';

// ─── Activity type → icon map ─────────────────────────────────────────────────

const TYPE_ICONS = {
  bid: (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  ),
  payment: (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="12" y1="1" x2="12" y2="23" />
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  ),
  ended: (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  ),
  created: (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  ),
};

// ─── RecentActivity ───────────────────────────────────────────────────────────

/**
 * Timeline list of recent seller activity events.
 */
function RecentActivity() {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white shadow-card">
      <div className="border-b border-gray-100 px-6 py-4">
        <h3 className="text-base font-bold text-primary-900">Recent Activity</h3>
        <p className="text-xs text-gray-400">Latest events across your auctions</p>
      </div>
      <ul className="divide-y divide-gray-100">
        {SELLER_ACTIVITY.map((item) => (
          <li key={item.id} className="flex items-start gap-3 px-6 py-3.5 transition-colors duration-150 hover:bg-gray-50">
            {/* Coloured dot + tiny icon */}
            <span className={['mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white', item.color].join(' ')}>
              {TYPE_ICONS[item.type] ?? TYPE_ICONS.bid}
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-sm leading-snug text-gray-700">{item.text}</p>
              <p className="mt-0.5 text-xs text-gray-400">{item.time}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default RecentActivity;
