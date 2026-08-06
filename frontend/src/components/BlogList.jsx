import styled from 'styled-components';
import Blog from './Blog';

const BlogListContainer = styled.div`
  width: min(1126px, 100%);
  margin: 0 auto;
  padding: 24px;
`;

const BlogHeader = styled.h2`
  margin-bottom: 18px;
  font-size: 28px;
  color: #0f172a;
`;

const BlogList = ({ blogs }) => (
  <BlogListContainer>
    <BlogHeader>Blogs</BlogHeader>
    <ul style={{ padding: 0, margin: 0 }}>
      {blogs.map((blog) => (
        <Blog key={blog.id} blog={blog} />
      ))}
    </ul>
  </BlogListContainer>
);

export default BlogList;
