# Example 6 - Pending "Failed" Workflow
Throwing errors at the workflow level will cause workflows to remain in a pending state indefinitely. Instead, use `ApplicationFailure.fromError`.

