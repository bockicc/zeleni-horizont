import { Button } from './Button';
type Props = { title: string; description?: string; actionLabel?: string; onAction?: () => void };
export function EmptyState({ title, description, actionLabel, onAction }: Props) {
  return (
    <div className="rounded-[1.5rem_0.75rem_1.5rem_0.75rem] border border-border bg-bg-surface/60 px-6 py-12 text-center shadow-soft">
      <h3 className="text-xl text-text-primary">{title}</h3>
      {description && <p className="mt-2 text-sm text-text-secondary">{description}</p>}
      {actionLabel && onAction && <div className="mt-5"><Button variant="secondary" onClick={onAction}>{actionLabel}</Button></div>}
    </div>
  );
}
