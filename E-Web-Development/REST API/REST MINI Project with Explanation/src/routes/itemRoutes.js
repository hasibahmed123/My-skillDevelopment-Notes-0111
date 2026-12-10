# itemRoutes.js - Item CRUD Routes (Protected)

## Theory & Purpose
This module defines all item-related API endpoints for the REST API. All routes in this file require JWT authentication (applied at the router level), making them accessible only to authenticated users. The routes support full CRUD (Create, Read, Update, Delete) operations on items, along with advanced filtering, pagination, sorting, and search capabilities.

## What This File Does
1. **Applies authentication middleware at router level**: 
   - `router.use(require('../middleware/auth').authenticate)` - Verifies JWT token for ALL routes below
   - `req.user` populated with `{id, name, email, role}` for all route handlers
2. **Defines item CRUD routes**:
   - `router.post('/')` - Create new item (auth required)
   - `router.get('/')` - Get all items with pagination/filtering/sorting/search (auth required)
   - `router.get('/:id')` - Get single item by ID (auth required)
   - `router.put('/:id')` - Update item by ID (auth required)
   - `router.delete('/:id')` - Delete item by ID (auth required)
3. **Exports router**: `module.exports = router` - Mounted at `/api/items` in `src/routes/index.js`

## Why This Structure
- **Auth at router level**: Single `router.use()` call protects all item routes, avoiding repetition
- **Full CRUD**: Complete create, read, update, delete functionality
- **Advanced querying**: Pagination, filtering, sorting, search all in list endpoint
- **Resource-based URLs**: `/items`, `/items/:id` follow REST conventions
- **Permission enforcement**: All items operations require valid JWT token

## Route Details

### All Routes Require JWT Authentication
The `authenticate` middleware runs first, verifying the JWT token and attaching `req.user`. If authentication fails, the request stops with a 401/403 error.

1. **POST /api/items** (Create item)
   - Authentication: JWT required (`req.user` available)
   - Request body: `{ title, description?, price, category?, tags? }`
   - Required fields: `title`, `price`
   - Response: `{ success: true, data: {id, title, description, price, category, tags, created_by, created_at} }`, status 201
   - `created_by` set to `req.user.id` (the user who created the item)

2. **GET /api/items** (List items with advanced querying)
   - Authentication: JWT required
   - Query parameters supported:
     - `page` - Page number (default: 1)
     - `limit` - Items per page (default: 10)
     - `category` - Filter by category name
     - `minPrice` - Minimum price filter
     - `maxPrice` - Maximum price filter
     - `search` - Search in title and description
     - `sortBy` - Field to sort by (e.g., 'price', 'created_at')
     - `sortOrder` - Sort direction ('asc' or 'desc', default: 'desc')
   - Response: `{ success: true, meta: {page, limit, total, pages}, data: [item1, item2, ...] }`

3. **GET /api/items/:id** (Get single item)
   - Authentication: JWT required
   - URL parameter: `:id` - Item's numeric ID
   - Response: `{ success: true, data: {id, title, description, price, category, tags, created_at} }`
   - Returns 404 if item not found

4. **PUT /api/items/:id** (Update item)
   - Authentication: JWT required
   - URL parameter: `:id` - Item's numeric ID
   - Request body: Partial update `{ title?, description?, price?, category?, tags? }`
   - All fields are optional (patch-like update)
   - Response: `{ success: true, data: {updated item} }`
   - Returns 404 if item not found

5. **DELETE /api/items/:id** (Delete item)
   - Authentication: JWT required
   - URL parameter: `:id` - Item's numeric ID
   - Response: `{ success: true, message: 'Item deleted successfully' }`
   - Returns 404 if item not found

## Why This Structure
- **Auth at router level**: Single middleware call protects 5 routes, cleaner code
- **Advanced list endpoint**: Single GET supports all querying needs (no need for separate search/filter endpoints)
- **Partial updates**: PUT with optional fields allows PATCH-like behavior
- **ID-based routing**: `:id` parameter for specific item operations
- **Consistent authentication**: All item operations require same auth level

## How It Connects to Other Files
- **`src/routes/index.js`**: `router.use('/api/items', itemRouter)` - Mounts these routes under `/api/items`
- **`src/controllers/itemController.js`**: Contains the business logic called by these routes
- **`src/services/itemService.js`**: Database operations called by controllers
- **`src/middleware/auth.js`**: `authenticate` middleware applied at router level
- **`src/validators/itemValidators.js`**: Zod schemas used for request validation
- **`src/config/database.js`**: Database pool used for all SQL queries

## Example Route Configuration
```javascript
// Apply auth to ALL routes below
router.use(require('../middleware/auth').authenticate);

// CRUD routes
router.post('/', itemController.create);
router.get('/', itemController.findAll);
router.get('/:id', itemController.findById);
router.put('/:id', itemController.update);
router.delete('/:id', itemController.delete);
```

## Query Parameter Examples
```
GET /api/items?page=1&limit=10
GET /api/items?category=Electronics&minPrice=50&maxPrice=500
GET /api/items?search=laptop&sortBy=price&sortOrder=desc
GET /api/items/42  (get item with ID 42)
```
const express = require('express');
const router = express.Router();
const itemController = require('../controllers/itemController');

// All routes below require authentication
router.use(require('../middleware/auth').authenticate);

// Item CRUD routes
router.post('/', itemController.create);
router.get('/', itemController.findAll);
router.get('/:id', itemController.findById);
router.put('/:id', itemController.update);
router.delete('/:id', itemController.delete);

module.exports = router;