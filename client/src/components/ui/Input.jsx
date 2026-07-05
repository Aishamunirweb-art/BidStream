import { forwardRef, useId } from 'react';

// ─── Input ────────────────────────────────────────────────────────────────────

/**
 * Input
 *
 * @param {string}           label        – visible label text
 * @param {string}           error        – error message; sets invalid styles
 * @param {string}           helperText   – supplemental hint below the input
 * @param {React.ReactNode}  leftIcon     – icon rendered inside the left edge
 * @param {React.ReactNode}  rightIcon    – icon rendered inside the right edge
 * @param {boolean}          required     – marks field required (label asterisk + attr)
 * @param {boolean}          disabled
 * @param {boolean}          fullWidth    – w-full on the wrapper; default w-auto
 * @param {string}           className    – merged onto the <input> element
 * @param {string}           id           – overrides the auto-generated id
 * @param {string}           name
 * @param {string}           placeholder
 * @param {string}           type         – defaults to "text"
 * @param {string}           value
 * @param {string}           defaultValue
 * @param {function}         onChange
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
    fullWidth = false,
    className = '',
    id: idProp,
    name,
    placeholder,
    type = 'text',
    value,
    defaultValue,
    onChange,
    ...rest
  },
  ref
) {
  // Stable auto-generated id — only used when caller omits id
  const autoId = useId();
  const inputId   = idProp    || `input-${autoId}`;
  const helperId  = `${inputId}-helper`;
  const errorId   = `${inputId}-error`;

  const hasError  = Boolean(error);
  const hasHelper = Boolean(helperText) && !hasError;

  // aria-describedby points at whichever sub-text is visible
  const describedBy =
    hasError  ? errorId  :
    hasHelper ? helperId :
    undefined;

  // ── Input classes ──────────────────────────────────────────────────────────
  const inputClasses = [
    // Layout
    'block w-full',
    // Shape
    'rounded-lg border',
    // Colours (default)
    'bg-white text-gray-900',
    'placeholder:text-gray-400',
    // Typography
    'text-base leading-snug',
    // Transition
    'transition-colors duration-150',
    // Focus (outline reset + custom ring)
    'outline-none',
    'focus:border-secondary-600 focus:ring-2 focus:ring-secondary-500 focus:ring-offset-0',
    // Error override
    hasError
      ? 'border-danger focus:border-danger focus:ring-danger'
      : 'border-gray-300',
    // Disabled
    disabled ? 'bg-gray-100 cursor-not-allowed text-gray-500' : '',
    // Padding — adjusts for icons
    leftIcon  && rightIcon ? 'pl-10 pr-10 py-2.5' :
    leftIcon               ? 'pl-10 pr-4  py-2.5' :
    rightIcon              ? 'pl-4  pr-10 py-2.5' :
                             'px-4        py-2.5',
    // Caller overrides
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={['flex flex-col gap-1', fullWidth ? 'w-full' : 'w-auto'].join(' ')}>

      {/* Label */}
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
            <span className="ml-0.5 text-danger" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}

      {/* Input wrapper — positions icons */}
      <div className="relative flex items-center">

        {/* Left icon */}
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
          placeholder={placeholder}
          value={value}
          defaultValue={defaultValue}
          onChange={onChange}
          required={required}
          disabled={disabled}
          aria-invalid={hasError ? 'true' : undefined}
          aria-describedby={describedBy}
          aria-required={required ? 'true' : undefined}
          className={inputClasses}
          {...rest}
        />

        {/* Right icon */}
        {rightIcon && (
          <span
            className="pointer-events-none absolute right-3 flex items-center text-gray-400"
            aria-hidden="true"
          >
            {rightIcon}
          </span>
        )}
      </div>

      {/* Error message */}
      {hasError && (
        <p id={errorId} role="alert" className="text-sm text-danger">
          {error}
        </p>
      )}

      {/* Helper text — hidden when error is shown */}
      {hasHelper && (
        <p id={helperId} className="text-sm text-gray-500">
          {helperText}
        </p>
      )}

    </div>
  );
});

export default Input;
