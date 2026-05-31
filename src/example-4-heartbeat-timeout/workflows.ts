import { proxyActivities } from "@temporalio/workflow";
import type * as activities from "./activities";

const { externalApiCall } = proxyActivities<typeof activities>({
  startToCloseTimeout: "1m",
  heartbeatTimeout: "100", // 100 milli
  retry: {
    maximumAttempts: 1,
  },
});

export async function workflowWithHeartbeatTimeout(): Promise<void> {
  await externalApiCall();
  // await longRunningActivity()
}
