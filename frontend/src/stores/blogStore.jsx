import { create } from 'zustand';
import blogService from '../services/blogs';

const sortBlogs = (blogs) =>
  [...blogs].sort((a, b) => (b.likes || 0) - (a.likes || 0));

const useBlogStore = create((set) => ({
  blogs: [],
  setBlogs: (blogs) => set({ blogs: sortBlogs(blogs) }),
  clearBlogs: () => set({ blogs: [] }),
  initializeBlogs: async () => {
    const blogs = await blogService.getAll();
    set({ blogs: sortBlogs(blogs) });
    return blogs;
  },
  addBlog: async (blogObject) => {
    const createdBlog = await blogService.create(blogObject);
    set((state) => ({ blogs: sortBlogs([...state.blogs, createdBlog]) }));
    return createdBlog;
  },
  updateBlog: async (id, updatedBlog) => {
    const returnedBlog = await blogService.update(id, updatedBlog);
    set((state) => ({
      blogs: sortBlogs(
        state.blogs.map((b) => (b.id === returnedBlog.id ? returnedBlog : b))
      ),
    }));
    return returnedBlog;
  },
  removeBlog: async (id) => {
    await blogService.remove(id);
    set((state) => ({ blogs: state.blogs.filter((b) => b.id !== id) }));
  },
}));

export default useBlogStore;
