module.exports = function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);
  const messages = {
    400: "Invalid request.",
    404: "Not found.",
    413: "Request too large.",
    415: "Unsupported content type.",
  };
  const status = Object.hasOwn(messages, err.status) ? err.status : 500;
  res.status(status).json({
    success: false,
    message: messages[status] || "Service unavailable.",
  });
};
