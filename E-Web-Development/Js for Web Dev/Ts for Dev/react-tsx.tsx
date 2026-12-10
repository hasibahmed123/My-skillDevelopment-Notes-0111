// react-tsx.tsx
// React + TypeScript: functional components, hooks, JSX typings.

// 1. Import React (usually automatic with @types/react)
import React, { useState, useEffect, useContext } from "react";

// 2. Simple functional component with props interface
interface GreetingProps {
  name: string;
  greeting?: string;
}
function Greeting({ name, greeting = "Hello" }: GreetingProps): JSX.Element {
  return <h1>{greeting}, {name}!</h1>;
}

// 3. Component using useState
function Counter(): JSX.Element {
  const [count, setCount] = useState(0);
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

// 4. Component using useEffect
function UseEffectDemo(): JSX.Element {
  useEffect(() => {
    document.title = `You clicked ${count} times`;
    // cleanup
    return () => {
      document.title = "React TypeScript";
    };
  }, [count]); // re-run when count changes
  return <p>Check the document title.</p>;
}

// 5. Context example
const ThemeContext = React.createContext<"light" | "dark">("light");

function ThemedButton(): JSX.Element {
  const theme = useContext(ThemeContext);
  const style: React.CSSProperties = {
    background: theme === "dark" ? "#333" : "#fff",
    color: theme === "dark" ? "#fff" : "#333",
  };
  return <button style={style}>Click</button>;
}

// 6. ForwardRef example – wrapping a button to expose DOM methods
interface TextInputFocus extends React.Ref<HTMLInputElement> {
  focus: () => void;
}
function TextInputWithFocusRef(): JSX.Element {
  const [value, setValue] = useState("");
  const ref = React.useRef<HTMLInputElement>(null);
  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  };
  return (
    <>
      <input ref={ref} type="text" onChange={onChange} />
      <button onClick={ref.current?.focus}>Focus input</button>
      <p>Input value: {value}</p>
    </>
  );
}

// 7. Higher‑order component (HOC) typed
function withLogging<P>(WrappedComponent: React.ComponentType<P>): React.ComponentType<P> {
  return (props: P) => {
    console.log("Rendering", WrappedComponent.name);
    return <WrappedComponent {...props} />;
  };
}
const LoggingGreeting = withLogging(Greeting);

// 8. JSX strict typing – remember to return a single root element
function App(): JSX.Element {
  return (
    <div>
      <Greeting name="Alice" greeting="Hi" />
      <Counter />
      <ThemeProvider theme="dark">
        <ThemedButton />
      </ThemeProvider>
      <TextInputWithFocusRef />
      <LoggingGreeting name="Bob" />
    </div>
  );
}

// Export the root component for use in an entry file (e.g., index.tsx)
// export default App;

// Notes:
// - Always provide explicit return type JSX.Element (or void for event handlers).
// - Use interfaces for props; type inference works for children.
// - useRef gives mutable ref to DOM nodes or any value.
// - Context.Provider expects a value of the generic type.
