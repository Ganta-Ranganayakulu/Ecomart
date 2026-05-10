import React from 'react';
import { useEffect, useState } from 'react';
import { PackagePlus, Save } from 'lucide-react';
import api from '../services/api.js';

const OwnerDashboard = () => {
  const [shop, setShop] = useState(null);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');
  const [shopForm, setShopForm] = useState({ name: '', description: '', category: '', location: '', phone: '' });
  const [productForm, setProductForm] = useState({ name: '', description: '', category: '', price: '', countInStock: '', image: '' });

  const load = async () => {
    setError('');
    try {
      const [{ data: shopData }, { data: productData }] = await Promise.all([
        api.get('/shops/mine'),
        api.get('/products/mine')
      ]);
      setShop(shopData);
      setProducts(productData);
      if (shopData) {
        setShopForm({
          name: shopData.name,
          description: shopData.description,
          category: shopData.category,
          location: shopData.location,
          phone: shopData.phone
        });
        const { data: orderData } = await api.get(`/orders/shop/${shopData._id}`);
        setOrders(orderData);
      }
    } catch (err) {
      setError('Unable to load owner dashboard data. Please check backend and MongoDB.');
    }
  };

  useEffect(() => {
    load();
  }, []);

  const saveShop = async (event) => {
    event.preventDefault();
    await api.post('/shops/mine', shopForm);
    load();
  };

  const addProduct = async (event) => {
    event.preventDefault();
    await api.post('/products', {
      ...productForm,
      price: Number(productForm.price),
      countInStock: Number(productForm.countInStock)
    });
    setProductForm({ name: '', description: '', category: '', price: '', countInStock: '', image: '' });
    load();
  };

  const updateStatus = async (orderId, status) => {
    await api.put(`/orders/${orderId}/status`, { status });
    load();
  };

  return (
    <section className="page section dashboard">
      <div className="section-heading">
        <span className="eyebrow">Shop owner module</span>
        <h1>Owner dashboard</h1>
      </div>
      {error ? <p className="alert">{error}</p> : null}

      <div className="dashboard-grid">
        <form className="form-panel compact" onSubmit={saveShop}>
          <h2>Shop Profile</h2>
          {shop && <span className={shop.isApproved ? 'status ok' : 'status'}>{shop.isApproved ? 'Approved' : 'Pending approval'}</span>}
          <input placeholder="Shop name" value={shopForm.name} onChange={(e) => setShopForm({ ...shopForm, name: e.target.value })} required />
          <textarea placeholder="Description" value={shopForm.description} onChange={(e) => setShopForm({ ...shopForm, description: e.target.value })} required />
          <input placeholder="Category" value={shopForm.category} onChange={(e) => setShopForm({ ...shopForm, category: e.target.value })} required />
          <input placeholder="Location" value={shopForm.location} onChange={(e) => setShopForm({ ...shopForm, location: e.target.value })} required />
          <input placeholder="Phone" value={shopForm.phone} onChange={(e) => setShopForm({ ...shopForm, phone: e.target.value })} />
          <button className="btn primary full"><Save size={17} />Save shop</button>
        </form>

        <form className="form-panel compact" onSubmit={addProduct}>
          <h2>Add Product</h2>
          <input placeholder="Name" value={productForm.name} onChange={(e) => setProductForm({ ...productForm, name: e.target.value })} required />
          <textarea placeholder="Description" value={productForm.description} onChange={(e) => setProductForm({ ...productForm, description: e.target.value })} required />
          <input placeholder="Category" value={productForm.category} onChange={(e) => setProductForm({ ...productForm, category: e.target.value })} required />
          <input placeholder="Price" type="number" value={productForm.price} onChange={(e) => setProductForm({ ...productForm, price: e.target.value })} required />
          <input placeholder="Stock" type="number" value={productForm.countInStock} onChange={(e) => setProductForm({ ...productForm, countInStock: e.target.value })} required />
          <input placeholder="Image URL" value={productForm.image} onChange={(e) => setProductForm({ ...productForm, image: e.target.value })} />
          <button className="btn primary full"><PackagePlus size={17} />Add product</button>
        </form>
      </div>

      <div className="table-panel">
        <h2>Products</h2>
        <table>
          <thead><tr><th>Name</th><th>Price</th><th>Stock</th><th>Shop</th></tr></thead>
          <tbody>{products.map((product) => <tr key={product._id}><td>{product.name}</td><td>₹{product.price}</td><td>{product.countInStock}</td><td>{product.shop?.name}</td></tr>)}</tbody>
        </table>
      </div>

      <div className="table-panel">
        <h2>Shop Orders</h2>
        <table>
          <thead><tr><th>Customer</th><th>Total</th><th>Status</th><th>Update</th></tr></thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order._id}>
                <td>{order.user?.name}</td>
                <td>₹{order.totalPrice}</td>
                <td>{order.status}</td>
                <td>
                  <select value={order.status} onChange={(e) => updateStatus(order._id, e.target.value)}>
                    <option>Placed</option>
                    <option>Accepted</option>
                    <option>Packed</option>
                    <option>Out for Delivery</option>
                    <option>Delivered</option>
                    <option>Cancelled</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default OwnerDashboard;
