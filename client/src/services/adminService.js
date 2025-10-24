import axios from 'axios';

const API_URL = '/api/admin';

const getToken = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  return user?.token;
};


const getUsers = async (page = 1, limit = 10, search = '') => {
  const config = {
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
    params: {
      page,
      limit,
      search,
    },
  };

  const response = await axios.get(API_URL + '/users', config);
  return response.data;
};


const createUser = async (userData) => {
  const config = {
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  };

  const response = await axios.post(API_URL + '/users', userData, config);
  return response.data.data;
};


const updateUser = async (id, userData) => {
  const config = {
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  };

  const response = await axios.put(API_URL + '/users/' + id, userData, config);
  return response.data.data;
};


const deleteUser = async (id) => {
  const config = {
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  };

  const response = await axios.delete(API_URL + '/users/' + id, config);
  return response.data;
};


const getAdminProfile = async () => {
  const config = {
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  };

  const response = await axios.get(API_URL + '/profile', config);
  return response.data.data;
};


const updateAdminProfile = async (userData) => {
  const config = {
    headers: {
      'Content-Type': 'multipart/form-data',
      Authorization: `Bearer ${getToken()}`,
    },
  };

  const response = await axios.put(API_URL + '/profile', userData, config);
  return response.data.data;
};


const adminService = {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
  getAdminProfile,
  updateAdminProfile,
};

export default adminService;