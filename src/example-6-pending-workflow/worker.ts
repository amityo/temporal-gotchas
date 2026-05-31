import { DefaultLogger, Runtime, Worker } from "@temporalio/worker";

// Install a logger before starting the worker
Runtime.install({
  logger: new DefaultLogger("DEBUG"), // Change log level to 'DEBUG' for more details
});

async function runWorker() {
  const worker = await Worker.create({
    workflowsPath: require.resolve("./workflows"),
    taskQueue: "event-overflow-queue",
  });

  await worker.run();
}

runWorker().catch((err) => {
  console.error(err);
  process.exit(1);
});
