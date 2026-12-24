const mongoose = require("mongoose");
mongoose.set("bufferCommands", false);
let pending;
module.exports = async function connectDB() {
  if (mongoose.connection.readyState === 1) return true;
  if (!process.env.MONGO_URI) return false;
  // Share one connection attempt across simultaneous requests in a warm function.
  if (!pending) {
    pending = mongoose
      .connect(process.env.MONGO_URI, {
        serverSelectionTimeoutMS: 5000,
        maxPoolSize: 5,
      })
      .then(() => true)
      .catch(() => {
        console.error(
          "Database unavailable. Check the database configuration.",
        );
        return false;
      })
      .finally(() => {
        pending = undefined;
      });
  }
  return pending;
};
