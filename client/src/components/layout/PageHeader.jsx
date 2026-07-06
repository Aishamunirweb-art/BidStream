// ─── PageHeader ───────────────────────────────────────────────────────────────

/**
 * Reusable page-level header with title, optional breadcrumb, and an action slot.
 *
 * @param {string}           title
 * @param {string}           subtitle
 * @param {Array<{label, href}>} breadcrumbs  – renders a simple breadcrumb trail
 * @param {React.ReactNode}  actions          – right-side slot (buttons, filters, etc.)
 * @param {string}           className
 */
function PageHeader({ title, subtitle, breadcrumbs = [], actions, className = '' }) {
  return (
    <div
      className={[
        'mb-6 flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {/* ── Left: title block ── */}
      <div>
        {/* Breadcrumbs */}
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-1.5 flex items-center gap-1.5">
            {breadcrumbs.map(({ label, href }, index) => (
              <span key={label} className="flex items-center gap-1.5">
                {index > 0 && (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                )}
                {href ? (
                  <a
                    href={href}
                    className="text-xs font-medium text-gray-400 transition-colors duration-150 hover:text-gray-600 no-underline"
                  >
                    {label}
                  </a>
                ) : (
                  <span className="text-xs font-medium text-gray-600">{label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        {/* Title */}
        <h2 className="font-display text-2xl font-bold tracking-tight text-primary-900">
          {title}
        </h2>

        {/* Subtitle */}
        {subtitle && (
          <p className="mt-1 text-sm text-gray-500">{subtitle}</p>
        )}
      </div>

      {/* ── Right: actions slot ── */}
      {actions && (
        <div className="mt-3 flex shrink-0 flex-wrap items-center gap-2 sm:mt-0">
          {actions}
        </div>
      )}
    </div>
  );
}

export default PageHeader;
