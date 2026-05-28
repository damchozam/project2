// ─────────────────────────────────────────
// errorHandler.js — Global error handling middleware
// Catches all errors passed via next(error) from any route
// Must be registered last in server.js to work correctly
// ─────────────────────────────────────────

const errorHandler = (err, req, res, next) => {
  // Log error details to the server console for debugging
  console.error('Error:', err.message);

  // Send a clean JSON error response to the client
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
};

module.exports = errorHandler;