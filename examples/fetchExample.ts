import { retryWithBackoff } from "../src/retryWithBackoff";

async function fetchJson(url: string) {
  const res = await fetch(url, { headers: { Accept: "application/json" } });

  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function run() {
  const data = await retryWithBackoff(
    () => fetchJson("https://postman-echo.com/get?from=retryWithBackoff"),
    {
      retries: 3,
      baseDelay: 300,
      shouldRetry: (err) =>
        err instanceof Error &&
        (err.message.startsWith("HTTP 5") || err.message.includes("HTTP 429")),
    }
  );

  console.log("Success:", data);
}

run().catch((e) => console.error("Final error:", e));
