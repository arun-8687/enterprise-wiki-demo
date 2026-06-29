export interface NavLeaf {
  title: string;
  path: string;
}
export interface NavGroup {
  label: string;
  items: NavLeaf[];
}
export type NavEntry = NavLeaf | NavGroup;

export function isGroup(e: NavEntry): e is NavGroup {
  return (e as NavGroup).items !== undefined;
}

export const APP_ID = 'APP_PLACEHOLDER_Wiki';
export const APP_TITLE = 'Application Wiki';
export const APP_ROOT = `/apps/${APP_ID}`;

export const SIDEBAR: NavEntry[] = [
  { title: 'App Overview', path: APP_ROOT },
  {
    label: 'Business',
    items: [
      { title: 'Overview', path: `${APP_ROOT}/business/overview` },
      { title: 'Requirements', path: `${APP_ROOT}/business/requirements` },
      { title: 'Acceptance Criteria', path: `${APP_ROOT}/business/acceptance-criteria` },
      { title: 'Personas & Journeys', path: `${APP_ROOT}/business/personas-and-journeys` },
      { title: 'Process Flows', path: `${APP_ROOT}/business/process-flows` },
    ],
  },
  {
    label: 'Shared',
    items: [
      { title: 'Conventions', path: `${APP_ROOT}/shared/conventions` },
      { title: 'Glossary', path: `${APP_ROOT}/shared/glossary` },
      { title: 'Open Questions', path: `${APP_ROOT}/shared/open-questions` },
    ],
  },
  {
    label: 'Technical',
    items: [
      { title: 'Architecture Overview', path: `${APP_ROOT}/technical/architecture-overview` },
      { title: 'API Contracts', path: `${APP_ROOT}/technical/api-contracts` },
      { title: 'Data Model & Lineage', path: `${APP_ROOT}/technical/data-model-and-lineage` },
      { title: 'Deployment & Runtime', path: `${APP_ROOT}/technical/deployment-and-runtime` },
      { title: 'Failure Modes', path: `${APP_ROOT}/technical/failure-modes` },
    ],
  },
];

export const SECTION_LABELS: Record<string, string> = {
  business: 'Business',
  shared: 'Shared',
  technical: 'Technical',
};

// ---- Flattened, ordered list for pager (prev/next) ----
export const flatPages: NavLeaf[] = SIDEBAR.flatMap((e) =>
  isGroup(e) ? e.items : [e],
);

export function pagerFor(path: string): { prev?: NavLeaf; next?: NavLeaf } {
  const i = flatPages.findIndex((p) => p.path === path);
  if (i === -1) return {};
  return { prev: flatPages[i - 1], next: flatPages[i + 1] };
}

export function sectionForPath(path: string) {
  const [, area, appId, section] = path.split('/');
  if (area !== 'apps' || appId !== APP_ID || !section) return undefined;
  return SECTION_LABELS[section];
}
