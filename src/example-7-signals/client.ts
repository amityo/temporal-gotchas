import { Client, Connection } from "@temporalio/client";

async function run() {
  const connection = await Connection.connect();
  const client = new Client({ connection });

  // Start the Workflow
  const handle = await client.workflow.start("pollWorkflow", {
    taskQueue: "polling-queue",
    workflowId: "poll-workflow-1",
  });

  console.log(`Started Workflow with ID: ${handle.workflowId}`);

  // Wait and then send a Signal to poll
  // Real world example can be reading events from queue and signaling workflow based on stateChangedEvent
  setInterval(async () => {
    console.log("Sending signal to poll...");
    await handle.signal("pollSignal").catch((err) => {
      // console.error(err);
      process.exit(0);
    });
  }, 3000);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
