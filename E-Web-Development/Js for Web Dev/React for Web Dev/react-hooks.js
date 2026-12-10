// react-hooks.js
// Core React hooks: useState, useEffect, useContext, and custom hook pattern.

// 1. useState hook
// Adds local state to a functional component.
// Import: import { useState } from 'react';

function UseStateExample() {
  const [count, setCount] = useState(0); // initial value 0

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

// 2. useEffect hook
// Runs after render; similar to componentDidMount, componentDidUpdate, and componentWillUnmount.
// import { useEffect } from 'react';

function UseEffectExample() {
  useEffect(() => {
    // Run after the first render
    console.log("Component mounted");

    // Cleanup function (runs before unmount or before re-running if deps change)
    return () => {
      console.log("Component will unmount or effect re-run");
    };
  }, []); // Empty dependency array => runs once after mount

  return <p>Check the console.</p>;
}

// useEffect with dependency array
function UseEffectWithDeps() {
  useEffect(() => {
    const interval = setInterval(() => {
      console.log("Tick");
    }, 1000);
    return () => clearInterval(interval); // cleanup on unmount or deps change
  }, [someProp]); // re-runs when someProp changes

  return <p>Interval logged above.</p>;
}

// 3. useContext hook
// Consumes the nearest context provider value.
// import { createContext, useContext } from 'react';

const ThemeContext = React.createContext("light"); // default value

function ThemedButton() {
  const theme = useContext(ThemeContext); // reads value from Provider
  return (
    <button style={{ background: theme === "dark" ? "#333" : "#fff", color: theme === "dark" ? "#fff" : "#333" }}>
      Click me
    </button>
  );
}

// 4. Custom hook pattern
// Encapsulates reusable stateful logic, e.g., useFetch or useWindowSize.
// A custom hook is just a function whose name starts with "use" and may call other hooks.

function useToggle(initial = false) {
  const [value, setValue] = useState(initial);
  const toggle = () => setValue((v) => !v);
  return [value, toggle];
}

function UseToggleExample() {
  const [isOn, setIsOn] = useToggle(false);
  return (
    <div>
      <p>Light is {isOn ? "ON" : "OFF"}</p>
      <button onClick={() => setIsOn(!isOn)}>Toggle</button>
    </div>
  );
}

// 5. Rules of Hooks
// - Call hooks at the top level of your React function.
// - Only call hooks from React function components (or custom hooks).
// - Don’t call hooks inside loops, conditions, or nested functions.

// Export examples for import elsewhere
// export { UseStateExample, UseEffectExample, UseEffectWithDeps, ThemedButton, UseToggleExample, useToggle };
