import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import usersService from '../services/users';

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const users = await usersService.getAll();
        setUsers(users);
      } catch (err) {
        console.error('Failed to fetch users:', err);
        setError('Failed to load users');
      }
    };

    fetchUsers();
  }, []);

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <section className="page-container">
      <div className="card-shell card-content">
        <h2 className="card-title">Users</h2>
        <div className="table-card">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Username</th>
                <th>Blogs created</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>
                    <Link to={`/users/${user.id}`}>{user.name}</Link>
                  </td>
                  <td>{user.username}</td>
                  <td>{user.blogs ? user.blogs.length : 0}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default UserList;
