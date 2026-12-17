// middlewares/errorMiddleware.js

export const errorMiddleware = (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  console.error(err.stack || err);

  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON request body." });
  }

  if (err.name === "ValidationError") {
    return res.status(400).json({
      message: "Validation error.",
      errors: Object.fromEntries(
        Object.entries(err.errors || {}).map(([field, validationError]) => [
          field,
          validationError.message,
        ])
      ),
    });
  }

  if (err.code === 11000) {
    return res
      .status(409)
      .json({ message: "A record with these details already exists." });
  }

  return res.status(500).json({ message: "Something went wrong." });
};
