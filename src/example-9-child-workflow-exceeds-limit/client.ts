import { Client, Connection } from "@temporalio/client";

async function run() {
  const connection = await Connection.connect();
  const client = new Client({ connection });

  // Start the Workflow
  const handle = await client.workflow.start("startChildWorkflowsWorkflow", {
    taskQueue: "parent-child-overflow-queue",
    workflowId: "parent-overflow-1",
  });

  console.log(`Started Workflow with ID: ${handle.workflowId}`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
