import { useState, useRef, useEffect } from 'react';
import { Globe, Check, ChevronDown } from 'lucide-react';
import { cn } from '../../lib/cn';

const LOCALES = [
  { code: 'en', label: 'English' },
  { code: 'zh', label: '简体中文' },
];

export function LocaleDropdown() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('en');
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);
  return (
    <div ref={ref} className="relative hidden sm:block">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex h-9 items-center gap-1 rounded-lg px-2 text-sm text-muted hover:bg-primary-50 hover:text-ink dark:hover:bg-white/5"
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <Globe size={17} />
        <ChevronDown size={14} />
      </button>
      {open && (
        <ul className="absolute right-0 mt-1 w-40 rounded-lg border border-border bg-elevated p-1 shadow-modal">
          {LOCALES.map((l) => (
            <li key={l.code}>
              <button
                type="button"
                onClick={() => {
                  setActive(l.code);
                  setOpen(false);
                }}
                className={cn(
                  'flex w-full items-center justify-between rounded-md px-3 py-1.5 text-sm hover:bg-primary-50 dark:hover:bg-white/5',
                  active === l.code ? 'text-primary' : 'text-ink',
                )}
              >
                {l.label}
                {active === l.code && <Check size={15} />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
