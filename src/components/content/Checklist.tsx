import { CheckCircle2 } from 'lucide-react';
import type { ReactNode } from 'react';

export function Checklist({ items }: { items: ReactNode[] }) {
  return (
    <ul className="mt-4 space-y-2">
      {items.map((it, i) => (
        <li key={i} className="flex gap-2.5 leading-relaxed text-ink">
          <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-green-600 dark:text-green-400" />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}
