import { create } from 'zustand';
import blogService from '../services/blogs';

const sortBlogs = (blogs) =>
  [...blogs].sort((a, b) => (b.likes || 0) - (a.likes || 0));

const useBlogStore = create((set) => ({
  blogs: [],
  initializeBlogs: async () => {
    const blogs = await blogService.getAll();
    set({ blogs: sortBlogs(blogs) });
    return blogs;
  },
  createBlog: async (blogObject) => {
    const newBlog = await blogService.create(blogObject);
    set((state) => ({
      blogs: sortBlogs([...state.blogs, newBlog]),
    }));
    return newBlog;
  },
}));

export default useBlogStore;
