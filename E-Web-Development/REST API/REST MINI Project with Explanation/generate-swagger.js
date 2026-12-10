const fs = require('fs');

const data = {
  openapi: '3.0.0',
  info: {
    title: 'Corporate REST API Backend',
    version: '1.0.0',
    description: 'A scalable and secure REST API backend template using Node.js, Express.js, and MySQL',
    contact: { name: 'API Support' }
  },
  servers: [
    { url: 'http://localhost:3000', description: 'Development server' }
  ],
  tags: [
    { name: 'Auth', description: 'Authentication endpoints' },
    { name: 'Users', description: 'User management endpoints' },
    { name: 'Items', description: 'Item CRUD operations' }
  ],
  paths: {}
};

fs.writeFileSync('swagger-output.json', JSON.stringify(data, null, 2));
console.log('Part 1 written: basic structure');