import { useEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';
import { MobileSidebar } from './MobileSidebar';
import { TableOfContents } from './TableOfContents';
import { Footer } from './Footer';
import { SearchModal } from './SearchModal';
import { useHeadings } from '../../hooks/useHeadings';
import { cn } from '../../lib/cn';

export function DocLayout() {
  const { hash, pathname } = useLocation();
  const articleRef = useRef<HTMLElement>(null);
  const headings = useHeadings(articleRef, pathname);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      if (!hash) {
        window.scrollTo({ top: 0 });
        return;
      }

      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      target?.scrollIntoView({ block: 'start' });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [hash, pathname]);

  return (
    <div className="min-h-screen bg-bg">
      <Navbar
        onMenuClick={() => setMobileNavOpen(true)}
        onSearchClick={() => setSearchOpen(true)}
      />
      <MobileSidebar open={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />

      <div className="mx-auto flex w-full max-w-[1536px]">
        {/* Left sidebar */}
        <aside
          className={cn(
            'sticky top-[60px] hidden h-[calc(100vh-60px)] shrink-0 border-r border-border transition-[width] duration-200 ease-out lg:block',
            sidebarCollapsed ? 'w-14 overflow-hidden px-2 py-4' : 'w-[300px] overflow-y-auto px-3 py-4 scrollbar-thin',
          )}
        >
          <div className={cn('mb-3 flex', sidebarCollapsed ? 'justify-center' : 'justify-end')}>
            <button
              type="button"
              onClick={() => setSidebarCollapsed((collapsed) => !collapsed)}
              aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              aria-expanded={!sidebarCollapsed}
              title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="grid h-9 w-9 place-items-center rounded-lg text-muted hover:bg-primary-50 hover:text-ink dark:hover:bg-white/5"
            >
              {sidebarCollapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
            </button>
          </div>
          {!sidebarCollapsed && <Sidebar />}
        </aside>

        {/* Main + TOC */}
        <div className="flex min-w-0 flex-1">
          <main className="min-w-0 flex-1 px-6 py-8 md:px-10 lg:px-12">
            <article ref={articleRef} className="mx-auto w-full max-w-article">
              <Outlet />
            </article>
            <div className="mx-auto w-full max-w-article">
              <Footer />
            </div>
          </main>

          <div className="sticky top-[60px] hidden h-[calc(100vh-60px)] w-[240px] shrink-0 overflow-y-auto py-8 pr-6 scrollbar-thin xl:block">
            <TableOfContents headings={headings} />
          </div>
        </div>
      </div>
    </div>
  );
}
