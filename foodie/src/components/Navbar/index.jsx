
import { Link, useNavigate } from "react-router-dom";
import {
  FaShoppingCart,
  FaUtensils,
  FaUserCircle
} from "react-icons/fa";

import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";

import "./index.css";

const Navbar = () => {
  const { cartCount } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">

      {/* Logo */}
      <Link to="/" className="logo">
        <FaUtensils />
        <span>Foodie</span>
      </Link>

      {/* Navigation Links */}
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/menu">Menu</Link>
        <Link to="/orders">My Orders</Link>

        {user ? (
          <div className="user-section">
            <FaUserCircle className="user-icon" />
            <span>{user.name}</span>

            <button
              className="logout-btn"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>

      {/* Cart */}
      <Link to="/cart" className="cart-link">
        <FaShoppingCart />
        <span>Cart ({cartCount})</span>
      </Link>

    </nav>
  );
};

export default Navbar;
