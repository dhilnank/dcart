import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import "./Navbar.css";

function Navbar({ cartItems = [], onLogout }) {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?query=${encodeURIComponent(searchTerm.trim())}`);
      setSearchTerm("");
    }
  };

  return (
    <nav className="navbar">
      {/* Left side: Search */}
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <button type="submit" className="search-button">
          🔍
        </button>
      </form>

      {/* Right side: Cart & Logout */}
      <div className="nav-actions">
        <button className="cart-button" onClick={() => navigate("/cart")}>
          <FaShoppingCart size={20} />
          <span className="cart-text">
            Cart{cartItems.length > 0 ? ` (${cartItems.length})` : ""}
          </span>
        </button>
        <button
          className="logout-button"
          onClick={() => {
            onLogout();
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
