export async function generateEvent(index: number): Promise<number> {
  console.log(`Executing event #${index}`);
  return index + 1;
}
