import { proxyActivities } from "@temporalio/workflow";
import type * as activities from "./activities";

const { generateEvent } = proxyActivities<typeof activities>({
  startToCloseTimeout: "1m",
});

export const MAX_ITERATIONS = 100;

export async function eventOverflowWorkflowBlobSizeExceeds(): Promise<void> {
  await generateEvent();
}
