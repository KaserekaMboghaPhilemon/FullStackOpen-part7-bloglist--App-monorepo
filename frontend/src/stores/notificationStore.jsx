import { create } from 'zustand';

let timeoutId = null;

const useNotificationStore = create((set) => ({
  notification: null,
  setNotification: (message, type = 'info', seconds = 5) => {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }

    set({ notification: { message, type } });

    timeoutId = setTimeout(() => {
      set({ notification: null });
      timeoutId = null;
    }, seconds * 1000);
  },
  clearNotification: () => {
    if (timeoutId) {
      clearTimeout(timeoutId);
      timeoutId = null;
    }
    set({ notification: null });
  },
}));

export default useNotificationStore;
