import { Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import ErrorBoundary from './components/ErrorBoundary';
import NotFound from './components/NotFound';
import BlogView from './components/BlogView';
// ... existing imports

const Home = () => (
  <div>
    <h2>Blogs</h2>
    <p>Welcome to the blog app. Select a blog from the list (placeholder).</p>
  </div>
);

const UserList = () => (
  <div>
    <h2>Users</h2>
    <p>User list placeholder.</p>
  </div>
);

const UserView = () => (
  <div>
    <h2>User</h2>
    <p>User detail placeholder.</p>
  </div>
);

const App = () => {
  return (
    <div>
      <NavBar />

      <main style={{ padding: '20px' }}>
        <ErrorBoundary>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/blogs/:id" element={<BlogView />} />
            <Route path="/users" element={<UserList />} />
            <Route path="/users/:id" element={<UserView />} />

            {/* Catch-all route for nonexisting paths */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </ErrorBoundary>
      </main>
    </div>
  );
};

export default App;
