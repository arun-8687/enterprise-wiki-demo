---
title: Application Wiki
description: Enterprise application wiki for the placeholder application.
---

## Application Summary

The Application Wiki is the working knowledge base for a placeholder enterprise application. It is organized so business readers, shared delivery teams, and technical owners can each find the level of detail they need without digging through an unstructured document library.

| Field | Value |
| --- | --- |
| Application ID | `<APP_ID>` |
| Application name | `<APPLICATION_NAME>` |
| Owning group | `<OWNING_GROUP>` |
| Documentation model | Markdown files attached to the application |
| Source structure | `business`, `shared`, `technical`, and `README.md` |

## Folder Model

Each application owns its own wiki folder. The website reads the markdown files from that folder and renders them as a navigable internal wiki.

```text
APP_PLACEHOLDER_Wiki/
  README.md
  business/
    acceptance-criteria.md
    overview.md
    personas-and-journeys.md
    process-flows.md
    requirements.md
  shared/
    conventions.md
    glossary.md
    open-questions.md
  technical/
    api-contracts.md
    architecture-overview.md
    data-model-and-lineage.md
    deployment-and-runtime.md
    failure-modes.md
```

## Audience

- Business teams use the business folder to understand purpose, scope, requirements, journeys, and acceptance criteria.
- Shared delivery teams use the shared folder for terminology, naming conventions, and unresolved decisions.
- Engineering and support teams use the technical folder for architecture, APIs, lineage, runtime, and failure handling.

## Maintenance Rhythm

Documentation should be updated with each meaningful app change. Requirements, contracts, and runtime behavior should not live only in tickets or chat threads.

| Event | Update |
| --- | --- |
| New feature intake | Requirements and acceptance criteria |
| Process change | Process flows and personas |
| Interface change | API contracts and data lineage |
| Production incident | Failure modes and runtime notes |
| Terminology change | Glossary and conventions |

## How to Add Another App

Create a new folder under `src/content/apps`, add the same folder layout, and register the app in the navigation metadata. Markdown remains the source of truth, while the site handles routing, search, table of contents, and responsive layout.
