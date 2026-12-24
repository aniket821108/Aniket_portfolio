const path = require("node:path");
if (require.main === module)
  require("dotenv").config({ path: path.join(__dirname, ".env") });
const app = require("../client/backend/app");
const connectDB = require("../client/backend/config/db");
const express = require("express");
const dist = path.join(__dirname, "../client/dist");
app.use(express.static(dist, { redirect: false }));
app.get("*", (req, res, next) => {
  if (path.extname(req.path) || !req.accepts("html")) return next();
  res.status(404).sendFile(path.join(dist, "index.html"));
});
app.use(require("../client/backend/middleware/errorHandler"));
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
