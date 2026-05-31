import { Client, Connection } from "@temporalio/client";
import { workflowNonSerializableResult } from "./workflows";

async function run() {
  const connection = await Connection.connect();
  const client = new Client({ connection });

  const handle = await client.workflow.start(workflowNonSerializableResult, {
    taskQueue: "event-overflow-queue",
    workflowId: "non-serializable",
  });

  console.log(`Started workflow with ID: ${handle.workflowId}`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
