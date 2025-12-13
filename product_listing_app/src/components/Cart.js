import React, { useState } from "react";

const Cart = ({ cartItems, removeFromCart, deleteFromCart, cartCount }) => {
  const [open, setOpen] = useState(false);

  const total = cartItems.reduce((s, it) => s + it.price * it.qty, 0).toFixed(2);

  return (
    <div className="cart-root">
      <button className="cart-btn" onClick={() => setOpen((v) => !v)}>
        <span className="cart-icon">🛒</span>
        <span className="cart-badge">{cartCount}</span>
      </button>

      <div className={`cart-drawer ${open ? "open" : ""}`}>
        <div className="cart-header">
          <h3>Your Cart</h3>
          <button className="close" onClick={() => setOpen(false)}>
            ×
          </button>
        </div>

        <div className="cart-body">
          {cartItems.length === 0 ? (
            <p className="empty">Cart is empty</p>
          ) : (
            cartItems.map((it) => (
              <div className="cart-item" key={it.id}>
                <img src={it.image} alt={it.title} />
                <div className="meta">
                  <strong>{it.title}</strong>
                  <p>${it.price} × {it.qty}</p>
                </div>
                <div className="actions">
                  <button onClick={() => removeFromCart(it.id)}>-</button>
                  <button onClick={() => deleteFromCart(it.id)}>Remove</button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="cart-footer">
          <div className="total">Total: ${total}</div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
