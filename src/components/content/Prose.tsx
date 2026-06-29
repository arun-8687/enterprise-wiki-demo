import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

export function P({ children }: { children?: ReactNode }) {
  return <p className="mt-4 leading-relaxed text-ink">{children}</p>;
}
export function Ul({ children }: { children?: ReactNode }) {
  return <ul className="mt-4 list-disc space-y-2 pl-6 text-ink marker:text-faint">{children}</ul>;
}
export function Ol({ children }: { children?: ReactNode }) {
  return <ol className="mt-4 list-decimal space-y-2 pl-6 text-ink marker:text-faint">{children}</ol>;
}
export function Li({ children }: { children?: ReactNode }) {
  return <li className="leading-relaxed">{children}</li>;
}
export function A({ href, children }: { href: string; children: ReactNode }) {
  const cls = 'font-medium text-primary underline-offset-2 hover:underline';
  const isExternal = /^https?:\/\//.test(href);
  const isAnchor = href.startsWith('#');
  // External → new tab; in-page hash → plain anchor; internal route → SPA Link.
  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  if (isAnchor) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link to={href} className={cls}>
      {children}
    </Link>
  );
}
