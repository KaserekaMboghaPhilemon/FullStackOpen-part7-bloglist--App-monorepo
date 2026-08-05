import Blog from './Blog';

const BlogList = ({ blogs }) => (
  <div>
    <h2>Blogs</h2>
    <ul>
      {blogs.map((blog) => (
        <Blog key={blog.id} blog={blog} />
      ))}
    </ul>
  </div>
);

export default BlogList;
