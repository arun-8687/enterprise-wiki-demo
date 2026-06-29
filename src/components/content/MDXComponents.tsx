import { isValidElement, type ComponentProps, type ReactElement, type ReactNode } from 'react';
import { H2, H3 } from './Heading';
import { P, Ul, Ol, Li, A } from './Prose';
import { Code } from './InlineCode';
import { CodeBlock } from './CodeBlock';
import { MermaidDiagram } from './MermaidDiagram';
import { Admonition } from './Admonition';
import { Tabs } from './Tabs';
import { Checklist } from './Checklist';

function Pre({ children }: { children?: ReactNode }) {
  if (isValidElement(children)) {
    const el = children as ReactElement<{ className?: string; children?: ReactNode }>;
    const className = el.props.className ?? '';
    const language = className.replace('language-', '') || 'text';
    const code = typeof el.props.children === 'string' ? el.props.children : String(el.props.children ?? '');
    if (language.toLowerCase() === 'mermaid') return <MermaidDiagram code={code} />;
    return <CodeBlock code={code} language={language} />;
  }
  return <pre>{children}</pre>;
}

function MdxLink({ href = '#', children }: ComponentProps<'a'>) {
  return <A href={href}>{children}</A>;
}

// Inferred type is structurally compatible with MDXProvider's `components` prop.
// If strict TS complains, annotate with `MDXComponents` from 'mdx/types'.
export const mdxComponents = {
  h2: H2,
  h3: H3,
  p: P,
  ul: Ul,
  ol: Ol,
  li: Li,
  a: MdxLink,
  code: Code,
  pre: Pre,
  table: (p: ComponentProps<'table'>) => (
    <div className="mt-5 overflow-x-auto rounded-xl border border-border">
      <table className="w-full border-collapse text-sm" {...p} />
    </div>
  ),
  thead: (p: ComponentProps<'thead'>) => <thead className="bg-primary-50/40 dark:bg-white/5" {...p} />,
  th: (p: ComponentProps<'th'>) => (
    <th className="border-b border-border px-4 py-2.5 text-left font-semibold text-ink" {...p} />
  ),
  td: (p: ComponentProps<'td'>) => (
    <td className="border-b border-border px-4 py-2.5 align-top text-ink" {...p} />
  ),
  // custom components usable directly inside MDX:
  Admonition,
  Tabs,
  Checklist,
  CodeBlock,
};
