import { forwardRef } from 'react';

// ─── Table ────────────────────────────────────────────────────────────────────

/**
 * Table
 *
 * @param {Array<{key: string, header: string, render?: (row) => JSX.Element}>} columns
 * @param {Array<object>}  data          – row data; each object keyed by column.key
 * @param {boolean}        loading       – shows loading state when true
 * @param {string}         emptyMessage  – shown when data is empty; default "No data available."
 * @param {boolean}        striped       – alternates row background; default false
 * @param {boolean}        hover         – highlights row on hover; default true
 * @param {boolean}        compact       – reduces cell vertical padding; default false
 * @param {string}         className     – merged onto the outer wrapper
 */
const Table = forwardRef(function Table(
  {
    columns = [],
    data = [],
    loading = false,
    emptyMessage = 'No data available.',
    striped = false,
    hover = true,
    compact = false,
    className = '',
  },
  ref
) {
  // ── Derived class fragments ────────────────────────────────────────────────

  const cellPadding = compact ? 'py-2' : 'py-4';

  const wrapperClasses = [
    'overflow-x-auto',
    'rounded-lg',
    'border border-gray-200',
    'bg-white',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  // ── Loading state ──────────────────────────────────────────────────────────

  if (loading) {
    return (
      <div ref={ref} className={wrapperClasses}>
        <div className="flex items-center justify-center px-6 py-12 text-sm text-gray-500">
          Loading...
        </div>
      </div>
    );
  }

  // ── Empty state ────────────────────────────────────────────────────────────

  if (data.length === 0) {
    return (
      <div ref={ref} className={wrapperClasses}>
        <div className="flex items-center justify-center px-6 py-12 text-sm text-gray-500">
          {emptyMessage}
        </div>
      </div>
    );
  }

  // ── Full table ─────────────────────────────────────────────────────────────

  return (
    <div ref={ref} className={wrapperClasses}>
      <table className="min-w-full border-collapse">

        {/* Head */}
        <thead className="bg-gray-50">
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                scope="col"
                className={[
                  'text-left',
                  'font-semibold',
                  'text-primary-900',
                  'px-6',
                  'py-3',
                  'border-b border-gray-200',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>

        {/* Body */}
        <tbody>
          {data.map((row, rowIndex) => {
            const isEven = rowIndex % 2 === 0;

            const rowClasses = [
              // Striped alternating background
              striped ? (isEven ? 'bg-white' : 'bg-gray-50') : 'bg-white',
              // Hover highlight
              hover ? 'hover:bg-primary-100' : '',
              // Smooth transition for hover
              'transition-colors duration-150',
            ]
              .filter(Boolean)
              .join(' ');

            return (
              <tr key={rowIndex} className={rowClasses}>
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={[
                      'px-6',
                      cellPadding,
                      'text-gray-700',
                      'border-b border-gray-100',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                  >
                    {col.render ? col.render(row) : row[col.key]}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>

      </table>
    </div>
  );
});

export default Table;
