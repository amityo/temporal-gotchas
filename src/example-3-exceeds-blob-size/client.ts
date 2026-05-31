import { Client, Connection } from "@temporalio/client";
import { eventOverflowWorkflowBlobSizeExceeds } from "./workflows";

async function run() {
  const connection = await Connection.connect();
  const client = new Client({ connection });

  const handle = await client.workflow.start(eventOverflowWorkflowBlobSizeExceeds, {
    taskQueue: "event-overflow-queue",
    workflowId: "event-overflow-blob-size",
  });

  console.log(`Started workflow with ID: ${handle.workflowId}`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
