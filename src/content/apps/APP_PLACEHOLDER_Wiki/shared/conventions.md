---
title: Conventions
description: Naming, documentation, and ownership conventions for app wiki pages.
---

## Markdown File Names

Use lower-case kebab-case file names. The file name becomes the route segment.

| Good | Avoid |
| --- | --- |
| `api-contracts.md` | `API Contracts final.docx` |
| `process-flows.md` | `processFlow_v2.md` |
| `open-questions.md` | `Questions_NEW.md` |

## Page Frontmatter

Every markdown page must include a title and a short description.

```md
---
title: Architecture Overview
description: System context and major runtime components.
---
```

## Ownership

- Business pages are owned by product and process owners.
- Shared pages are owned jointly by business analysis and delivery leads.
- Technical pages are owned by engineering and support leads.

## Writing Style

- Prefer tables for decision records, requirements, and ownership lists.
- Keep headings stable because links and search results point to them.
- Put unresolved items in `open-questions.md`, not hidden in page comments.
