// react-notes.js
// Notes and example code for React development.
// This file demonstrates functional components, hooks, and JSX.

// 1. Functional Component
// A simple functional component that receives props and returns JSX.
function Welcome({ name }) {
  // Arrow function alternative: const Welcome = ({ name }) => ...
  return <h1>Hello, {name}! Welcome to React.</h1>;
}

// 2. Using the component
// ReactDOM.render(
//   <Welcome name="Developer" />,
//   document.getElementById('root')
// );

// 3. State with useHook
// The useState hook lets functional components have local state.
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0); // initial state is 0

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>Click me</button>
    </div>
  );
}

// 4. Effect with useHook
// The useEffect hook runs after render (similar to componentDidMount / componentDidUpdate).
import { useEffect } from 'react';

function UseEffectExample() {
  useEffect(() => {
    // This code runs after the first render and after every update
    console.log('Component rendered');
    // Cleanup function (runs before component unmounts or before effect re-runs)
    return () => {
      console.log('Cleanup');
    };
  }, []); // Empty dependency array => runs once after mount

  return <p>Check the console for the effect messages.</p>;
}

// 5. Custom Hook (example)
// A simple hook that returns a random number within a range.
function useRandomNumber(min, max) {
  const [random, setRandom] = useState(
    Math.floor(Math.random() * (max - min + 1)) + min
  );
  return random;
}

// 6. JSX notes
// - JSX allows writing HTML-like syntax in JavaScript.
// - Expressions must be wrapped in curly braces {}.
// - Attributes use camelCase (e.g., className instead of class).
// - Children can be inserted between opening and closing tags.

// 7. Styling
// - Inline styles: style={{ color: 'blue' }}
// - CSS modules or styled-components for more complex styling.

// Export the components for use in other modules (e.g., using ES modules)
// export { Welcome, Counter, UseEffectExample };

// NOTE: To run React code, you typically need a build setup (Create React App, Vite, etc.)
// or use <script> tags with React DOM from a CDN.
