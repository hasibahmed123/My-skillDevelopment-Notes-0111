# userController.js - User Controller

## Theory & Purpose
This controller handles user-related HTTP requests and acts as the intermediary between the routes and the services. It follows the "thin controller" pattern, where the controller's main responsibility is to receive the HTTP request, validate input (though validation is primarily done in services), call the appropriate service methods, and return the formatted HTTP response. The controller handles error passing to the centralized error handler.

## What This File Does
1. **Imports the user service**: `const userService = require('../services/userService')` - Business logic for user operations
2. **Implements registration handler**:
   - `register` async function `(req, res, next)`
   - Calls `userService.register(req.body)`
   - On success: `res.status(201).json({ success: true, data: user })`
   - On validation failure: Error passed to `next(error)` which is caught by `errorHandler`
   - On existing user error: 409 Conflict response
3. **Implements login handler**:
   - `login` async function `(req, res, next)`
   - Calls `userService.login(req.body.email, req.body.password)`
   - On success: Returns `{ success: true, data: {user, accessToken, refreshToken} }` with status 200
   - On failure: 401 Unauthorized response (invalid credentials)
4. **Implements profile getter**:
   - `getProfile` async function `(req, res, next)`
   - Uses `req.user.id` to identify the current authenticated user
   - Calls `userService.getProfile(req.user.id)`
   - On success: `res.status(200).json({ success: true, data: user })`
   - On failure (user not found): Error passed to `next()`
5. **Implements profile updater**:
   - `updateProfile` async function `(req, res, next)`
   - Calls `userService.updateProfile(req.user.id, req.body)`
   - On success: `res.status(200).json({ success: true, data: user })`
   - On validation/failure: Error passed to `next()`
6. **Implements password changer**:
   - `changePassword` async function `(req, res, next)`
   - Calls `userService.changePassword(req.user.id, req.body.currentPassword, req.body.newPassword)`
   - On success: `res.status(200).json({ success: true, message: 'Password changed successfully' })`
   - On current password mismatch: 400 Bad Request
7. **Implements email changer**:
   - `changeEmail` async function `(req, res, next)`
   - Calls `userService.changeEmail(req.user.id, req.body.currentPassword, req.body.newEmail)`
   - On success: `res.status(200).json({ success: true, message: 'Email changed successfully' })`
   - On current password mismatch: 400 Bad Request

## Why This Structure
- **Separation of concerns**: Controllers handle HTTP, services handle business logic
- **Error passing**: All errors passed to `next(error)` centralized handler
- **Standardized responses**: Consistent `{ success, data, message }` format
- **Authentication integration**: Uses `req.user` from JWT middleware
- **Service delegation**: Business logic kept in services, controllers just orchestrate

## Controller Pattern
```javascript
try {
  const result = await userService.method(req.body);
  res.status(200).json({ success: true, data: result });
} catch (error) {
  next(error); // Pass to centralized error handler
}
```

## How It Connects to Other Files
- **`src/routes/userRoutes.js`**: Routes are defined here, calling these controller methods
- **`src/services/userService.js`**: Business logic called by controller methods
- **`req.user`**: Populated by `authenticate` middleware in routes, used to identify user
- **`errorHandler`**: Catches thrown errors and returns consistent error format
- **`userValidators.js`**: Zod schemas used in services, validation often happens before controller

## Example Controller Method
```javascript
const register = async (req, res, next) => {
  try {
    const user = await userService.register(req.body);
    res.status(201).json({
      success: true,
      data: user,
    });
  } catch (error) {
    next(error);
  }
};
```
const userService = require('../services/userService');

const register = async (req, res, next) => {
  try {
    const user = await userService.register(req.body);
    res.status(201).json({
      success: true,
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { accessToken, refreshToken, user } = await userService.login(
      req.body.email,
      req.body.password
    );
    res.status(200).json({
      success: true,
      data: { user, accessToken, refreshToken },
    });
  } catch (error) {
    next(error);
  }
};

const getProfile = async (req, res, next) => {
  try {
    const user = await userService.getProfile(req.user.id);
    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

const updateProfile = async (req, res, next) => {
  try {
    const user = await userService.updateProfile(req.user.id, req.body);
    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

const changePassword = async (req, res, next) => {
  try {
    await userService.changePassword(
      req.user.id,
      req.body.currentPassword,
      req.body.newPassword
    );
    res.status(200).json({
      success: true,
      message: 'Password changed successfully',
    });
  } catch (error) {
    next(error);
  }
};

const changeEmail = async (req, res, next) => {
  try {
    await userService.changeEmail(
      req.user.id,
      req.body.currentPassword,
      req.body.newEmail
    );
    res.status(200).json({
      success: true,
      message: 'Email changed successfully',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login,
  getProfile,
  updateProfile,
  changePassword,
  changeEmail,
};