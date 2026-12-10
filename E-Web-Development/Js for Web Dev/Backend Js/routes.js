// routes.js
// ---------------------------------------------------------------
// Backend Route Definitions (Express.js)
// This file explains how to organise Express routes, use the
// router modularisation, version APIs, and attach middleware.
// ---------------------------------------------------------------

// 1️⃣  Basic route setup (single file)
// ---------------------------------------------------------------
// const express = require('express');
// const router = express.Router();   // a mini‑router, modular and mountable
//
// // Define routes on the router
// router.get('/', (req, res) => res.send('Home'));
// router.get('/about', (req, res) => res.send('About us'));
// router.post('/items', (req, res) => {
//   const item = req.body;
//   // ... validate & save
//   res.status(201).json(item);
// });
//
// // Use the router in the app
// app.use('/api', router);   // all routes become /api/... 
//
// ---------------------------------------------------------------

// 2️⃣  Modular route files (recommended for larger apps)
// ---------------------------------------------------------------
// You can split route groups into separate files and mount them.
// Example folder structure:
//   routes/
//     users.js
//     products.js
//     auth.js
//
// Example: routes/users.js
/*
const express = require('express');
const router = express.Router();
const userCtrl = require('../controllers/users'); // hypothetical controller

router.get('/', userCtrl.list);               // GET /api/users
router.get('/:id', userCtrl.show);           // GET /api/users/:id
router.post('/', userCtrl.create);            // POST /api/users
router.put('/:id', userCtrl.update);         // PUT /api/users/:id
router.delete('/:id', userCtrl.destroy);     // DELETE /api/users/:id
module.exports = router;
*/

// Mounting in the main app (app.js):
/*
const usersRouter = require('./routes/users');
const productsRouter = require('./routes/products');
const authRouter = require('./routes/auth');

app.use('/api/v1/users', usersRouter);    // versioned prefix
app.use('/api/v1/products', productsRouter);
app.use('/api/v1/auth', authRouter);
*/

// 3️⃣  Route versioning strategy
// ---------------------------------------------------------------
// Common patterns:
//   - URI versioning: /api/v1/..., /api/v2/...  (easiest to understand,
//     allows simultaneous support of old and new clients)
//   - Header versioning: `Accept: application/vnd.myapi.v1+json`
//     (keeps URLs clean, used by some APIs)
//   - Content‑negotiation via query param: `/api/users?version=1`
//
// Choose one and stick with it for the lifetime of the API.
// When you need to break a change, add a new version instead of
// modifying the existing one (avoid breaking clients).

// 4️⃣  Route middleware chain
// ---------------------------------------------------------------
// Express middleware can be stacked on a per‑route basis.
// Order matters – the first middleware that calls `next()` passes control
// to the next, or to the final handler.
//
// Example: auth → validation → handler
/*
router.get('/profile',
  authMiddleware,                // verifies JWT / session
  validateProfileInput,          // sanitises / validates body/params
  profileController.render      // final handler
);
*/

// 5️⃣  Route ordering & catch‑all
// ---------------------------------------------------------------
// More specific routes should be defined *before* catch‑all patterns,
// otherwise the catch‑all will never be reached.
//
// Example catch‑all (404):
/*
router.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});
*/

// 6️⃣  Exporting the router for testing
// ---------------------------------------------------------------
// In unit tests you can import the router independently:
// const request = require('supertest');
// const router = require('./routes');
// request(app)
//   .get('/api/v1/users')
//   .expect(200)
//   .end((err, res) => { ... });
//
// This keeps the routes decoupled from the full app initialization.

// ---------------------------------------------------------------
// End of routes.js
// ---------------------------------------------------------------