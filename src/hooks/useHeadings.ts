import { useEffect, useState, type RefObject } from 'react';

export interface HeadingItem {
  id: string;
  text: string;
  level: 2 | 3;
}

export function useHeadings(ref: RefObject<HTMLElement>, pathname: string): HeadingItem[] {
  const [headings, setHeadings] = useState<HeadingItem[]>([]);
  useEffect(() => {
    if (!ref.current) return;
    const nodes = Array.from(ref.current.querySelectorAll<HTMLElement>('h2[id], h3[id]'));
    setHeadings(
      nodes.map((n) => ({
        id: n.id,
        text: (n.textContent ?? '').trim(),
        level: n.tagName === 'H2' ? 2 : 3,
      })),
    );
  }, [ref, pathname]);
  return headings;
}
