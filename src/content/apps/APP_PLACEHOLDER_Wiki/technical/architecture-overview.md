---
title: Architecture Overview
description: System context, runtime components, and major dependencies.
---

## System Context

The app coordinates identity requests, approvals, entitlement reviews, and downstream fulfillment. It integrates with enterprise identity sources, application catalog metadata, notification services, and target system connectors.

## Component View

```mermaid
flowchart LR
  requester[Requester]
  ui[Request UI]
  workflow[Workflow Service]
  entitlement[Entitlement Service]
  fulfillment[Fulfillment Adapters]
  evidence[Evidence Store]
  reporting[Reporting Jobs]

  requester --> ui
  ui --> workflow
  workflow --> entitlement
  workflow --> fulfillment
  workflow --> evidence
  evidence --> reporting
```

| Component | Responsibility |
| --- | --- |
| Request UI | Captures access requests and displays status. |
| Workflow service | Routes approvals, reminders, escalations, and state transitions. |
| Entitlement service | Resolves roles, owners, risk levels, and current access. |
| Fulfillment adapters | Apply approved changes to downstream systems. |
| Evidence store | Preserves immutable request and review records. |
| Reporting jobs | Produce operational and compliance reports. |

## Key Dependencies

- HR identity feed for worker status and manager hierarchy.
- Application catalog for role ownership and risk metadata.
- Notification service for email and chat reminders.
- Target-system connectors for provisioning and deprovisioning.
- Enterprise logging and monitoring platform.

## Architecture Principles

- Approval history must be immutable after completion.
- Fulfillment should be retryable and idempotent.
- Sensitive identity fields must not be written to plain-text logs.
- Each connector must publish enough status to support operational triage.
