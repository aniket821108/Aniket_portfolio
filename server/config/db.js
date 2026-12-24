const mongoose = require("mongoose");
mongoose.set("bufferCommands", false);
module.exports = async function connectDB() {
  if (!process.env.MONGO_URI) return console.warn("Database not configured.");
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000,
    });
  } catch {
    console.error("Database unavailable. Check the database configuration.");
  }
};
