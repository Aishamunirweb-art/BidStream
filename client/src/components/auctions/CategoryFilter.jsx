import { CATEGORIES } from './AUCTIONS_DATA';

// ─── CategoryFilter ───────────────────────────────────────────────────────────

/**
 * Horizontal scrollable pill row for category selection.
 *
 * @param {string}   selected   – currently active category
 * @param {function} onChange   – (category: string) => void
 */
function CategoryFilter({ selected, onChange }) {
  return (
    <div
      className="flex items-center gap-2 overflow-x-auto pb-0.5"
      role="group"
      aria-label="Filter by category"
    >
      {CATEGORIES.map((cat) => {
        const isActive = selected === cat;
        return (
          <button
            key={cat}
            type="button"
            onClick={() => onChange(cat)}
            aria-pressed={isActive}
            className={[
              'shrink-0 rounded-full px-4 py-1.5 text-sm font-medium',
              'transition-all duration-150',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-500/40',
              isActive
                ? 'bg-secondary-600 text-white shadow-card'
                : 'border border-gray-200 bg-white text-gray-600 hover:border-secondary-600/40 hover:text-secondary-600',
            ].join(' ')}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}

export default CategoryFilter;
