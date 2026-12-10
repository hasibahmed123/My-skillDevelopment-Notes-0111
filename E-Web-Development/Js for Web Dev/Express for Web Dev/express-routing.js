// express-routing.js
// Advanced Express routing patterns: parameter handling, query strings, router modularization, and error handling.

// 1. Basic Express setup (assume app already created with express())
// const express = require('express');
// const app = express();
// app.use(express.json());

// 2. Route parameters (/:id)
// Extract the id from the URL path.
app.get('/users/:id', (req, res) => {
  const userId = req.params.id; // e.g., /users/42 -> '42'
  res.json({ userId, message: `User details for ${userId}` });
});

// 3. Query string parameters (?key=value&foo=bar)
// Access via req.query. Remember: query string is automatically parsed by express.json() only for JSON bodies,
// but Express populates req.query for plain query strings when using the built‑in middleware or the "query" parser.
app.get('/search', (req, res) => {
  const { q, page, limit } = req.query; // ?q=javascript&page=2&limit=10
  res.json({ query: q, page: parseInt(page, 10) || 1, limit: parseInt(limit, 10) || 10 });
});

// 4. Router modularization
// Split routes into separate files using express.Router().
// router.js
const router = require('express').Router();

// Define a group of user‑related routes
router.get('/', (req, res) => res.json({ route: 'users list' }));
router.get('/:id', (req, res) => res.json({ route: `user ${req.params.id}` }));
router.post('/', (req, res) => res.json({ route: 'created', body: req.body }));

// Then mount it in the main app:
// app.use('/users', router);

// 5. Route methods shorthand
// app.all('/secret', (req, res, next) => {
//   // Handles GET, POST, PUT, DELETE, etc.
//   next();
// });

// 6. Handling route errors
// If a route is not matched, Express passes control to the next middleware.
// app.use((req, res) => {
//   res.status(404).json({ error: 'Route not found' });
// });

// 7. Example: combining params and query
app.get('/posts/:category', (req, res) => {
  const category = req.params.category; // from /posts/tech
  const minViews = parseInt(req.query.minViews, 10) || 0; // ?minViews=100
  // In a real app you would filter a database query here.
  res.json({ category, minViews, message: `Showing ${category} posts with at least ${minViews} views` });
});

// 8. Route ordering matters
// More specific routes should be defined before catch‑all patterns.
// Example:
// app.get('/home', (req, res) => res.send('Home'));      // defined first
// app.use('/home', (req, res) => res.send('Catch-all')); // would never be reached

// 9. Summary of common routing tasks
// - Use app.METHOD(path, handler) for simple routes.
// - Use express.Router() to organise related routes.
// - Access URL parameters via req.params.
// - Access query strings via req.query.
// - Mount sub‑routers with app.use('/prefix', router).
// - Always return a response (JSON, HTML, etc.) to avoid hanging requests.

// Export router if this file is imported elsewhere:
// module.exports = router;

// Remember to start your server after defining routes:
// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
