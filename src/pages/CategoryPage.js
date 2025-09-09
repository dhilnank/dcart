import React, { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar"; // Assuming you use a Navbar component

function CategoryPage({ addToCart, onLogout, cartItems }) {
  const { name } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const subCategory = searchParams.get("sub");

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/category/${name}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch products");
        return res.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [name]);

  return (
    <>
      <Navbar cartItems={cartItems} onLogout={onLogout} />
      <div style={{ padding: "20px" }}>
        <button onClick={() => navigate(-1)} style={styles.backButton}>
          ← Back
        </button>

        <h2 style={styles.heading}>
          Products in: {name.toUpperCase()} {subCategory ? `→ ${subCategory}` : ""}
        </h2>

        {loading && <p>Loading...</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}

        <div style={styles.grid}>
          {products.map((product) => (
            <div key={product.id} style={styles.card}>
              <img src={product.image} alt={product.title} style={styles.image} />
              <h4 style={styles.title}>{product.title}</h4>
              <p style={styles.price}>₹ {product.price}</p>
              <button
                style={styles.addButton}
                onClick={() => addToCart(product)}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

const styles = {
  backButton: {
    marginBottom: "20px",
    padding: "8px 12px",
    backgroundColor: "#eee",
    border: "1px solid #ccc",
    borderRadius: "5px",
    cursor: "pointer",
  },
  heading: {
    fontSize: "28px",
    marginBottom: "20px",
  },
  grid: {
    display: "flex",
    flexWrap: "wrap",
    gap: "20px",
  },
  card: {
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "15px",
    width: "200px",
    textAlign: "center",
  },
  image: {
    height: "100px",
    objectFit: "contain",
    marginBottom: "10px",
  },
  title: {
    fontSize: "14px",
    marginBottom: "5px",
  },
  price: {
    fontWeight: "bold",
    color: "#2f3640",
  },
  addButton: {
    marginTop: "10px",
    padding: "8px 12px",
    backgroundColor: "#3498db",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default CategoryPage;
