// express-auth.js
// Simple authentication middleware examples for Express: session-based and JWT (JSON Web Token).

// 1. Session‑based authentication (using express‑session)
// Install: npm install express-session
// const session = require('express-session');
// app.use(session({
//   secret: 'super-secret-key',
//   resave: false,
//   saveUninitialized: false,
//   cookie: { secure: false } // set true if using HTTPS
// }));

// // Middleware to check if user is logged in
// const isLoggedIn = (req, res, next) => {
//   if (req.session && req.session.userId) {
//     // User is authenticated, continue
//     next();
//   } else {
//     // Not logged in, redirect or send error
//     res.status(401).json({ error: 'Unauthorized – please log in' });
//   }
// };

// // Example protected route
// app.get('/profile', isLoggedIn, (req, res) => {
//   // req.session holds user data stored at login
//   res.json({ message: 'Welcome to your profile', userId: req.session.userId });
// });

// 2. JWT (JSON Web Token) authentication (using jsonwebtoken)
// Install: npm install jsonwebtoken
// const jwt = require('jsonwebtoken');

// // Middleware: verify a token sent in the Authorization header
// const authenticateToken = (req, res, next) => {
//   const authHeader = req.headers['authorization'];
//   const token = authHeader && authHeader.split(' ')[1]; // "Bearer <token>"
//   if (!token) return res.status(401).json({ error: 'Access denied – no token provided' });

//   jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
//     if (err) return res.status(403).json({ error: 'Invalid or expired token' });
//     // Attach user info to request for use in route handlers
//     req.user = user;
//     next();
//   });
// };

// // Protect a route
// app.get('/api/protected', authenticateToken, (req, res) => {
//   res.json({ data: 'This is private info', user: req.user });
// });

// // Example login route that issues a token
// app.post('/login', (req, res) => {
//   const { username, password } = req.body;
//   // In a real app verify against a DB; here we just check hard‑coded credentials
//   if (username === 'admin' && password === 'password') {
//     const user = { id: 1, username };
//     const token = jwt.sign(user, process.env.JWT_SECRET, { expiresIn: '1h' });
//     res.json({ token });
//   } else {
//     res.status(401).json({ error: 'Invalid credentials' });
//   }
// });

// 3. Role‑based access control (RBAC) extension
// Build on authenticateToken to check roles.
// const authorize = (...roles) => (req, res, next) => {
//   if (!req.user || !roles.includes(req.user.role)) {
//     return res.status(403).json({ error: 'Forbidden – insufficient role' });
//   }
//   next();
// };

// // Usage: only admins can access admin panel
// app.get('/admin', authenticateToken, authorize('admin'), (req, res) => {
//   res.json({ message: 'Admin dashboard' });
// });

// 4. Summary of best practices
// - Keep the JWT secret in environment variables (process.env.JWT_SECRET).
// - Set token expiration (expiresIn) when signing.
// - Use HTTPS in production so tokens aren’t intercepted.
// - Refresh tokens can be used to obtain new access tokens without re‑logging in.
// - Always validate and sanitize user input, even after authentication.

// Export middleware functions if this file is imported:
// module.exports = { authenticateToken, authorize };
