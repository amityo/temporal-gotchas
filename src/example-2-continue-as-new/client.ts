import { Client, Connection } from "@temporalio/client";
import { eventOverflowWorkflowContinue } from "./workflows";

async function run() {
  const connection = await Connection.connect();
  const client = new Client({ connection });

  const handle = await client.workflow.start(eventOverflowWorkflowContinue, {
    taskQueue: "event-overflow-queue",
    workflowId: "event-overflow-continue-as-new",
    args: [{ startIndex: 0 }],
  });

  console.log(`Started workflow with ID: ${handle.workflowId}`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
