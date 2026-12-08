export function Skeleton({ className = '' }: { className?: string }) {
  return <div className={`animate-pulse rounded-[1rem_0.4rem_1rem_0.4rem] bg-bg-secondary/80 ${className}`} aria-hidden="true" />;
}
