import React from 'react';
import { useEffect, useState } from 'react';
import api from '../services/api.js';

const AdminDashboard = () => {
  const [stats, setStats] = useState({});
  const [shops, setShops] = useState([]);
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');

  const load = async () => {
    setError('');
    try {
      const [{ data: statsData }, { data: shopsData }, { data: usersData }] = await Promise.all([
        api.get('/admin/stats'),
        api.get('/admin/shops'),
        api.get('/admin/users')
      ]);
      setStats(statsData);
      setShops(shopsData);
      setUsers(usersData);
    } catch (err) {
      setError('Unable to load admin dashboard data. Please check backend and MongoDB.');
    }
  };

  useEffect(() => {
    load();
  }, []);

  const approveShop = async (id, isApproved) => {
    await api.patch(`/admin/shops/${id}/approve`, { isApproved });
    load();
  };

  const toggleUser = async (id) => {
    await api.patch(`/admin/users/${id}/toggle`);
    load();
  };

  return (
    <section className="page section dashboard">
      <div className="section-heading">
        <span className="eyebrow">Admin module</span>
        <h1>Platform dashboard</h1>
      </div>
      {error ? <p className="alert">{error}</p> : null}
      <div className="stats-grid">
        <div><strong>{stats.users || 0}</strong><span>Users</span></div>
        <div><strong>{stats.shops || 0}</strong><span>Shops</span></div>
        <div><strong>{stats.products || 0}</strong><span>Products</span></div>
        <div><strong>{stats.orders || 0}</strong><span>Orders</span></div>
      </div>

      <div className="table-panel">
        <h2>Shop Approvals</h2>
        <table>
          <thead><tr><th>Shop</th><th>Owner</th><th>Location</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            {shops.map((shop) => (
              <tr key={shop._id}>
                <td>{shop.name}</td>
                <td>{shop.owner?.name}</td>
                <td>{shop.location}</td>
                <td><span className={shop.isApproved ? 'status ok' : 'status'}>{shop.isApproved ? 'Approved' : 'Pending'}</span></td>
                <td><button className="btn ghost" onClick={() => approveShop(shop._id, !shop.isApproved)}>{shop.isApproved ? 'Suspend' : 'Approve'}</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="table-panel">
        <h2>Users</h2>
        <table>
          <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>{user.isActive ? 'Active' : 'Blocked'}</td>
                <td><button className="btn ghost" onClick={() => toggleUser(user._id)}>{user.isActive ? 'Block' : 'Activate'}</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default AdminDashboard;
