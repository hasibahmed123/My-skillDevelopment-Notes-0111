# routes/index.js - Route Registration Composition

## Theory & Purpose
This module composes and exports the main Express router, mounting all sub-route modules under their respective API prefixes. It follows the "modular routing" pattern where each resource has its own route file, and this file acts as the registry that connects them all under the `/api` prefix. This structure keeps the codebase organized and makes it easy to add or remove resources.

## What This File Does
1. **Imports sub-routers**: 
   - `const userRouter = require('./userRoutes')` - User authentication and profile routes
   - `const itemRouter = require('./itemRoutes')` - Item CRUD routes (protected)
2. **Creates Express router**: `const router = require('express').Router()` - New router instance
3. **Mounts user routes**: `router.use('/api/users', userRouter)` - All user routes under `/api/users` prefix
   - `POST /api/users/register` - Register
   - `POST /api/users/login` - Login
   - `GET /api/users/profile` - Profile (auth)
   - `PUT /api/users/profile` - Update profile (auth)
   - `PUT /api/users/password` - Change password (auth)
   - `PUT /api/users/email` - Change email (auth)
4. **Mounts item routes**: `router.use('/api/items', itemRouter)` - All item routes under `/api/items` prefix
   - `GET /api/items` - List items (auth, with pagination/filtering)
   - `POST /api/items` - Create item (auth)
   - `GET /api/items/:id` - Get item (auth)
   - `PUT /api/items/:id` - Update item (auth)
   - `DELETE /api/items/:id` - Delete item (auth)
5. **Exports router**: `module.exports = router` - Makes it available for use in `server.js`

## Why This Structure
- **Modular organization**: Each resource has its own route file
- **Easy maintenance**: Add/remove resources by modifying this file
- **URL organization**: Logical URL structure `/api/users` and `/api/items`
- **Separation of concerns**: Routes divided by resource type
- **Scalable**: Easy to add new resources without disrupting existing ones

## Route URL Structure
```
BASE URL: http://localhost:3000/api

USERS ROUTES:
  POST /api/users/register     - No auth required
  POST /api/users/login        - No auth required
  GET  /api/users/profile      - JWT auth required
  PUT  /api/users/profile      - JWT auth required
  PUT  /api/users/password     - JWT auth required
  PUT  /api/users/email        - JWT auth required

ITEMS ROUTES:
  GET  /api/items              - JWT auth required (with pagination/filtering)
  POST /api/items              - JWT auth required
  GET  /api/items/:id          - JWT auth required
  PUT  /api/items/:id          - JWT auth required
  DELETE /api/items/:id        - JWT auth required
```

## How It Connects to Other Files
- **`server.js`**: `const routeHandler = require('./src/routes')` - Uses this router at `app.use('/api', routeHandler)`
- **`src/routes/userRoutes.js`**: Imported as `userRouter`, contains user-specific routes
- **`src/routes/itemRoutes.js`**: Imported as `itemRouter`, contains item-specific routes (with auth applied at router level)
- **`src/middleware/auth.js`**: `authenticate` middleware used at router level in `itemRoutes`

## Example Usage in server.js
```javascript
const routeHandler = require('./src/routes');
// ...
app.use('/api', routeHandler);  // All routes prefixed with /api
```

## Benefits
- **Clean URL structure**: `/api/users`, `/api/items` are intuitive
- **Easy to extend**: Add new resource by creating route file + mounting here
- **No route conflicts**: Each resource has its own namespace
- **Maintainable**: Changes to one resource's routes don't affect others
- **RESTful conventions**: Follows REST API best practices with resource-based URLs
const userRouter = require('./userRoutes');
const itemRouter = require('./itemRoutes');

const router = require('express').Router();

router.use('/api/users', userRouter);
router.use('/api/items', itemRouter);

module.exports = router;
﻿