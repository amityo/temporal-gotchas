import { Client, Connection } from "@temporalio/client";
import { workflowWithHeartbeatTimeout } from "./workflows";

async function run() {
  const connection = await Connection.connect();
  const client = new Client({ connection });

  const handle = await client.workflow.start(workflowWithHeartbeatTimeout, {
    taskQueue: "event-overflow-queue",
    workflowId: "heartbeat-timeout",
  });

  console.log(`Started workflow with ID: ${handle.workflowId}`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
