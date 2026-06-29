import type { ReactNode } from 'react';
import { Hash } from 'lucide-react';

function Anchor({ id }: { id: string }) {
  return (
    <a
      href={`#${id}`}
      aria-label="Direct link to section"
      className="ml-2 inline-flex -translate-y-px text-faint opacity-0 transition-opacity group-hover:opacity-100"
    >
      <Hash size={16} />
    </a>
  );
}

export function H2({ id, children }: { id?: string; children?: ReactNode }) {
  return (
    <h2 id={id} className="group mt-12 scroll-mt-20 text-h2 text-ink">
      {children}
      {id && <Anchor id={id} />}
    </h2>
  );
}

export function H3({ id, children }: { id?: string; children?: ReactNode }) {
  return (
    <h3 id={id} className="group mt-8 scroll-mt-20 text-h3 text-ink">
      {children}
      {id && <Anchor id={id} />}
    </h3>
  );
}
