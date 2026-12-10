// express-middleware.js
// Fundamental and advanced Express middleware patterns: built‑in, custom, error‑handling, and third‑party middleware.

// 1. Built‑in middleware
// - express.json(): parses JSON bodies.
// - express.urlencoded(): parses URL‑encoded bodies.
//   app.use(express.urlencoded({ extended: true })); // extended: use qs library (true) or built‑in (false)

// 2. Custom logging middleware
// Logs every incoming request method and URL, then passes control to the next middleware.
const loggingMiddleware = (req, res, next) => {
  console.log(`${req.method} ${req.path} - ${new Date().toISOString()}`);
  next(); // Important: must call next to continue the chain
};
app.use(loggingMiddleware);

// 3. Body‑parsing middleware (already included above)
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// 4. Serve static files
// Serves files from the "public" directory at the root URL path.
// app.use(express.static('public'));

// 5. Error‑handling middleware
// Must have four arguments (err, req, res, next). Positioned after all other middleware.
app.use((err, req, res, next) => {
  console.error(err.stack);
  const status = err.status || 500;
  res.status(status).json({ error: err.message || 'Internal Server Error' });
});

// 6. 404 handler (catch‑all middleware)
// Runs if no previous route matched.
// This should be placed after all other route definitions and non‑error middleware.
app.use((req, res, next) => {
  res.status(404).json({ error: 'Not Found' });
});

// 7. Third‑party middleware examples (would be installed via npm)
// - helmet: secures HTTP headers.
//   const helmet = require('helmet');
//   app.use(helmet());
// - cors: enables Cross‑Origin Resource Sharing.
//   const cors = require('cors');
//   app.use(cors());
// - morgan: HTTP request logger in development.
//   const morgan = require('morgan');
//   app.use(morgan('dev'));

// 8. Custom middleware with async operations
// Example: check for an API key in the request header before allowing access.
const apiKeyChecker = async (req, res, next) => {
  const key = req.header('x-api-key');
  const validKeys = ['secret123', 'my‑api‑key']; // In production, check a database or service.
  if (validKeys.includes(key)) {
    next(); // key is valid, proceed
  } else {
    res.status(401).json({ error: 'Invalid or missing API key' });
  }
};
app.use(apiKeyChecker);

// 9. Conditional middleware (apply only to specific routes)
// You can wrap middleware application with route methods.
// app.get('/protected', apiKeyChecker, (req, res) => {
//   res.json({ data: 'Secret info' });
// });

// 10. Summary checklist
// - Use express.json() and express.urlencoded() for body parsing.
// - Place error‑handling middleware (4 params) at the very end.
// - Use app.use() for global middleware; use app.METHOD() + middleware for route‑specific.
// - Third‑party middleware is added the same way, after body‑parsers if needed.
// - Always call next() to pass control; forgetting next() hangs the request.

// Export the router or app if needed:
// module.exports = { app, loggingMiddleware, apiKeyChecker };
