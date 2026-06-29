---
title: Failure Modes
description: Known failure scenarios, detection signals, and recovery actions.
---

## Common Failures

| Failure | Detection | Recovery |
| --- | --- | --- |
| Missing manager | Request routed to fallback queue | Update identity hierarchy or manually assign approver |
| Missing role owner | Approval task cannot be created | Update application catalog ownership |
| Connector timeout | Fulfillment event remains pending | Retry after connector health check |
| Target rejection | Connector returns validation error | Correct mapping or escalate to target owner |
| Evidence write failure | Request completes without archive record | Requeue evidence writer and reconcile |

## Triage Order

1. Confirm whether the request is blocked at validation, approval, fulfillment, or evidence.
2. Check correlation ID across workflow logs and connector logs.
3. Identify whether the issue is data, routing, target-system availability, or code.
4. Retry only idempotent operations.
5. Add a support note before manual resolution.

## Escalation

Escalate to the application owner when the issue changes business outcome or approval policy. Escalate to connector owners when target-system behavior prevents fulfillment.
