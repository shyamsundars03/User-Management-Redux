import axios from 'axios';

const API_URL = '/api/users';


const getToken = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  return user?.token;
};


const getProfile = async () => {
  const config = {
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  };

  const response = await axios.get(API_URL + '/profile', config);
  return response.data.data;
};


const updateProfile = async (userData) => {
  const config = {
    headers: {
      'Content-Type': 'multipart/form-data',
      Authorization: `Bearer ${getToken()}`,
    },
  };

  const response = await axios.put(API_URL + '/profile', userData, config);
  return response.data.data;
};

const userService = {
  getProfile,
  updateProfile,
};

export default userService;