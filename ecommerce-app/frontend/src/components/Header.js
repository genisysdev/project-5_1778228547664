import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';

const Header = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="bg-gray-800 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">E-commerce App</Link>
        <nav>
          <ul className="flex space-x-4">
            <li><Link to="/cart" className="hover:text-gray-300">Cart</Link></li>
            {user ? (
              <>
                <li><Link to="/profile" className="hover:text-gray-300">Profile</Link></li>
                <li><Link to="/order-history" className="hover:text-gray-300">Orders</Link></li>
                <li><button onClick={handleLogout} className="hover:text-gray-300">Logout</button></li>
              </>
            ) : (
              <li><Link to="/login" className="hover:text-gray-300">Login</Link></li>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;