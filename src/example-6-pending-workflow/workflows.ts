import { ApplicationFailure } from "@temporalio/workflow";

export async function workflowThatThrowsError(): Promise<any> {
  throw new Error("This will always be pending");
  // Use this instead:
  // throw ApplicationFailure.fromError(new Error("This will result in failure"));
}
