import { sleep, startChild } from "@temporalio/workflow";

export const childWorkflow = async (): Promise<string> => {
  await sleep(60000);
  return "5";
};

export async function startChildWorkflowsWorkflow(): Promise<string> {
  const childHandles = Array.from({ length: 3000 }, () =>
    startChild(childWorkflow)
  );
  await Promise.all(childHandles);
  return "result";
}
