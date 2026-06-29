export const BRAND = {
  name: 'Enterprise App Wiki',
  company: 'Placeholder Organization',
  initial: 'P',
  tagline: 'Application-owned markdown knowledge for business, shared, and technical readers.',
  links: {
    sourceLibrary: '#',
  },
};

export interface SearchDoc {
  title: string;
  path: string;
  section?: string;
}

export const SEARCH_INDEX: SearchDoc[] = [
  { title: 'Application Wiki', path: '/apps/APP_PLACEHOLDER_Wiki', section: 'App' },
  { title: 'Business Overview', path: '/apps/APP_PLACEHOLDER_Wiki/business/overview', section: 'Business' },
  { title: 'Requirements', path: '/apps/APP_PLACEHOLDER_Wiki/business/requirements', section: 'Business' },
  { title: 'Acceptance Criteria', path: '/apps/APP_PLACEHOLDER_Wiki/business/acceptance-criteria', section: 'Business' },
  { title: 'Personas & Journeys', path: '/apps/APP_PLACEHOLDER_Wiki/business/personas-and-journeys', section: 'Business' },
  { title: 'Process Flows', path: '/apps/APP_PLACEHOLDER_Wiki/business/process-flows', section: 'Business' },
  { title: 'Conventions', path: '/apps/APP_PLACEHOLDER_Wiki/shared/conventions', section: 'Shared' },
  { title: 'Glossary', path: '/apps/APP_PLACEHOLDER_Wiki/shared/glossary', section: 'Shared' },
  { title: 'Open Questions', path: '/apps/APP_PLACEHOLDER_Wiki/shared/open-questions', section: 'Shared' },
  { title: 'Architecture Overview', path: '/apps/APP_PLACEHOLDER_Wiki/technical/architecture-overview', section: 'Technical' },
  { title: 'API Contracts', path: '/apps/APP_PLACEHOLDER_Wiki/technical/api-contracts', section: 'Technical' },
  { title: 'Data Model & Lineage', path: '/apps/APP_PLACEHOLDER_Wiki/technical/data-model-and-lineage', section: 'Technical' },
  { title: 'Deployment & Runtime', path: '/apps/APP_PLACEHOLDER_Wiki/technical/deployment-and-runtime', section: 'Technical' },
  { title: 'Failure Modes', path: '/apps/APP_PLACEHOLDER_Wiki/technical/failure-modes', section: 'Technical' },
];
