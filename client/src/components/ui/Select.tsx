import { forwardRef, type SelectHTMLAttributes } from 'react';

type Props = SelectHTMLAttributes<HTMLSelectElement> & { label: string; error?: string; options: { value: string; label: string }[] };

export const Select = forwardRef<HTMLSelectElement, Props>(function Select({ label, error, id, options, className = '', ...props }, ref) {
  const inputId = id ?? props.name;
  const errorId = error ? `${inputId}-error` : undefined;
  return (
    <div className="space-y-1.5">
      <label htmlFor={inputId} className="block text-sm font-medium text-text-primary">
        {label}
        {props.required ? <span className="ml-0.5 text-danger" aria-hidden="true"> *</span> : null}
      </label>
      <select
        ref={ref}
        id={inputId}
        aria-invalid={!!error}
        aria-describedby={errorId}
        className={`ui-control ${error ? 'ui-control-error' : ''} ${className}`.trim()}
        {...props}
      >
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
      {error && <p id={errorId} className="text-xs text-danger">{error}</p>}
    </div>
  );
});
