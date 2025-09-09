import React from "react";
import Navbar from "../components/Navbar"; // If you have this component

function CartPage({ cartItems, removeFromCart, onLogout }) {
  return (
    <>
      <Navbar cartItems={cartItems} onLogout={onLogout} />
      <div style={{ padding: "20px" }}>
        <h2>Your Cart</h2>
        {cartItems.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
            {cartItems.map((item, index) => (
              <div
                key={index}
                style={{
                  display: "flex",
                  alignItems: "center",
                  border: "1px solid #ddd",
                  borderRadius: "8px",
                  padding: "10px",
                }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  style={{ width: "80px", height: "80px", objectFit: "contain", marginRight: "15px" }}
                />
                <div style={{ flex: 1 }}>
                  <h4 style={{ margin: 0 }}>{item.title}</h4>
                  <p style={{ margin: "5px 0" }}>₹ {item.price}</p>
                </div>
                <button
                  onClick={() => removeFromCart(index)}
                  style={{
                    padding: "8px 12px",
                    backgroundColor: "#e74c3c",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer",
                  }}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default CartPage;
