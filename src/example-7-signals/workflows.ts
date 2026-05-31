import {
  condition,
  defineSignal,
  log,
  proxyActivities,
  setHandler,
} from "@temporalio/workflow";
import type * as activities from "./activities";

// Define Activities
const { pollExternalSource } = proxyActivities<typeof activities>({
  startToCloseTimeout: "5s",
});

// Define Signal
export const pollSignal = defineSignal("pollSignal");

export async function pollWorkflow(): Promise<string> {
  let lastPollResult: string | null = "pending";

  // Handle the signal
  let continuePolling = false;
  setHandler(pollSignal, () => {
    continuePolling = true;
  });

  while (["in-progress", "pending"].includes(lastPollResult)) {
    await condition(() => continuePolling);
    if (continuePolling) {
      continuePolling = false;
      lastPollResult = await pollExternalSource();
      log.info(`Result: ${lastPollResult}`);
    }
  }
  return lastPollResult ?? "unknown";
}
