# Temporal Workflow Failure Modes

This repository demonstrates common Temporal workflow failure modes using the TypeScript SDK.

Each example intentionally reproduces a specific operational pitfall, workflow limitation, or orchestration anti-pattern that engineers commonly encounter when building long-running distributed systems with Temporal.

The goal of this project is to make Temporal’s runtime constraints visible and understandable before they become production incidents.

---

# What This Repository Covers

The examples in this repo demonstrate:

* Workflow history explosion
* `continueAsNew`
* Activity payload size limits
* Heartbeat timeouts
* Non-serializable workflow data
* Workflow task failures vs execution failures
* Signals vs polling
* Child workflow scaling limits
* Parent workflow history growth

These examples are intentionally minimal and focused on reproducing the underlying Temporal behavior.

---

# Runtime Versions

Verified with:

| Component               | Version   |
| ----------------------- | --------- |
| Temporal Server         | `1.31.0`  |
| Temporal Admin Tools    | `1.31.0`  |
| Temporal UI             | `2.50.0`  |
| PostgreSQL              | `16`      |
| Temporal TypeScript SDK | `1.17.2`  |
| Node.js                 | `20.18.1` |

The Docker setup uses:

* `temporalio/server:1.31.0`
* `temporalio/admin-tools:1.31.0`
* `temporalio/ui:2.50.0`
* PostgreSQL schema initialization via admin tools
* a one-shot admin tools container to create the `default` namespace

---

# Getting Started

## Start Temporal

```bash
docker compose up -d
```

Verify the server is running:

```bash
docker ps
```

Open Temporal UI:

```text
http://localhost:8080
```

---

## Install Dependencies

```bash
npm install
```

or:

```bash
yarn install
```

---

## Run an Example

Each example lives under `src/`.

Example:

```bash
npm run example-1
```

or:

```bash
yarn example-1
```

---

# Examples

---

# Example 1 — Workflow History Exceeds Limit

**Path:** `src/example-1-history-exceeds-limits`

This workflow continuously schedules activities in a loop until Temporal rejects further progress because the workflow history becomes too large.

## Failure

```text
Workflow history count exceeds limit.
```

## Why It Matters

Temporal workflows are event sourced.

Every workflow task, activity scheduling event, completion event, timer, retry, and state transition is written into workflow history.

Long-running polling loops or unbounded orchestration eventually hit history limits.

## Related Documentation

