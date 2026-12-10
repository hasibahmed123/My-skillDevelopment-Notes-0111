# userValidators.js - Zod Validation Schemas for Users

## Theory & Purpose
This file contains Zod validation schemas for all user-related request validations. Zod is a "type-first" validation library that uses schema declaration to both validate data and infer TypeScript types. Using Zod ensures that all incoming request data conforms to expected types, formats, and constraints before any business logic is executed.

## What This File Does
1. **registerSchema**: 
   - Validates user registration request body
   - `name`: string, min 2 chars, max 100 chars
   - `email`: string, must be valid email format
   - `password`: string, min 6 chars, max 128 chars
   - `role`: enum ['user', 'admin'], defaults to 'user'
   - Required fields: ['name', 'email', 'password']

2. **loginSchema**:
   - Validates user login request body
   - `email`: string, valid email format
   - `password`: string, min 6 chars
   - Required fields: ['email', 'password']

3. **profileSchema**:
   - Validates profile update request body
   - `name`: string, min 2 chars, max 100 chars (optional for partial update)
   - `email`: string, valid email format (optional for partial update)

4. **updatePasswordSchema**:
   - Validates password change request body
   - `currentPassword`: string, min 6 chars
   - `newPassword`: string, min 6 chars, max 128 chars
   - Required fields: ['currentPassword', 'newPassword']

5. **changeEmailSchema**:
   - Validates email change request body
   - `currentPassword`: string, min 6 chars (to verify identity)
   - `newEmail`: string, valid email format
   - Required fields: ['currentPassword', 'newEmail']

## Why This Structure
- **Schema-first approach**: Define validation once, use everywhere
- **Type inference**: Zod can infer TypeScript types from schemas
- **Field-specific errors**: Returns exact field names that failed validation
- **Reusability**: Schemas can be used in controllers, services, or middleware
- **Format validation**: Built-in email, string, enum, min/max validators

## Validation Pattern
```javascript
const result = registerSchema.safeParse(userData);
if (!result.success) {
  const errors = result.error.errors.map(err => `${err.path[0]}: ${err.message}`);
  // errors = ["name: Length must be at least 2 characters", "email: Invalid email format"]
  throw new Error('Validation failed'); // or return 400 response
}
// Use result.data for validated values
```

## How It Connects to Other Files
- **`src/controllers/userController.js`**: Called before business logic
- **`src/services/userService.js`**: Used for register, login, profile, password, email validation
- **`src/routes/userRoutes.js`**: Routes call controllers which use validation

## Example Usage
```javascript
const result = registerSchema.safeParse(req.body);
if (!result.success) {
  return res.status(400).json({
    success: false,
    message: 'Validation failed',
    details: result.error.errors.map(err => `${err.path[0]}: ${err.message}`)
  });
}
// Proceed with validated data
const { name, email, password } = result.data;
```
const { z } = require('zod');

const registerSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  password: z.string().min(6).max(128),
  role: z.enum(['user', 'admin']).default('user'),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

const profileSchema = z.object({
  name: z.string().min(2).max(100).optional(),
  email: z.string().email().optional(),
});

const updatePasswordSchema = z.object({
  currentPassword: z.string().min(6),
  newPassword: z.string().min(6).max(128),
});

const changeEmailSchema = z.object({
  currentPassword: z.string().min(6),
  newEmail: z.string().email(),
});

module.exports = {
  registerSchema,
  loginSchema,
  profileSchema,
  updatePasswordSchema,
  changeEmailSchema,
};