import type { ComponentType } from 'react';
import { stripFrontmatter, toArticleMarkdown } from '../lib/markdown';

interface Frontmatter {
  title: string;
  description?: string;
  sidebar_position?: number;
}
interface MdxModule {
  default: ComponentType;
  frontmatter: Frontmatter;
}

const modules = import.meta.glob<MdxModule>('./**/*.{md,mdx}', { eager: true });
const rawModules = import.meta.glob<string>('./**/*.{md,mdx}', {
  eager: true,
  query: '?raw',
  import: 'default',
});

export interface DocPageEntry {
  path: string;
  title: string;
  description?: string;
  markdown: string;
  searchText: string;
  Component: ComponentType;
}

export const docPages: DocPageEntry[] = Object.entries(modules).map(([file, mod]) => {
  const source = rawModules[file] ?? '';
  const slug = file
    .replace(/^\.\//, '')
    .replace(/\.(mdx|md)$/, '')
    .replace(/\/README$/i, '');

  return {
    path: `/${slug}`,
    title: mod.frontmatter.title,
    description: mod.frontmatter.description,
    markdown: toArticleMarkdown(source, mod.frontmatter.title, mod.frontmatter.description),
    searchText: stripFrontmatter(source),
    Component: mod.default,
  };
});
