# Example 2 - Continue As New
This example demonstrate how to use continue as new to mitigate the [previous](../example-1-history-exceeds-limits/README.md) problem. 

It uses the `continueAsNewSuggested` workflowInfo [param](https://github.com/temporalio/sdk-go/blob/7728bd7b72d23146c9215a09c541ed1c07873ae8/internal/workflow.go#L1280) to trigger a new workflow that starts with the input of the last successful run

https://docs.temporal.io/workflows#continue-as-new
https://docs.temporal.io/develop/typescript/continue-as-new

** Important ** Do not try/catch continueAsNew -> It will cause your workflow to complete instead of starting a new workflow

Successful result:
```
2026-05-31T08:21:57.945Z [WARN] Workflow Completed: 100 {
  sdkComponent: 'workflow',
  taskQueue: 'event-overflow-queue',
  namespace: 'default',
  workflowId: 'event-overflow-continue-as-new',
  runId: 'fd5dea3f-228a-48d6-b4d4-35b4344935b6',
  workflowType: 'eventOverflowWorkflowContinue'
}
```
