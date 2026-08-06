import { Link } from 'react-router-dom';
import styled from 'styled-components';

const BlogItem = styled.li`
  list-style: none;
  margin-bottom: 14px;
  padding: 16px 20px;
  border-radius: 16px;
  background: #f8fbff;
  border: 1px solid rgba(148, 163, 184, 0.18);
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 10px 24px rgba(15, 23, 42, 0.08);
  }
`;

const BlogLink = styled(Link)`
  color: #0f172a;
  text-decoration: none;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  width: 100%;
`;

const BlogTitle = styled.span`
  font-weight: 700;
  font-size: 1rem;
`;

const BlogAuthor = styled.span`
  color: #475569;
  font-size: 0.95rem;
`;

const Blog = ({ blog }) => {
  return (
    <BlogItem>
      <BlogLink to={`/blogs/${blog.id}`}>
        <BlogTitle>{blog.title}</BlogTitle>
        <BlogAuthor>{blog.author}</BlogAuthor>
      </BlogLink>
    </BlogItem>
  );
};

export default Blog;
