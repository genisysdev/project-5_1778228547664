import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL + '/cart';

const config = (token) => ({
  headers: {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  },
});

export const getCart = async (token) => {
  const { data } = await axios.get(API_URL, config(token));
  return data;
};

export const addItemToCart = async (productId, quantity, token) => {
  const { data } = await axios.post(API_URL, { productId, quantity }, config(token));
  return data;
};

export const updateCartItem = async (productId, quantity, token) => {
  const { data } = await axios.put(`${API_URL}/${productId}`, { quantity }, config(token));
  return data;
};

export const removeItemFromCart = async (productId, token) => {
  const { data } = await axios.delete(`${API_URL}/${productId}`, config(token));
  return data;
};