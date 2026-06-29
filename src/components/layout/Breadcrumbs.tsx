import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { APP_ID, APP_TITLE, sectionForPath } from '../../lib/nav';

export function Breadcrumbs({ path, title }: { path: string; title: string }) {
  const section = sectionForPath(path);
  const isAppRoot = path === `/apps/${APP_ID}`;

  return (
    <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-sm text-faint">
      <Link to="/" className="hover:text-ink">Home</Link>
      <ChevronRight size={14} />
      <Link to={`/apps/${APP_ID}`} className="hover:text-ink">{APP_TITLE}</Link>
      {section && (
        <>
          <ChevronRight size={14} />
          <span>{section}</span>
        </>
      )}
      {!isAppRoot && (
        <>
          <ChevronRight size={14} />
          <span className="text-muted">{title}</span>
        </>
      )}
    </nav>
  );
}
