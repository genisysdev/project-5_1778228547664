import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL + '/orders';

const config = (token) => ({
  headers: {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  },
});

export const createOrder = async (order, token) => {
  const { data } = await axios.post(API_URL, order, config(token));
  return data;
};

export const getOrderById = async (id, token) => {
  const { data } = await axios.get(`${API_URL}/${id}`, config(token));
  return data;
};

export const getMyOrders = async (token) => {
  const { data } = await axios.get(`${API_URL}/myorders`, config(token));
  return data;
};

export const payOrder = async (orderId, paymentResult, token) => {
  const { data } = await axios.put(`${API_URL}/${orderId}/pay`, paymentResult, config(token));
  return data;
};