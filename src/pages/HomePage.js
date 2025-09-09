import React, { useEffect, useState } from "react";
import { clearToken, getToken } from "../utils/token";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar"; // Import Navbar component
import { FaLaptop, FaGem, FaMale, FaFemale } from "react-icons/fa";
import "./HomePage.css";

function HomePage() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const categoryData = {
    electronics: {
      icon: <FaLaptop size={30} />,
      options: ["Mobiles", "Laptops", "Headphones", "Cameras"],
    },
    jewelery: {
      icon: <FaGem size={30} />,
      options: ["Necklaces", "Rings", "Bracelets", "Earrings"],
    },
    "men's clothing": {
      icon: <FaMale size={30} />,
      options: ["Shirts", "T-Shirts", "Jeans", "Jackets"],
    },
    "women's clothing": {
      icon: <FaFemale size={30} />,
      options: ["Dresses", "Tops", "Skirts", "Sarees"],
    },
  };

  useEffect(() => {
    if (!getToken()) {
      navigate("/login");
      return;
    }

    fetch("https://fakestoreapi.com/products/categories")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch categories");
        return res.json();
      })
      .then((data) => {
        setCategories(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [navigate]);

  const handleSubcategoryClick = (mainCategory, subCategory) => {
    navigate(
      `/category/${encodeURIComponent(mainCategory)}?sub=${encodeURIComponent(
        subCategory
      )}`
    );
  };

  const handleLogout = () => {
    clearToken();
    navigate("/login");
  };

  return (
    <div className="homepage">
      {/* Navbar with search, cart and logout */}
      <Navbar />

      <div className="header">
        <h2>Welcome to DCart 🛒</h2>
      </div>

      <h3>Categories</h3>

      {loading && <p>Loading categories...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <div className="category-bar">
        {categories.map((category) => (
          <div key={category} className="category-item">
            <div className="category-icon">
              {categoryData[category]?.icon}
              <span>{category.toUpperCase()}</span>
            </div>

            {/* Subcategories shown vertically on hover */}
            <div className="subcategory-menu">
              {categoryData[category]?.options.map((sub, index) => (
                <div
                  key={index}
                  className="subcategory-item"
                  onClick={() => handleSubcategoryClick(category, sub)}
                >
                  {sub}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HomePage;
