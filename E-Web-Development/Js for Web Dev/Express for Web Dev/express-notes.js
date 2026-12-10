// express-notes.js
// Notes and example code for Express.js web server development.
// Express is a minimal and flexible Node.js web application framework.

// 1. Basic setup
// Install Express: npm install express
// Create a new file (e.g., server.js) and require Express.

const express = require('express');

// Initialize the app
const app = express();

// 2. Middleware
// Built-in middleware to parse JSON bodies
app.use(express.json());

// Custom middleware: logger
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next(); // Pass control to the next middleware/route handler
});

// 3. Routing
// Define a simple GET route
app.get('/', (req, res) => {
  res.send('Hello World!');
});

// Define a GET route with a parameter
app.get('/users/:id', (req, res) => {
  const userId = req.params.id;
  res.send(`User ID: ${userId}`);
});

// Define a POST route to create a resource
app.post('/items', (req, res) => {
  // req.body is populated by express.json() middleware
  const newItem = req.body;
  console.log('Received item:', newItem);
  res.status(201).json({ message: 'Item created', data: newItem });
});

// 4. Using route handlers modularly
// It's common to split routes into separate files.
// Example: const userRoutes = require('./routes/users');
// app.use('/users', userRoutes);

// 5. Starting the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

// 6. Common middleware examples
// - express.static: serve static files from a directory
// app.use(express.static('public')); // serves files from the "public" folder

// - body-parser for url-encoded data (built-in now via express.json())
// app.use(express.urlencoded({ extended: true }));

// - error-handling middleware (4 parameters: err, req, res, next)
// app.use((err, req, res, next) => {
//   console.error(err.stack);
//   res.status(500).send('Something broke!');
// });

// 7. Environment variables
// Use dotenv to load .env files:
// require('dotenv').config();
// const PORT = process.env.PORT || 3000;

// 8. Testing the server
// - Run: node server.js
// - Test with curl, Postman, or visit http://localhost:3000 in a browser.

// NOTE: For production, consider using a process manager (PM2), 
// adding helmet for security, and configuring CORS if needed.
