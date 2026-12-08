type Props = { title: string; description?: string; align?: 'left' | 'center'; dark?: boolean; className?: string };

export function SectionHeading({ title, description, align = 'left', dark = false, className = '' }: Props) {
  const alignCls = align === 'center' ? 'text-center mx-auto' : '';
  return (
    <div className={`max-w-2xl ${alignCls} ${className}`.trim()}>
      <h2 className={`text-3xl md:text-4xl lg:text-[2.75rem] lg:leading-[1.05] ${dark ? 'text-text-inverse' : 'text-text-primary'}`}>{title}</h2>
      {description && <p className={`mt-4 text-base leading-relaxed ${dark ? 'text-text-inverse/78' : 'text-text-secondary'}`}>{description}</p>}
    </div>
  );
}
