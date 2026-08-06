import { useState, useEffect } from 'react';
import { Routes, Route, useParams, useNavigate } from 'react-router-dom';
import NavBar from './components/NavBar';
import ErrorBoundary from './components/ErrorBoundary';
import NotFound from './components/NotFound';
import BlogView from './components/BlogView';
import Notification from './components/Notification';
import Togglable from './components/Togglable';
import BlogForm from './components/BlogForm';
import BlogList from './components/BlogList';
import LoginForm from './components/LoginForm';
import UserList from './components/UserList';
import UserView from './components/UserView';
import blogService from './services/blogs';
import useNotificationStore from './stores/notificationStore';
import useBlogStore from './stores/blogStore.js';
import useUserStore from './stores/userStore';

const BlogDetail = ({ blogs, user, handleLike, handleDelete }) => {
  const { id } = useParams();
  const blog = blogs.find((b) => b.id === id);
  return (
    <BlogView
      blog={blog}
      user={user}
      onLike={handleLike}
      onDelete={handleDelete}
    />
  );
};

const Home = ({ user, blogs, handleLogout }) => {
  if (!user) {
    return null;
  }

  return (
    <div>
      <div style={{ marginBottom: '20px' }}>
        <strong>{user.name}</strong> logged in{' '}
        <button type="button" onClick={handleLogout}>
          logout
        </button>
      </div>

      <Togglable buttonLabel="create new blog">
        <BlogForm />
      </Togglable>

      <BlogList blogs={blogs} />
    </div>
  );
};

const App = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const setNotification = useNotificationStore(
    (state) => state.setNotification
  );
  const navigate = useNavigate();
  const blogs = useBlogStore((state) => state.blogs);
  const initializeBlogs = useBlogStore((state) => state.initializeBlogs);
  const updateBlog = useBlogStore((state) => state.updateBlog);
  const removeBlog = useBlogStore((state) => state.removeBlog);
  const user = useUserStore((state) => state.user);
  const login = useUserStore((state) => state.login);
  const logout = useUserStore((state) => state.logout);
  const initializeUser = useUserStore((state) => state.initializeUser);

  useEffect(() => {
    initializeUser();
  }, [initializeUser]);

  useEffect(() => {
    if (!user) {
      return;
    }

    const fetchBlogs = async () => {
      try {
        await initializeBlogs();
      } catch (error) {
        setNotification('Failed to fetch blogs', 'error', 5);
      }
    };

    fetchBlogs();
  }, [user, setNotification, initializeBlogs]);

  const handleLogin = async (event) => {
    event.preventDefault();

    try {
      const user = await login(username, password);
      setUsername('');
      setPassword('');
      setNotification(`Welcome ${user.name}`, 'success', 5);
    } catch (error) {
      setNotification('Wrong username or password', 'error', 5);
    }
  };

  const handleLogout = () => {
    logout();
  };

  const handleLike = async (blog) => {
    try {
      const updatedBlog = await updateBlog(blog.id, {
        ...blog,
        likes: blog.likes + 1,
      });
      setNotification(`You liked '${updatedBlog.title}'`, 'success', 5);
    } catch (error) {
      setNotification('Failed to like the blog', 'error', 5);
    }
  };

  const handleDelete = async (blog) => {
    const confirmed = window.confirm(
      `Remove blog '${blog.title}' by ${blog.author}?`
    );

    if (!confirmed) {
      return;
    }

    try {
      await removeBlog(blog.id);
      setNotification(`Deleted '${blog.title}'`, 'success', 5);
      navigate('/');
    } catch (error) {
      setNotification('Failed to delete the blog', 'error', 5);
    }
  };

  return (
    <div>
      <NavBar />

      <main style={{ padding: '20px' }}>
        <Notification />
        <ErrorBoundary>
          <Routes>
            <Route
              path="/"
              element={
                user ? (
                  <Home user={user} blogs={blogs} handleLogout={handleLogout} />
                ) : (
                  <LoginForm
                    username={username}
                    password={password}
                    onUsernameChange={(e) => setUsername(e.target.value)}
                    onPasswordChange={(e) => setPassword(e.target.value)}
                    onLogin={handleLogin}
                  />
                )
              }
            />
            <Route
              path="/blogs/:id"
              element={
                <BlogDetail
                  blogs={blogs}
                  user={user}
                  handleLike={handleLike}
                  handleDelete={handleDelete}
                />
              }
            />
            <Route path="/users" element={<UserList />} />
            <Route path="/users/:id" element={<UserView />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </ErrorBoundary>
      </main>
    </div>
  );
};

export default App;
