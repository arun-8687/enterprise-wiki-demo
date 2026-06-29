---
title: API Contracts
description: Public and internal API expectations for identity workflows.
---

## Contract Summary

| API | Consumer | Purpose |
| --- | --- | --- |
| `POST /requests` | Request UI | Create a new access request. |
| `GET /requests/{id}` | UI and support tooling | Retrieve status and timeline. |
| `POST /approvals/{taskId}/decision` | Approval UI | Record approve or reject decision. |
| `GET /entitlements` | UI and review jobs | Search available and assigned entitlements. |
| `POST /fulfillment/retry` | Support tooling | Retry failed fulfillment event. |

## Request Creation Payload

```json
{
  "requesterId": "U123456",
  "subjectId": "U123456",
  "applicationId": "<APP_ID>",
  "roleId": "<ROLE_ID>",
  "justification": "Access needed for monthly review support"
}
```

## Response Expectations

- Every response includes a correlation ID.
- Validation errors return field-level messages.
- Workflow status values must remain stable for reporting.
- APIs must avoid exposing sensitive identity fields unless required by the consumer role.

## Versioning

Breaking contract changes require a new versioned route and a migration note in this page.
