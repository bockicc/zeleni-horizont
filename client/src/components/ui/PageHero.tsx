import { useEffect, useRef, type ReactNode } from 'react';

type Props = {
  image: string;
  imageAlt?: string;
  align?: 'left' | 'center';
  size?: 'home' | 'default' | 'compact';
  children: ReactNode;
  imagePosition?: string;
  wide?: boolean;
  imgClassName?: string;
  parallax?: boolean;
};

export function PageHero({ image, imageAlt = '', align = 'left', size = 'default', children, imagePosition = 'center', wide = false, imgClassName = '', parallax = false }: Props) {
  const minH = size === 'home' ? 'min-h-[100svh]' : size === 'compact' ? 'min-h-[52svh] md:min-h-[58svh]' : 'min-h-[68svh] md:min-h-[74svh]';
  const alignCls = align === 'center' ? 'items-center text-center' : 'items-end';
  const contentAlign = align === 'center' ? 'mx-auto items-center' : '';
  const contentWidth = wide ? 'max-w-none' : 'max-w-4xl';
  const sectionRef = useRef<HTMLElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (!parallax) return;
    const section = sectionRef.current;
    const img = imgRef.current;
    if (!section || !img) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const desktop = window.matchMedia('(min-width: 1024px)').matches;
    if (reduce || !desktop) {
      img.style.transform = '';
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const progress = Math.min(Math.max(-rect.top / (rect.height + vh), 0), 1);
      const shift = Math.round(progress * 48); // subtle, transform-only
      img.style.transform = `translate3d(0, ${shift}px, 0) scale(1.06)`;
    };
    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(update);
    };

    img.style.willChange = 'transform';
    img.style.transform = 'translate3d(0, 0, 0) scale(1.06)';
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
      img.style.transform = '';
      img.style.willChange = '';
    };
  }, [parallax]);

  return (
    <section ref={sectionRef} className={`relative isolate flex ${minH} overflow-hidden bg-bg-deep text-text-inverse`}>
      <img
        ref={imgRef}
        src={image}
        alt={imageAlt}
        aria-hidden={imageAlt ? undefined : true}
        width="1920"
        height="1280"
        fetchPriority="high"
        decoding="async"
        className={`absolute inset-0 h-full w-full object-cover ${imgClassName}`.trim()}
        style={{ objectPosition: imagePosition, ...(parallax ? { transform: 'translate3d(0, 0, 0) scale(1.06)' } : {}) }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#141f18]/84 via-[#1c2a21]/60 to-[#1c2a21]/30" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#141f18]/74 via-[#141f18]/10 to-[#141f18]/34" aria-hidden="true" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#141f18]/55 to-transparent" aria-hidden="true" />
      <div className={`absolute inset-x-0 bottom-0 ${size === 'home' ? 'h-24 bg-gradient-to-t from-[#141f18]/35 to-transparent' : 'h-28 bg-gradient-to-t from-bg-primary/55 via-bg-primary/15 to-transparent'}`} aria-hidden="true" />

      <div className={`relative mx-auto flex w-full max-w-[1440px] px-4 pb-12 pt-[calc(6.75rem+env(safe-area-inset-top,0px))] sm:px-6 sm:pb-14 lg:px-8 ${size === 'home' ? 'lg:pb-20' : 'lg:pb-14'} lg:pt-[calc(8.5rem+env(safe-area-inset-top,0px))] ${alignCls}`}>
        <div className={`flex w-full ${contentWidth} flex-col ${contentAlign}`}>
          {children}
        </div>
      </div>
    </section>
  );
}
