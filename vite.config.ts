import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import mdx from '@mdx-js/rollup';
import remarkFrontmatter from 'remark-frontmatter';
import remarkMdxFrontmatter from 'remark-mdx-frontmatter';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';

const mdxPlugin = mdx({
  remarkPlugins: [remarkFrontmatter, remarkMdxFrontmatter, remarkGfm],
  rehypePlugins: [rehypeSlug],
  providerImportSource: '@mdx-js/react',
}) as any;
const mdxTransform = mdxPlugin.transform;

export default defineConfig({
  plugins: [
    {
      ...mdxPlugin,
      enforce: 'pre',
      transform(this: any, code: string, id: string, ...args: any[]) {
        if (id.indexOf('?raw') !== -1) return null;
        return mdxTransform?.call(this, code, id, ...args) ?? null;
      },
    },
    react({ include: /\.(jsx|js|mdx|md|tsx|ts)$/ }),
  ],
});
