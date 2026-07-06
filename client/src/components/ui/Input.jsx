import { forwardRef, useId } from 'react';

/**
 * Reusable Input Component
 */

const Input = forwardRef(function Input(
  {
    label,
    error,
    helperText,
    leftIcon,
    rightIcon,
    required = false,
    disabled = false,
    readOnly = false,
    fullWidth = false,
    className = '',
    id: idProp,
    name,
    placeholder,
    type = 'text',
    value,
    defaultValue,
    onChange,
    autoComplete,
    ...rest
  },
  ref
) {
  const autoId = useId();
  const inputId = idProp || `input-${autoId}`;

  const helperId = `${inputId}-helper`;
  const errorId = `${inputId}-error`;

  const hasError = Boolean(error);
  const hasHelper = Boolean(helperText) && !hasError;

  const describedBy = hasError
    ? errorId
    : hasHelper
    ? helperId
    : undefined;

  const inputClasses = [
    // Layout
    'block w-full',

    // Shape
    'rounded-lg border',

    // Colors
    'bg-white text-gray-900',
    'placeholder:text-gray-400',

    // Typography
    'text-base leading-snug',

    // Animation
    'transition-all duration-150',

    // Focus
    'outline-none',
    'focus:border-secondary-600',
    'focus:ring-2',
    'focus:ring-secondary-500',
    'focus:ring-offset-2',

    // Error
    hasError
      ? 'border-danger focus:border-danger focus:ring-danger'
      : 'border-gray-300',

    // Disabled
    disabled
      ? 'bg-gray-100 cursor-not-allowed text-gray-500'
      : '',

    // Read Only
    readOnly
      ? 'bg-gray-50 cursor-default'
      : '',

    // Dynamic Padding
    leftIcon && rightIcon
      ? 'pl-10 pr-10 py-2.5'
      : leftIcon
      ? 'pl-10 pr-4 py-2.5'
      : rightIcon
      ? 'pl-4 pr-10 py-2.5'
      : 'px-4 py-2.5',

    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={[
        'flex flex-col gap-1.5',
        fullWidth ? 'w-full' : 'w-auto',
      ].join(' ')}
    >
      {label && (
        <label
          htmlFor={inputId}
          className={[
            'text-sm font-medium',
            hasError ? 'text-danger' : 'text-gray-700',
          ].join(' ')}
        >
          {label}

          {required && (
            <span
              className="ml-0.5 text-danger"
              aria-hidden="true"
            >
              *
            </span>
          )}
        </label>
      )}

      <div className="relative flex items-center">
        {leftIcon && (
          <span
            className="pointer-events-none absolute left-3 flex items-center text-gray-400"
            aria-hidden="true"
          >
            {leftIcon}
          </span>
        )}

        <input
          ref={ref}
          id={inputId}
          name={name}
          type={type}
          value={value}
          defaultValue={defaultValue}
          placeholder={placeholder}
          onChange={onChange}
          required={required}
          disabled={disabled}
          readOnly={readOnly}
          autoComplete={autoComplete}
          aria-invalid={hasError || undefined}
          aria-describedby={describedBy}
          aria-required={required || undefined}
          className={inputClasses}
          {...rest}
        />

        {rightIcon && (
          <span
            className="pointer-events-none absolute right-3 flex items-center text-gray-400"
            aria-hidden="true"
          >
            {rightIcon}
          </span>
        )}
      </div>

      {hasError && (
        <p
          id={errorId}
          role="alert"
          className="text-sm text-danger"
        >
          {error}
        </p>
      )}

      {hasHelper && (
        <p
          id={helperId}
          className="text-sm text-gray-500"
        >
          {helperText}
        </p>
      )}
    </div>
  );
});

export default Input;