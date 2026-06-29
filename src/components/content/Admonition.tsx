import type { ReactNode } from 'react';
import { Info, Lightbulb, AlertTriangle, AlertOctagon, Pencil } from 'lucide-react';
import { cn } from '../../lib/cn';

type Kind = 'note' | 'tip' | 'info' | 'warning' | 'danger';

const MAP: Record<Kind, { label: string; icon: typeof Info; cls: string; icon_cls: string }> = {
  note:    { label: 'Note',    icon: Pencil,        cls: 'border-l-faint bg-faint/5',           icon_cls: 'text-faint' },
  tip:     { label: 'Tip',     icon: Lightbulb,     cls: 'border-l-green-500 bg-green-500/10',  icon_cls: 'text-green-600 dark:text-green-400' },
  info:    { label: 'Info',    icon: Info,          cls: 'border-l-sky-500 bg-sky-500/10',      icon_cls: 'text-sky-600 dark:text-sky-400' },
  warning: { label: 'Warning', icon: AlertTriangle, cls: 'border-l-amber-500 bg-amber-500/10',  icon_cls: 'text-amber-600 dark:text-amber-400' },
  danger:  { label: 'Danger',  icon: AlertOctagon,  cls: 'border-l-red-500 bg-red-500/10',      icon_cls: 'text-red-600 dark:text-red-400' },
};

export function Admonition({ type = 'note', title, children }: { type?: Kind; title?: string; children: ReactNode }) {
  const c = MAP[type];
  const Icon = c.icon;
  return (
    <div className={cn('mt-5 rounded-lg border border-border border-l-4 p-4', c.cls)}>
      <div className={cn('mb-1 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide', c.icon_cls)}>
        <Icon size={16} />
        {title ?? c.label}
      </div>
      <div className="text-[0.95rem] leading-relaxed text-ink [&>p]:mt-2 [&>p:first-child]:mt-0">{children}</div>
    </div>
  );
}
