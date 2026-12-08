type Props = {
  value: number;
  min?: number;
  max?: number;
  onChange: (next: number) => void;
  disabled?: boolean;
  label?: string;
  id?: string;
  className?: string;
};

export function QuantityStepper({ value, min = 1, max = 9999, onChange, disabled = false, label = 'Količina', id, className = '' }: Props) {
  const atMin = disabled || value <= min;
  const atMax = disabled || value >= max;
  return (
    <div className={`inline-flex items-center rounded-button border border-border bg-bg-surface ${className}`.trim()}>
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={atMin}
        className="inline-flex h-11 w-11 cursor-pointer items-center justify-center text-text-primary transition-colors hover:bg-bg-secondary disabled:cursor-not-allowed disabled:opacity-40"
        aria-label="Smanji količinu"
      >
        −
      </button>
      <label className="sr-only" htmlFor={id}> {label}</label>
      <input
        id={id}
        type="number"
        min={min}
        max={max}
        value={value}
        disabled={disabled}
        onChange={(e) => {
          const n = Math.floor(Number(e.target.value));
          if (Number.isFinite(n)) onChange(Math.min(max, Math.max(min, n)));
        }}
        className="h-11 w-16 border-x border-border bg-transparent px-1 text-center text-sm text-text-primary [appearance:textfield] disabled:cursor-not-allowed disabled:opacity-50 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
      />
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={atMax}
        className="inline-flex h-11 w-11 cursor-pointer items-center justify-center text-text-primary transition-colors hover:bg-bg-secondary disabled:cursor-not-allowed disabled:opacity-40"
        aria-label="Povećaj količinu"
      >
        +
      </button>
    </div>
  );
}
