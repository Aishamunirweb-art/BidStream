import { Link } from 'react-router-dom';
import { SELLER_QUICK_ACTIONS } from '../../data/seller/SELLER_DASHBOARD_DATA';

// ─── QuickActions ─────────────────────────────────────────────────────────────

/**
 * 2×2 grid of gradient action cards for the Seller Dashboard.
 */
function QuickActions() {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white shadow-card">
      <div className="border-b border-gray-100 px-6 py-4">
        <h3 className="text-base font-bold text-primary-900">Quick Actions</h3>
        <p className="text-xs text-gray-400">Jump to common tasks</p>
      </div>
      <div className="grid grid-cols-2 gap-3 p-5">
        {SELLER_QUICK_ACTIONS.map(({ id, label, href, gradient, icon }) => (
          <Link
            key={id}
            to={href}
            className={[
              'flex flex-col items-center justify-center gap-2.5 rounded-2xl p-5 text-white',
              `bg-gradient-to-br ${gradient}`,
              'transition-all duration-150 hover:-translate-y-1 hover:shadow-dropdown',
              'no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60',
            ].join(' ')}
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/20">
              {icon}
            </span>
            <span className="text-center text-xs font-semibold leading-tight">{label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default QuickActions;
