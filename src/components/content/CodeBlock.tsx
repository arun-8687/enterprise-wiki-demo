import { useState } from 'react';
import { Highlight, themes } from 'prism-react-renderer';
import { Copy, Check } from 'lucide-react';
import { useTheme } from '../../theme/ThemeProvider';

export function CodeBlock({ code, language = 'bash' }: { code: string; language?: string }) {
  const { theme } = useTheme();
  const [copied, setCopied] = useState(false);
  const onCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <div className="group relative mt-4 overflow-hidden rounded-xl border border-border">
      <button
        type="button"
        onClick={onCopy}
        aria-label="Copy code"
        className="absolute right-2 top-2 z-10 grid h-8 w-8 place-items-center rounded-md bg-black/5 text-muted opacity-0 transition-opacity hover:bg-black/10 group-hover:opacity-100 dark:bg-white/10 dark:hover:bg-white/20"
      >
        {copied ? <Check size={15} /> : <Copy size={15} />}
      </button>
      <Highlight
        code={code.trim()}
        language={language}
        theme={theme === 'dark' ? themes.oneDark : themes.oneLight}
      >
        {({ style, tokens, getLineProps, getTokenProps }) => (
          <pre className="overflow-x-auto p-4 font-mono text-[0.85rem] leading-relaxed" style={style}>
            {tokens.map((line, i) => {
              const { key: _lk, ...lineProps } = getLineProps({ line });
              return (
                <div key={i} {...lineProps}>
                  {line.map((token, k) => {
                    const { key: _tk, ...tokenProps } = getTokenProps({ token });
                    return <span key={k} {...tokenProps} />;
                  })}
                </div>
              );
            })}
          </pre>
        )}
      </Highlight>
    </div>
  );
}
