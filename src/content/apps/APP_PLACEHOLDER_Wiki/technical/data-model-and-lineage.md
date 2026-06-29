---
title: Data Model & Lineage
description: Core entities and how identity data moves through the app.
---

## Core Entities

| Entity | Description |
| --- | --- |
| Identity | Person or service identity requesting or holding access. |
| Entitlement | Assignable access unit such as role, group, or permission. |
| AccessRequest | Workflow record for access grant, change, or removal. |
| ApprovalTask | Decision task assigned to manager, owner, or delegate. |
| ReviewCampaign | Periodic access certification event. |
| FulfillmentEvent | Downstream provisioning or deprovisioning action. |

## Lineage

```text
HR feed
  -> Identity profile
  -> Eligibility and manager resolution
  -> Access request
  -> Approval tasks
  -> Fulfillment event
  -> Evidence record
```

## Data Ownership

| Data Set | Source of Truth | Owner |
| --- | --- | --- |
| Worker identity | HR platform | HR technology |
| Role catalog | Application catalog | App owners |
| Request history | Placeholder application | `<OWNING_GROUP>` |
| Fulfillment status | Target connectors | Connector owners |
| Evidence archive | Placeholder evidence store | Compliance support |

## Retention Notes

Retention rules must be confirmed with compliance before evidence exports or request history are purged.
