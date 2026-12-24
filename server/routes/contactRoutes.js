const router = require("express").Router();
const { timingSafeEqual, createHash } = require("node:crypto");
const { body } = require("express-validator");
const {
  submitContact,
  getContacts,
} = require("../controllers/contactController");

const fields = ["name", "email", "subject", "message", "website"];
function checkBody(req, res, next) {
  if (!req.is("application/json"))
    return res.status(415).json({ success: false, message: "JSON required." });
  if (
    !req.body ||
    Array.isArray(req.body) ||
    Object.keys(req.body).some((k) => !fields.includes(k)) ||
    ("website" in req.body && req.body.website !== "")
  ) {
    return res
      .status(400)
      .json({ success: false, message: "Invalid submission." });
  }
  next();
}
function field(key, max, min = 1) {
  return body(key)
    .isString()
    .bail()
    .custom(
      (value) =>
        value.length <= max &&
        !/[<>]|\p{Cf}/u.test(value) &&
        !/[\p{Cc}\p{Zl}\p{Zp}]/u.test(
          key === "message" ? value.replace(/[\r\n\t]/g, "") : value,
        ),
    )
    .bail()
    .trim()
    .isLength({ min, max });
}
router.post(
  "/",
  checkBody,
  field("name", 100).matches(/\p{L}/u),
  field("email", 254)
    .isEmail({ allow_utf8_local_part: false })
    .matches(/^[\w.+%-]+@/),
  field("subject", 200),
  field("message", 2000, 20),
  submitContact,
);

const digest = (value) => createHash("sha256").update(value).digest();
router.get(
  "/",
  (req, res, next) => {
    const key = process.env.ADMIN_API_KEY;
    if (
      !key?.trim() ||
      !timingSafeEqual(digest(req.get("x-admin-key") || ""), digest(key))
    )
      return res.status(401).json({ success: false, message: "Unauthorized" });
    next();
  },
  getContacts,
);
module.exports = router;
