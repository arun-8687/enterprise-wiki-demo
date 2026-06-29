import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { FileText } from 'lucide-react';
import { Breadcrumbs } from '../layout/Breadcrumbs';
import { Pager } from '../layout/Pager';
import { BRAND } from '../../lib/search-index';

export function Doc({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  const { pathname } = useLocation();
  return (
    <>
      <Breadcrumbs path={pathname} title={title} />
      <h1 className="text-h1 text-ink">{title}</h1>
      {description && <p className="mt-3 text-lg leading-relaxed text-muted">{description}</p>}
      <div className="mt-8">{children}</div>
      <div className="mt-10 flex flex-col gap-3 text-sm sm:flex-row sm:items-center sm:justify-between">
        <a
          href={BRAND.links.sourceLibrary}
          className="inline-flex items-center gap-1.5 text-primary hover:underline"
        >
          <FileText size={14} /> Source markdown
        </a>
        <span className="text-faint">Maintained by app owners in {BRAND.company}</span>
      </div>
      <Pager path={pathname} />
    </>
  );
}
