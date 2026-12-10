const fs = require('fs');

let data = JSON.parse(fs.readFileSync('swagger-output.json', 'utf8'));

data.components = {
  schemas: {
    RegisterSchema: {
      type: 'object',
      properties: {
        name: { type: 'string', minLength: 2, maxLength: 100 },
        email: { type: 'string', format: 'email' },
        password: { type: 'string', minLength: 6, maxLength: 128 },
        role: { type: 'string', enum: ['user', 'admin'], default: 'user' }
      },
      required: ['name', 'email', 'password']
    },
    LoginSchema: {
      type: 'object',
      properties: {
        email: { type: 'string', format: 'email' },
        password: { type: 'string', minLength: 6 }
      },
      required: ['email', 'password']
    },
    ProfileSchema: {
      type: 'object',
      properties: {
        name: { type: 'string', minLength: 2, maxLength: 100 },
        email: { type: 'string', format: 'email' }
      }
    },
    UpdatePasswordSchema: {
      type: 'object',
      properties: {
        currentPassword: { type: 'string', minLength: 6 },
        newPassword: { type: 'string', minLength: 6, maxLength: 128 }
      },
      required: ['currentPassword', 'newPassword']
    },
    ChangeEmailSchema: {
      type: 'object',
      properties: {
        currentPassword: { type: 'string', minLength: 6 },
        newEmail: { type: 'string', format: 'email' }
      },
      required: ['currentPassword', 'newEmail']
    },
    CreateItemSchema: {
      type: 'object',
      properties: {
        title: { type: 'string', minLength: 2, maxLength: 200 },
        description: { type: 'string' },
        price: { type: 'number' },
        category: { type: 'string' },
        tags: { type: 'array', items: { type: 'string' } }
      },
      required: ['title', 'price']
    },
    UpdateItemSchema: {
      type: 'object',
      properties: {
        title: { type: 'string', minLength: 2, maxLength: 200 },
        description: { type: 'string' },
        price: { type: 'number' },
        category: { type: 'string' },
        tags: { type: 'array', items: { type: 'string' } }
      }
    }
  }
};

fs.writeFileSync('swagger-output.json', JSON.stringify(data, null, 2));
console.log('Part 3 written: components/schemas');