type Props = { children: string; tone?: 'default' | 'success' | 'warning' | 'danger'; className?: string };
const tones = {
  default: 'bg-bg-secondary/70 text-text-secondary border-border',
  success: 'bg-[#edf5ec] text-success border-[#cfe3cf]',
  warning: 'bg-[#fff5e3] text-warning border-[#f1dfbf]',
  danger: 'bg-[#fdebea] text-danger border-[#f3cccc]',
};
export function Badge({ children, tone = 'default', className = '' }: Props) {
  return <span className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-medium ${tones[tone]} ${className}`.trim()}>{children}</span>;
}
