# utils/pagination.js - Pagination Utility

## Theory & Purpose
This utility module provides pagination calculations for the API list endpoints. Pagination is essential for handling large datasets efficiently by dividing results into manageable pages. This utility calculates the offset (number of records to skip) and provides metadata about the current page's position within the total dataset.

## What This File Does
1. **Calculates pagination parameters**:
   - `page`: Current page number (default: 1)
   - `limit`: Items per page (default: 10)
   - `skip`: Calculated offset = (page - 1) * limit (number of records to skip)
2. **Returns pagination metadata** for API responses:
   - `page`: Current page number
   - `limit`: Items per page
   - `total`: Total number of items (from database COUNT query)
   - `pages`: Total number of pages = Math.ceil(total / limit)

## Why This Structure
- **Default values**: Sensible defaults (page 1, limit 10) if not provided
- **Offset calculation**: (page - 1) * limit is standard SQL pagination approach
- **Meta object**: Provides all necessary pagination info for frontend pagination controls
- **Separation of concerns**: Utility function, not tied to specific controller or service

## Pagination Logic
```
offset = (page - 1) * limit
```
- Page 1, limit 10: offset = 0 (skip 0 records, show first 10)
- Page 2, limit 10: offset = 10 (skip 10 records, show items 11-20)
- Page 3, limit 10: offset = 20 (skip 20 records, show items 21-30)

## Meta Response Format
```json
{
  "page": 2,
  "limit": 10,
  "total": 50,
  "pages": 5
}
```
- `page`: Current page
- `limit`: Items per page
- `total`: Total items in database
- `pages`: Total pages (Math.ceil(50 / 10) = 5)

## How It Connects to Other Files
- **`src/services/itemService.js`**: Imported and used to calculate `LIMIT ? OFFSET ?` in SQL queries
- **`src/controllers/itemController.js`**: Receives meta object to return in API response
- **Query params**: `page` and `limit` come from `req.query`, validated by Zod `filterItemSchema`

## Example Usage
```javascript
const paginationHelper = require('./utils/pagination');

// In controller or service
const { page, limit, skip } = paginationHelper({
  page: req.query.page,
  limit: req.query.limit
});

// SQL query construction
const offset = skip;
const query = 'SELECT ... LIMIT ? OFFSET ?';
const params = [limit, offset];
```

## Example API Response with Pagination
```json
{
  "success": true,
  "meta": {
    "page": 2,
    "limit": 10,
    "total": 50,
    "pages": 5
  },
  "data": [item1, item2, ..., item10]
}
```
const paginationHelper = (query, options = {}) => {
  const page = parseInt(query.page) || 1;
  const limit = parseInt(query.limit) || 10;
  const skip = (page - 1) * limit;

  const totalProperty = options.model.countDocuments
    ? options.model.countDocuments()
    : 0;

  return {
    page,
    limit,
    skip,
    options: {
      ...options,
      skip,
      limit,
    },
    meta: {
      page,
      limit,
      total: totalProperty || 0,
      pages: totalProperty ? Math.ceil(totalProperty / limit) : 0,
    },
  };
};

module.exports = paginationHelper;