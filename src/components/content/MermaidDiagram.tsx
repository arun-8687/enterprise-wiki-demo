import { useEffect, useRef, useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import { useTheme } from '../../theme/ThemeProvider';

let diagramId = 0;

function nextDiagramId() {
  diagramId += 1;
  return `mermaid-diagram-${diagramId}`;
}

export function MermaidDiagram({ code }: { code: string }) {
  const { theme } = useTheme();
  const idRef = useRef(nextDiagramId());
  const [svg, setSvg] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function renderDiagram() {
      setError(null);
      setSvg('');

      try {
        const { default: mermaid } = await import('mermaid');

        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'strict',
          theme: theme === 'dark' ? 'dark' : 'default',
          fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif',
          flowchart: {
            htmlLabels: false,
            useMaxWidth: true,
          },
        });

        const { svg: renderedSvg } = await mermaid.render(idRef.current, code.trim());
        if (!cancelled) setSvg(renderedSvg);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Unable to render Mermaid diagram.');
        }
      }
    }

    void renderDiagram();

    return () => {
      cancelled = true;
    };
  }, [code, theme]);

  if (error) {
    return (
      <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-100">
        <div className="flex items-center gap-2 font-semibold">
          <AlertTriangle size={16} />
          Mermaid diagram could not be rendered
        </div>
        <pre className="mt-3 overflow-x-auto whitespace-pre-wrap font-mono text-xs leading-relaxed">{error}</pre>
      </div>
    );
  }

  return (
    <figure className="mt-5 overflow-x-auto rounded-xl border border-border bg-elevated p-4">
      <div
        className="min-w-fit text-center [&_svg]:mx-auto [&_svg]:h-auto [&_svg]:max-w-full"
        dangerouslySetInnerHTML={{ __html: svg }}
      />
    </figure>
  );
}
