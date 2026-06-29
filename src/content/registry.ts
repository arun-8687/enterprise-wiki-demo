import type { ComponentType } from 'react';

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

export interface DocPageEntry {
  path: string;
  title: string;
  description?: string;
  Component: ComponentType;
}

export const docPages: DocPageEntry[] = Object.entries(modules).map(([file, mod]) => {
  const slug = file
    .replace(/^\.\//, '')
    .replace(/\.(mdx|md)$/, '')
    .replace(/\/README$/i, '');

  return {
    path: `/${slug}`,
    title: mod.frontmatter.title,
    description: mod.frontmatter.description,
    Component: mod.default,
  };
});
