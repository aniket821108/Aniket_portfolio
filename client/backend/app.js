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
    process.env.TRUST_PROXY_HOPS ??
      (process.env.VERCEL === "1" || process.env.RENDER === "true" ? 1 : 0),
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
    const sameOrigin =
      process.env.VERCEL === "1" && origin === "https://" + req.get("host");
    if (origin && !sameOrigin && !origins.has(origin))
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
if (process.env.VERCEL === "1" || process.env.MONGO_URI) {
  app.use(
    ["/api/contact", "/api/projects", "/api/skills"],
    async (req, res, next) => {
      if (await connectDB()) return next();
      // The client has a curated catalog and only needs extra entries here.
      if (
        req.method === "GET" &&
        req.baseUrl === "/api/projects" &&
        req.path === "/"
      ) {
        return res.json({ success: true, data: [], count: 0, offline: true });
      }
      return res
        .status(503)
        .json({ success: false, message: "Database unavailable." });
    },
  );
}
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
app.use(require("./middleware/errorHandler"));
module.exports = app;
