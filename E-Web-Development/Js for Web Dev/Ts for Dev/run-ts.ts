// run-ts.ts
// Helper script to compile and run TypeScript files from the command line.
//
// Prerequisites (install once):
//   npm install -D ts-node @types/node
//
// Usage examples:
//   npx ts-node basics.ts          // run a single file
//   npx tsc                        // compile all .ts files per tsconfig.json
//   node dist/basics.js            // run compiled JavaScript
//
// This file can be ignored after you set up your own build script.

// Compile all TypeScript files
// import { compile } from "typescript";
// compile({
//   fileName: "tsconfig.json",
//   reportFiles: ["**/*.ts"],
// });

// Simple manual compile command (run in terminal):
//   tsc
//
// Run a specific file with ts-node:
//
//   npx ts-node basics.ts
//   npx ts-node express-ts.ts
//   npx ts-node rest-api-ts.ts
//   npx ts-node react-tsx.tsx   // if using a React entry point

// To run the compiled Express server:
//   node dist/express-ts.js
//   # or via npm script: npm run start

// Example of running the REST API with ts-node directly:
//   npx ts-node rest-api-ts.ts

// Notes:
// - Ensure your tsconfig.json includes the files you intend to run.
// - ts-node provides REPL and can run .ts files without prior compilation.
// - For production, compile with tsc and run the generated .js files.

// End of helper script.
