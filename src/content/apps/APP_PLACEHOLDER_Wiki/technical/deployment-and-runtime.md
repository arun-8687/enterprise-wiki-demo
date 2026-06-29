---
title: Deployment & Runtime
description: Runtime topology, deployment checks, and support notes.
---

## Environments

| Environment | Purpose | Notes |
| --- | --- | --- |
| Development | Feature build and local connector simulation | Non-production identities only |
| Test | Integration and regression testing | Uses masked identity feed |
| UAT | Business validation | Requires campaign data refresh |
| Production | Live request and review traffic | Monitored by support |

## Deployment Checklist

- Database migrations are backward compatible.
- Workflow definitions are versioned.
- Connector credentials are rotated according to policy.
- Smoke tests cover request creation, approval, and fulfillment status.
- Release notes identify any operational dashboard changes.

## Runtime Signals

| Signal | Why It Matters |
| --- | --- |
| Request creation rate | Detects intake spikes or outage gaps. |
| Approval aging | Highlights stalled business decisions. |
| Fulfillment failures | Identifies connector or target-system issues. |
| Review campaign completion | Tracks compliance execution. |

## Rollback Notes

Rollback must preserve workflow and evidence records. If a migration affects workflow state, rollback requires an explicit data reconciliation plan.
