# userRoutes.js - User Authentication and Profile Routes

## Theory & Purpose
This module defines all user-related API endpoints for the REST API. It handles user registration, login, profile management, password changes, and email changes. The routes are designed to be accessible without authentication for registration and login, while all profile management routes require JWT authentication.

## What This File Does
1. **Creates Express Router**: `const router = express.Router()` - New router instance for user routes
2. **Defines public routes** (no authentication required):
   - `router.post('/register', userController.register)` - User registration endpoint
   - `router.post('/login', userController.login)` - User login endpoint
3. **Defines protected routes** (JWT authentication required):
   - `router.get('/profile', userController.getProfile)` - Get current user profile
   - `router.put('/profile', userController.updateProfile)` - Update user profile
   - `router.put('/password', userController.changePassword)` - Change password
   - `router.put('/email', userController.changeEmail)` - Change email
4. **Exports router**: `module.exports = router` - Makes routes available for mounting in `src/routes/index.js`

## Why This Structure
- **Public routes first**: Registration and login don't require auth (onboarding flow)
- **Protected routes later**: Profile management requires valid JWT token
- **Separation of concerns**: Route definitions here, business logic in controllers
- **RESTful design**: Uses appropriate HTTP methods (POST for create, PUT for update)
- **Clear separation**: Easy to distinguish between onboarding vs. authenticated operations

## Route Details

### Public Routes (No Auth)
1. **POST /api/users/register**
   - Registers a new user
   - Request body: `{ name, email, password, role? }`
   - Response: `{ success: true, data: {id, name, email, role}, status: 201 }`
   - Validation: Zod schema validates name, email, password

2. **POST /api/users/login**
   - Authenticates user and returns JWT tokens
   - Request body: `{ email, password }`
   - Response: `{ success: true, data: {user, accessToken, refreshToken} }`
   - Validation: Zod validates email format and password minimum length
   - On success: Generates access token (1 day) + refresh token (30 days)

### Protected Routes (JWT Auth Required)
3. **GET /api/users/profile**
   - Returns current user's profile information
   - Authentication: `req.user` populated by auth middleware
   - Response: `{ success: true, data: {id, name, email, role, created_at} }`

4. **PUT /api/users/profile**
   - Updates user profile (name and/or email)
   - Request body: `{ name?, email? }` (partial update allowed)
   - Response: `{ success: true, data: {id, name, email} }`

5. **PUT /api/users/password**
   - Changes user password (requires current password verification)
   - Request body: `{ currentPassword, newPassword }`
   - Response: `{ success: true, message: 'Password changed successfully' }`
   - Validation: Verifies current password before updating

6. **PUT /api/users/email**
   - Changes user email (requires current password verification)
   - Request body: `{ currentPassword, newEmail }`
   - Response: `{ success: true, message: 'Email changed successfully' }`
   - Validation: Verifies current password, then updates email

## Why This Structure
- **Onboarding flow**: Register and login don't need auth, reducing friction
- **Security**: Profile changes require authentication to prevent unauthorized modifications
- **Password security**: Change password flow verifies current password first
- **Email change safety**: Email change requires current password proof of ownership
- **Partial updates**: PUT allows sending only the fields to update

## How It Connects to Other Files
- **`src/routes/index.js`**: `router.use('/api/users', userRouter)` - Mounts these routes
- **`src/controllers/userController.js`**: Contains the actual business logic called by these routes
- **`src/middleware/auth.js`**: `authenticate` middleware applied per-route (not at router level)
- **`src/services/userService.js`**: Business logic called by controllers
- **`src/validators/userValidators.js`**: Zod schemas used for request validation

## Example Route Configuration
```javascript
// Public routes (no auth)
router.post('/register', userController.register);
router.post('/login', userController.login);

// Protected routes (auth required)
router.get('/profile', userController.getProfile);
router.put('/profile', userController.updateProfile);
router.put('/password', userController.changePassword);
router.put('/email', userController.changeEmail);
```

## Integration with Authentication
- Register/login: No auth header needed
- All other routes: Require `Authorization: Bearer <accessToken>` header
- `req.user` populated with `{id, name, email, role}` from JWT token
- Controllers use `req.user.id` to database operations specific to logged-in user
const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.post('/register', userController.register);
router.post('/login', userController.login);
router.get('/profile', userController.getProfile);
router.put('/profile', userController.updateProfile);
router.put('/password', userController.changePassword);
router.put('/email', userController.changeEmail);

module.exports = router;