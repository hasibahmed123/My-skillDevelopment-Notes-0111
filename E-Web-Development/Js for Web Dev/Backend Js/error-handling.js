// error-handling.js
// ---------------------------------------------------------------
// Backend Error Handling Notes (Express.js)
// This file explains how to structure errors, write custom error classes,
// implement a global error‑handling middleware, and log errors safely.
// ---------------------------------------------------------------

// 1️⃣  Why a structured error approach matters
// ---------------------------------------------------------------
// • Consistency: every error response has the same shape,
//   making client‑side handling easier.
// • Security: avoid leaking stack traces or sensitive info to clients.
// • Debugging: keep detailed logs on the server while sending
//   user‑friendly messages to the client.
// • Testability: predictable errors are easier to unit‑test.

// 2️⃣  Custom error class (optional but recommended)
// ---------------------------------------------------------------
// A base class that carries status code and message; you can extend it
// for specific scenarios (e.g., NotFoundError, ValidationError).
/*
class ApiError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode || 500;
    this.status = `${this.statusCode}`.startsWith('4') ? 'fail' : 'error';
    this.isOperational = true; // distinguish from programming errors
    Error.captureStackTrace(this, this.constructor);
  }
}

// Example subclasses:
class NotFoundError extends ApiError {
  constructor(resource, id) {
    super(`${resource} with id ${id} not found`, 404);
  }
}

class ValidationError extends ApiError {
  constructor(errors) {
    super('Validation failed', 400);
    this.errors = errors; // array of { path, message }
  }
}
*/

// 3️⃣  Global error‑handling middleware
// ---------------------------------------------------------------
// Express treats a middleware function with four arguments
// `(err, req, res, next)` as an error handler. It will be invoked
// when `next(err)` is called or when an async route handler throws.
//
// Pattern:
/*
app.use((err, req, res, next) => {
  // 1️⃣  Log the error – do NOT send the stack trace to the client
  console.error('ERROR 🔥', err);

  // 2️⃣  If it’s an operational error (expected), send a proper status
  if (err.isOperational) {
    return res.status(err.statusCode).json({
      status: err.status,
      message: err.message,
    });
  }

  // 3️⃣  Programming error – generic message (don’t expose details)
  res.status(500).json({
    status: 'error',
    message: 'Internal Server Error',
  });
});
*/

// 4️⃣  Forwarding errors from async handlers
// ---------------------------------------------------------------
// Always wrap async route handlers in a try/catch and forward the error:
/*
router.get('/search', async (req, res, next) => {
  try {
    const results = await heavySearch(req.query.q);
    res.json(results);
  } catch (err) {
    next(err); // ← passes to the error‑handler middleware above
  }
});
*/

// 4️⃣  Development vs production error output
// ---------------------------------------------------------------
// • Development: include stack trace, url, method, etc.
// • Production: send only the generic message; you may want to
//   use a logging service (Winston, Morgan, Elasticsearch).
// Example conditional:
/*
if (process.env.NODE_ENV === 'development') {
  app.use((err, req, res, next) => {
    console.error(err);
    res.status(err.statusCode || 500).json({
      error: err,
    });
  });
} else {
  // Production middleware as shown in section 2
}
*/

// ---------------------------------------------------------------
// End of error-handling.js
// ---------------------------------------------------------------