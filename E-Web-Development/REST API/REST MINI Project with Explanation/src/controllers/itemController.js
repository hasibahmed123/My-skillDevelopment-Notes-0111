# itemController.js - Item Controller

## Theory & Purpose
This controller handles item-related HTTP requests and follows the same pattern as the user controller. It mediates between the routes and the services, handling the CRUD operations for items. All controllers use try/catch blocks and pass errors to the centralized error handler. This controller also handles the pagination metadata and query parameter parsing from the request.

## What This File Does
1. **Imports the item service**: `const itemService = require('../services/itemService')` - Business logic for item operations
2. **Implements item creation handler**:
   - `create` async function `(req, res, next)`
   - Calls `itemService.create(req.body, req.user.id)` - Passes createdBy from authenticated user
   - On success: `res.status(201).json({ success: true, data: item })`
   - On validation failure: Error passed to `next()`
3. **Implements item lister**:
   - `findAll` async function `(req, res, next)`
   - Calls `itemService.findAll(req.query)` - Passes all query params (page, limit, filter, sort, search)
   - Destructures response: `{ data, meta }` from service
   - Returns: `res.status(200).json({ success: true, meta, data })`
   - On failure: Error passed to `next()`
4. **Implements item getter by ID**:
   - `findById` async function `(req, res, next)`
   - Gets `id` from `req.params.id`
   - Calls `itemService.findById(id)`
   - On success: `res.status(200).json({ success: true, data: item })`
   - On not found (404): Error passed to `next()`
5. **Implements item updater**:
   - `update` async function `(req, res, next)`
   - Calls `itemService.update(req.params.id, req.body, req.user.id)` - Passes item ID, update data, and user ID
   - On success: `res.status(200).json({ success: true, data: item })`
   - On not found: Error passed to `next()`
6. **Implements item deleter**:
   - `delete` async function `(req, res, next)` (note: named `delete` to avoid conflict with JavaScript delete keyword, though technically it's fine)
   - Calls `itemService.delete(req.params.id)`
   - On success: `res.status(200).json({ success: true, message: 'Item deleted successfully' })`
   - On not found: Error passed to `next()`

## Why This Structure
- **Try/catch pattern**: All methods wrapped in try/catch for error handling
- **Pagination metadata**: List endpoint returns both data and meta object (page, limit, total, pages)
- **User context**: `req.user.id` passed to services for created_by tracking
- **Parameter parsing**: `req.params.id` for item-specific operations, `req.query` for list filtering
- **Standardized responses**: Consistent JSON format across all endpoints

## Controller Pattern
```javascript
const findAll = async (req, res, next) => {
  try {
    const result = await itemService.findAll(req.query);
    const { data, meta } = result;
    res.status(200).json({
      success: true,
      meta,
      data,
    });
  } catch (error) {
    next(error);
  }
};
```

## How It Connects to Other Files
- **`src/routes/itemRoutes.js`**: Routes are defined here, calling these controller methods
- **`src/services/itemService.js`**: Business logic called by controller methods
- **`req.query`**: Contains pagination, filtering, sorting, search parameters
- **`req.params.id`**: Item ID for get/update/delete operations
- **`req.user.id`**: Authenticated user ID for created_by tracking
- **`errorHandler`**: Catches thrown errors and returns consistent error format

## Example Controller Method
```javascript
const findAll = async (req, res, next) => {
  try {
    const result = await itemService.findAll(req.query);
    const { data, meta } = result;
    res.status(200).json({
      success: true,
      meta,
      data,
    });
  } catch (error) {
    next(error);
  }
};
```
const itemService = require('../services/itemService');

const create = async (req, res, next) => {
  try {
    const item = await itemService.create(req.body, req.user.id);
    res.status(201).json({
      success: true,
      data: item,
    });
  } catch (error) {
    next(error);
  }
};

const findAll = async (req, res, next) => {
  try {
    const result = await itemService.findAll(req.query);
    res.status(200).json({
      success: true,
      meta: result.meta,
      data: result.data,
    });
  } catch (error) {
    next(error);
  }
};

const findById = async (req, res, next) => {
  try {
    const item = await itemService.findById(req.params.id);
    res.status(200).json({
      success: true,
      data: item,
    });
  } catch (error) {
    next(error);
  }
};

const update = async (req, res, next) => {
  try {
    const item = await itemService.update(req.params.id, req.body, req.user.id);
    res.status(200).json({
      success: true,
      data: item,
    });
  } catch (error) {
    next(error);
  }
};

const deleteItem = async (req, res, next) => {
  try {
    await itemService.delete(req.params.id);
    res.status(200).json({
      success: true,
      message: 'Item deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  create,
  findAll,
  findById,
  update,
  delete: deleteItem,
};