// ─── DashboardCard ────────────────────────────────────────────────────────────

/**
 * Statistic card used on the Dashboard overview.
 *
 * @param {string}           label      – metric name
 * @param {string}           value      – primary value display
 * @param {string}           trend      – e.g. "+12.4%"
 * @param {'up'|'down'|null} trendDir   – controls trend colour
 * @param {string}           period     – e.g. "vs last month"
 * @param {React.ReactNode}  icon       – icon element
 * @param {string}           iconBg     – Tailwind bg class for the icon container
 * @param {string}           iconColor  – Tailwind text class for the icon
 * @param {string}           className
 */
function DashboardCard({
  label,
  value,
  trend,
  trendDir = null,
  period = 'vs last month',
  icon,
  iconBg   = 'bg-secondary-100',
  iconColor = 'text-secondary-600',
  className = '',
}) {
  const trendColor =
    trendDir === 'up'   ? 'text-success' :
    trendDir === 'down' ? 'text-danger'  :
    'text-gray-400';

  const trendBg =
    trendDir === 'up'   ? 'bg-green-50'  :
    trendDir === 'down' ? 'bg-red-50'    :
    'bg-gray-100';

  const TrendArrow = () => {
    if (!trend) return null;
    return trendDir === 'up' ? (
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="18 15 12 9 6 15" />
      </svg>
    ) : trendDir === 'down' ? (
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="6 9 12 15 18 9" />
      </svg>
    ) : null;
  };

  return (
    <div
      className={[
        'flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-card',
        'transition-all duration-150 hover:shadow-dropdown hover:-translate-y-0.5',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {/* Top row: label + icon */}
      <div className="flex items-start justify-between gap-4">
        <p className="text-sm font-medium text-gray-500">{label}</p>
        {icon && (
          <span className={['flex h-10 w-10 shrink-0 items-center justify-center rounded-xl', iconBg, iconColor].join(' ')}>
            {icon}
          </span>
        )}
      </div>

      {/* Value */}
      <div>
        <p className="text-3xl font-bold tracking-tight text-primary-900">{value}</p>

        {/* Trend */}
        {trend && (
          <div className="mt-2 flex items-center gap-2">
            <span className={['inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold', trendBg, trendColor].join(' ')}>
              <TrendArrow />
              {trend}
            </span>
            {period && (
              <span className="text-xs text-gray-400">{period}</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default DashboardCard;
