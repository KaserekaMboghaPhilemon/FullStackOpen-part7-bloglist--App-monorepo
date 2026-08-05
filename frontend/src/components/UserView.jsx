import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import usersService from '../services/users';

const UserView = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const users = await usersService.getAll();
        const foundUser = users.find((u) => u.id === id);
        if (!foundUser) {
          setError('User not found');
          return;
        }
        setUser(foundUser);
      } catch (err) {
        console.error('Failed to fetch user:', err);
        setError('Failed to load user');
      }
    };

    fetchUser();
  }, [id]);

  if (error) {
    return <div>{error}</div>;
  }

  if (!user) {
    return <div>Loading user...</div>;
  }

  return (
    <div>
      <h2>{user.name || user.username}</h2>
      <p>Username: {user.username}</p>
      <div>
        <h3>Added blogs</h3>
        <ul>
          {user.blogs && user.blogs.length > 0 ? (
            user.blogs.map((blog) => <li key={blog.id}>{blog.title}</li>)
          ) : (
            <li>No blogs added yet</li>
          )}
        </ul>
      </div>
    </div>
  );
};

export default UserView;
