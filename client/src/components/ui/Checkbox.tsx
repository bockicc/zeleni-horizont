import { forwardRef, type InputHTMLAttributes } from 'react';

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & { label: string; error?: string };

export const Checkbox = forwardRef<HTMLInputElement, Props>(function Checkbox({ label, error, id, className = '', ...props }, ref) {
  const inputId = id ?? props.name;
  const errorId = error ? `${inputId}-error` : undefined;
  return (
    <div className="space-y-1.5">
      <label className="flex cursor-pointer items-start gap-3 text-sm text-text-secondary">
        <input ref={ref} id={inputId} type="checkbox" aria-invalid={!!error} aria-describedby={errorId} className={`mt-1 h-4 w-4 cursor-pointer rounded border-border text-brand accent-[#2F5B3A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${className}`.trim()} {...props} />
        <span className="cursor-pointer">
          {label}
          {props.required ? <span className="ml-0.5 text-danger" aria-hidden="true"> *</span> : null}
        </span>
      </label>
      {error && <p id={errorId} className="text-xs text-danger">{error}</p>}
    </div>
  );
});
