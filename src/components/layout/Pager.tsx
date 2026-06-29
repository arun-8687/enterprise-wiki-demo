import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { pagerFor } from '../../lib/nav';

export function Pager({ path }: { path: string }) {
  const { prev, next } = pagerFor(path);
  return (
    <nav className="mt-12 grid grid-cols-1 gap-4 border-t border-border pt-6 sm:grid-cols-2">
      {prev ? (
        <Link
          to={prev.path}
          className="group flex flex-col rounded-xl border border-border p-4 hover:border-primary"
        >
          <span className="flex items-center gap-1 text-xs text-faint"><ArrowLeft size={13} /> Previous</span>
          <span className="mt-1 font-medium text-ink group-hover:text-primary">{prev.title}</span>
        </Link>
      ) : (
        <span />
      )}
      {next && (
        <Link
          to={next.path}
          className="group flex flex-col rounded-xl border border-border p-4 text-right hover:border-primary sm:col-start-2"
        >
          <span className="flex items-center justify-end gap-1 text-xs text-faint">Next <ArrowRight size={13} /></span>
          <span className="mt-1 font-medium text-ink group-hover:text-primary">{next.title}</span>
        </Link>
      )}
    </nav>
  );
}
