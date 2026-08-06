import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import styled from 'styled-components';
import usersService from '../services/users';

const UserContainer = styled.div`
  width: min(800px, 100%);
  margin: 20px auto;
  padding: 24px;
  text-align: left;
`;

const UserTitle = styled.h2`
  margin: 0 0 16px;
  font-size: 32px;
  color: #0f172a;
  font-weight: 700;
`;

const UserSubtitle = styled.h3`
  margin: 0 0 16px;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: #1976d2;
  padding-bottom: 12px;
  border-bottom: 2px solid #ddd;
`;

const BlogCardsList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const BlogCardLink = styled(Link)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  padding: 16px;
  margin-bottom: 12px;
  border-radius: 4px;
  border: 1px solid #eee;
  background: #ffffff;
  text-decoration: none;
  transition:
    background-color 200ms ease,
    box-shadow 200ms ease;
  color: inherit;

  &:hover {
    background-color: #f4f6fb;
    box-shadow: 0 8px 20px rgba(15, 23, 42, 0.08);
  }
`;

const BlogCardTitle = styled.span`
  font-weight: 700;
  color: #0f172a;
`;

const BlogCardAuthor = styled.small`
  color: #6b7280;
  font-size: 0.95rem;
`;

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
    return <UserContainer>{error}</UserContainer>;
  }

  if (!user) {
    return <UserContainer>Loading user...</UserContainer>;
  }

  return (
    <UserContainer>
      <UserTitle>{user.name}</UserTitle>
      <UserSubtitle>added blogs</UserSubtitle>
      <BlogCardsList>
        {(user.blogs || []).map((blog) => (
          <li key={blog.id}>
            <BlogCardLink to={`/blogs/${blog.id}`}>
              <BlogCardTitle>{blog.title}</BlogCardTitle>
              <BlogCardAuthor>{blog.author}</BlogCardAuthor>
            </BlogCardLink>
          </li>
        ))}
      </BlogCardsList>
    </UserContainer>
  );
};

export default UserView;
