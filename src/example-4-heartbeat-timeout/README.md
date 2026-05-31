# Example 4 - Heartbeat Timeout
Temporal does not set a default heartbeat timeout for activities.
If you want to enable heartbeats, you must explicitly define a heartbeat timeout in your activity options.

https://docs.temporal.io/develop/typescript/failure-detection#activity-heartbeats
https://temporal.io/blog/activity-timeouts

Be wary of cases where activities can be cpu intensive and take long time to complete. this can cause the temporal server to timeout and retry your activity

## When Should We Expect This to Happen?
1. Wrong setup of heartbeat timeout 

Worker Error:
```
Activity not found on completion. This may happen if the activity has already been cancelled but completed anyway. task_token=TaskToken(CiQ5MzNhMmUyYS00ZWVkLTQ0MzYtYTRlOS01YWJhNmM5Y2FlNDYSCWhlYXJ0YmVhdBokMzQ1NDQ4MTctZGY2YS00ZGY3LWE3MTEtMDQ5YTRiMjc0YzNjIAUoAzIBMUINZ2VuZXJhdGVFdmVudEoICAQQg4pAGAE=) details=Status { code: NotFound, message: "invalid activityID or activity already timed out or invoking workflow is completed", details: b"\x08\x05\x12Rinvalid activityID or activity already timed out or invoking workflow is completed\x1aB\n@type.googleapis.com/temporal.api.errordetails.v1.NotFoundFailure", metadata: MetadataMap { headers: {"content-type": "application/grpc"} }, source: None }
```

Failure
```
{
  "message": "activity Heartbeat timeout",
  "source": "Server",
  "cause": {
    "message": "activity Heartbeat timeout",
    "source": "Server",
    "timeoutFailureInfo": {
      "timeoutType": "TIMEOUT_TYPE_HEARTBEAT"
    }
  },
  "timeoutFailureInfo": {
    "timeoutType": "TIMEOUT_TYPE_HEARTBEAT"
  }
}
```
