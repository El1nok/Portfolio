import type { ReactNode } from 'react';

export function SectionHead({
  id,
  index,
  title,
  description,
  children,
}: {
  id: string;
  index: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <div className="section-head">
      <div>
        <p className="eyebrow eyebrow--signal">{index}</p>
        <h2 className="section-title" id={id}>
          {title}
        </h2>
        {description && <p className="lead">{description}</p>}
      </div>
      {children}
    </div>
  );
}

export function PageIntro({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <header className="shell page-intro">
      <p className="eyebrow eyebrow--signal">{label}</p>
      <h1 className="display">{title}</h1>
      {description && <p className="lead">{description}</p>}
    </header>
  );
}
