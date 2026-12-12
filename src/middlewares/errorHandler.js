function errorHandler(err, req, res, next) {
  if (err.code === "LIMIT_FILE_SIZE") {
    return res.status(413).json({
      error: "File size exceeds 2MB limit",
    });
  }

  if (err.statusCode) {
    return res.status(err.statusCode).json({
      error: err.message || "Request failed",
    });
  }

  console.error(err);
  return res.status(500).json({
    error: "Internal server error",
  });
}

module.exports = { errorHandler };
