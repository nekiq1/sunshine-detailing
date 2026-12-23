import type { ReactNode } from 'react';

type SectionHeadingProps = {
  title: ReactNode;
  description?: string;
  align?: 'left' | 'center';
};

export default function SectionHeading({ title, description, align = 'left' }: SectionHeadingProps) {
  return (
    <div className={`section-heading section-heading--${align}`}>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
