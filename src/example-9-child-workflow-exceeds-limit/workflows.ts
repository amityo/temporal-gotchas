import { executeChild, proxyActivities } from "@temporalio/workflow";
import type * as activities from "./activities";

const { generateEvent } = proxyActivities<typeof activities>({
  startToCloseTimeout: "1m",
});

export const childWorkflow = async (): Promise<number> => {
  // do some work
  let num = 0;
  for (let index = 0; index < 5; index++) {
    num += await generateEvent(index);
  }
  return num;
};

export async function startChildWorkflowsWorkflow(): Promise<string> {
  let i = 0;
  while (i < 10000) {
    await executeChild(childWorkflow);
    i += 1;
  }
  return "65";
}
