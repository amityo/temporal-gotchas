# Example 8 - Pending Child Workflows
This example demonstrates workflow failure caused by too many pending child workflows. See more info here: https://docs.temporal.io/references/errors#pending-child-workflows-limit-exceeded

Worker Error:
```
2026-05-31T09:00:33.457484Z  WARN temporal_sdk_core::worker::workflow: Error while completing workflow activation error=status: InvalidArgument, message: "PendingChildWorkflowsLimitExceeded: the number of pending child workflow executions, 2000, has reached the per-workflow limit of 2000", details: [], metadata: MetadataMap { headers: {"content-type": "application/grpc"} }
```
