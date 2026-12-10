// middleware.js
// ---------------------------------------------------------------
// Backend Middleware Notes (Express.js)
// This file explains what middleware is, how built‑in and third‑party
// middleware work, how to write custom middleware, and the special
// 4‑argument error‑handling middleware pattern.
// ---------------------------------------------------------------

// 1️⃣  What is Express middleware?
// ---------------------------------------------------------------
// • A function with three arguments: `(req, res, next)`.
// • `next` is a function that must be called to pass control to the
//   next middleware in the chain, or to the final route handler.
// • Middleware sits in a “pipeline” defined by repeated calls to
//   `app.use()` or `router.use()`.
// • Can modify `req`, `res`, end the request‑response cycle, or call `next()`.

// 2️⃣  Built‑in middleware
// ---------------------------------------------------------------
// • `express.json()` – parses incoming JSON bodies.
// • `express.urlencoded({ extended: true })` – parses URL‑encoded bodies.
//   `extended: true` uses the `qs` library for rich parsing.
// • `express.static(path)` – serves static files (HTML, CSS, JS, images).
// • `express.Router()` – returns a mini‑router (already covered).

// 3️⃣  Third‑party middleware (install via npm)
// ---------------------------------------------------------------
// • `helmet` – secures HTTP headers.
//   const helmet = require('helmet');
//   app.use(helmet());
// • `cors` – enables Cross‑Origin Resource Sharing.
//   const cors = require('cors');
//   app.use(cors());
// • `morgan` – HTTP request logger (dev, combined, short, etc.).
//   const morgan = require('morgan');
//   app.use(morgan('dev'));
// • `cookie-parser` – parses the `Cookie` header into `req.cookies`.
//   const cookieParser = require('cookie-parser');
//   app.use(cookieParser());
// • `express-rate-limit` – limits repeated requests to protect against abuse.
//   const rateLimit = require('express-rate-limit');
//   const limiter = rateLimit({ windowMs: 15*60*1000, max: 100 });
//   app.use(limiter);

// 4️⃣  Writing custom middleware
// ---------------------------------------------------------------
// Example: a logger that records request time and URL.
/*
function logger(req, res, next) {
  console.log(`${req.method} ${req.url} ${new Date().toISOString()}`);
  next(); // MUST call next to continue the chain
}
// Usage:
app.use(logger);
// Or attach to a specific route:
router.get('/slow', logger, async (req, res) => {
  // ... handler
});
*/

// 5️⃣  Conditional / route‑specific middleware
// ---------------------------------------------------------------
// You can attach middleware only to certain routes or methods.
// Example: a middleware that adds a custom header only on POST routes.
/*
function addCorsHeader(req, res, next) {
  if (req.method === 'POST') {
    res.setHeader('X-Custom-Header', 'Only on POST');
  }
  next();
}
// Apply only to POST routes:
router.post('/data', addCorsHeader, (req, res) => {
  res.json({ received: req.body });
});
*/

// 6️⃣  Error‑handling middleware (4‑argument signature)
// ---------------------------------------------------------------
// Express treats a middleware function that receives four arguments
// as an error handler. It will only be invoked when an error is
// passed to `next()` or when an asynchronous route handler throws.
//
// Pattern:
/*
app.use((err, req, res, next) => {
  // Always log the error for internal debugging
  console.error(err.stack);

  // Respond to the client – avoid exposing internal details in prod
  const status = err.status || 500;
  const message = err.message || 'Internal Server Error';

  res.status(status).json({ error: message });
});
*/

// Common patterns to forward errors from async handlers:
/*
router.get('/search', async (req, res, next) => {
  try {
    const results = await heavySearch(req.query.q);
    res.json(results);
  } catch (err) {
    next(err); // ← forward to the error‑handler middleware above
  }
});
*/

// 7️⃣  Ordering matters
// ---------------------------------------------------------------
// • Place body‑parser middleware *before* routes that need `req.body`.
// • Place security middleware (helmet, cors) early in the pipeline.
// • Place error‑handling middleware **last**, after all other middleware
//   and route definitions.
// • If you use `router.use()`, it applies to every route under that router.

// ---------------------------------------------------------------
// End of middleware.js
// ---------------------------------------------------------------