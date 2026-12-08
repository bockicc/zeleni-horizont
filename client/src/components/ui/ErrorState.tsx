import { Link } from 'react-router-dom';
import { Button } from './Button';

type Action = { label: string; href?: string; onClick?: () => void };

type Props = {
  title?: string;
  description?: string;
  onRetry?: () => void;
  retryLabel?: string;
  secondaryAction?: Action;
  tertiaryAction?: Action;
};

function ActionButton({ action, primary = false }: { action: Action; primary?: boolean }) {
  const className = primary
    ? 'inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-button border border-brand/30 bg-bg-surface px-5 py-2.5 text-sm font-medium text-brand transition-colors hover:bg-bg-secondary'
    : 'inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-button border border-border bg-bg-surface px-5 py-2.5 text-sm font-medium text-text-primary transition-colors hover:bg-bg-secondary';
  if (action.href) return <Link to={action.href} className={className}>{action.label}</Link>;
  if (action.onClick) return <Button variant="secondary" onClick={action.onClick}>{action.label}</Button>;
  return null;
}

export function ErrorState({
  title = 'Došlo je do greške',
  description = 'Pokušajte ponovo.',
  onRetry,
  retryLabel = 'Pokušaj ponovo',
  secondaryAction,
  tertiaryAction,
}: Props) {
  const hasActions = onRetry || secondaryAction || tertiaryAction;
  return (
    <div className="rounded-[1.5rem_0.75rem_1.5rem_0.75rem] border border-[#f3cccc] bg-[#fdebea]/40 px-6 py-12 text-center shadow-soft" role="alert">
      <h3 className="text-xl text-text-primary">{title}</h3>
      <p className="mt-2 text-sm text-text-secondary">{description}</p>
      {hasActions && (
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          {onRetry && <Button variant="secondary" onClick={onRetry}>{retryLabel}</Button>}
          {secondaryAction && <ActionButton action={secondaryAction} primary />}
          {tertiaryAction && <ActionButton action={tertiaryAction} />}
        </div>
      )}
    </div>
  );
}
