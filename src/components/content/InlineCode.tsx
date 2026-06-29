import type { ReactNode } from 'react';
export function Code({ children }: { children?: ReactNode }) {
  return (
    <code className="rounded border border-border bg-primary-50/60 px-1.5 py-0.5 font-mono text-[0.85em] text-ink dark:bg-white/10">
      {children}
    </code>
  );
}
