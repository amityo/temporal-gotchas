export async function nonSerializableResult(): Promise<Map<string, string>> {
  return new Map<string, string>([["hello", "world"]]);
}
