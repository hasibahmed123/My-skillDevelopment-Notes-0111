# itemService.js - Item Service Business Logic

## Theory & Purpose
This service contains business logic for item CRUD operations with pagination, filtering, sorting, and search. It encapsulates database interactions and query construction.

## Key Methods
- **create**: Validates with Zod, inserts item with created_by from auth
- **findAll**: Dynamic SQL with filtering (category, price range), search (title/desc), sorting (field/order), pagination (page/limit)
- **findById**: Get single item by ID, 404 if not found
- **update**: Partial update (all fields optional), 404 if not found
- **delete**: Delete by ID, 404 if not found

## Query Building
- Dynamic SQL with WHERE 1=1
- Filters: category, minPrice, maxPrice, search (LIKE %)
- Sorting: ORDER BY field dir
- Pagination: LIMIT/OFFSET with meta (page, limit, total, pages)
const { createItemSchema, updateItemSchema, filterItemSchema } = require('../validators/itemValidators');
const db = require('../config/database');

class ItemService {
  async create(itemData, createdBy) {
    const result = createItemSchema.safeParse(itemData);
    if (!result.success) {
      const error = new Error('Validation failed');
      error.statusCode = 400;
      throw error;
    }

    const item = result.data;
    const [insertResult] = await db.query(
      'INSERT INTO items (title, description, price, category, tags, created_by) VALUES (?, ?, ?, ?, ?, ?)',
      [item.title, item.description, item.price, item.category, item.tags || [], createdBy]
    );

    return { id: insertResult.insertId, ...item, created_by: createdBy };
  }

  async findAll(filters = {}) {
    const filterResult = filterItemSchema.safeParse(filters);
    if (!filterResult.success) {
      const error = new Error('Validation failed');
      error.statusCode = 400;
      throw error;
    }

    const { page, limit, category, minPrice, maxPrice, search, sortBy, sortOrder } = filterResult.data;

    let query = 'SELECT id, title, description, price, category, tags, created_at FROM items WHERE 1=1';
    const params = [];

    if (category) {
      query += ' AND category = ?';
      params.push(category);
    }

    if (minPrice !== undefined && minPrice !== '') {
      query += ' AND price >= ?';
      params.push(parseFloat(minPrice));
    }

    if (maxPrice !== undefined && maxPrice !== '') {
      query += ' AND price <= ?';
      params.push(parseFloat(maxPrice));
    }

    if (search) {
      query += ' AND (title LIKE ? OR description LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }

    // Sorting
    if (sortBy) {
      const order = sortOrder === 'desc' ? 'DESC' : 'ASC';
      query += ` ORDER BY ${sortBy} ${order}`;
    } else {
      query += ' ORDER BY created_at DESC';
    }

    // Pagination
    const pageNum = parseInt(page) || 1;
    const limitNum = parseInt(limit) || 10;
    const offset = (pageNum - 1) * limitNum;

    query += ' LIMIT ? OFFSET ?';
    params.push(limitNum, offset);

    const [rows] = await db.query(query, params);

    // Get total count
    const countQuery = `SELECT COUNT(*) as total FROM items WHERE 1=1`;
    const countParams = [];
    
    // We need to build the count query similarly, but for simplicity we'll just count from the same where conditions
    let countQueryFull = 'SELECT COUNT(*) as total FROM items WHERE 1=1';
    if (category) {
      countQueryFull += ' AND category = ?';
      countParams.push(category);
    }
    if (minPrice !== undefined && minPrice !== '') {
      countQueryFull += ' AND price >= ?';
      countParams.push(parseFloat(minPrice));
    }
    if (maxPrice !== undefined && maxPrice !== '') {
      countQueryFull += ' AND price <= ?';
      countParams.push(parseFloat(maxPrice));
    }
    if (search) {
      countQueryFull += ' AND (title LIKE ? OR description LIKE ?)';
      countParams.push(`%${search}%`, `%${search}%`);
    }

    const [countResult] = await db.query(countQueryFull, countParams);
    const total = countResult[0].total;

    return {
      data: rows,
      meta: {
        page: pageNum,
        limit: limitNum,
        total,
        pages: Math.ceil(total / limitNum),
      },
    };
  }

  async findById(id) {
    const [rows] = await db.query(
      'SELECT id, title, description, price, category, tags, created_at FROM items WHERE id = ?',
      [id]
    );

    if (rows.length === 0) {
      const error = new Error('Item not found');
      error.statusCode = 404;
      throw error;
    }

    return rows[0];
  }

  async update(id, itemData, updatedBy) {
    const result = updateItemSchema.safeParse(itemData);
    if (!result.success) {
      const error = new Error('Validation failed');
      error.statusCode = 400;
      throw error;
    }

    const item = result.data;
    const [updateResult] = await db.query(
      'UPDATE items SET title = ?, description = ?, price = ?, category = ?, tags = ?, updated_at = NOW() WHERE id = ?',
      [item.title, item.description, item.price, item.category, item.tags || [], id]
    );

    if (updateResult.affectedRows === 0) {
      const error = new Error('Item not found');
      error.statusCode = 404;
      throw error;
    }

    return this.findById(id);
  }

  async delete(id) {
    const [deleteResult] = await db.query(
      'DELETE FROM items WHERE id = ?',
      [id]
    );

    if (deleteResult.affectedRows === 0) {
      const error = new Error('Item not found');
      error.statusCode = 404;
      throw error;
    }

    return { message: 'Item deleted successfully' };
  }
}

module.exports = new ItemService();