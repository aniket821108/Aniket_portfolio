const { createHash } = require("node:crypto");
const { validationResult, matchedData } = require("express-validator");
const nodemailer = require("nodemailer");
const Contact = require("../models/Contact");

async function notify({ name, email, subject, message }) {
  const {
    SMTP_HOST: host,
    SMTP_PORT,
    SMTP_USER: user,
    SMTP_PASS: pass,
    OWNER_EMAIL: to,
  } = process.env;
  const port = Number(SMTP_PORT);
  if (
    !host ||
    !Number.isInteger(port) ||
    port < 1 ||
    port > 65535 ||
    !pass ||
    ![user, to].every(
      (address) => address && /^[^@\s<>,;]+@[^@\s<>,;]+$/.test(address),
    )
  )
    return false;
  const transport = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    requireTLS: true,
    auth: { user, pass },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 10000,
    disableFileAccess: true,
    disableUrlAccess: true,
  });
  const result = await transport.sendMail({
    from: user,
    to,
    replyTo: { name, address: email },
    subject: "[Portfolio] " + subject,
    text: name + " (" + email + ")\n\n" + message,
  });
  return result.accepted?.includes(to);
}

// Reserve before the first await so concurrent retries cannot insert twice.
const recent = new Map();
exports.submitContact = async (req, res) => {
  if (!validationResult(req).isEmpty())
    return res.status(400).json({
      success: false,
      message:
        "Check all fields. Use plain text and a message of 20–2,000 characters.",
    });
  const data = matchedData(req, { locations: ["body"] });
  const key = createHash("sha256").update(JSON.stringify(data)).digest("hex");
  const now = Date.now();
  for (const [id, expiry] of recent) if (expiry <= now) recent.delete(id);
  if (recent.has(key))
    return res.status(409).json({
      success: false,
      message:
        "This message was already submitted. Please wait before retrying.",
    });
  recent.set(key, now + 120000);
  try {
    await Contact.create(data);
  } catch {
    recent.delete(key);
    return res.status(503).json({
      success: false,
      message: "Could not save your message. Please email me directly.",
    });
  }
  let accepted = false;
  try {
    accepted = await notify(data);
  } catch {
    console.warn("Owner notification failed. Message saved.");
  }
  res.status(201).json({
    success: true,
    message: accepted
      ? "Message saved. Thank you for reaching out!"
      : "Message saved, but email notification was unavailable. For a quicker reply, email me directly.",
  });
};
exports.getContacts = async (req, res, next) => {
  try {
    const data = await Contact.find().sort({ createdAt: -1 });
    res.json({ success: true, count: data.length, data });
  } catch (error) {
    next(error);
  }
};
