import React from 'react';
import { Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import api from '../services/api.js';

const Cart = () => {
  const { cart, removeFromCart, clearCart, total } = useCart();
  const { user } = useAuth();
  const [shippingAddress, setShippingAddress] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const placeOrder = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (user.role !== 'customer') {
      setMessage('Only customer accounts can place orders.');
      return;
    }

    try {
      await api.post('/orders', {
        items: cart,
        shippingAddress,
        paymentMethod: 'Cash on Delivery'
      });
      clearCart();
      navigate('/orders');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Unable to place order. Please check backend and MongoDB.');
    }
  };

  return (
    <section className="page section">
      <div className="section-heading">
        <span className="eyebrow">Checkout</span>
        <h1>Your cart</h1>
      </div>
      {message && <p className="alert">{message}</p>}
      <div className="cart-layout">
        <div className="list-panel">
          {cart.length === 0 && <p>Your cart is empty.</p>}
          {cart.map((item) => (
            <div className="cart-row" key={item.product}>
              <img src={item.image || '/placeholder.svg'} alt={item.name} />
              <div>
                <h3>{item.name}</h3>
                <p>Quantity: {item.quantity}</p>
              </div>
              <strong>₹{item.price * item.quantity}</strong>
              <button className="icon-button danger" onClick={() => removeFromCart(item.product)} title="Remove">
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>
        <aside className="summary-panel">
          <h2>Order Summary</h2>
          <p>Total: <strong>₹{total}</strong></p>
          <label>Delivery Address</label>
          <textarea value={shippingAddress} onChange={(e) => setShippingAddress(e.target.value)} />
          <button className="btn primary full" disabled={!cart.length || !shippingAddress} onClick={placeOrder}>
            Place order
          </button>
        </aside>
      </div>
    </section>
  );
};

export default Cart;
