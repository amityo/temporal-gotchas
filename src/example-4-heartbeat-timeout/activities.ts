export async function longRunningActivity(): Promise<void> {
  console.log(`Executing long running activity`);
  await new Promise((res, rej) => setTimeout(res, 1000));
}

export async function externalApiCall(): Promise<string> {
  const response = await fetch("https://httpbin.org/delay/2", {
    method: "GET",
  });

  if (!response.ok) {
    throw new Error(`HTTP error! Status: ${response.status}`);
  }

  const data = await response.text();
  console.log("Activity completed: Received response from httpbin");
  return data;
}
