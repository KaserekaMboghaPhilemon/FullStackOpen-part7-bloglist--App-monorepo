import axios from 'axios';

const baseUrl = '/api/blogs';

let token = null;

// Changes the internal token value when a user logs in or mounts
const setToken = (newToken) => {
  token = `Bearer ${newToken}`;
};

// Fetches all blogs
const getAll = async () => {
  const response = await axios.get(baseUrl);
  return response.data;
};

// Adds the new create function with custom authorization headers
const create = async (newObject) => {
  const config = {
    headers: { Authorization: token },
  };

  const response = await axios.post(baseUrl, newObject, config);
  return response.data;
};

// Updates an existing blog entry by id
const update = async (id, updatedObject) => {
  const config = {
    headers: { Authorization: token },
  };

  const response = await axios.put(`${baseUrl}/${id}`, updatedObject, config);
  return response.data;
};

// Deletes a blog by id
const remove = async (id) => {
  const config = {
    headers: { Authorization: token },
  };

  const response = await axios.delete(`${baseUrl}/${id}`, config);
  return response.data;
};

const addComment = async (id, comment) => {
  const response = await axios.post(`${baseUrl}/${id}/comments`, { comment });
  return response.data;
};

export default { getAll, create, update, remove, addComment, setToken };
