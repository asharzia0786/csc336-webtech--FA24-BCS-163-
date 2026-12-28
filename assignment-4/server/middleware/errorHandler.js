function apiNotFound(req, res) {
  res.status(404).json({
    error: `API route not found: ${req.method} ${req.originalUrl}`,
  });
}

// eslint-disable-next-line no-unused-vars
function errorHandler(err, _req, res, _next) {
  console.error("Server error:", err);

  if (err.name === "ValidationError") {
    const details = Object.values(err.errors).map((item) => item.message);
    return res.status(400).json({ error: details.join(" ") });
  }

  if (err.name === "CastError") {
    return res.status(400).json({ error: "Invalid resource identifier." });
  }

  if (err.code === 11000) {
    return res.status(409).json({ error: "A record with that unique value already exists." });
  }

  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ error: "Invalid JSON payload." });
  }

  const status = err.statusCode || 500;
  res.status(status).json({
    error: status >= 500 ? "Internal server error." : err.message,
  });
}

module.exports = { apiNotFound, errorHandler };
