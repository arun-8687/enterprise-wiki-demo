---
title: Acceptance Criteria
description: Definition of done for business-facing capabilities.
---

## Request Submission

- Given an eligible requester, when they select a role, then the app shows role purpose, owner, risk level, and required justification.
- Given a missing required field, when the requester submits the form, then the app blocks submission and highlights the missing field.
- Given a submitted request, when routing completes, then the requester sees the current approval step.

## Approval Routing

| Scenario | Expected Result |
| --- | --- |
| Standard role | Routes to manager approval. |
| Privileged role | Routes to manager and role owner approval. |
| Missing manager | Routes to configured fallback queue. |
| Delegated approver | Records both delegate and original approver context. |

## Review Campaigns

- Campaign owners can define population, due date, and reviewer mapping.
- Reviewers can certify, revoke, or reassign each entitlement.
- The campaign dashboard shows completion, overdue items, and exceptions.
- Completed campaigns produce immutable evidence exports.

## Evidence

Acceptance is complete only when evidence can be retrieved without joining manual spreadsheets, screenshots, or email approvals.
