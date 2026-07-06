// ─── ToggleSwitch ─────────────────────────────────────────────────────────────

/**
 * Accessible toggle switch with label and optional description.
 *
 * @param {string}   id          – unique id connecting label to input
 * @param {string}   label       – primary label text
 * @param {string}   description – optional supporting text
 * @param {boolean}  checked     – controlled value
 * @param {function} onChange    – (checked: boolean) => void
 * @param {boolean}  disabled
 */
function ToggleSwitch({ id, label, description, checked, onChange, disabled = false }) {
  return (
    <div className="flex items-start justify-between gap-4 py-4 border-b border-gray-100 last:border-0">
      {/* Label side */}
      <div className="flex-1 min-w-0">
        <label
          htmlFor={id}
          className={['block text-sm font-semibold select-none', disabled ? 'text-gray-400' : 'text-gray-800 cursor-pointer'].join(' ')}
        >
          {label}
        </label>
        {description && (
          <p className="mt-0.5 text-xs leading-relaxed text-gray-400">{description}</p>
        )}
      </div>

      {/* Toggle */}
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => !disabled && onChange(!checked)}
        className={[
          'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-500/50 focus-visible:ring-offset-2',
          disabled
            ? 'cursor-not-allowed opacity-40 bg-gray-200'
            : checked
            ? 'bg-secondary-600'
            : 'bg-gray-200 hover:bg-gray-300',
        ].join(' ')}
      >
        <span
          className={[
            'inline-block h-4 w-4 transform rounded-full bg-white shadow-card transition-transform duration-200',
            checked ? 'translate-x-6' : 'translate-x-1',
          ].join(' ')}
        />
      </button>
    </div>
  );
}

export default ToggleSwitch;
