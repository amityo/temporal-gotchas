import { ApplicationFailure, proxyActivities } from "@temporalio/workflow";
import type * as activities from "./activities";

const { nonSerializableResult } = proxyActivities<typeof activities>({
  startToCloseTimeout: "1m",
});

export async function workflowNonSerializableResult(): Promise<
  Map<string, string>
> {
  const res = await nonSerializableResult();
  if (res === undefined || Object.keys(res).length === 0) {
    throw ApplicationFailure.nonRetryable("What is going on here?");
  }

  return res;
}
