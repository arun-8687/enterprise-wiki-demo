import { BRAND } from '../../lib/search-index';
import { APP_ROOT } from '../../lib/nav';

const COLUMNS = [
  { title: 'Business', links: [['Overview', `${APP_ROOT}/business/overview`], ['Requirements', `${APP_ROOT}/business/requirements`], ['Process Flows', `${APP_ROOT}/business/process-flows`]] },
  { title: 'Shared', links: [['Conventions', `${APP_ROOT}/shared/conventions`], ['Glossary', `${APP_ROOT}/shared/glossary`], ['Open Questions', `${APP_ROOT}/shared/open-questions`]] },
  { title: 'Technical', links: [['Architecture', `${APP_ROOT}/technical/architecture-overview`], ['API Contracts', `${APP_ROOT}/technical/api-contracts`], ['Failure Modes', `${APP_ROOT}/technical/failure-modes`]] },
];

export function Footer() {
  return (
    <footer className="mt-16 border-t border-border pt-10 text-sm">
      <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
        <div className="col-span-2 sm:col-span-1">
          <div className="flex items-center gap-2 font-bold text-ink">
            <span className="grid h-6 w-6 place-items-center rounded bg-primary text-xs text-white">{BRAND.initial}</span>
            {BRAND.name}
          </div>
          <p className="mt-3 text-muted">{BRAND.tagline}</p>
        </div>
        {COLUMNS.map((col) => (
          <div key={col.title}>
            <p className="mb-3 font-semibold text-ink">{col.title}</p>
            <ul className="space-y-2">
              {col.links.map(([label, href]) => (
                <li key={label}>
                  <a href={href} className="text-muted hover:text-primary">{label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-10 border-t border-border pt-6 text-faint">
        Maintained by {BRAND.company}. © {new Date().getFullYear()} · Internal use only.
      </div>
    </footer>
  );
}
