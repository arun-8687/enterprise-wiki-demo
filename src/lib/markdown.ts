const FRONTMATTER_RE = /^---\r?\n[\s\S]*?\r?\n---\r?\n?/;

export function stripFrontmatter(source: string) {
  return source.replace(FRONTMATTER_RE, '').trim();
}

export function toArticleMarkdown(source: string, title: string, description?: string) {
  const body = stripFrontmatter(source);
  const parts: string[] = [];

  if (!body.startsWith('# ')) parts.push(`# ${title}`);
  if (description?.trim()) parts.push(description.trim());
  if (body) parts.push(body);

  return `${parts.join('\n\n')}\n`;
}
