export async function request(route, body = undefined) {
  const response = await fetch("/api/" + route, {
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

export async function fetchProjects() {
  const result = await request("projects");
  const data = (result.data || []).map((item) => {
    const project = { ...item };
    for (const key of ["githubUrl", "liveUrl", "apkUrl"]) {
      if (!/^https:\/\//i.test(project[key])) delete project[key];
    }
    return project;
  });
  return { data: { data } };
}

export async function submitContactForm(form) {
  const fallback = "Please send your message directly by email.";
  const result = await request("contact", form).catch(() => null);
  if (!result?.success) throw new Error(result?.message || fallback);
  return result.message;
}
