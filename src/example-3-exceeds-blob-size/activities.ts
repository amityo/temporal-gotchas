export async function generateEvent(): Promise<string> {
  const data = "A".repeat(2500000);
  console.log(
    `Executing event size ${Buffer.byteLength(JSON.stringify(data))}`
  );
  return data;
}
