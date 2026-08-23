// Central error handler. Any error passed to next(err), or thrown inside an
// async route wrapped in a try/catch that calls next(err), ends up here.
// Keeps error-response formatting consistent across the whole API.
const errorHandler = (err, req, res, next) => {
  console.error(err);

  // Mongoose validation errors (e.g. missing/invalid fields)
  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ message: messages.join(" ") });
  }

  // Mongoose duplicate key error (e.g. email already registered)
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || "field";
    return res.status(409).json({ message: `That ${field} is already in use.` });
  }

  // Malformed MongoDB ObjectId (e.g. bad :id in the URL)
  if (err.name === "CastError") {
    return res.status(400).json({ message: "Invalid resource id." });
  }

  const statusCode = err.statusCode && err.statusCode >= 400 ? err.statusCode : 500;
  res.status(statusCode).json({
    message: err.message || "Something went wrong on the server.",
  });
};

const notFound = (req, res) => {
  res.status(404).json({ message: `Route not found: ${req.originalUrl}` });
};

module.exports = { errorHandler, notFound };
