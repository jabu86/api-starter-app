const logger = require("../utils/logger");

const errorHandler = (err, req, res, next) => {
  logger.error("Application Error", {
    message: err.message,
    stack: err.stack,
    method: req.method,
    url: req.originalUrl,
  });

  res.status(err.statusCode || 500).json({
    message: "Internal server error",
  });
};

module.exports = errorHandler;