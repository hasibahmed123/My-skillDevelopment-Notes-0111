// rest-api-advanced.js
// Advanced REST API patterns: pagination, filtering, input validation with Joi, and rate limiting.

// 1. Install needed packages (once)
// npm install express mongoose Joi helmet express-rate-limit // (choose what you need)

// 2. Basic Express setup with middleware
const express = require('express');
const app = express();
app.use(express.json());
app.use(helmet()); // helmet is required at top; will define later

// 3. In‑memory "database" (replace with real DB later)
let items = [
  { id: 1, name: 'Widget A', category: 'gadgets', price: 10 },
  { id: 2, name: 'Gadget B', category: 'gadgets', price: 25 },
  { id: 3, name: 'Doohic C', category: 'tools', price: 5 }
];
let nextId = 4;

// 4. Pagination helper
// Returns an object { page, pageSize, total, totalPages, data }
function paginate(query, totalItems) {
  const page = parseInt(query.page, 10) || 1;
  const pageSize = parseInt(query.limit, 10) || 10;
  const totalPages = Math.ceil(totalItems / pageSize);
  const skip = (page - 1) * pageSize;
  const data = query.skip(skip).limit(pageSize).exec ? await query.skip(skip).limit(pageSize) : items.slice(skip, skip + pageSize);
  return { page, pageSize, total: totalItems, totalPages, data };
}

// 5. GET all items with pagination and filtering
app.get('/api/items', async (req, res) => {
  // Example filters: ?category=gadgets&minPrice=10
  let filtered = items;
  if (req.query.category) {
    filtered = filtered.filter(i => i.category === req.query.category);
  }
  if (req.query.minPrice !== undefined) {
    const min = parseFloat(req.query.minPrice);
    filtered = filtered.filter(i => i.price >= min);
  }

  const result = paginate({ skip: (p) => items.slice(p), limit: (l) => items.slice(l), exec: () => {} }, filtered.length);
  // Simplified: just slice manually for this demo
  const start = (result.page - 1) * result.pageSize;
  const end = start + result.pageSize;
  const pageData = filtered.slice(start, end);

  res.json({
    page: result.page,
    pageSize: result.pageSize,
    total: result.total,
    totalPages: result.totalPages,
    data: pageData
  });
});

// 6. GET a single item by ID
app.get('/api/items/:id', (req, res) => {
  const itemId = parseInt(req.params.id, 10);
  const item = items.find(i => i.id === itemId);
  if (!item) return res.status(404).json({ message: 'Item not found' });
  res.json(item);
});

// 7. POST create with Joi validation
// Install Joi: npm install joi
const Joi = require('joi');

const itemSchema = Joi.object({
  name: Joi.string().required(),
  category: Joi.string().valid('gadgets', 'tools', 'other'),
  price: Joi.number().min(0).required()
});

app.post('/api/items', (req, res) => {
  const { error, value } = itemSchema.validate(req.body);
  if (error) return res.status(400).json({ message: error.details.map(d => d.message).join(', ') });

  const newItem = { id: nextId++, ...value };
  items.push(newItem);
  res.status(201).json(newItem);
});

// 8. PUT update with partial validation
const updateSchema = Joi.object({
  name: Joi.string(),
  category: Joi.string().valid('gadgets', 'tools', 'other'),
  price: Joi.number().min(0)
});

app.put('/api/items/:id', (req, res) => {
  const itemId = parseInt(req.params.id, 10);
  const index = items.findIndex(i => i.id === itemId);
  if (index === -1) return res.status(404).json({ message: 'Item not found' });

  const { error, value } = updateSchema.validate(req.body);
  if (error) return res.status(400).json({ message: error.details.map(d => d.message).join(', ') });

  // Merge only provided fields
  items[index] = { ...items[index], ...value };
  res.json(items[index]);
});

// 9. DELETE an item
app.delete('/api/items/:id', (req, res) => {
  const itemId = parseInt(req.params.id, 10);
  const index = items.findIndex(i => i.id === itemId);
  if (index === -1) return res.status(404).json({ message: 'Item not found' });
  const removed = items.splice(index, 1)[0];
  res.json({ message: 'Deleted', data: removed });
});

// 10. Rate limiting (using express-rate-limit)
// Install: npm install express-rate-limit
const rateLimit = require('express-rate-limit');
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter); // Apply to all routes

// 11. Global error handler (catch async errors)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// 12. Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Advanced REST API listening on http://localhost:${PORT}`));

// 13. Quick test commands (commented)
// // GET with pagination: curl "http://localhost:3000/api/items?page=1&limit=2&category=gadgets"
// // POST with validation: curl -X POST -H "Content-Type: application/json" -d '{"name":"Gizmo","category":"gadgets","price":9.99}' http://localhost:3000/api/items
// // PUT partial: curl -X PUT -H "Content-Type: application/json" -d '{"price":12}' http://localhost:3000/api/items/1
// // DELETE: curl -X DELETE http://localhost:3000/api/items/1

// Notes:
// - In a production app replace the in‑memory items array with a real database (MongoDB, PostgreSQL, etc.).
// - Add authentication/authorization middleware (JWT, session) before route handlers if needed.
// - Adjust rate‑limit settings per your traffic patterns.
// - Consider using an ODM like Mongoose for schema enforcement if using MongoDB.
