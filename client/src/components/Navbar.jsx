import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { LogOut, Menu, ShoppingBasket, ShoppingCart, Store, UserRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="navbar">
      <Link className="brand" to="/">
        <ShoppingBasket size={26} />
        <span>ECOMART</span>
      </Link>
      <nav aria-label="Primary navigation">
        <Menu className="nav-menu-icon" size={18} />
        <NavLink to="/catalog">Products</NavLink>
        {user?.role === 'customer' && <NavLink to="/orders">Orders</NavLink>}
        {user?.role === 'owner' && <NavLink to="/owner">Shop</NavLink>}
        {user?.role === 'admin' && <NavLink to="/admin">Admin</NavLink>}
      </nav>
      <div className="nav-actions">
        <Link className="icon-link" to="/cart" title="Cart">
          <ShoppingCart size={20} />
          <span>{cart.length}</span>
        </Link>
        {user ? (
          <>
            <span className="user-pill">
              <UserRound size={16} />
              <span>{user.name}</span>
              <small>{user.role}</small>
            </span>
            <button className="icon-button" onClick={handleLogout} title="Logout">
              <LogOut size={19} />
            </button>
          </>
        ) : (
          <>
            <Link className="btn ghost" to="/login">Login</Link>
            <Link className="btn primary" to="/register">
              <Store size={17} />
              Join
            </Link>
          </>
        )}
      </div>
    </header>
  );
};

export default Navbar;
