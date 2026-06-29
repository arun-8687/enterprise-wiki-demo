import { cn } from '../../lib/cn';
import { useScrollSpy } from '../../hooks/useScrollSpy';
import type { HeadingItem } from '../../hooks/useHeadings';

export function TableOfContents({ headings }: { headings: HeadingItem[] }) {
  const activeId = useScrollSpy(headings.map((h) => h.id));
  if (headings.length === 0) return null;
  return (
    <nav aria-label="On this page">
      <p className="mb-3 text-[0.7rem] font-semibold uppercase tracking-wider text-faint">On this page</p>
      <ul className="space-y-1 text-sm">
        {headings.map((h) => (
          <li key={h.id}>
            <a
              href={`#${h.id}`}
              className={cn(
                'block border-l-2 py-1 leading-snug transition-colors',
                h.level === 3 ? 'pl-6' : 'pl-3',
                activeId === h.id
                  ? 'border-primary font-medium text-primary'
                  : 'border-transparent text-muted hover:text-ink',
              )}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
