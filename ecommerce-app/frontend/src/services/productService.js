import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL + '/products';

export const getProducts = async (keyword = '') => {
  const { data } = await axios.get(`${API_URL}?keyword=${keyword}`);
  return data;
};

export const getProductById = async (id) => {
  const { data } = await axios.get(`${API_URL}/${id}`);
  return data;
};
