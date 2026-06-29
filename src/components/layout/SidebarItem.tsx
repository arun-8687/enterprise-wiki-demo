import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { cn } from '../../lib/cn';
import type { NavGroup, NavLeaf } from '../../lib/nav';

const leafClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    'block rounded-md px-3 py-1.5 leading-snug transition-colors',
    isActive
      ? 'bg-primary-50 font-medium text-primary dark:bg-primary-600/10'
      : 'text-muted hover:bg-primary-50/60 hover:text-ink dark:hover:bg-white/5',
  );

export function SidebarItem({ leaf, onNavigate }: { leaf: NavLeaf; onNavigate?: () => void }) {
  return (
    <NavLink to={leaf.path} className={leafClass} onClick={onNavigate} end>
      {leaf.title}
    </NavLink>
  );
}

export function SidebarGroup({ group, onNavigate }: { group: NavGroup; onNavigate?: () => void }) {
  const [open, setOpen] = useState(true); // groups start expanded
  return (
    <li className="mt-3 first:mt-0">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between rounded-md px-3 py-1.5 text-left text-[0.78rem] font-semibold uppercase tracking-wide text-faint hover:text-ink"
        aria-expanded={open}
      >
        {group.label}
        <ChevronRight size={14} className={cn('transition-transform', open && 'rotate-90')} />
      </button>
      {open && (
        <ul className="mt-0.5 space-y-0.5 border-l border-border pl-2">
          {group.items.map((it) => (
            <li key={it.path}>
              <SidebarItem leaf={it} onNavigate={onNavigate} />
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}
