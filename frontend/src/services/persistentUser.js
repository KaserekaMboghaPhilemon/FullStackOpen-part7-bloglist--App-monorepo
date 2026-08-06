export const getUser = () => {
  const loggedUserJSON = window.localStorage.getItem('loggedBlogAppUser');
  return loggedUserJSON ? JSON.parse(loggedUserJSON) : null;
};

export const saveUser = (user) => {
  window.localStorage.setItem('loggedBlogAppUser', JSON.stringify(user));
};

export const removeUser = () => {
  window.localStorage.removeItem('loggedBlogAppUser');
};
