# userService.js - User Service Business Logic

## Theory & Purpose
This service contains the core business logic for user operations, acting as the intermediary between the controllers and the database. It encapsulates all user-related business rules, validation, database interactions, and password handling. The service layer follows the "fat service, thin controller" pattern, keeping the controllers lean and focused on HTTP concerns while the service handles all the complex logic.

## What This File Does
1. **User registration**:
   - `async register(userData)` 
   - Validates input using Zod `registerSchema`
   - On validation failure: Returns error with field-specific messages
   - Checks if user already exists by email
   - If exists: Throws error with statusCode 409 (Conflict)
   - Hashes password using bcrypt with 12 salt rounds: `bcrypt.hash(password, SALT_ROUNDS)`
   - Inserts new user into database: `INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)`
   - Returns created user: `{ id: insertResult.insertId, name, email, role }`

2. **User login**:
   - `async login(email, password)`
   - Queries database: `SELECT id, name, email, password, role FROM users WHERE email = ?`
   - If user not found: Throws error with statusCode 401 (Unauthorized)
   - Compares password: `bcrypt.compare(password, user.password)`
   - If password invalid: Throws error with statusCode 401
   - Generates JWT access token: `jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN })`
     - Payload: `{ id, name, email, role }`
     - Expires: 1 day (`process.env.JWT_EXPIRES_IN`)
   - Generates JWT refresh token: `jwt.sign({ id }, process.env.REFRESH_SECRET, { expiresIn: process.env.REFRESH_EXPIRES_IN })`
     - Payload: `{ id }`
     - Expires: 30 days (`process.env.REFRESH_EXPIRES_IN`)
   - Returns: `{ user: {id, name, email, role}, accessToken, refreshToken }`

3. **User profile getter**:
   - `async getProfile(userId)`
   - Queries: `SELECT id, name, email, role, created_at FROM users WHERE id = ?`
   - If user not found: Throws error with statusCode 404 (Not Found)
   - Returns: `users[0]` (single user object)

4. **User profile updater**:
   - `async updateProfile(userId, userData)`
   - Validates input using Zod `profileSchema` (name and/or email optional)
   - Updates user: `UPDATE users SET name = ?, email = ? WHERE id = ?`
   - If 0 affected rows: Throws error with statusCode 404 (User not found after update attempt)
   - Returns: `this.getProfile(userId)` (returns fresh user data)

5. **Password changer**:
   - `async changePassword(userId, currentPassword, newPassword)`
   - Validates input using Zod `updatePasswordSchema`
   - Queries: `SELECT password FROM users WHERE id = ?` (only needs password hash)
   - Compares current password: `bcrypt.compare(currPwd, user.password)`
   - If current password invalid: Throws error with statusCode 400 (Bad Request)
   - Hashes new password: `bcrypt.hash(newPwd, SALT_ROUNDS)`
   - Updates password: `UPDATE users SET password = ? WHERE id = ?`
   - Returns: `{ message: 'Password updated successfully' }`

6. **Email changer**:
   - `async changeEmail(userId, currentPassword, newEmail)`
   - Validates input using Zod `changeEmailSchema`
   - Compares current password same as changePassword
   - Updates email: `UPDATE users SET email = ? WHERE id = ?`
   - Returns: `{ message: 'Email updated successfully' }`

## Why This Structure
- **Business logic encapsulation**: Keeps business rules out of controllers and routes
- **Validation at each step**: Zod schemas ensure data integrity
- **Password security**: bcrypt with 12 salt rounds, never store plain text
- **JWT generation**: Centralized token creation with proper expiration
- **Error handling**: All errors have `statusCode` property for consistent error handling
- **Single source of truth**: All user operations go through this service

## Service Pattern
```javascript
async register(userData) {
  const parseResult = registerSchema.safeParse(userData);
  if (!parseResult.success) {
    const errors = parseResult.error.errors.map(err => `${err.path[0]}: ${err.message}`);
    const error = new Error('Validation failed');
    error.statusCode = 400;
    error.details = errors;
    throw error;
  }
  
  const { name, email, password, role } = parseResult.data;
  
  const [existingUsers] = await db.query(
    'SELECT id, email FROM users WHERE email = ?',
    [email]
  );
  
  if (existingUsers.length > 0) {
    const error = new Error('User already exists with this email');
    error.statusCode = 409;
    throw error;
  }
  
  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
  
  const [insertResult] = await db.query(
    'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
    [name, email, hashedPassword, role]
  );
  
  return {
    id: insertResult.insertId,
    name,
    email,
    role,
  };
}
```

## How It Connects to Other Files
- **`src/controllers/userController.js`**: Called by controller methods
- **`src/validators/userValidators.js`**: Zod schemas used for input validation
- **`src/config/database.js`**: `db.query()` for all database operations
- **`bcrypt`**: Password hashing and comparison
- **`jsonwebtoken`**: JWT creation and verification (in login)
- **`express-async-errors`** (or try/catch in controllers): Error handling

## Key Constants
- `SALT_ROUNDS = 12` - bcrypt salt rounds for password hashing
- `JWT_SECRET` - From environment variables for token signing
- `REFRESH_SECRET` - From environment variables for refresh token signing

