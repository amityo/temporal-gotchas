import { Client, Connection } from "@temporalio/client";
import { eventOverflowWorkflowHistoryLimitFailure } from "./workflows";

async function run() {
  const connection = await Connection.connect();
  const client = new Client({ connection });

  const handle = await client.workflow.start(
    eventOverflowWorkflowHistoryLimitFailure,
    {
      taskQueue: "event-overflow-queue",
      workflowId: "exceeds-history-limit",
    }
  );

  console.log(`Started workflow with ID: ${handle.workflowId}`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
