import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getProductById } from '../services/productService';
import { addItemToCart } from '../services/cartService';
import { AuthContext } from '../contexts/AuthContext';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [qty, setQty] = useState(1);
  const [addToCartMessage, setAddToCartMessage] = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const data = await getProductById(id);
        setProduct(data);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch product');
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const addToCartHandler = async () => {
    if (!user) {
      navigate('/login?redirect=/product/' + id); // Redirect to login with current product as redirect param
      return;
    }
    try {
      await addItemToCart(product._id, qty, user.token);
      setAddToCartMessage('Item added to cart!');
      setTimeout(() => {
        setAddToCartMessage('');
        navigate('/cart'); // Optionally navigate to cart after adding
      }, 1500);
    } catch (err) {
      setAddToCartMessage(err.response?.data?.message || 'Failed to add to cart');
    }
  };

  if (loading) return <div className="text-center text-xl mt-8">Loading product...</div>;
  if (error) return <div className="text-center text-red-500 text-xl mt-8">Error: {error}</div>;
  if (!product) return <div className="text-center text-xl mt-8">Product not found.</div>;

  return (
    <div className="container mx-auto mt-8">
      <Link to="/" className="text-blue-600 hover:underline mb-4 inline-block">&larr; Go Back</Link>
      <div className="grid md:grid-cols-2 gap-8 bg-white p-6 rounded-lg shadow-lg">
        <div>
          <img src={product.image} alt={product.name} className="w-full h-auto object-cover rounded" />
        </div>
        <div>
          <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
          <p className="text-gray-700 text-xl mb-4">${product.price.toFixed(2)}</p>
          <p className="text-gray-600 mb-6">{product.description}</p>
          
          <div className="mb-6">
            <p className="text-lg font-semibold mb-2">Status: {product.countInStock > 0 ? 'In Stock' : 'Out Of Stock'}</p>
            {product.countInStock > 0 && (
              <div className="flex items-center space-x-4">
                <label htmlFor="qty" className="font-medium">Quantity:</label>
                <select
                  id="qty"
                  value={qty}
                  onChange={(e) => setQty(Number(e.target.value))}
                  className="border border-gray-300 rounded-md p-2"
                >
                  {[...Array(product.countInStock).keys()].map((x) => (
                    <option key={x + 1} value={x + 1}>
                      {x + 1}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
          
          <button
            onClick={addToCartHandler}
            disabled={product.countInStock === 0}
            className={`w-full py-3 rounded-lg text-white font-semibold
              ${product.countInStock === 0 ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}
            `}
          >
            {product.countInStock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
          {addToCartMessage && <p className="mt-4 text-center text-green-600">{addToCartMessage}</p>}
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;