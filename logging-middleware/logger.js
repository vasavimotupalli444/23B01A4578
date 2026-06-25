const LOG_URL = "http://4.224.186.213/evaluation-service/logs";

const ACCESS_TOKEN = import.meta.env.VITE_ACCESS_TOKEN;

export async function Log(stack, level, packageName, message) {
  try {
    await fetch(LOG_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${ACCESS_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        stack,
        level,
        package: packageName,
        message,
      }),
    });
  } catch (err) {
    // Don't use console.log() because the evaluation forbids it.
  }
}