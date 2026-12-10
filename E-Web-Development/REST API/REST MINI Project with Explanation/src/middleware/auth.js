# auth.js - JWT Authentication and Authorization Middleware

## Theory & Purpose
This module contains middleware functions for JWT (JSON Web Token) authentication and role-based authorization. It's a critical security component that protects routes by verifying that incoming requests have valid authentication tokens and that the user has the required permissions to access the resource.

## What This File Does
1. **`authenticate` middleware function**:
   - **Extracts JWT token** from `Authorization: Bearer <token>` header
   - **Verifies token** using `jwt.verify(token, JWT_SECRET)` with the secret from environment variables
   - **Attaches decoded user** to `req.user` object containing `{id, name, email, role}`
   - **Allows request** to proceed to next middleware/controller if token is valid
   - **Returns 401 error** if token is missing: `{ success: false, message: 'Access denied. No token provided.' }`
   - **Returns 401 error** if token is invalid/expired: `{ success: false, message: 'Invalid or expired token.' }`

2. **`authorize(...roles)` higher-order function**:
   - Accepts one or more role strings as parameters: `authorize('user')`, `authorize('admin')`, or `authorize('user', 'admin')`
   - **Returns a middleware function** that checks `req.user.role` against the required roles
   - **Returns 403 error** if user is not authenticated OR role doesn't match: `{ success: false, message: 'Forbidden. Insufficient permissions.' }`
   - **Calls next()** if user has matching role, allowing request to proceed

## Why This Structure
- **Separation of concerns**: Authentication and authorization are separate functions
- **Reusability**: `authorize()` can be reused with different role combinations
- **Security**: Token verification happens before any business logic
- **Standard compliance**: JWT standard (RFC 7519) implementation
- **Role-based access**: Fine-grained permission control at route level

## Authentication Flow
1. Client logs in → receives JWT access token (1 day) + refresh token (30 days)
2. Client stores token and sends `Authorization: Bearer <token>` on subsequent requests
3. `authenticate` middleware extracts token from header
4. `jwt.verify()` validates token signature and expiration
5. `req.user = decoded.payload` - Makes user data available to all subsequent middleware/controllers
6. Route handlers can check `req.user.role` for authorization
7. If any step fails → 401 Unauthorized response

## Authorization Flow
1. Middleware checks `req.user.role` 
2. `authorize('admin')` allows only admin users
3. `authorize('user', 'admin')` allows both regular users and admins
4. `authorize('superadmin')` allows only superadmin users
5. If role doesn't match → 403 Forbidden response

## How It Connects to Other Files
- **`server.js`**: `const routeHandler = require('./src/routes')` uses this middleware
- **`src/routes/itemRoutes.js`**: `router.use(require('../middleware/auth').authenticate)` - applies auth to all item routes
- **`src/services/userService.js`**: Uses `req.user.id` to query database for user-specific data
- **`src/controllers/userController.js`**: Uses `req.user` to get current user's ID for profile operations
- **Environment**: `JWT_SECRET` from `.env` file

## Example Middleware Usage
```javascript
// Protect all item routes
router.use(require('../middleware/auth').authenticate);

// Admin-only route
router.delete('/:id', authorize('admin'));

// Public route (no auth)
router.post('/register', userController.register);

// Both user and admin can access
router.get('/', authorize('user', 'admin'));
```

## Error Responses
- **401 No token**: `{ success: false, message: 'Access denied. No token provided.' }`
- **401 Invalid token**: `{ success: false, message: 'Invalid or expired token.' }`
- **403 Forbidden**: `{ success: false, message: 'Forbidden. Insufficient permissions.' }`
const jwt = require('jsonwebtoken');

const authenticate = async (req, res, next) => {
  try {
    let token;

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer')
    ) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Access denied. No token provided.',
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-jwt-secret-key-change-in-production');

    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired token.',
    });
  }
};

const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'Forbidden. Insufficient permissions.',
      });
    }
    next();
  };
};

module.exports = { authenticate, authorize };