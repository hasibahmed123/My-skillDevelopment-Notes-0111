// auth.js
// ---------------------------------------------------------------
// Backend Authentication Notes (Node.js / Express)
// This file explains the two most common authentication strategies:
//   1. Session-based authentication (using express‑session + cookies)
//   2. JSON Web Token (JWT) authentication (stateless, header‑based)
// ---------------------------------------------------------------

// 1️⃣  Session‑based authentication
// ---------------------------------------------------------------
// Requires the `express‑session` middleware.
// npm install express-session
//
// Concepts:
//   - Session: server‑side storage identified by a cookie‑signed session ID.
//   - `req.session` object is populated by the middleware.
//   - Data stored in session persists across requests for the same user.
//   - Typical flow:
//        1. User logs in → server verifies credentials → stores user id in session
//        2. Subsequent requests send the cookie → Express retrieves session
//        3. Route handlers check `req.session.userId` to authorise.
// ---------------------------------------------------------------
// Example minimal setup:
/*
const session = require('express-session');
app.use(session({
  secret: 'super-secret-key',       // used to sign the session ID cookie
  resave: false,                    // don’t save session if unchanged
  saveUninitialized: false,         // don’t create session until something stored
  cookie: { secure: false }         // set true if using HTTPS (marks cookie as secure)
}));

// Login route (illustrative)
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  // In a real app you would query the DB and hash the password.
  if (username === 'admin' && password === 'secret') {
    req.session.userId = 123;         // store user identifier
    req.session.role = 'admin';       // optional: store role
    res.redirect('/dashboard');      // or res.json({ success: true });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

// Protected route (only reachable if session exists)
app.get('/dashboard', (req, res) => {
  if (!req.session.userId) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  res.json({ message: `Welcome user ${req.session.userId}`, role: req.session.role });
});

// Logout route
app.get('/logout', (req, res) => {
  req.session.destroy(err => {
    if (err) return res.status(500).json({ error: 'Could not log out' });
    res.clearCookie('connect.sid'); // name of the default session cookie
    res.json({ message: 'Logged out' });
  });
});
// ---------------------------------------------------------------

// 2️⃣  JSON Web Token (JWT) authentication
// ---------------------------------------------------------------
// Requires the `jsonwebtoken` package.
// npm install jsonwebtoken
//
// Concepts:
//   - JWT is a self‑contained signed token (Base64URL header, payload, signature).
//   - The token can be sent in the `Authorization` header: `Bearer <token>`.
//   - Stateless: the server does not need to store session data; verification uses a secret (or public key).
//   - Typical flow:
//        1. User logs in → server creates a JWT signed with a secret and returns it.
//        2. Client stores the token (usually in localStorage or an HttpOnly cookie).
//        3. Every subsequent request includes the token in the `Authorization` header.
//        4. Middleware verifies the token; if valid, attaches `req.user` for use in handlers.
// ---------------------------------------------------------------
// Example minimal setup:
/*
const jwt = require('jsonwebtoken');

// Middleware: verify token and attach user
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // "Bearer <token>"
  if (!token) return res.status(401).json({ error: 'Access denied – no token provided' });

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Invalid or expired token' });
    req.user = user;               // e.g. { id: 1, role: 'admin' }
    next();
  });
};

// Login route that issues a token
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  // In real code verify against DB and hashed password.
  if (username === 'admin' && password === 'secret') {
    const user = { id: 1, username, role: 'admin' };
    const token = jwt.sign(user, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ token });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

// Protected route
app.get('/api/data', authenticateToken, (req, res) => {
  // req.user is available here
  res.json({ data: 'sensitive info', userId: req.user.id });
});
*/ 
// ---------------------------------------------------------------

// 3️⃣  Common best‑practice checklist (apply to both methods)
// ---------------------------------------------------------------
// ✅ Store secrets (session secret, JWT secret) in environment variables, never hard‑code.
// ✅ Use HTTPS in production so cookies/tokens are not transmitted in clear text.
// ✅ Set appropriate token expiration (`expiresIn` for JWT, session maxAge).
// ✅ Implement refresh‑token flow for JWT if long‑lived access is needed.
// ✅ Validate and sanitize all user inputs before authentication logic.
// ✅ Log authentication failures for monitoring and intrusion detection.
// ✅ Consider adding rate‑limiting on login endpoints to mitigate brute‑force attacks.

// ---------------------------------------------------------------
// End of auth.js
// ---------------------------------------------------------------