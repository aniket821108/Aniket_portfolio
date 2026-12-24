const path = require("node:path");
if (require.main === module)
  require("dotenv").config({ path: path.join(__dirname, ".env") });
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const { rateLimit } = require("express-rate-limit");
const connectDB = require("./config/db");
const app = express();
const production = process.env.NODE_ENV === "production";
app.set(
  "trust proxy",
  Number(
    process.env.TRUST_PROXY_HOPS ?? (process.env.RENDER === "true" ? 1 : 0),
  ),
);
app.set("query parser", "simple");
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        "script-src": ["'self'"],
        "style-src": [
          "'self'",
          "'unsafe-inline'",
          "https://fonts.googleapis.com",
          "https://cdn.jsdelivr.net",
        ],
        "font-src": [
          "'self'",
          "https://fonts.gstatic.com",
          "https://cdn.jsdelivr.net",
          "data:",
        ],
        "connect-src": ["'self'", "https://api.github.com"],
        "frame-ancestors": ["'none'"],
        "upgrade-insecure-requests": production ? [] : null,
      },
    },
  }),
);
const origins = new Set(
  (process.env.CLIENT_URL || "")
    .split(",")
    .map((s) => s.trim().replace(/\/$/, ""))
    .filter(Boolean),
);
if (!production)
  for (const host of ["localhost", "127.0.0.1"])
    for (const port of [5173, 5174, 5000])
      origins.add("http://" + host + ":" + port);
app.use(
  "/api",
  (req, res, next) => {
    res.set("Cache-Control", "no-store");
    const origin = req.get("Origin");
    if (origin && !origins.has(origin))
      return res
        .status(403)
        .json({ success: false, message: "Origin denied." });
    next();
  },
  cors({
    origin: true,
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type"],
  }),
);
function limit(windowMs, max) {
  return rateLimit({
    windowMs,
    max,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      success: false,
      message: "Too many requests. Please try again later.",
    },
  });
}
app.use("/api", limit(900000, 100));
app.locals.contactLimiter = limit(3600000, 10);
app.use(
  "/api/contact",
  app.locals.contactLimiter,
  express.json({ limit: "12kb", inflate: false }),
  require("./routes/contactRoutes"),
);
app.use("/api/projects", require("./routes/projectRoutes"));
app.use("/api/skills", require("./routes/skillRoutes"));
app.get("/api/health", (_req, res) =>
  res.json({ success: true, message: "API is running" }),
);
app.use("/api", (_req, res) =>
  res.status(404).json({ success: false, message: "Route not found." }),
);
const dist = path.join(__dirname, "../client/dist");
app.use(express.static(dist, { redirect: false }));
app.get("*", (req, res, next) => {
  if (path.extname(req.path) || !req.accepts("html")) return next();
  res.status(404).sendFile(path.join(dist, "index.html"));
});
app.use(require("./middleware/errorHandler"));
if (require.main === module) {
  const port = Number(process.env.PORT || 5000);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    console.error("PORT must be a number between 1 and 65535.");
    process.exitCode = 1;
  } else {
    const server = app.listen(port, "0.0.0.0", () => {
      console.log(`Portfolio API listening on port ${port}.`);
      connectDB();
    });
    server.on("error", (error) => {
      if (error.code === "EADDRINUSE") {
        console.error(
          `Port ${port} is already in use. Stop the other server and restart this one.`,
        );
      } else {
        console.error("Portfolio API failed to start.", error.code);
      }
      process.exitCode = 1;
    });
  }
}
module.exports = app;
