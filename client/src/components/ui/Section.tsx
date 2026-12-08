import type { ReactNode } from 'react';

type Props = {
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  as?: 'section' | 'div';
  id?: string;
};

export function Section({ children, className = '', containerClassName = '', as: Tag = 'section', id }: Props) {
  return (
    <Tag id={id} className={className}>
      <div className={`mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 ${containerClassName}`.trim()}>{children}</div>
    </Tag>
  );
}
