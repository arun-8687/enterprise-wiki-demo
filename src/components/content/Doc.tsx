import type { ReactNode } from 'react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { Check, Copy, FileCode2, FileText } from 'lucide-react';
import { CodeBlock } from './CodeBlock';
import { Breadcrumbs } from '../layout/Breadcrumbs';
import { Pager } from '../layout/Pager';
import { BRAND } from '../../lib/search-index';

export function Doc({
  title,
  description,
  markdown,
  children,
}: {
  title: string;
  description?: string;
  markdown?: string;
  children: ReactNode;
}) {
  const { pathname } = useLocation();
  const [searchParams] = useSearchParams();
  const [copied, setCopied] = useState(false);
  const markdownMode = Boolean(markdown) && searchParams.get('view') === 'markdown';
  const viewTarget = markdownMode ? pathname : `${pathname}?view=markdown`;
  const copyLabel = copied ? 'Copied' : 'Copy as Markdown';
  const viewLabel = markdownMode ? 'View Rendered' : 'View as Markdown';

  const actionClass = useMemo(
    () =>
      'inline-flex h-9 items-center gap-2 rounded-lg border border-border bg-bg px-3 text-sm font-medium text-muted transition-colors hover:border-faint hover:text-ink dark:bg-white/5 dark:hover:bg-white/10',
    [],
  );

  useEffect(() => {
    if (!copied) return;
    const timeout = window.setTimeout(() => setCopied(false), 1500);
    return () => window.clearTimeout(timeout);
  }, [copied]);

  const copyMarkdown = async () => {
    if (!markdown) return;
    await navigator.clipboard.writeText(markdown);
    setCopied(true);
  };

  return (
    <>
      <Breadcrumbs path={pathname} title={title} />
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-h1 text-ink">{title}</h1>
          {description && <p className="mt-3 text-lg leading-relaxed text-muted">{description}</p>}
        </div>
        {markdown && (
          <div className="flex shrink-0 flex-wrap gap-2">
            <button type="button" onClick={copyMarkdown} className={actionClass}>
              {copied ? <Check size={16} /> : <Copy size={16} />}
              <span>{copyLabel}</span>
            </button>
            <Link to={viewTarget} className={actionClass}>
              {markdownMode ? <FileText size={16} /> : <FileCode2 size={16} />}
              <span>{viewLabel}</span>
            </Link>
          </div>
        )}
      </div>
      <div className="mt-8">{markdownMode && markdown ? <CodeBlock code={markdown} language="markdown" /> : children}</div>
      <div className="mt-10 flex justify-end text-sm">
        <span className="text-faint">Maintained by app owners in {BRAND.company}</span>
      </div>
      <Pager path={pathname} />
    </>
  );
}
