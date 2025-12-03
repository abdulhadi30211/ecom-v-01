export function notFoundHandler(req, res) {
  res.status(404).json({ message: "Resource not found" });
}

export function errorHandler(err, req, res, next) {
  console.error(err);
  const status = err.status || 500;
  const message = err.message || "Internal Server Error";
  res.status(status).json({ message });
}
