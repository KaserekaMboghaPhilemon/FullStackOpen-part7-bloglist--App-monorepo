import { create } from 'zustand';
import loginService from '../services/login';
import blogService from '../services/blogs';

const STORAGE_KEY = 'loggedBlogAppUser';

const useUserStore = create((set) => ({
  user: null,
  setUser: (user) => {
    if (user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      blogService.setToken(user.token);
    } else {
      localStorage.removeItem(STORAGE_KEY);
      blogService.setToken(null);
    }
    set({ user });
  },
  login: async (username, password) => {
    const user = await loginService.login({ username, password });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    blogService.setToken(user.token);
    set({ user });
    return user;
  },
  logout: () => {
    localStorage.removeItem(STORAGE_KEY);
    blogService.setToken(null);
    set({ user: null });
  },
  initializeUser: () => {
    const loggedUserJSON = localStorage.getItem(STORAGE_KEY);
    if (loggedUserJSON) {
      const user = JSON.parse(loggedUserJSON);
      blogService.setToken(user.token);
      set({ user });
      return user;
    }
    return null;
  },
}));

export default useUserStore;
