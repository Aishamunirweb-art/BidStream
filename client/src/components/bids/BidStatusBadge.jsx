// ─── Status config ────────────────────────────────────────────────────────────

const STATUS_CONFIG = {
  winning:      { label: 'Winning',      cls: 'bg-green-100 text-success',                  dot: 'bg-success',    pulse: true  },
  outbid:       { label: 'Outbid',       cls: 'bg-red-100 text-danger',                     dot: 'bg-danger',     pulse: false },
  ending_soon:  { label: 'Ending Soon',  cls: 'bg-orange-100 text-orange-600',              dot: 'bg-orange-500', pulse: true  },
  won:          { label: 'Won',          cls: 'bg-secondary-100 text-secondary-600',         dot: 'bg-secondary-600', pulse: false },
  lost:         { label: 'Lost',         cls: 'bg-gray-100 text-gray-500',                  dot: 'bg-gray-400',   pulse: false },
};

// ─── BidStatusBadge ───────────────────────────────────────────────────────────

/**
 * Pill badge for bid status.
 *
 * @param {'winning'|'outbid'|'ending_soon'|'won'|'lost'} status
 * @param {'sm'|'md'} size
 */
function BidStatusBadge({ status, size = 'md' }) {
  const cfg = STATUS_CONFIG[status] ?? STATUS_CONFIG.lost;

  return (
    <span
      className={[
        'inline-flex items-center gap-1.5 rounded-full font-semibold',
        size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-xs',
        cfg.cls,
      ].join(' ')}
    >
      {/* Indicator dot */}
      <span className="relative flex h-1.5 w-1.5 shrink-0">
        {cfg.pulse && (
          <span className={['absolute inline-flex h-full w-full animate-ping rounded-full opacity-60', cfg.dot].join(' ')} />
        )}
        <span className={['relative inline-flex h-1.5 w-1.5 rounded-full', cfg.dot].join(' ')} />
      </span>
      {cfg.label}
    </span>
  );
}

export default BidStatusBadge;
