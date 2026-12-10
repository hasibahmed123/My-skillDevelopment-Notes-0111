# errorHandler.js - Centralized Error Handling Middleware

## Theory & Purpose
This module implements the centralized error handling middleware for the Express application. In Express.js, when an async route handler throws an error or returns a rejected promise, it can crash the server if not properly caught. This middleware provides a single point of error handling that ensures consistent error responses, logs errors for debugging, and prevents server crashes from unhandled exceptions.

## What This File Does
1. **Standard middleware signature**: `(err, req, res, next)` - The four-argument signature identifies this as an Express error handler
2. **Logs errors**: `console.error('ERROR 💥:', err.stack)` - Outputs the full stack trace to console (development only)
3. **Determines status code**: `const statusCode = err.statusCode || 500` - Uses custom status code if defined, otherwise defaults to 500 (Internal Server Error)
4. **Determines message**: `const message = err.message || 'Internal Server Error'` - Uses custom error message or generic fallback
5. **Development mode logging**: `...(process.env.NODE_ENV === 'development' && { stack: err.stack })` - Includes stack trace in response only during development; hidden in production for security
6. **Sends consistent error response**: `res.status(statusCode).json({ success: false, message })` - Always returns `{ success: false, message }` format
7. **Passes to next middleware**: If the error doesn't have a statusCode, it calls `next(err)` to continue the error handling chain

## Why This Structure
- **Centralized**: All errors go through this single middleware, ensuring consistency
- **Development/Production separation**: Stack traces only in development, preventing information leakage in production
- **Standardized format**: All errors return `{ success: false, message }` - frontend can handle uniformly
- **Graceful degradation**: Doesn't crash server on errors
- **Debugging friendly**: Full stack traces in development mode

## Error Handling Flow
1. **Async error in route handler**: `try { ... } catch (error) { next(error) }`
2. **Error caught by middleware**: Express router catches the error and passes it to `errorHandler`
3. **Status code determination**: Custom `err.statusCode` if defined, else 500
4. **Message extraction**: `err.message` or generic "Internal Server Error"
5. **Development mode check**: If `NODE_ENV === 'development'`, include `err.stack`
6. **JSON response**: `res.status(statusCode).json({ success: false, message })`
7. **Response sent**: Client receives consistent error format

## Error Types Handled
- **Validation errors** (400): Zod validation failures, missing fields
- **Authentication errors** (401): Missing/invalid JWT tokens
- **Authorization errors** (403): Insufficient permissions
- **Not found errors** (404): User/item not found in database
- **Conflict errors** (409): Duplicate email, resource already exists
- **Server errors** (500): Unexpected errors, database connections failures

## Example Error Scenarios
- **Validation failure**: `throw new Error('Validation failed')` with `statusCode: 400`
- **User not found**: `throw new Error('User not found')` with `statusCode: 404`
- **Database error**: Any unexpected error without statusCode → defaults to 500
- **Custom business error**: `new Error('Message')` with `statusCode: 409`

## How It Connects to Other Files
- **`server.js`**: `app.use(errorHandler)` - Registers as the final middleware
- **`src/controllers/userController.js`**: `try/catch` blocks + `next(error)` on errors
- **`src/controllers/itemController.js`**: Same pattern, passes errors to handler
- **`src/services/userService.js`**: `throw new Error('message')` with `statusCode` property
- **Services throw errors** with `statusCode` property that this middleware catches

## Example Error Response Formats
```json
// Validation error (400)
{ "success": false, "message": "Validation failed" }

// Auth error (401)
{ "success": false, "message": "Invalid or expired token." }

// Forbidden (403)
{ "success": false, "message": "Forbidden. Insufficient permissions." }

// Not found (404)
{ "success": false, "message": "User not found" }

// Server error (500)
{ "success": false, "message": "Internal Server Error" }

// With stack in development
{ "success": false, "message": "Internal Server Error", "stack": "Error: ..." }
```
const errorHandler = (err, req, res, next) => {
  console.error('ERROR 💥:', err.stack);

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

module.exports = errorHandler;