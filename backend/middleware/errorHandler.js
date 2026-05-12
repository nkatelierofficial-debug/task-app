function notFound(req, res, next) {
  res.status(404);
  next(new Error(`Route not found: ${req.method} ${req.originalUrl}`));
}

function errorHandler(err, req, res, next) {
  const statusCode = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;

  // Keep error details out of responses in production.
  const isProd = String(process.env.NODE_ENV || "").toLowerCase() === "production";

  const message =
    statusCode === 500
      ? "Server error"
      : err?.message || "Request failed";

  const payload = { message };
  if (!isProd) {
    payload.details = {
      name: err?.name,
      code: err?.code,
    };
  }

  res.status(statusCode).json(payload);
}

module.exports = { notFound, errorHandler };

