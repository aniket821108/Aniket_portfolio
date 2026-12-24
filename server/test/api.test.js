const { test, before, after, mock } = require("node:test");
const assert = require("node:assert/strict");
const { once } = require("node:events");
const { randomUUID } = require("node:crypto");
const Contact = require("../../client/backend/models/Contact");
const nodemailer = require("node:module").createRequire(
  require.resolve("../../client/backend/app"),
)("nodemailer");
process.env.NODE_ENV = "production";
delete process.env.MONGO_URI;
delete process.env.VERCEL;
process.env.CLIENT_URL = "https://portfolio.example";
process.env.ADMIN_API_KEY = randomUUID();
for (const field of ["HOST", "PORT", "USER", "PASS"])
  delete process.env["SMTP_" + field];
const app = require("../server");
let server, url;
const saved = [];
const payload = {
  name: "Test Visitor",
  email: "test+tag@example.org",
  subject: "A question",
  message: "A test message with sufficient length.",
};
before(async () => {
  mock.method(Contact, "create", async (data) => saved.push(data));
  server = app.listen(0, "127.0.0.1");
  await once(server, "listening");
  url = "http://127.0.0.1:" + server.address().port + "/api/";
});
after(() => {
  server.close();
  mock.restoreAll();
});
const post = (body, headers = {}) =>
  fetch(url + "contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Origin: process.env.CLIENT_URL,
      ...headers,
    },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
const limiter = app.locals.contactLimiter;
test("rejects invalid input before storage", async () => {
  for (const field of Object.keys(payload)) {
    await limiter.resetKey("127.0.0.1");
    for (const value of [
      "",
      null,
      {},
      ["a"],
      "   ",
      "x".repeat(2001),
      "<script>alert(1)</script>",
    ]) {
      const res = await post({ ...payload, [field]: value });
      assert.equal(res.status, 400, field);
      assert.equal("errors" in (await res.json()), false);
    }
  }
  await limiter.resetKey("127.0.0.1");
  for (const change of [
    { name: "Test\r\nBcc: x" },
    { subject: "Meeting\nCc: x" },
    { email: "bad" },
    { message: "short" },
    { website: "spam" },
    { read: true },
  ]) {
    assert.equal((await post({ ...payload, ...change })).status, 400);
  }
  assert.equal(saved.length, 0);
});
test("restricts origin, body size, content type, admin and API routes", async () => {
  await limiter.resetKey("127.0.0.1");
  assert.equal(
    (await post(payload, { Origin: "https://other.vercel.app" })).status,
    403,
  );
  assert.equal(
    (await post(payload, { "Content-Type": "text/plain" })).status,
    415,
  );
  assert.equal((await post("{")).status, 400);
  assert.equal((await post({ message: "x".repeat(14000) })).status, 413);
  const admin = await fetch(url + "contact");
  assert.equal(admin.status, 401);
  assert.equal(admin.headers.get("cache-control"), "no-store");
  assert.ok(admin.headers.get("content-security-policy"));
  assert.equal((await fetch(url + "missing")).status, 404);
  assert.equal((await fetch(url + "projects/invalid")).status, 404);
  assert.equal((await fetch(url + "projects?category=invalid")).status, 400);
  const find = mock.method(Contact, "find", () => ({ sort: async () => [] }));
  assert.equal(
    (
      await fetch(url + "contact", {
        headers: { "x-admin-key": process.env.ADMIN_API_KEY },
      })
    ).status,
    200,
  );
  find.mock.restore();
});
test("deduplicates concurrent messages and distinguishes storage from notification", async () => {
  await limiter.resetKey("127.0.0.1");
  const pair = await Promise.all([post(payload), post(payload)]);
  assert.deepEqual(pair.map((r) => r.status).sort(), [201, 409]);
  assert.match(
    (await pair.find((r) => r.status === 201).json()).message,
    /unavailable/,
  );
  assert.deepEqual(saved, [payload]);
  const message = { ...payload, subject: "Please retry" };
  Contact.create.mock.mockImplementationOnce(async () => {
    throw Error("private error");
  });
  const failed = await post(message);
  assert.equal(failed.status, 503);
  assert.doesNotMatch(await failed.text(), /private/);
  Object.assign(process.env, {
    SMTP_HOST: "smtp.invalid",
    SMTP_USER: "sender@example.org",
    SMTP_PASS: randomUUID(),
    SMTP_PORT: "587",
    OWNER_EMAIL: "owner@example.org",
  });
  const sendMail = mock.fn(async () => ({
    accepted: [process.env.OWNER_EMAIL],
  }));
  mock.method(nodemailer, "createTransport", () => ({ sendMail }));
  const retry = await post(message);
  assert.equal(retry.status, 201);
  assert.doesNotMatch((await retry.json()).message, /unavailable/);
  assert.equal(sendMail.mock.callCount(), 1);
  const [mail] = sendMail.mock.calls[0].arguments;
  assert.equal(mail.to, process.env.OWNER_EMAIL);
  assert.equal(mail.replyTo.address, payload.email);
  assert.ok(mail.text.includes(payload.message) && !mail.html);
  sendMail.mock.mockImplementationOnce(async () => {
    throw Error("private");
  });
  assert.match(
    (await (await post({ ...payload, subject: "SMTP failure" })).json())
      .message,
    /unavailable/,
  );
});
test("limits repeated requests", async () => {
  await limiter.resetKey("127.0.0.1");
  for (let i = 0; i < 10; i++) assert.equal((await post({})).status, 400);
  assert.equal((await post({})).status, 429);
});
