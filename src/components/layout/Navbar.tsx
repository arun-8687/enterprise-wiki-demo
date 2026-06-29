import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, Search } from 'lucide-react';
import { ThemeToggle } from '../../theme/ThemeToggle';
import { BRAND } from '../../lib/search-index';
import { APP_ROOT } from '../../lib/nav';

interface Props {
  onMenuClick: () => void;
  onSearchClick: () => void;
}

const NAV_LINKS = [
  { label: 'App', to: APP_ROOT },
  { label: 'Business', to: `${APP_ROOT}/business/overview` },
  { label: 'Technical', to: `${APP_ROOT}/technical/architecture-overview` },
];

export function Navbar({ onMenuClick, onSearchClick }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onSearchClick();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onSearchClick]);

  return (
    <header className="sticky top-0 z-40 h-[60px] border-b border-border bg-surface/90 shadow-nav backdrop-blur">
      <div className="mx-auto flex h-full max-w-[1536px] items-center gap-4 px-4">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation"
          className="grid h-9 w-9 place-items-center rounded-lg text-muted hover:bg-primary-50 dark:hover:bg-white/5 lg:hidden"
        >
          <Menu size={20} />
        </button>

        <Link to="/" className="flex items-center gap-2 font-bold text-ink">
          <span className="grid h-7 w-7 place-items-center rounded-md bg-primary font-bold text-white">
            {BRAND.initial}
          </span>
          <span className="text-[15px]">{BRAND.name}</span>
        </Link>

        <nav className="ml-2 hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.label}
              to={l.to}
              className="rounded-md px-3 py-1.5 text-sm font-medium text-muted hover:bg-primary-50 hover:text-ink dark:hover:bg-white/5"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1.5">
          <button
            type="button"
            onClick={onSearchClick}
            className="hidden items-center gap-2 rounded-lg border border-border bg-bg px-3 py-1.5 text-sm text-faint hover:border-faint sm:flex"
          >
            <Search size={15} />
            <span>Search</span>
            <kbd className="ml-3 rounded border border-border px-1.5 text-xs">⌘K</kbd>
          </button>
          <button
            type="button"
            onClick={onSearchClick}
            aria-label="Search"
            className="grid h-9 w-9 place-items-center rounded-lg text-muted hover:bg-primary-50 dark:hover:bg-white/5 sm:hidden"
          >
            <Search size={18} />
          </button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
