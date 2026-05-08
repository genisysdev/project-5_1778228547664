import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL + '/auth';

const config = (token) => ({
  headers: {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  },
});

export const loginUser = async (email, password) => {
  const { data } = await axios.post(API_URL + '/login', { email, password });
  return data;
};

export const registerUser = async (name, email, password) => {
  const { data } = await axios.post(API_URL + '/register', { name, email, password });
  return data;
};

export const getUserProfile = async (token) => {
  const { data } = await axios.get(API_URL + '/profile', config(token));
  return data;
};

export const updateUserProfile = async (userData, token) => {
  const { data } = await axios.put(API_URL + '/profile', userData, config(token));
  return data;
};
