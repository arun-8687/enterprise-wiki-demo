---
title: Process Flows
description: Business process flows for request, approval, fulfillment, and review.
---

## Access Request Flow

```text
Requester
  -> Select application role
  -> Submit business justification
  -> Manager approval
  -> Role owner approval when required
  -> Fulfillment connector
  -> Completion notification
```

## Exception Flow

| Step | Trigger | Owner |
| --- | --- | --- |
| Validation exception | Missing identity or role mapping | Support analyst |
| Approval exception | Missing manager or role owner | Operations queue |
| Fulfillment exception | Target system rejects change | Connector owner |
| Evidence exception | Incomplete audit record | Compliance support |

## Entitlement Review Flow

1. Campaign owner defines scope and schedule.
2. System snapshots current entitlements.
3. Review tasks are distributed.
4. Reviewers certify or revoke access.
5. Revocations flow to fulfillment.
6. Evidence is archived.

## Escalation Rules

- Approval tasks escalate after the configured reminder threshold.
- Overdue review items appear in campaign reporting.
- Failed fulfillment retries must stop after the configured retry limit.
- Manual resolution requires a support note and reason code.
