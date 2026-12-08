import { forwardRef, type InputHTMLAttributes } from 'react';

type Props = InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string; hint?: string };

export const Input = forwardRef<HTMLInputElement, Props>(function Input({ label, error, hint, id, className = '', ...props }, ref) {
  const inputId = id ?? props.name;
  const errorId = error ? `${inputId}-error` : undefined;
  return (
    <div className="space-y-1.5">
      <label htmlFor={inputId} className="block text-sm font-medium text-text-primary">
        {label}
        {props.required ? <span className="ml-0.5 text-danger" aria-hidden="true"> *</span> : null}
      </label>
      <input
        ref={ref}
        id={inputId}
        aria-invalid={!!error}
        aria-describedby={errorId}
        className={`ui-control ${error ? 'ui-control-error' : ''} ${className}`.trim()}
        {...props}
      />
      {hint && !error && <p className="text-xs text-text-secondary">{hint}</p>}
      {error && <p id={errorId} className="text-xs text-danger">{error}</p>}
    </div>
  );
});
