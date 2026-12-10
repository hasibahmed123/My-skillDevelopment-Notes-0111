// state-management.js
// ---------------------------------------------------------------
// Backend State Management Notes (Node.js / Express)
// This file explains how to manage application state on the server‑side,
// covering in‑memory stores, external stores (Redis), and patterns
// for keeping state consistent across concurrent requests.
// ---------------------------------------------------------------

// 1️⃣  In‑memory state (simple, suitable for single‑instance dev)
// ---------------------------------------------------------------
// Use a plain JavaScript object or Map to hold global state.
// Pros: Zero extra dependency, fastest for tiny prototypes.
// Cons: Not shared across multiple Node processes (each process has its own copy);
// not persistent across restarts; not safe for concurrent writes without locking.
//
// Example: a simple counter server
/*
let counter = 0;
app.get('/counter', (req, res) => {
  counter += 1;
  res.json({ count: counter });
});
// ⚠️ Not safe for production – use a shared store for multiple workers.
*/

// 2️⃣  Redis‑backed state (recommended for horizontal scaling)
// ---------------------------------------------------------------
// Redis provides an in‑memory data structure server that can be used as
// a distributed state store (sessions, counters, pub/sub, etc.).
// npm install redis
//
// Common patterns:
//   - INCR key – atomic increment (great for counters).
//   - SET key value EX seconds – set with TTL (auto‑expire).
//   - GET key – read.
//   - DEL key – delete.
//
// Example: increment a counter safely across multiple processes
/*
const redis = require('redis');
const client = redis.createClient(); // default: localhost:6379

client.on('error', err => console.log('Redis Error => ', err));

async function incrementCounter(key = 'visit_counter') {
  // INCR returns the new value after atomically incrementing
  const newVal = await client.incr(key);
  console.log(`Counter value: ${newVal}`);
  // Optionally set a TTL so the counter resets after a period
  await client.expire(key, 3600); // 1 hour
}

// Simulate many requests (in real app each request would call this)
incrementCounter(); // → 1
incrementCounter(); // → 2
*/

// 3️⃣  Express‑session state (already covered in auth.js)
// ---------------------------------------------------------------
// The session object stored by `express‑session` can hold any JSON‑serialisable
// data that you want available across requests, e.g. user profile, cart items,
// flash messages.  The session is usually backed by a store (memory by default,
// or Redis, MongoDB, etc. via connect‑redis, connect‑mongo, etc.).
//
// Example: storing a shopping cart in the session
/*
app.use(session({
  secret: 'secret',
  resave: false,
  saveUninitialized: false,
  store: new RedisStore({ client })   // connect‑redis integration
}));
app.post('/cart', (req, res) => {
  // req.session.cart is persisted automatically
  if (!req.session.cart) req.session.cart = [];
  req.session.cart.push(req.body.item);
  res.json({ cart: req.session.cart });
});
*/

// 4️⃣  Centralised state via a Service class (good for testability)
// ---------------------------------------------------------------
// Instead of scattering `global` objects or direct Redis calls,
// encapsulate state logic in a class that can be instantiated per app
// or shared via a singleton pattern.  This makes swapping the backend
// (memory → Redis) painless.
//
// Example skeleton:
/*
class StateService {
  constructor(store) { this.store = store; } // store could be a Redis client or {}
  async get(key) { return this.store.get(key); }
  async set(key, value, ttl) { await this.store.set(key, value, 'EX', ttl); }
  async incr(key) { return this.store.incr(key); }
}

// Usage with Redis:
const state = new StateService(redisClient);
// Usage with in‑memory map:
const memState = new StateService({}); // methods would need implementation

// Export a single instance so routes can import it:
module.exports = new StateService(redisClient);
*/

// 5️⃣  State‑sync considerations for clustered deployments
// ---------------------------------------------------------------
// • If you run multiple Node processes (PM2 clustering, Docker swarm, Kubernetes),
//   any in‑memory state is **not** shared unless you use a centralised store.
// • Redis (or Memcached) gives you a single source of truth.
// • Ensure TTLs (time‑to‑live) for data that should auto‑expire (sessions, caches).
// • For read‑heavy, write‑light data, consider using a read‑through cache pattern.
// • Always handle Redis connection errors gracefully (fallback to stale data or
//   return appropriate HTTP errors).

// ---------------------------------------------------------------
// End of state-management.js
// ---------------------------------------------------------------