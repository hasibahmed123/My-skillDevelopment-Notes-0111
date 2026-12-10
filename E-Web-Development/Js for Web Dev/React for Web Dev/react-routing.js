// react-routing.js
// Basic React Router set-up and route definitions.
// This file demonstrates how to configure client-side routing with react-router-dom.

// 1. Install react-router-dom
// npm install react-router-dom

// 2. Import necessary components
import { BrowserRouter as Router, Route, Link, useRoutes, useParams } from 'react-router-dom';

// 3. Simple navigation links
// <Link to="/">Home</Link>
// <Link to="/about">About</Link>

// 4. Define routes using <Route>
// <Router>
//   <nav>
//     <ul>
//       <li><Link to="/">Home</Link></li>
//       <li><Link to="/about">About</Link></li>
//     </ul>
//   </nav>

//   <Route exact path="/" component={Home} />
//   <Route path="/about" component={About} />
// </Router>

// 5. Using useRoutes (newer API)
// const routes = useRoutes([
//   { path: "/", element: <Home /> },
//   { path: "/about", element: <About /> },
//   { path: "/posts/:id", element: <PostDetail /> }, // dynamic segment
// ]);

// 6. Accessing route parameters with useParams
function PostDetail() {
  const { id } = useParams(); // { id: "123" }
  return <h2>Post ID: {id}</h2>;
}

// 7. Programmatic navigation with useHistory (or useNavigate in v6)
// import { useNavigate } from 'react-router-dom';
// function NavButton() {
//   const navigate = useNavigate();
//   return <button onClick={() => navigate('/dashboard')}>Go to Dashboard</button>;
// }

// 8. Nested routes
// <Route path="/users" element={<UsersList />}>  
//   <Route path=":userId" element={<UserProfile />}>  
//     <Route path="posts/:postId" element={<Post />} />  
//   </Route>  
// </Route>

// 9. Protecting routes (auth check)
// A simple pattern:
// const PrivateRoute = ({ component: Component, ...rest }) => {
//   const [loggedIn, setLoggedIn] = useState(false);
//   return loggedIn ? <Route component={Component} {...rest} /> : <Navigate to="/login" />;
// };

// 10. Full example skeleton
// function App() {
//   return (
//     <Router>
//       <nav>
//         <ul>
//           <li><Link to="/">Home</Link></li>
//           <li><Link to="/about">About</Link></li>
//         </ul>
//       </nav>

//       <Route exact path="/" element={<Home />} />
//       <Route path="/about" element={<About />} />
//       <Route path="/posts/:id" element={<PostDetail />} />
//     </Router>
//   );
// }

// Remember:
// - Wrap your entire app (or sections) in a <Router>.
// - Use <Link> for navigation to avoid full page reloads.
// - Dynamic segments are defined with a colon (e.g., :id) and accessed via useParams.
// - In React Router v6, useNavigate replaces useHistory, and elements are rendered instead of components.

// Export or use these patterns in your project's entry point.
