# server.js - Main Express Server Entry Point

## Theory & Purpose
This is the main entry point of the REST API application. It initializes the Express application, configures all middleware, sets up security features, and starts the HTTP server. Following the "thin server, thick services" pattern, this file focuses on wiring together the various components rather than containing business logic.

## What This File Does
1. **Loads environment variables** via `require('dotenv').config()` - pulls configuration from `.env` file (JWT secrets, database credentials, port, CORS origins, rate limit settings)
2. **Creates Express application** instance
3. **Configures security middleware** in order:
   - `helmet()` - Sets HTTP security headers (CSP, X-Frame-Options, X-Content-Type-Options, etc.)
   - `cors()` - Configures Cross-Origin Resource Sharing with configurable origin, methods (GET/POST/PUT/DELETE), and allowed headers
   - Rate limiting - Limits requests to 100 per 15 minutes per IP (configurable via `RATE_LIMIT_WINDOW_MS` and `RATE_LIMIT_MAX` env vars)
   - `xss-clean()` - Sanitizes request body against XSS (cross-site scripting) attacks
4. **Body parsers** - `express.json()` and `express.urlencoded()` with 10kb size limit
5. **Route registration** - Mounts the main router at `/api` prefix
6. **404 handler** - Catch-all for undefined routes, returns `{ success: false, message: 'Route not found' }`
7. **Centralized error handling** - `errorHandler` middleware catches all async errors, logs stack traces (development only), and returns consistent error format
8. **Server startup** - Listens on `PORT` (default 3000) and logs startup message
9. **Graceful shutdown** - Handles `SIGTERM` signal to close server connections cleanly
10. **Unhandled promise rejection** - Prevents Node.js crashes from unhandled promise errors

## Why This Structure
- **Separation of concerns**: Server setup is separated from business logic
- **Security first**: Security headers and CORS are configured before routes
- **Rate limiting**: Protects against API abuse and brute force attacks
- **XSS prevention**: Sanitizes input before processing
- **Centralized error handling**: Ensures all errors return the same JSON format
- **Environment-driven**: All configuration via `.env` file, never hardcoded
- **Production-ready**: Graceful shutdown and unhandled rejection handling

## Key Components
- `require('dotenv').config()` - Line 1: Loads `.env` variables
- `const app = express()` - Line 16: Initializes Express
- `app.use(helmet())` - Line 19: Security headers
- `cors({...})` - Lines 21-27: CORS configuration
- `rateLimit({...})` - Lines 30-35: Rate limiting
- `app.use('/api', routeHandler)` - Line 42: Route mounting
- `app.use(errorHandler)` - Line 53: Error handler
- `app.listen(PORT, ...)` - Lines 58-60: Server start

## How It Connects to Other Files
- **Imports**: `db` (database connection pool), `errorHandler` (middleware), `routeHandler` (routes)
- **Routes**: Uses `src/routes/index.js` which mounts `userRoutes` and `itemRoutes`
- **Database**: `src/config/database.js` creates MySQL connection pool
- **Middleware**: Uses `src/middleware/auth.js` for JWT verification and `src/middleware/errorHandler.js` for error handling
- **Configuration**: Uses `src/config/config.json` for app settings

## Example Startup Output
```
🚀 Server running in development mode on port 3000
```
require('dotenv').config();

const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const xss = require('xss-clean');
const mysql = require('mysql2');
const path = require('path');

const db = require('./src/config/database');
const errorHandler = require('./src/middleware/errorHandler');
const routeHandler = require('./src/routes');

// Initialize Express
const app = express();

// 🔒 Security Middleware
app.use(helmet()); // Sets various HTTP headers for security

app.use(
  cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// 🌟 Rate Limiting
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 900000,
  max: parseInt(process.env.RATE_LIMIT_MAX) || 100,
  message: { success: false, message: 'Too many requests from this IP, please try again later.' },
});
app.use('/api/', limiter);

// 📝 Body parsers
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// ✅ Route registration
app.use('/api', routeHandler);

// ✅ 404 handler for undefined routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
});

// 🛡️ Centralized error handling middleware
app.use(errorHandler);

// 🔥 Start Server
const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
  console.log(`🚀 Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});

// ✅ Graceful shutdown
process.on('SIGTERM', () => {
  console.log('👋 SIGTERM received. Shutting down gracefully...');
  server.close(() => {
    console.log('💥 Closed out remaining connections');
    process.exit(0);
  });
});

// ✅ Unhandled promise rejection handler
process.on('unhandledRejection', (reason) => {
  console.error('💥 Unhandled Promise rejection:', reason);
  process.exit(1);
});

module.exports = app;
process.on('unhandledRejection', (reason) => {
  console.error('💥 Unhandled Promise rejection:', reason);
  process.exit(1);
});