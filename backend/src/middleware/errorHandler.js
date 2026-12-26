export function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON in the request body" });
  }
  if (err.code === "LIMIT_FILE_SIZE") {
    return res.status(413).json({ message: "The uploaded file is too large" });
  }
  if (err.code === "LIMIT_UNEXPECTED_FILE" || err.code === "LIMIT_FILE_COUNT") {
    return res.status(400).json({ message: "Unexpected file field or too many files" });
  }
  const status = err.status || err.statusCode || 500;
  console.error(err);
  return res.status(status).json({
    message: status < 500 ? err.message : "Something went wrong on the server",
  });
}
