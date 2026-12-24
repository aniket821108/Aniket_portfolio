const { test } = require("node:test");
const { once } = require("node:events");
const assert = require("node:assert/strict");

process.env.VERCEL = "1";
process.env.NODE_ENV = "production";
delete process.env.CLIENT_URL;
delete process.env.MONGO_URI;

test("Vercel routes share the API and fail safely before configuration", async (t) => {
  const { default: app } = await import("../../client/api/health.js");
  for (const route of ["contact", "projects", "projects/[id]", "skills"]) {
    const entry = await import("../../client/api/" + route + ".js");
    assert.equal(entry.default, app);
  }
  const server = app.listen(0, "127.0.0.1");
  t.after(() => server.close());
  await once(server, "listening");
  const base = "http://127.0.0.1:" + server.address().port + "/api/";
  const origin = "https://127.0.0.1:" + server.address().port;
  const health = await fetch(base + "health");
  assert.equal((await health.json()).success, true);
  const projects = await fetch(base + "projects");
  assert.deepEqual((await projects.json()).data, []);
  const options = {
    method: "OPTIONS",
    headers: { origin, "Access-Control-Request-Method": "POST" },
  };
  assert.equal((await fetch(base + "contact", options)).status, 204);
  assert.equal(
    (
      await fetch(base + "contact", {
        ...options,
        headers: { origin: "https://other.vercel.app" },
      })
    ).status,
    403,
  );
  const post = await fetch(base + "contact", {
    method: "POST",
    headers: { origin, "content-type": "application/json" },
    body: "{}",
  });
  assert.equal(post.status, 503);
  assert.equal((await post.json()).success, false);
});
