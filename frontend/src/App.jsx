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
import usersService from './services/users';
import useNotificationStore from './stores/notificationStore';
import useBlogStore from './stores/blogStore.js';
import useUserStore from './stores/userStore';

const BlogDetail = ({
  blogs,
  user,
  handleLike,
  handleDelete,
  handleAddComment,
}) => {
  const { id } = useParams();
  const blog = blogs.find((b) => b.id === id);
  return (
    <BlogView
      blog={blog}
      user={user}
      onLike={handleLike}
      onDelete={handleDelete}
      onAddComment={handleAddComment}
    />
  );
};

const Home = ({ user, blogs, handleLogout }) => {
  if (!user) {
    return null;
  }

  return (
    <div>
      <div className="logout-row">
        <strong>{user.name}</strong> logged in
        <button
          type="button"
          className="button-secondary"
          onClick={handleLogout}
        >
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
  const setNotification = useNotificationStore(
    (state) => state.setNotification
  );
  const navigate = useNavigate();
  const blogs = useBlogStore((state) => state.blogs);
  const initializeBlogs = useBlogStore((state) => state.initializeBlogs);
  const updateBlog = useBlogStore((state) => state.updateBlog);
  const addComment = useBlogStore((state) => state.addComment);
  const removeBlog = useBlogStore((state) => state.removeBlog);
  const user = useUserStore((state) => state.user);
  const login = useUserStore((state) => state.login);
  const logout = useUserStore((state) => state.logout);
  const initializeUser = useUserStore((state) => state.initializeUser);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const users = await usersService.getAll();
        setUsers(users);
      } catch (error) {
        console.error('Failed to fetch users:', error);
        setNotification('Failed to fetch users', 'error', 5);
      }
    };

    fetchUsers();
  }, [setNotification]);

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

  const handleLogin = async (username, password) => {
    try {
      const user = await login(username, password);
      setNotification(`Welcome ${user.name}`, 'success', 5);
      return user;
    } catch (error) {
      setNotification('Wrong username or password', 'error', 5);
      throw error;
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

  const handleAddComment = async (blog, comment) => {
    try {
      const updatedBlog = await addComment(blog.id, comment);
      setNotification(`Comment added to '${updatedBlog.title}'`, 'success', 5);
      return updatedBlog;
    } catch (error) {
      setNotification('Failed to add comment', 'error', 5);
      throw error;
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
    <div className="app-shell">
      <NavBar />

      <main className="page-container">
        <Notification />
        <ErrorBoundary>
          <Routes>
            <Route
              path="/"
              element={
                user ? (
                  <Home user={user} blogs={blogs} handleLogout={handleLogout} />
                ) : (
                  <div className="auth-page">
                    <LoginForm onLogin={handleLogin} />
                  </div>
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
                  handleAddComment={handleAddComment}
                />
              }
            />
            <Route path="/users" element={<UserList users={users} />} />
            <Route path="/users/:id" element={<UserView users={users} />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </ErrorBoundary>
      </main>
    </div>
  );
};

export default App;
