import React from 'react';
import { Link } from 'react-router-dom';
import { BadgeCheck, ClipboardList, ShieldCheck, Store } from 'lucide-react';

const Home = () => {
  return (
    <div className="page">
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">Local shops, digital orders</span>
          <h1>ECOMART</h1>
          <p>
            A MERN-based online ordering system for local businesses, customers, shop owners,
            and administrators with a complete MVC backend flow.
          </p>
          <div className="hero-actions">
            <Link className="btn primary" to="/catalog">Shop now</Link>
            <Link className="btn secondary" to="/register">Start selling</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <span className="eyebrow">Project modules</span>
          <h2>Built for the full commerce workflow</h2>
        </div>
        <div className="feature-grid">
          <div className="feature-card">
            <Store />
            <h3>Shop Management</h3>
            <p>Owners create shop profiles, add products, and wait for admin approval.</p>
          </div>
          <div className="feature-card">
            <ClipboardList />
            <h3>Order Tracking</h3>
            <p>Customers place orders and owners update every stage from placed to delivered.</p>
          </div>
          <div className="feature-card">
            <ShieldCheck />
            <h3>Secure Access</h3>
            <p>JWT authentication, bcrypt password hashing, and role-based middleware.</p>
          </div>
          <div className="feature-card">
            <BadgeCheck />
            <h3>Admin Control</h3>
            <p>Admins manage users, shops, approvals, and system-level platform data.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
