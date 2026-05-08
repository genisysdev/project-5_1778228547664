import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  return (
    <div className="border p-4 rounded-lg shadow-lg flex flex-col justify-between">
      <Link to={`/product/${product._id}`}>
        <img src={product.image} alt={product.name} className="w-full h-48 object-cover mb-4 rounded" />
        <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
      </Link>
      <div className="flex justify-between items-center mt-auto">
        <span className="text-xl font-bold text-gray-800">${product.price}</span>
        <Link to={`/product/${product._id}`} className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded">
          View Details
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;