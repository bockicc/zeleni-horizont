import { forwardRef, type TextareaHTMLAttributes } from 'react';

type Props = TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string; error?: string };

export const Textarea = forwardRef<HTMLTextAreaElement, Props>(function Textarea({ label, error, id, className = '', ...props }, ref) {
  const inputId = id ?? props.name;
  const errorId = error ? `${inputId}-error` : undefined;
  return (
    <div className="space-y-1.5">
      <label htmlFor={inputId} className="block text-sm font-medium text-text-primary">
        {label}
        {props.required ? <span className="ml-0.5 text-danger" aria-hidden="true"> *</span> : null}
      </label>
      <textarea
        ref={ref}
        id={inputId}
        aria-invalid={!!error}
        aria-describedby={errorId}
        className={`ui-control min-h-[7rem] ${error ? 'ui-control-error' : ''} ${className}`.trim()}
        {...props}
      />
      {error && <p id={errorId} className="text-xs text-danger">{error}</p>}
    </div>
  );
});