## Example Service Method Lifecycle
1. Input validation with Zod
2. Database query (check existence, insert, update)
3. Password hashing with bcrypt (for register/changePassword/changeEmail)
4. JWT token generation (for login)
5. Return formatted response data
6. Error throwing with statusCode for controller error handler
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { registerSchema, loginSchema, profileSchema, updatePasswordSchema, changeEmailSchema } = require('../validators/userValidators');
const db = require('../config/database');

const SALT_ROUNDS = 12;

class UserService {
  async register(userData) {
    const parseResult = registerSchema.safeParse(userData);
    if (!parseResult.success) {
      const errors = parseResult.error.errors.map(err => `${err.path[0]}: ${err.message}`);
      const error = new Error('Validation failed');
      error.statusCode = 400;
      error.details = errors;
      throw error;
    }

    const { name, email, password, role } = parseResult.data;

    // Check if user already exists
    const [existingUsers] = await db.query(
      'SELECT id, email FROM users WHERE email = ?',
      [email]
    );

    if (existingUsers.length > 0) {
      const error = new Error('User already exists with this email');
      error.statusCode = 409;
      throw error;
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    // Create user
    const [insertResult] = await db.query(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      [name, email, hashedPassword, role]
    );

    return {
      id: insertResult.insertId,
      name,
      email,
      role,
    };
  }

  async login(email, password) {
    // Check if user exists
    const [users] = await db.query(
      'SELECT id, name, email, password, role FROM users WHERE email = ?',
      [email]
    );

    if (users.length === 0) {
      const error = new Error('Invalid credentials');
      error.statusCode = 401;
      throw error;
    }

    const user = users[0];

    // Compare password
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      const error = new Error('Invalid credentials');
      error.statusCode = 401;
      throw error;
    }

    // Generate JWT
    const accessToken = jwt.sign(
      { id: user.id, name: user.name, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'your-jwt-secret-key-change-in-production',
      { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }
    );

    const refreshToken = jwt.sign(
      { id: user.id },
      process.env.REFRESH_SECRET || 'your-refresh-secret-key-change-in-production',
      { expiresIn: process.env.REFRESH_EXPIRES_IN || '30d' }
    );

    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      accessToken,
      refreshToken,
    };
  }

  async getProfile(userId) {
    const [users] = await db.query(
      'SELECT id, name, email, role, created_at FROM users WHERE id = ?',
      [userId]
    );

    if (users.length === 0) {
      const error = new Error('User not found');
      error.statusCode = 404;
      throw error;
    }

    return users[0];
  }

  async updateProfile(userId, userData) {
    const parseResult = profileSchema.safeParse(userData);
    if (!parseResult.success) {
      const error = new Error('Validation failed');
      error.statusCode = 400;
      throw error;
    }

    const { name, email } = parseResult.data;
    const [updateResult] = await db.query(
      'UPDATE users SET name = ?, email = ? WHERE id = ?',
      [name, email, userId]
    );

    if (updateResult.affectedRows === 0) {
      const error = new Error('User not found');
      error.statusCode = 404;
      throw error;
    }

    return this.getProfile(userId);
  }

  async changePassword(userId, currentPassword, newPassword) {
    const parseResult = updatePasswordSchema.safeParse({ currentPassword, newPassword });
    if (!parseResult.success) {
      const error = new Error('Validation failed');
      error.statusCode = 400;
      throw error;
    }

    const { currentPassword: currPwd, newPassword: newPwd } = parseResult.data;

    // Get user with password
    const [users] = await db.query(
      'SELECT password FROM users WHERE id = ?',
      [userId]
    );

    if (users.length === 0) {
      const error = new Error('User not found');
      error.statusCode = 404;
      throw error;
    }

    const user = users[0];

    // Compare current password
    const isValid = await bcrypt.compare(currPwd, user.password);
    if (!isValid) {
      const error = new Error('Current password is incorrect');
      error.statusCode = 400;
      throw error;
    }

    // Hash new password
    const hashedNewPassword = await bcrypt.hash(newPwd, SALT_ROUNDS);

    // Update password
    await db.query(
      'UPDATE users SET password = ? WHERE id = ?',
      [hashedNewPassword, userId]
    );

    return { message: 'Password updated successfully' };
  }

  async changeEmail(userId, currentPassword, newEmail) {
    const parseResult = changeEmailSchema.safeParse({ currentPassword, newEmail });
    if (!parseResult.success) {
      const error = new Error('Validation failed');
      error.statusCode = 400;
      throw error;
    }

    const { currentPassword: currPwd, newEmail: newEmailAddr } = parseResult.data;

    // Get user with password
    const [users] = await db.query(
      'SELECT password FROM users WHERE id = ?',
      [userId]
    );

    if (users.length === 0) {
      const error = new Error('User not found');
      error.statusCode = 404;
      throw error;
    }

    const user = users[0];

    // Compare current password
    const isValid = await bcrypt.compare(currPwd, user.password);
    if (!isValid) {
      const error = new Error('Current password is incorrect');
      error.statusCode = 400;
      throw error;
    }

    // Update email
    await db.query(
      'UPDATE users SET email = ? WHERE id = ?',
      [newEmailAddr, userId]
    );

    return { message: 'Email updated successfully' };
  }
}

module.exports = new UserService();