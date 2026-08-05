import { useState, useEffect } from 'react';
import { Routes, Route, useParams } from 'react-router-dom';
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
import loginService from './services/login';
import useNotificationStore from './stores/notificationStore';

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

const Home = ({ user, blogs, handleLogout, createBlog }) => {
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
        <BlogForm createBlog={createBlog} />
      </Togglable>

      <BlogList blogs={blogs} />
    </div>
  );
};

const App = () => {
  const [blogs, setBlogs] = useState([]);
  const [user, setUser] = useState(null);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const setNotification = useNotificationStore(
    (state) => state.setNotification
  );

  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem('loggedBlogAppUser');
    if (loggedUserJSON) {
      const user = JSON.parse(loggedUserJSON);
      setUser(user);
      blogService.setToken(user.token);
    }
  }, []);

  useEffect(() => {
    if (!user) {
      return;
    }

    const fetchBlogs = async () => {
      try {
        const blogs = await blogService.getAll();
        setBlogs(blogs.sort((a, b) => b.likes - a.likes));
      } catch (error) {
        setNotification('Failed to fetch blogs', 'error', 5);
      }
    };

    fetchBlogs();
  }, [user, setNotification]);

  const handleLogin = async (event) => {
    event.preventDefault();

    try {
      const user = await loginService.login({ username, password });
      window.localStorage.setItem('loggedBlogAppUser', JSON.stringify(user));
      blogService.setToken(user.token);
      setUser(user);
      setUsername('');
      setPassword('');
      setNotification(`Welcome ${user.name}`, 'success', 5);
    } catch (error) {
      setNotification('Wrong username or password', 'error', 5);
    }
  };

  const handleLogout = () => {
    window.localStorage.removeItem('loggedBlogAppUser');
    setUser(null);
    blogService.setToken(null);
  };

  const handleCreateBlog = async (blogObject) => {
    const createdBlog = await blogService.create(blogObject);
    setBlogs((prevBlogs) =>
      [...prevBlogs, createdBlog].sort((a, b) => b.likes - a.likes)
    );
    return createdBlog;
  };

  const handleLike = async (blog) => {
    try {
      const updatedBlog = await blogService.update(blog.id, {
        ...blog,
        likes: blog.likes + 1,
      });
      setBlogs((prevBlogs) =>
        prevBlogs
          .map((b) => (b.id === updatedBlog.id ? updatedBlog : b))
          .sort((a, b) => b.likes - a.likes)
      );
      setNotification(`You liked '${updatedBlog.title}'`, 'success', 5);
    } catch (error) {
      setNotification('Failed to like the blog', 'error', 5);
    }
  };

  const handleDelete = async (blog) => {
    try {
      await blogService.remove(blog.id);
      setBlogs((prevBlogs) => prevBlogs.filter((b) => b.id !== blog.id));
      setNotification(`Deleted '${blog.title}'`, 'success', 5);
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
                  <Home
                    user={user}
                    blogs={blogs}
                    handleLogout={handleLogout}
                    createBlog={handleCreateBlog}
                    handleLike={handleLike}
                    handleDelete={handleDelete}
                  />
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
