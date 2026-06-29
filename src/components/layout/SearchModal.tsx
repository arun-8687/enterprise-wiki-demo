import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, CornerDownLeft } from 'lucide-react';
import { SEARCH_INDEX } from '../../lib/search-index';
import { useLockBody } from '../../hooks/useLockBody';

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
    const term = q.trim().toLowerCase();
    if (!term) return SEARCH_INDEX.slice(0, 8);
    return SEARCH_INDEX.filter((d) => d.title.toLowerCase().includes(term)).slice(0, 8);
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
                <span>
                  <span className="text-ink">{d.title}</span>
                  {d.section && <span className="ml-2 text-xs text-faint">{d.section}</span>}
                </span>
                <CornerDownLeft size={14} className="text-faint" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
