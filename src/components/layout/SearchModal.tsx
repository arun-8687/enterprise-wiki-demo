import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, CornerDownLeft } from 'lucide-react';
import { docPages } from '../../content/registry';
import { useLockBody } from '../../hooks/useLockBody';
import { sectionForPath } from '../../lib/nav';

const SEARCHABLE_DOCS = docPages.map((doc) => {
  const section = sectionForPath(doc.path) ?? 'App';
  return {
    title: doc.title,
    path: doc.path,
    description: doc.description,
    section,
    haystack: [doc.title, doc.description, section, doc.path, doc.searchText].filter(Boolean).join(' ').toLowerCase(),
  };
});

function scoreDoc(doc: (typeof SEARCHABLE_DOCS)[number], terms: string[]) {
  const title = doc.title.toLowerCase();
  const description = doc.description?.toLowerCase() ?? '';
  const section = doc.section.toLowerCase();
  const allTermsMatch = terms.every((term) => doc.haystack.includes(term));
  if (!allTermsMatch) return 0;

  return terms.reduce((score, term) => {
    if (title.startsWith(term)) return score + 80;
    if (title.includes(term)) return score + 60;
    if (section.includes(term)) return score + 45;
    if (description.includes(term)) return score + 35;
    return score + 15;
  }, 0);
}

export function SearchModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState('');
  const navigate = useNavigate();
  useLockBody(open);

  useEffect(() => {
    if (!open) setQ('');
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const terms = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (terms.length === 0) return SEARCHABLE_DOCS.slice(0, 8);

    return SEARCHABLE_DOCS.map((doc) => ({ doc, score: scoreDoc(doc, terms) }))
      .filter((result) => result.score > 0)
      .sort((a, b) => b.score - a.score || a.doc.title.localeCompare(b.doc.title))
      .slice(0, 8)
      .map((result) => result.doc);
  }, [q]);

  if (!open) return null;

  const go = (path: string) => {
    onClose();
    navigate(path);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search documentation"
        className="relative w-full max-w-xl overflow-hidden rounded-xl border border-border bg-elevated shadow-modal"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (results[0]) go(results[0].path);
          }}
          className="flex items-center gap-2 border-b border-border px-4"
        >
          <Search size={18} className="text-faint" />
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search app wiki..."
            className="w-full bg-transparent py-3.5 text-ink outline-none placeholder:text-faint"
          />
        </form>
        <ul className="max-h-80 overflow-y-auto p-2">
          {results.length === 0 && <li className="px-3 py-6 text-center text-sm text-faint">No results</li>}
          {results.map((d) => (
            <li key={d.path}>
              <button
                type="button"
                onClick={() => go(d.path)}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left hover:bg-primary-50 dark:hover:bg-white/5"
              >
                <span className="min-w-0">
                  <span className="block truncate text-ink">{d.title}</span>
                  <span className="mt-0.5 block truncate text-xs text-faint">
                    {d.section}
                    {d.description ? ` · ${d.description}` : ''}
                  </span>
                </span>
                <CornerDownLeft size={14} className="ml-3 shrink-0 text-faint" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
