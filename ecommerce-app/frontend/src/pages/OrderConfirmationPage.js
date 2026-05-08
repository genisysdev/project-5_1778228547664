import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getOrderById } from '../services/orderService';
import { AuthContext } from '../contexts/AuthContext';

const OrderConfirmationPage = () => {
  const { orderId } = useParams();
  const { user } = useContext(AuthContext);
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        setLoading(true);
        const data = await getOrderById(orderId, user.token);
        setOrder(data);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch order details');
        setLoading(false);
      }
    };

    if (user && orderId) {
      fetchOrder();
    }
  }, [user, orderId]);

  if (loading) return <div className="text-center text-xl mt-8">Loading order details...</div>;
  if (error) return <div className="text-center text-red-500 text-xl mt-8">Error: {error}</div>;
  if (!order) return <div className="text-center text-xl mt-8">Order not found.</div>;

  return (
    <div className="container mx-auto mt-8 p-6 bg-white shadow-md rounded-lg">
      <h1 className="text-3xl font-bold mb-6 text-center text-green-600">Order Placed Successfully!</h1>
      <p className="text-lg text-center mb-8">Thank you for your purchase.</p>

      <div className="border rounded-lg p-6 mb-6">
        <h2 className="text-2xl font-semibold mb-4">Order Summary</h2>
        <p className="mb-2"><span className="font-medium">Order ID:</span> {order._id}</p>
        <p className="mb-2"><span className="font-medium">Total Price:</span> ${order.totalPrice.toFixed(2)}</p>
        <p className="mb-2"><span className="font-medium">Payment Status:</span> {order.isPaid ? `Paid on ${new Date(order.paidAt).toLocaleDateString()}` : 'Pending'}</p>
        <p className="mb-4"><span className="font-medium">Delivery Status:</span> {order.isDelivered ? `Delivered on ${new Date(order.deliveredAt).toLocaleDateString()}` : 'Not Delivered'}</p>

        <h3 className="text-xl font-semibold mb-3">Items:</h3>
        <ul className="list-disc list-inside pl-4 mb-4">
          {order.orderItems.map((item) => (
            <li key={item.product} className="mb-1">
              <Link to={`/product/${item.product}`} className="text-blue-600 hover:underline">
                {item.name}
              </Link> x {item.qty} (${item.price.toFixed(2)} each)
            </li>
          ))}
        </ul>

        <h3 className="text-xl font-semibold mb-3">Shipping Address:</h3>
        <p>{order.shippingAddress.address}</p>
        <p>{order.shippingAddress.city}, {order.shippingAddress.postalCode}</p>
        <p>{order.shippingAddress.country}</p>
      </div>

      <div className="text-center mt-6">
        <Link to="/order-history" className="bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg text-lg font-semibold mr-4">
          View Order History
        </Link>
        <Link to="/" className="bg-gray-600 hover:bg-gray-700 text-white py-3 px-6 rounded-lg text-lg font-semibold">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
};

export default OrderConfirmationPage;