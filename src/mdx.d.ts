declare module '*.mdx' {
  import type { ComponentType } from 'react';
  export const frontmatter: {
    title: string;
    description?: string;
    sidebar_position?: number;
  };
  const MDXComponent: ComponentType;
  export default MDXComponent;
}

declare module '*.md' {
  import type { ComponentType } from 'react';
  export const frontmatter: {
    title: string;
    description?: string;
    sidebar_position?: number;
  };
  const MDXComponent: ComponentType;
  export default MDXComponent;
}