* [Workflow Event History](https://docs.temporal.io/workflows?utm_source=chatgpt.com#event-history)
* [Workflow Execution Limits](https://docs.temporal.io/cloud/limits?utm_source=chatgpt.com#workflow-execution-event-history-limits)

---

# Example 2 — Continue As New

**Path:** `src/example-2-continue-as-new`

Demonstrates the recommended mitigation for large workflow histories using `continueAsNew`.

## Key API

```ts
await continueAsNew<typeof workflow>({
  startIndex: i,
});
```

## Why It Matters

`continueAsNew` starts a fresh workflow run while preserving the logical workflow identity.

This keeps workflow histories bounded while allowing effectively infinite orchestration lifetimes.

## Gotcha

Do not accidentally catch and swallow `continueAsNew`.

In the TypeScript SDK it is implemented internally using control-flow exceptions.

## Related Documentation

* [Continue-As-New (TypeScript)](https://docs.temporal.io/develop/typescript/continue-as-new?utm_source=chatgpt.com)
* [Continue-As-New Concepts](https://docs.temporal.io/workflows?utm_source=chatgpt.com#continue-as-new)

---

# Example 3 — Activity Payload Exceeds Blob Size Limit

**Path:** `src/example-3-exceeds-blob-size`

This activity returns an intentionally large payload.

Temporal serializes activity results into workflow history.

## Failure

```text
Complete result exceeds size limit.
```

## Why It Matters

Temporal is not blob storage.

Large payloads increase replay costs and can exceed server payload limits.

## Recommended Pattern

Store large payloads externally:

* S3
* GCS
* Databases
* Object storage

Return only references or metadata to workflows.

## Related Documentation

* [Temporal Payload Limits](https://docs.temporal.io/cloud/limits?utm_source=chatgpt.com#transaction-size-limit)
* [Data Conversion](https://docs.temporal.io/dataconversion?utm_source=chatgpt.com)

---

# Example 4 — Heartbeat Timeout

**Path:** `src/example-4-heartbeat-timeout`

This example demonstrates an activity timing out because it fails to heartbeat before the configured timeout expires.

## Failure

```text
activity Heartbeat timeout
```

## Related Worker Warning

```text
Activity not found on completion
```

## Why It Matters

Temporal may time out and retry an activity while the original code is still running.

Activities must be idempotent.

## Related Documentation

* [Activity Heartbeats](https://docs.temporal.io/activities?utm_source=chatgpt.com#activity-heartbeats)
* [Activity Timeouts](https://docs.temporal.io/activities?utm_source=chatgpt.com#activity-timeouts)

---

# Example 5 — Non-Serializable Workflow Data

**Path:** `src/example-5-non-serializable-result`

This activity returns a JavaScript `Map`.

Temporal’s default data converter only supports JSON-compatible data structures.

## Failure

```text
What is going on here?
```

## Why It Matters

Workflow data must serialize and replay deterministically.

Avoid:

* `Map`
* `Set`
* `BigInt`
* Functions
* Symbols
* Class instances

unless using custom converters.

## Related Documentation

* [Data Conversion](https://docs.temporal.io/dataconversion?utm_source=chatgpt.com)
* [TypeScript Data Converters](https://docs.temporal.io/develop/typescript/converters-and-encryption?utm_source=chatgpt.com)

---

# Example 6 — Plain Workflow Errors Cause Workflow Task Failure Loops

**Path:** `src/example-6-pending-workflow`

This workflow throws a plain JavaScript `Error` directly from workflow code.

## Observed Behavior

The workflow task repeatedly fails and replays indefinitely.

```text
Error: This will always be pending
```

## Why It Matters

Workflow task failure is different from workflow execution failure.

Temporal retries workflow tasks automatically.

## Recommended Pattern

Use `ApplicationFailure` for intentional workflow failures.

```ts
throw ApplicationFailure.nonRetryable("failure reason");
```

## Related Documentation

* [Failure Detection](https://docs.temporal.io/failure-detection?utm_source=chatgpt.com)
* [Failing Workflows and Activities](https://docs.temporal.io/develop/typescript/failure-detection?utm_source=chatgpt.com#failing-workflows-and-activities)

---

# Example 7 — Signals Instead of Polling

**Path:** `src/example-7-signals`

Demonstrates replacing polling loops with signal-driven orchestration.

## Why It Matters

Polling creates unnecessary workflow history growth.

Signals allow workflows to remain dormant until external state changes occur.

## Demonstrated APIs

* `defineSignal`
* `setHandler`
* `condition`

## Related Documentation

* [Signals Overview](https://docs.temporal.io/workflows?utm_source=chatgpt.com#signals)
* [TypeScript Signals Guide](https://docs.temporal.io/develop/typescript/message-passing?utm_source=chatgpt.com#signals)

---

# Example 8 — Too Many Pending Child Workflows

**Path:** `src/example-8-pending-child-workflows`

This workflow starts thousands of child workflows concurrently.

## Failure

```text
PendingChildWorkflowsLimitExceeded
```

## Why It Matters

Large fan-out increases parent workflow pending state and command tracking overhead.

## Recommended Mitigations

* Batch execution
* Limit concurrency
* Use coordinator workflows
* Split orchestration hierarchically

## Related Documentation

* [Child Workflows](https://docs.temporal.io/child-workflows?utm_source=chatgpt.com)
* [Workflow Limits](https://docs.temporal.io/cloud/limits?utm_source=chatgpt.com#workflow-execution-limits)

---

# Example 9 — Child Workflows Still Grow Parent History

**Path:** `src/example-9-child-workflow-exceeds-limit`

This example demonstrates that child workflows still contribute events to parent workflow history.

## Failure

```text
Workflow history count exceeds limit.
```

Observed with:

```text
wf-event-count=1001
```

## Why It Matters

Child workflows reduce orchestration complexity but are not “free” from the parent’s perspective.

Parent histories still record:

* Child scheduled
* Child started
* Child completed
* Child failed
* Retry state

## Recommended Mitigations

* Use `continueAsNew`
* Batch child execution
* Split coordinators
* Bound workflow lifetime

## Related Documentation

* [Child Workflows](https://docs.temporal.io/child-workflows?utm_source=chatgpt.com)
* [Workflow History Limits](https://docs.temporal.io/cloud/limits?utm_source=chatgpt.com#workflow-execution-event-history-limits)

---

# Recommended Practices

## Prefer

* `continueAsNew`
* Signals over polling
* Small payloads
* External blob storage
* JSON-safe contracts
* Bounded fan-out
* Idempotent activities

## Avoid

* Infinite polling loops
* Massive activity payloads
* Unbounded child workflows
* Non-serializable JavaScript objects
* Single workflows coordinating unlimited work

---

# Further Reading

* [Temporal TypeScript SDK Docs](https://docs.temporal.io/develop/typescript?utm_source=chatgpt.com)
* [Workflow Determinism](https://docs.temporal.io/workflows?utm_source=chatgpt.com#deterministic-execution-requirements)
* [Workflow Replay](https://docs.temporal.io/workflows?utm_source=chatgpt.com#replays)
* [Temporal Production Deployment Guide](https://docs.temporal.io/production-deployment/introduction?utm_source=chatgpt.com)

---

