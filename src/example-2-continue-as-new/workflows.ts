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

export const MAX_ITERATIONS = 100; 

export async function eventOverflowWorkflowContinue({
  startIndex,
}: any): Promise<void> {
  let i = startIndex ?? 0;
  while (i < MAX_ITERATIONS && !workflowInfo().continueAsNewSuggested) {
    await generateEvent(i);
    i++;
  }

  if (workflowInfo().continueAsNewSuggested && i < MAX_ITERATIONS) {
    log.warn(`Suggested continue as new at: ${i}`);
    await continueAsNew<typeof eventOverflowWorkflowContinue>({
      startIndex: i,
    });
  }
  log.warn(`Workflow Completed: ${i}`);
}
