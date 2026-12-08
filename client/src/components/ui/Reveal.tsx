import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from 'react';

type Props = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  delay?: number;
  threshold?: number;
  style?: CSSProperties;
};

export function Reveal({ as: Tag = 'div', children, className = '', delay = 0, threshold = 0.12, style }: Props) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      el.dataset.reveal = 'visible';
      return;
    }
    el.dataset.reveal = 'pending';
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.dataset.reveal = 'visible';
            obs.unobserve(el);
          }
        }
      },
      { threshold, rootMargin: '0px 0px -10% 0px' },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  const mergedStyle = delay ? { ...style, transitionDelay: `${delay}ms` } : style;
  return (
    <Tag ref={ref as any} className={`reveal ${className}`.trim()} style={mergedStyle}>
      {children}
    </Tag>
  );
}