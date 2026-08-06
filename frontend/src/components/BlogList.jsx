import Blog from './Blog';

const BlogList = ({ blogs }) => (
  <section className="page-container">
    <div className="card-shell card-content">
      <h2 className="card-title">Blogs</h2>
      <ul className="blog-list">
        {blogs.map((blog) => (
          <Blog key={blog.id} blog={blog} />
        ))}
      </ul>
    </div>
  </section>
);

export default BlogList;
