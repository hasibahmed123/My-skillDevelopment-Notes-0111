const fs = require('fs');

let data = JSON.parse(fs.readFileSync('swagger-output.json', 'utf8'));

data.paths = {
  '/api/auth/register': {
    post: {
      tags: ['Auth'],
      summary: 'Register a new user',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/RegisterSchema' }
          }
        }
      },
      responses: {
        '201': { description: 'User registered successfully' },
        '400': { description: 'Validation error' },
        '409': { description: 'User already exists' }
      }
    }
  },
  '/api/auth/login': {
    post: {
      tags: ['Auth'],
      summary: 'Login user'
    }
  },
  '/api/users/profile': {
    get: {
      tags: ['Users'],
      summary: 'Get user profile'
    },
    put: {
      tags: ['Users'],
      summary: 'Update user profile'
    }
  },
  '/api/users/password': {
    put: {
      tags: ['Users'],
      summary: 'Change user password'
    }
  },
  '/api/users/email': {
    put: {
      tags: ['Users'],
      summary: 'Change user email'
    }
  },
  '/api/items': {
    get: {
      tags: ['Items'],
      summary: 'Get all items'
    },
    post: {
      tags: ['Items'],
      summary: 'Create a new item'
    }
  },
  '/api/items/{id}': {
    parameters: [
      { name: 'id', in: 'path', required: true, schema: { type: 'integer' } }
    ],
    get: {
      tags: ['Items'],
      summary: 'Get item by ID'
    },
    put: {
      tags: ['Items'],
      summary: 'Update item'
    },
    delete: {
      tags: ['Items'],
      summary: 'Delete item'
    }
  }
};

fs.writeFileSync('swagger-output.json', JSON.stringify(data, null, 2));
console.log('Part 2 written: paths object');