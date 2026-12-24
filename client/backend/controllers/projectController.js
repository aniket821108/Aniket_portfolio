const Project = require("../models/Project");
const Skill = require("../models/Skill");
exports.getProjects = async (req, res, next) => {
  const { category, featured } = req.query;
  if (
    category !== undefined &&
    !Project.schema.path("category").enumValues.includes(category)
  )
    return res
      .status(400)
      .json({ success: false, message: "Invalid category." });
  const filter = {};
  if (category) filter.category = category;
  if (featured === "true") filter.featured = true;
  try {
    const data = await Project.find(filter).sort({ order: 1, createdAt: -1 });
    res.json({ success: true, count: data.length, data });
  } catch (error) {
    next(error);
  }
};
exports.getProject = async (req, res, next) => {
  try {
    const data = /^[a-f\d]{24}$/i.test(req.params.id)
      ? await Project.findById(req.params.id)
      : null;
    if (!data)
      return res
        .status(404)
        .json({ success: false, message: "Project not found." });
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};
exports.getSkills = async (req, res, next) => {
  try {
    const data = await Skill.find().sort({ category: 1, order: 1 });
    res.json({ success: true, count: data.length, data });
  } catch (error) {
    next(error);
  }
};
