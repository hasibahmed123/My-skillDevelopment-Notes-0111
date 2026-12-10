// api.js
// ---------------------------------------------------------------
// Backend API Design Notes (RESTful Services with Node/Express)
// This file outlines the principles of a well‑designed REST API,
// common patterns, HTTP status codes, request/response shaping,
// input validation, versioning, documentation, and testing.
// ---------------------------------------------------------------

// 1️⃣  REST fundamentals
// • Identify resources with URIs, use standard HTTP methods,
//   communicate statelessly, and represent resources in JSON.
// • Core constraints: uniform interface, statelessness, cacheable responses,
//   client‑server separation, layered system, code on demand (optional).

// 2️⃣  HTTP method semantics
// • GET    – retrieve a resource (safe, idempotent).
// • POST   – create a new resource or trigger a process.
// • PUT    – replace a resource entirely at its URI (idempotent).
// • PATCH  – partially update a resource.
// • DELETE – remove a resource (idempotent).

// 3️⃣  Status‑code quick reference
// • 200 OK – success (GET, PUT, PATCH).
// • 201 Created – resource created (POST, PUT with Location).
// • 204 No Content – success with no body (DELETE).
// • 400 Bad Request – validation/malformed request.
// • 401 Unauthorized – missing/invalid auth.
// • 403 Forbidden – understood but not authorised.
// • 404 Not Found – URI does not map to a resource.
// • 409 Conflict – conflict with current state.
// • 500 Internal Server Error – unexpected server failure.

// 3️⃣  Request & response shaping
// • Validate request body early; common libraries: express‑validator,
//   Joi, Zod.
// • Keep a consistent response envelope, e.g.:
/*
function sendResponse(res, status, data = null, meta = null, errors = null) {
  const body = {};
  if (data !== null) body.data = data;
  if (meta !== null) body.meta = meta;
  if (errors !== null && errors.length) body.errors = errors;
  res.status(status).json(body);
}
*/
// • Example usage (commented out):
// app.get('/users', async (req, res) => {
//   const users = await db.getUsers(req.query.page);
//   sendResponse(res, 200, users, { page: req.query.page, perPage: 10, total: users.length });
// });

// 3️⃣  Input validation with Zod (npm install zod)
/*
const { z } = require('zod');
const createUserSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  age: z.number().int().min(0).optional(),
});
app.post('/users', (req, res) => {
  const result = createUserSchema.safeParse(req.body);
  if (!result.success)
    return res.status(400).json({ errors: result.error.format() });
  const user = await db.createUser(result.data);
  sendResponse(res, 201, user);
});
*/

// 4️⃣  API versioning (recap from routes.js)
// • URI versioning: /api/v1/users, /api/v2/users ...
// • Keep old versions running while new clients migrate.
// • Add a new version instead of modifying an existing one.

// 4️⃣  API documentation with OpenAPI / Swagger
// • Use `swagger-jsdoc` + `swagger-ui-express`.
// • Annotate routes with JSDoc; generate a spec file.
// • Serve UI at /api-docs.
// • Example JSDoc block (see routes.js or a dedicated doc file).

// 5️⃣  Testing the API
// • Unit / integration tests with Jest + supertest.
// • Verify status codes, response envelope, and error handling.
// • Example supertest snippet (commented):
/*
const request = require('supertest');
const app = require('./app');
test('GET /api/v1/users returns paginated list', async () => {
  const res = await request(app).get('/api/v1/users?page=1&limit=10');
  expect(res.status).toBe(200);
  expect(res.body).toHaveProperty('data');
  expect(Array.isArray(res.body.data)).toBe(true);
});
*/

// ---------------------------------------------------------------
// End of api.js
// ---------------------------------------------------------------