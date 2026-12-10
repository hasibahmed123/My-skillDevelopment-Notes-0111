// rest-api-notes.js
// Notes and example code for building a REST API with Node.js and Express.
// This file demonstrates CRUD operations using an in-memory data store.

// 1. Setup
// Install Express: npm install express
// (Optionally) install body-parser if using older Express versions (not needed in v4+).

const express = require('express');
const app = express();

// Middleware to parse JSON request bodies
app.use(express.json());

// 2. In-memory data store (simulating a database)
// In a real app, you would use MongoDB, PostgreSQL, etc.
let items = [
  { id: 1, name: 'Apple', category: 'fruit' },
  { id: 2, name: 'Carrot', category: 'vegetable' }
];
let nextId = 3;

// 3. GET all items (Read)
app.get('/api/items', (req, res) => {
  res.json(items);
});

// 4. GET a single item by ID (Read one)
app.get('/api/items/:id', (req, res) => {
  const itemId = parseInt(req.params.id, 10);
  const item = items.find(i => i.id === itemId);
  if (!item) {
    return res.status(404).json({ message: 'Item not found' });
  }
  res.json(item);
});

// 5. POST create a new item (Create)
app.post('/api/items', (req, res) => {
  const { name, category } = req.body;
  if (!name) {
    return res.status(400).json({ message: 'Name is required' });
  }
  const newItem = { id: nextId++, name, category };
  items.push(newItem);
  res.status(201).json(newItem);
});

// 6. PUT update an existing item (Update)
app.put('/api/items/:id', (req, res) => {
  const itemId = parseInt(req.params.id, 10);
  const index = items.findIndex(i => i.id === itemId);
  if (index === -1) {
    return res.status(404).json({ message: 'Item not found' });
  }
  const { name, category } = req.body;
  // Merge provided fields with existing item
  items[index] = { ...items[index], name, category };
  res.json(items[index]);
});

// 7. DELETE remove an item (Delete)
app.delete('/api/items/:id', (req, res) => {
  const itemId = parseInt(req.params.id, 10);
  const index = items.findIndex(i => i.id === itemId);
  if (index === -1) {
    return res.status(404).json({ message: 'Item not found' });
  }
  const removed = items.splice(index, 1)[0]; // remove and get the item
  res.json({ message: 'Item deleted', data: removed });
});

// 8. Error handling middleware for unknown routes
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// 9. Global error-handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Internal Server Error' });
});

// 10. Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`REST API server running on http://localhost:${PORT}`);
});

// 11. Quick testing commands (commented)
// // Using curl:
// // GET all: curl http://localhost:3000/api/items
// // GET one: curl http://localhost:3000/api/items/1
// // POST: curl -X POST -H "Content-Type: application/json" -d '{"name":"Banana","category":"fruit"}' http://localhost:3000/api/items
// // PUT: curl -X PUT -H "Content-Type: application/json" -d '{"name":"Banana (updated)"}' http://localhost:3000/api/items/1
// // DELETE: curl -X DELETE http://localhost:3000/api/items/1

// NOTE:
// - For persistence, replace the in-memory 'items' array with a database.
// - Add validation, authentication (e.g., JWT), and input sanitization in production.
// - Consider using routing files and separating concerns as the API grows.
