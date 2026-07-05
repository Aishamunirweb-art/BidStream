import { forwardRef } from 'react';

// ─── Style Maps ──────────────────────────────────────────────────────────────

const variantStyles = {
  primary:   'bg-primary-100 text-primary-900',
  secondary: 'bg-secondary-100 text-secondary-600',
  success:   'bg-green-100 text-success',
  warning:   'bg-yellow-100 text-warning',
  danger:    'bg-red-100 text-danger',
  gray:      'bg-gray-100 text-gray-700',
};

const sizeStyles = {
  sm: 'text-xs px-2 py-1',
  md: 'text-sm px-3 py-1.5',
  lg: 'text-base px-4 py-2',
};

// ─── Badge ────────────────────────────────────────────────────────────────────

/**
 * Badge
 *
 * @param {React.ReactNode}                                   children
 * @param {'primary'|'secondary'|'success'|'warning'|'danger'|'gray'} variant  – default "primary"
 * @param {'sm'|'md'|'lg'}                                    size      – default "md"
 * @param {boolean}                                           rounded   – full pill when true; default true
 * @param {string}                                            className – merged after all internal classes
 */
const Badge = forwardRef(function Badge(
  {
    children,
    variant = 'primary',
    size = 'md',
    rounded = true,
    className = '',
    ...rest
  },
  ref
) {
  const classes = [
    // Layout
    'inline-flex items-center justify-center',
    // Typography
    'font-medium whitespace-nowrap',
    // Interaction
    'select-none',
    // Transition
    'transition-colors duration-150',
    // Variant
    variantStyles[variant] ?? variantStyles.primary,
    // Size
    sizeStyles[size] ?? sizeStyles.md,
    // Rounded
    rounded ? 'rounded-full' : 'rounded-md',
    // Caller overrides
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <span
      ref={ref}
      className={classes}
      {...rest}
    >
      {children}
    </span>
  );
});

export default Badge;
