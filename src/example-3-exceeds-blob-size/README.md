# Example 3 - Blob Exceeds Size
Activity returns large payload that exceeds temporal maximum blob size, the workflow fails with non-retryable error

relevant documentation: 
https://docs.temporal.io/troubleshooting/blob-size-limit-error
https://docs.temporal.io/cloud/limits#event-history-transaction-size-limit

## When Should We Expect This to Happen?
1. Activities that return data based on user scale → Activities that generate or return data proportional to the number of users can lead to scalability challenges.

Failed result:
```
2026-05-31T09:15:40.649Z [WARN] Workflow failed {
  sdkComponent: 'worker',
  taskQueue: 'event-overflow-queue',
  namespace: 'default',
  workflowId: 'event-overflow-blob-size',
  runId: 'c54f04e3-5128-44c9-ab1c-dbd9ab6395ac',
  workflowType: 'eventOverflowWorkflowBlobSizeExceeds',
  error: [Error: Activity task failed] {
    [cause]: [Error: Complete result exceeds size limit.] { [cause]: undefined }
  }
}
```

Temporal:
```
{"level":"warn","ts":"2026-05-31T09:15:40.631Z","msg":"Blob data size exceeds the warning limit.","service":"frontend","wf-namespace":"933a2e2a-4eed-4436-a4e9-5aba6c9cae46","wf-id":"event-overflow-blob-size","wf-run-id":"c54f04e3-5128-44c9-ab1c-dbd9ab6395ac","wf-size":2500036,"blob-size-violation-operation":"RespondActivityTaskCompleted","logging-call-at":"/home/runner/work/docker-builds/docker-builds/temporal/common/util.go:601"}
```
