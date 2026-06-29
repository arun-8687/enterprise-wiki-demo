import { Routes, Route, Navigate } from 'react-router-dom';
import { MDXProvider } from '@mdx-js/react';
import { DocLayout } from './components/layout/DocLayout';
import { Doc } from './components/content/Doc';
import { StubPage } from './pages/StubPage';
import { mdxComponents } from './components/content/MDXComponents';
import { docPages } from './content/registry';
import { APP_ROOT, flatPages } from './lib/nav';

export default function App() {
  const authored = new Set(docPages.map((p) => p.path));
  return (
    <MDXProvider components={mdxComponents}>
      <Routes>
        <Route element={<DocLayout />}>
          <Route path="/" element={<Navigate to={APP_ROOT} replace />} />
          {docPages.map(({ path, title, description, markdown, Component }) => (
            <Route
              key={path}
              path={path}
              element={
                <Doc title={title} description={description} markdown={markdown}>
                  <Component />
                </Doc>
              }
            />
          ))}
          {/* nav entries without an authored .mdx yet → stubs */}
          {flatPages
            .filter((p) => !authored.has(p.path))
            .map((p) => (
              <Route key={p.path} path={p.path} element={<StubPage title={p.title} />} />
            ))}
          <Route path="*" element={<StubPage title="Page not found" />} />
        </Route>
      </Routes>
    </MDXProvider>
  );
}
