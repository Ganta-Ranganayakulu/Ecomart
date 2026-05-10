import React from 'react';
import { useEffect, useState } from 'react';
import api from '../services/api.js';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get('/orders/mine')
      .then(({ data }) => setOrders(data))
      .catch(() => setError('Unable to load orders. Please check backend and MongoDB connection.'));
  }, []);

  return (
    <section className="page section">
      <div className="section-heading">
        <span className="eyebrow">Customer history</span>
        <h1>My orders</h1>
      </div>
      {error ? <p className="alert">{error}</p> : null}
      <div className="table-panel">
        <table>
          <thead>
            <tr>
              <th>Order</th>
              <th>Items</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order._id}>
                <td>{order._id.slice(-6).toUpperCase()}</td>
                <td>{order.items.map((item) => item.name).join(', ')}</td>
                <td>₹{order.totalPrice}</td>
                <td><span className="status">{order.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default Orders;
