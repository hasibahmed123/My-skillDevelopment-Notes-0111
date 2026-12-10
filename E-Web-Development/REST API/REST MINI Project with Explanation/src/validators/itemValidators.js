# itemValidators.js - Zod Validation Schemas for Items

## Theory & Purpose
This file contains Zod validation schemas for all item-related request validations. Similar to userValidators, these schemas validate item request data before it reaches the business logic. They ensure that item creation, update, and filter queries conform to expected types, ranges, and formats.

## What This File Does
1. **createItemSchema**:
   - Validates item creation request body
   - `title`: string, min 2 chars, max 200 chars (Required)
   - `description`: string, optional
   - `price`: number, must be positive (Required)
   - `category`: string, optional
   - `tags`: array of strings, optional
   - Required fields: ['title', 'price']

2. **updateItemSchema**:
   - Validates item update request body (partial update)
   - All fields (`title`, `description`, `price`, `category`, `tags`) are optional
   - Allows PATCH-like partial updates (send only the fields to change)

3. **filterItemSchema**:
   - Validates list query parameters
   - `page`: string, optional (handled with defaults in service)
   - `limit`: string, optional (handled with defaults in service)
   - `category`: string, optional (filter by category name)
   - `minPrice`: string, optional (minimum price as string, parsed to float in service)
   - `maxPrice`: string, optional (maximum price as string, parsed to float in service)
   - `search`: string, optional (search in title and description)
   - `sortBy`: string, optional (field name to sort by)
   - `sortOrder`: enum ['asc', 'desc'], optional (default 'desc')

## Why This Structure
- **Create vs update**: create requires title/price, update has all optional for partial updates
- **Filter parameters**: All strings to handle query string input from URL
- **Price as string**: Query params are always strings, need parseFloat() in service
- **Sort order enum**: Restricts to 'asc' or 'desc' only
- **Page/limit as string**: URL query params are strings, service converts to numbers

## Validation Pattern
```javascript
const result = filterItemSchema.safeParse(req.query);
if (!result.success) {
  const errors = result.error.errors.map(err => `${err.path[0]}: ${err.message}`);
  // Return 400 with field-specific errors
}
// Use result.data for validated query params
const { page, limit, category, minPrice, maxPrice, search, sortBy, sortOrder } = result.data;
```

## How It Connects to Other Files
- **`src/controllers/itemController.js`**: Used to validate query params and body
- **`src/services/itemService.js`**: Used to validate before database operations
- **`src/routes/itemRoutes.js`**: Routes pass query params and body to controller

## Example Usage
```javascript
// In itemService.findAll()
const filterResult = filterItemSchema.safeParse(filters);
if (!filterResult.success) {
  throw new Error('Validation failed'); // caught by controller error handler
}

const { page, limit, category, minPrice, maxPrice, search, sortBy, sortOrder } = filterResult.data;
// Use validated values for database query
```
const { z } = require('zod');

const createItemSchema = z.object({
  title: z.string().min(2).max(200),
  description: z.string().optional(),
  price: z.number().positive(),
  category: z.string().optional(),
  tags: z.array(z.string()).optional(),
});

const updateItemSchema = z.object({
  title: z.string().min(2).max(200).optional(),
  description: z.string().optional(),
  price: z.number().positive().optional(),
  category: z.string().optional(),
  tags: z.array(z.string()).optional(),
});

const filterItemSchema = z.object({
  page: z.string().optional(),
  limit: z.string().optional(),
  category: z.string().optional(),
  minPrice: z.string().optional(),
  maxPrice: z.string().optional(),
  search: z.string().optional(),
  sortBy: z.string().optional(),
  sortOrder: z.enum(['asc', 'desc']).optional(),
});

module.exports = {
  createItemSchema,
  updateItemSchema,
  filterItemSchema,
};