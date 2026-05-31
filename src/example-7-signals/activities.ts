export async function pollExternalSource(): Promise<string> {
  console.log("Polling external source...");
  // Simulating API Call
  // await new Promise((resolve) => setTimeout(resolve, 1000));
  if (Math.random() > 0.2) {
    return "in-progress";
  }
  return `success`;
}
