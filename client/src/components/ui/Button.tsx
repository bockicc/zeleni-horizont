import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  loading?: boolean;
  children: ReactNode;
};

const styles: Record<string, string> = {
  primary: 'bg-accent text-white hover:bg-accent-hover border-accent shadow-soft',
  secondary: 'bg-bg-surface/80 text-brand border-border hover:bg-bg-secondary hover:border-brand/30',
  ghost: 'bg-transparent text-text-primary border-transparent hover:bg-bg-secondary',
  danger: 'bg-danger text-white border-danger hover:opacity-90',
};

export function Button({ variant = 'primary', loading = false, className = '', children, disabled, ...props }: Props) {
  return (
    <button
      className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-button border px-5 py-2.5 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${styles[variant]} ${className}`}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && <span className="h-4 w-4 animate-spin rounded-full border-2 border-current/30 border-t-current" aria-hidden="true" />}
      {children}
    </button>
  );
}
