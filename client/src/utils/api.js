/// <reference types="vite/client" />
const base = (import.meta.env.VITE_API_URL || "")
  .replace(/\/+$/, "")
  .replace(/\/api$/, "");
export const apiConfigured =
  Boolean(base) || !location.hostname.endsWith(".vercel.app");
export async function request(route, body = undefined) {
  const response = await fetch(base + "/api/" + route, {
    method: body ? "POST" : "GET",
    redirect: "error",
    credentials: "omit",
    signal: AbortSignal.timeout(50000),
    ...(body
      ? {
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        }
      : {}),
  });
  const result = await response.json();
  if (!response.ok || !result.success) {
    return {
      success: false,
      message:
        {
          400: "Check your email and use plain text without angle brackets.",
          409: "This message was already submitted. Please wait before retrying.",
          429: "Too many attempts. Please try again later.",
        }[response.status] ||
        "Message could not be saved. Please email me directly.",
    };
  }
  return result;
}
