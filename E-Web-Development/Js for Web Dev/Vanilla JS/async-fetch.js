// async-fetch.js
// Demonstrates the Fetch API with async/await and error handling.

// Example: Fetch data from a public API (JSON Placeholder)
// In a real scenario, replace the URL with your own API endpoint.
// JSON Placeholder provides dummy data for testing.

// Async function to fetch posts
async function fetchPosts() {
  const apiUrl = "https://jsonplaceholder.typicode.com/posts";

  try {
    // Fetch the resource (returns a Promise)
    const response = await fetch(apiUrl);

    // Check if the response is OK (status in the 200-299 range)
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    // Parse JSON from the response body
    const posts = await response.json();

    // Log the first 5 posts
    console.log("Fetched posts:");
    posts.slice(0, 5).forEach((post, index) => {
      console.log(`${index + 1}. ${post.title}`);
    });

    // Return the full posts array for further use
    return posts;
  } catch (error) {
    // Handle any fetch errors (network issues, JSON parse errors, etc.)
    console.error("Failed to fetch posts:", error);
    // You could re-throw or return an empty array depending on your needs
    return [];
  }
}

// Async function to fetch a single post by ID
async function fetchPostById(postId) {
  const apiUrl = `https://jsonplaceholder.typicode.com/posts/${postId}`;

  try {
    const response = await fetch(apiUrl);
    if (!response.ok) {
      throw new Error(`Post not found (status ${response.status})`);
    }
    const post = await response.json();
    console.log("Fetched post:", post.title, "- Body:", post.body.substring(0, 50) + "...");
    return post;
  } catch (error) {
    console.error(error.message);
    return null;
  }
}

// Demonstration: call the functions when the DOM loads (or run in console)
document.addEventListener("DOMContentLoaded", () => {
  // Fetch and display first few posts
  const posts = fetchPosts();

  // Example: fetch a specific post (e.g., ID 1)
  fetchPostById(1);
});

// If you want to test manually, you can call these functions in the browser console:
// fetchPosts();
// fetchPostById(5);
