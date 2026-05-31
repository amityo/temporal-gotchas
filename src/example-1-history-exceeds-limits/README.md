# Example 1 - Exceeds history limit
Temporal has a maximum size for [history list](https://docs.temporal.io/cloud/limits#event-history-transaction-size-limit). Default is 50K, upon exceeding Temporal **terminates** the workflow.

Read more about event history [here](https://docs.temporal.io/workflows#event-history)

## When Should We Expect This to Happen?
1. Long-running polling → Workflows that poll an external partner, which may take several hours or days to complete, can potentially reach this state.
2. Workflows that scale linearly with the number of users → If a workflow scales linearly with the number of users, it can also reach this state.

Worker Error:
```
2026-05-31T08:14:07.333993Z  WARN temporal_sdk_core::worker::workflow: Error while completing workflow activation error=status: InvalidArgument, message: "Workflow history count exceeds limit.", details: [], metadata: MetadataMap { headers: {"content-type": "application/grpc"} }
```

Server (Temporal) Error:
```
{"level":"info","ts":"2026-05-31T08:17:44.092Z","msg":"history client encountered error","service":"frontend","error":"Workflow history count exceeds limit.","service-error-type":"serviceerror.InvalidArgument","logging-call-at":"/home/runner/work/docker-builds/docker-builds/temporal/client/history/metric_client.go:103"}
```

## Suggested Workarounds
1. Use [continue as new](https://docs.temporal.io/workflows#continue-as-new). see example 2 for more details
2. Use [signals](../example-7-signals/README.md) instead of long running polling
