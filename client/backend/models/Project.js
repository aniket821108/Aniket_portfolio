const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
    },
    longDescription: {
      type: String,
      trim: true,
    },
    highlights: {
      type: [String],
      default: [],
    },
    techStack: {
      type: [String],
      required: [true, "Tech stack is required"],
    },
    category: {
      type: String,
      enum: ["fullstack", "mobile", "systems", "ml", "other"],
      default: "fullstack",
    },
    githubUrl: String,
    liveUrl: String,
    apkUrl: String,
    imageUrl: String,
    previewType: String,
    screenshots: {
      type: [
        {
          src: String,
          label: String,
        },
      ],
      default: [],
    },
    featured: {
      type: Boolean,
      default: false,
    },
    order: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ["Completed", "In Progress", "Ongoing", "Open Source"],
      default: "Completed",
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Project", projectSchema);
