import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { getMyOrders } from '../services/orderService';
import { AuthContext } from '../contexts/AuthContext';

const OrderHistoryPage = () => {
  const { user } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const data = await getMyOrders(user.token);
        setOrders(data);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch order history');
        setLoading(false);
      }
    };

    if (user) {
      fetchOrders();
    }
  }, [user]);

  if (loading) return <div className="text-center text-xl mt-8">Loading order history...</div>;
  if (error) return <div className="text-center text-red-500 text-xl mt-8">Error: {error}</div>;
  if (orders.length === 0) return (
    <div className="text-center text-xl mt-8">
      You have no past orders. <Link to="/" className="text-blue-500 hover:underline">Start shopping!</Link>
    </div>
  );

  return (
    <div className="container mx-auto mt-8">
      <h1 className="text-3xl font-bold mb-6">My Order History</h1>
      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order._id} className="border p-4 rounded-lg shadow-md bg-white">
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-xl font-semibold">Order ID: {order._id}</h2>
              <span className="text-gray-600">{new Date(order.createdAt).toLocaleDateString()}</span>
            </div>
            <p className="mb-1"><span className="font-medium">Total:</span> ${order.totalPrice.toFixed(2)}</p>
            <p className="mb-1"><span className="font-medium">Status:</span> {order.isPaid ? 'Paid' : 'Pending Payment'} / {order.isDelivered ? 'Delivered' : 'Processing'}</p>
            <Link to={`/order-confirmation/${order._id}`} className="text-blue-600 hover:underline mt-2 inline-block">
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderHistoryPage;