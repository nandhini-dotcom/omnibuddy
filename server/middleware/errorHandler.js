import env from "../config/env.js";

// Express recognises an error handler by its 4 parameters. Keep all 4.
// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || err.status || 500;

  // Full details only in the server console, and only in development.
  if (env.nodeEnv !== "production") {
    console.error(err);
  } else {
    console.error(`[ERROR] ${err.message}`);
  }

  // Never send stack traces or internal details to the user.
  res.status(statusCode).json({
    success: false,
    message:
      statusCode === 500 ? "Something went wrong on the server." : err.message,
  });
};

export default errorHandler;