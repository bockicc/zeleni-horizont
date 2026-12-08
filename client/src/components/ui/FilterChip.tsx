type Props = {
  label: string;
  onRemove: () => void;
  className?: string;
};

export function FilterChip({ label, onRemove, className = '' }: Props) {
  return (
    <span className={`ui-chip ${className}`.trim()}>
      <span className="cursor-default">{label}</span>
      <button
        type="button"
        onClick={onRemove}
        className="ui-chip-remove -my-2 -mr-1 inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full text-text-secondary transition-colors hover:bg-white hover:text-danger focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 motion-reduce:transition-none"
        aria-label={`Ukloni filter: ${label}`}
      >
        <span aria-hidden="true">×</span>
      </button>
    </span>
  );
}
