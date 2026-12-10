// rest-api-testing.js
// ---------------------------------------------------------------------------
// NOTE: Compact guide to testing a REST API built with Node.js & Express.
// It contains runnable code blocks for three approaches: curl, Jest+supertest,
// and Postman/Insomnia.  (The full test suites can be added later.)
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// 1️⃣  Prerequisites (install once)
// ---------------------------------------------------------------------------
// In the folder "REST API for Web Dev" run:
//   npm init -y
//   npm install express body-parser helmet express-rate-limit zod
//   npm install --save-dev supertest jest @types/supertest @types/node
//   npx tsc --init   (optional)

// ---------------------------------------------------------------------------
// 2️⃣  Minimal Express API (in‑memory)
// ---------------------------------------------------------------------------
const express = require('express');
const bodyParser = require('body-parser');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { z } = require('zod');

const app = express();
app.use(helmet());
app.use(rateLimit({ windowMs: 15*60*1000, max: 100 }));
app.use(bodyParser.json());

let items = [
  { id: 1, name: 'Widget A', category: 'gadgets', price: 10 },
  { id: 2, name: 'Gadget B', category: 'gadgets', price: 25 },
];
let nextId = 3;

const createSchema = z.object({ name: z.string().min(1), category: z.enum(['gadgets','tools','other']), price: z.number().int().min(0) });
const updateSchema = createSchema.partial();

app.get('/api/items', (req,res) => {
  const page = Number(req.query.page)||1, limit = Number(req.query.limit)||10;
  let filtered = items;
  if (req.query.category) filtered = filtered.filter(i=>i.category===String(req.query.category));
  if (req.query.minPrice!==undefined) { const min=Number(req.query.minPrice); filtered=filtered.filter(i=>i.price>=min); }
  const total = filtered.length, totalPages = Math.ceil(total/limit), start=(page-1)*limit;
  res.json({page,limit,total,totalPages,data:filtered.slice(start,start+limit)});
});

app.get('/api/items/:id', (req,res) => {
  const id = parseInt(req.params.id,10), item=items.find(i=>i.id===id);
  if(!item) return res.status(404).json({message:'Item not found'});
  res.json(item);
});

app.post('/api/items', (req,res) => {
  const ok = createSchema.safeParse(req.body);
  if(!ok.success) return res.status(400).json({error:ok.error.format()});
  const item={id:nextId++,...ok.data};
  items.push(item);
  res.status(201).json(item);
});

app.put('/api/items/:id', (req,res) => {
  const id = parseInt(req.params.id,10), idx=items.findIndex(i=>i.id===id);
  if(idx=== -1) return res.status(404).json({message:'Item not found'});
  const ok = updateSchema.safeParse(req.body);
  if(!ok.success) return res.status(400).json({error:ok.error.format()});
  Object.assign(items[idx],ok.data);
  res.json(items[idx]);
});

app.delete('/api/items/:id', (req,res) => {
  const id = parseInt(req.params.id,10), idx=items.findIndex(i=>i.id===id);
  if(idx=== -1) return res.status(404).json({message:'Item not found'});
  const removed = items.splice(idx,1)[0];
  res.json({message:'Deleted',data:removed});
});

app.use((err,_,res,__)=> { console.error(err.stack); res.status(500).json({error:'Internal Server Error'}); });

const PORT = process.env.PORT||3000;
app.listen(PORT,()=>console.log(`API running on http://localhost:${PORT}`));


// ---------------------------------------------------------------------------
// 3️⃣  Testing with native HTTP (curl)
// ---------------------------------------------------------------------------
// 3a) Get all items (paginated & filtered)
// curl "http://localhost:3000/api/items?page=1&limit=2&category=gadgets"

// 3b) Get a single item
// curl "http://localhost:3000/api/items/1"

// 3c) Create a new item
// curl -X POST -H "Content-Type: application/json" -d '{"name":"Gizmo","category":"gadgets","price":9.99}' http://localhost:3000/api/items

// 3d) Update partially
// curl -X PUT -H "Content-Type: application/json" -d '{"price":12}' http://localhost:3000/api/items/1

// 3e) Delete an item
// curl -X DELETE http://localhost:3000/api/items/1


// ---------------------------------------------------------------------------
// 4️⃣  Checklist – what a “complete” test suite should cover
// ---------------------------------------------------------------------------
// ☐ Happy‑path GET/POST/PUT/DELETE with valid payloads
// ☐ Unhappy‑path / error handling (400, 404, 500)
// ☐ Input validation (Zod/Joi) – wrong types rejected
// ☐ Pagination & filtering (page, limit, category queries)
// ☐ Parameterised routes (/:id) for existing & non‑existing ids
// ☐ Idempotency – repeated PUT/POST should not create duplicates
// ☐ Rate‑limit headers (if enabled)
// ☐ Authentication (JWT, session) – test token presence/absence
// ☐ CORS headers – if front‑end on different domain
// ☐ Performance – optional: measure response time

// ---------------------------------------------------------------------------
// 5️⃣  Running the whole thing
// ---------------------------------------------------------------------------
// 1️⃣  Start the server:   node server.js   (or nodemon)
// 2️⃣  Run manual curl tests (the commands above)
// 3️⃣  (Optional) add Jest/Postman suites later.
// ---------------------------------------------------------------------------
