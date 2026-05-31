import {
  continueAsNew,
  log,
  proxyActivities,
  workflowInfo,
} from "@temporalio/workflow";
import type * as activities from "./activities";

const { generateEvent } = proxyActivities<typeof activities>({
  startToCloseTimeout: "1m",
});

export const MAX_CRASH = 100000; // Intentionally large number

// Will Crash after reaching max history size
export async function eventOverflowWorkflowHistoryLimitFailure(): Promise<void> {
  let i = 0;
  while (i < MAX_CRASH) {
    await generateEvent(i);
    i++;
  }
}
