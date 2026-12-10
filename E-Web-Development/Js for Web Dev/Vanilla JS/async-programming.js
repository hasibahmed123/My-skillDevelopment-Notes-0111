// async-programming.js
// ----------------------------------------------------
// Async JavaScript fundamentals for a raw developer.
// Run with: node async-programming.js
// ----------------------------------------------------

// 1. Callback Pyramid (basic async pattern)
// setTimeout, setInterval, etc.
function fetchData(cb) {
  setTimeout(() => cb(null, "Data received"), 1000);
}

// fetchData((err, data) => {
//   if (err) console.error(err);
//   else console.log(data); // after 1s
// });

// 2. Promise basics
{
  const resolveAfter2Seconds = new Promise(resolve => {
    setTimeout(() => resolve("resolved"), 2000);
  });

  // async function demo() {
  //   console.log("waiting...");
  //   const result = await resolveAfter2Seconds;
  //   console.log(result); // "resolved" after 2s
  // }
  // demo();
}

// 3. Promise.all – run promises in parallel
{
  const p1 = Promise.resolve(3);
  const p2 = Promise.resolve(7);
  const p3 = Promise.resolve(5);

  // Promise.all([p1, p2, p3]).then((arr) => {
//    console.log(arr); // [3,7,5]  (order preserved)
  //});
}

// 4. Promise.race – fastest wins
{
  const p1 = new Promise(resolve => setTimeout(() => resolve("first"), 500));
  const p2 = new Promise(resolve => setTimeout(() => resolve("second"), 1000));

  // Promise.race([p1, p2]).then((result) => {
//    console.log(result); // "first"
  //});
}

// 5. async / await syntax
{
  async function getUser(id) {
    // Simulate a network call
    return new Promise(resolve => {
      setTimeout(() => resolve({ id, name: `User ${id}` }), 800);
    });
  }

  // async function demo() {
  //   const user = await getUser(1);
  //   console.log(user); // { id: 1, name: 'User 1' }
  // }
  // demo();
}

// 4. fetch API (browser or node 18+)
// In Node 18+ you can use built-in fetch; otherwise use node-fetch.
{
  // const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");
  // const post = await response.json();
  // console.log(post.title);
}

// 5. Error handling in async
{
  async function safeFetch(url) {
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      return data;
    } catch (err) {
      console.error("Fetch failed:", err.message);
      return null;
    }
  }

//   safeFetch("https://jsonplaceholder.typicode.com/posts/1");
// }

// 6. Generator-based async (old style, for completeness)
// function* taskGenerator() {
//   const val = yield Promise.resolve("step1");
//   console.log("got:", val);
//   const val2 = yield Promise.resolve("step2");
//   console.log("got2:", val2);
// }

// -----------------------------------------------------------------
// Practical example: fetch a list and log each item
// -----------------------------------------------------------------
async function logUserNames() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  if (!response.ok) throw new Error("Network error");
  const users = await response.json();
  users.forEach(u => console.log(u.name));
}

// logUserNames(); // uncomment when running in a browser or Node 18+
