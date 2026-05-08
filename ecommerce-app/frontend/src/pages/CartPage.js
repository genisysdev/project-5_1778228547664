import React, { useState, useEffect, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getCart, addItemToCart, updateCartItem, removeItemFromCart } from '../services/cartService';
import { AuthContext } from '../contexts/AuthContext';

const CartPage = () => {
  const { user } = useContext(AuthContext);
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      fetchCart();
    } else {
      // Handle guest cart if necessary, for now, redirect to login
      navigate('/login');
    }
  }, [user, navigate]);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const data = await getCart(user.token);
      setCart(data);
      setLoading(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch cart');
      setLoading(false);
    }
  };

  const updateQuantityHandler = async (productId, newQuantity) => {
    if (newQuantity < 1) {
      await removeCartItemHandler(productId);
      return;
    }
    try {
      const updatedCart = await updateCartItem(productId, newQuantity, user.token);
      setCart(updatedCart);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update cart item');
    }
  };

  const removeCartItemHandler = async (productId) => {
    try {
      const updatedCart = await removeItemFromCart(productId, user.token);
      setCart(updatedCart);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to remove cart item');
    }
  };

  const checkoutHandler = () => {
    navigate('/checkout');
  };

  if (loading) return <div className="text-center text-xl mt-8">Loading cart...</div>;
  if (error) return <div className="text-center text-red-500 text-xl mt-8">Error: {error}</div>;
  if (!cart || cart.items.length === 0) return (
    <div className="text-center text-xl mt-8">
      Your cart is empty. <Link to="/" className="text-blue-500 hover:underline">Go shopping!</Link>
    </div>
  );

  const calculateTotal = () => {
    return cart.items.reduce((acc, item) => acc + item.product.price * item.quantity, 0).toFixed(2);
  };

  return (
    <div className="container mx-auto mt-8">
      <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          {cart.items.map((item) => (
            <div key={item.product._id} className="flex items-center border-b py-4">
              <div className="w-24 h-24 mr-4">
                <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover rounded" />
              </div>
              <div className="flex-1">
                <Link to={`/product/${item.product._id}`} className="text-lg font-semibold hover:text-blue-600">
                  {item.product.name}
                </Link>
                <p className="text-gray-600">${item.product.price.toFixed(2)}</p>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => updateQuantityHandler(item.product._id, item.quantity - 1)}
                  className="bg-gray-200 text-gray-800 px-3 py-1 rounded"
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  onClick={() => updateQuantityHandler(item.product._id, item.quantity + 1)}
                  className="bg-gray-200 text-gray-800 px-3 py-1 rounded"
                >
                  +
                </button>
                <button
                  onClick={() => removeCartItemHandler(item.product._id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded ml-4"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="md:col-span-1 bg-gray-100 p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-4">Order Summary</h2>
          <div className="flex justify-between text-lg mb-2">
            <span>Items:</span>
            <span>{cart.items.reduce((acc, item) => acc + item.quantity, 0)}</span>
          </div>
          <div className="flex justify-between text-lg font-bold mb-4">
            <span>Total:</span>
            <span>${calculateTotal()}</span>
          </div>
          <button
            onClick={checkoutHandler}
            disabled={cart.items.length === 0}
            className={`w-full py-3 rounded-lg text-white font-semibold
              ${cart.items.length === 0 ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700'}
            `}
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;