// react-components.js
// Fundamental React component patterns: functional components, class components, and JSX basics.

// 1. Functional Component
// The simplest way to define a component. It receives props and returns JSX.
function Greeting({ name = "Guest" }) {
  return <h1>Hello, {name}! Welcome to React.</h1>;
}

// 2. Class Component
// ES6 class that extends React.Component. Required for stateful logic before hooks.
class Counter extends React.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 }; // initial state
  }

  // Method to update state
  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Add</button>
      </div>
    );
  }
}

// 3. JSX fundamentals
// - HTML-like syntax, but everything is JavaScript.
// - Attributes use camelCase (e.g., className, style).
// - Expressions are wrapped in curly braces {}.
// - Comments inside JSX are not allowed; use JavaScript comments outside JSX.

// 4. Rendering a component
// ReactDOM.render(
//   <Greeting name="Developer" />,
//   document.getElementById('root')
// );

// 5. Multiple elements must be wrapped in a single parent
// Valid:
// <div>
//   <h1>Title</h1>
//   <p>Content</p>
// </div>

// Invalid (will cause error):
// <h1>Title</h1>
// <p>Content</p>

// 6. PropTypes for documentation (optional)
// import PropTypes from 'prop-types';
// Greeting.propTypes = {
//   name: PropTypes.string,
// };

// Export for use in other modules
// export { Greeting, Counter };

// Notes:
// - Functional components are preferred in modern React.
// - Use class components when you need lifecycle methods or local state before React 16.8.
// - Always return a single root element from render (or use Fragment <>...</>).
