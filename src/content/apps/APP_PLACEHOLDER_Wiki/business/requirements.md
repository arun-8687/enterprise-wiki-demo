---
title: Requirements
description: Functional and non-functional requirements for the app.
---

## Functional Requirements

| ID | Requirement | Priority |
| --- | --- | --- |
| BR-001 | Users can request access for themselves or eligible colleagues. | Must |
| BR-002 | Requests route to the correct manager, application owner, or role owner. | Must |
| BR-003 | Approvers can approve, reject, delegate, and comment on requests. | Must |
| BR-004 | Fulfillment status is visible from submission through completion. | Must |
| BR-005 | Review campaigns can be launched by app, role, or population. | Should |
| BR-006 | Evidence exports include requester, approver, role, timestamp, and outcome. | Must |

## Non-Functional Requirements

- The application must support audit evidence retention aligned to enterprise policy.
- Access decisions must be traceable to a named owner.
- Workflow state must be recoverable after transient integration failures.
- The app must expose operational dashboards for support teams.
- Sensitive identity data must be masked in logs.

## Reporting Requirements

| Report | Consumer | Cadence |
| --- | --- | --- |
| Open requests by status | Operations | Daily |
| Aging approvals | Business owners | Weekly |
| Entitlement review completion | Risk and compliance | Per campaign |
| Failed fulfillment events | Support | Near real time |

## Dependency Requirements

- HR source feed for worker status and manager hierarchy.
- Application catalog for role ownership.
- Notification service for approval and reminder messages.
- Downstream fulfillment connectors for target systems.
