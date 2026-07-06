import { forwardRef } from 'react';

// ─── Style Maps ──────────────────────────────────────────────────────────────

const variantStyles = {
  primary:
    'bg-primary-900 text-white hover:bg-primary-700 active:bg-primary-900',
  secondary:
    'bg-secondary-600 text-white hover:bg-secondary-500 active:bg-secondary-600',
  outline:
    'border border-primary-900 text-primary-900 bg-white hover:bg-primary-100 active:bg-primary-100',
  ghost:
    'bg-transparent text-primary-900 hover:bg-primary-100 active:bg-primary-100',
  danger:
    'bg-danger text-white hover:opacity-90 active:opacity-100',
};

const sizeStyles = {
  sm: 'px-3 py-2 text-sm',
  md: 'px-5 py-2.5 text-base',
  lg: 'px-6 py-3 text-lg',
};

// ─── Spinner ──────────────────────────────────────────────────────────────────

function Spinner() {
  return (
    <svg
      className="h-4 w-4 shrink-0 animate-spin text-current"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
      />
    </svg>
  );
}

// ─── Button ───────────────────────────────────────────────────────────────────

/**
 * Button
 *
 * @param {'primary'|'secondary'|'outline'|'ghost'|'danger'} variant
 * @param {'sm'|'md'|'lg'} size
 * @param {boolean} loading   – shows spinner, disables interaction
 * @param {boolean} disabled
 * @param {boolean} fullWidth
 * @param {React.ReactNode} leftIcon   – rendered before children (replaced by spinner when loading)
 * @param {React.ReactNode} rightIcon  – rendered after children
 * @param {string} className           – merged after all internal classes
 * @param {'button'|'submit'|'reset'} type
 */
const Button = forwardRef(function Button(
  {
    variant = 'primary',
    size = 'md',
    loading = false,
    disabled = false,
    fullWidth = false,
    leftIcon,
    rightIcon,
    children,
    className = '',
    type = 'button',
    onClick,
    ...rest
  },
  ref
) {
  const isDisabled = disabled || loading;

  const classes = [
    // Layout
    'inline-flex items-center justify-center gap-2',
    // Shape
    'rounded-lg',
    // Typography
    'font-medium',
    // Transition
    'transition-all duration-150',
    // Focus ring
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-500 focus-visible:ring-offset-2',
    // Disabled state
    'disabled:opacity-50 disabled:pointer-events-none',
    // Variant
    variantStyles[variant] ?? variantStyles.primary,
    // Size
    sizeStyles[size] ?? sizeStyles.md,
    // Width
    fullWidth ? 'w-full' : 'w-auto',
    // Caller overrides
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      ref={ref}
      type={type}
      className={classes}
      disabled={isDisabled}
      aria-busy={loading ? 'true' : undefined}
      aria-disabled={isDisabled ? 'true' : undefined}
      onClick={isDisabled ? undefined : onClick}
      {...rest}
    >
      {/* Left slot: spinner takes over when loading */}
      {loading ? <Spinner /> : leftIcon ?? null}

      {/* Label */}
      {children}

      {/* Right slot: hidden while loading to avoid layout shift */}
      {!loading && rightIcon ? rightIcon : null}
    </button>
  );
});

export default Button;
