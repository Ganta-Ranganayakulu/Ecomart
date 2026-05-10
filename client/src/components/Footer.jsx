import React from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3,
  ClipboardList,
  Headphones,
  MapPin,
  PackageCheck,
  ShieldCheck,
  ShoppingCart,
  Store
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';

const roleDetails = {
  customer: {
    title: 'Customer marketplace',
    label: 'Customer panel',
    description: 'Shop from approved local stores, manage cart items, place COD orders, and review order history from one clean workspace.',
    icon: ShoppingCart,
    actions: [
      { label: 'Browse catalog', to: '/catalog' },
      { label: 'My cart', to: '/cart' },
      { label: 'My orders', to: '/orders' }
    ],
    operations: ['COD checkout', 'Order status tracking', 'Local delivery support'],
    support: ['Delivery help', 'Return assistance', 'Product availability']
  },
  owner: {
    title: 'Shop operations',
    label: 'Shop owner panel',
    description: 'Manage shop identity, add products, control stock, review incoming orders, and update fulfillment progress for customers.',
    icon: Store,
    actions: [
      { label: 'Shop center', to: '/owner' },
      { label: 'Add products', to: '/owner' },
      { label: 'View catalog', to: '/catalog' }
    ],
    operations: ['Shop approval status', 'Inventory management', 'Order fulfillment'],
    support: ['Profile verification', 'Product listing help', 'Stock update guidance']
  },
  admin: {
    title: 'Platform governance',
    label: 'Admin panel',
    description: 'Review users, approve shops, monitor platform activity, and maintain a trusted local commerce environment.',
    icon: ShieldCheck,
    actions: [
      { label: 'Admin center', to: '/admin' },
      { label: 'Shop approvals', to: '/admin' },
      { label: 'User controls', to: '/admin' }
    ],
    operations: ['User governance', 'Shop verification', 'Marketplace analytics'],
    support: ['Data integrity', 'Access control', 'Operational review']
  },
  guest: {
    title: 'Start with ECOMART',
    label: 'Guest panel',
    description: 'Explore local products, create a customer account, or register as a shop owner to bring your store online.',
    icon: Headphones,
    actions: [
      { label: 'Login', to: '/login' },
      { label: 'Create account', to: '/register' },
      { label: 'Explore products', to: '/catalog' }
    ],
    operations: ['Customer ordering', 'Owner onboarding', 'Admin moderated'],
    support: ['Account setup', 'Local shop discovery', 'Secure access']
  }
};

const Footer = () => {
  const { user } = useAuth();
  const { cart } = useCart();
  const activeRole = user?.role || 'guest';
  const details = roleDetails[activeRole];
  const Icon = details.icon;
  const roleStatus = {
    customer: `${cart.length} item${cart.length === 1 ? '' : 's'} in cart`,
    owner: 'Shop tools active',
    admin: 'Control center active',
    guest: 'Browsing as visitor'
  };

  return (
    <footer className="app-footer">
      <div className="footer-inner">
        <section className="footer-role">
          <div className="footer-icon">
            <Icon size={24} />
          </div>
          <div>
            <span className="eyebrow">{details.label}</span>
            <h2>{details.title}</h2>
            <p>{details.description}</p>
            <div className="footer-location">
              <MapPin size={16} />
              <span>Designed for local commerce, grocery, retail, and neighborhood services</span>
            </div>
          </div>
        </section>

        <section className="footer-links">
          <h3>Workspace</h3>
          {details.actions.map((link) => (
            <Link key={link.label} to={link.to}>{link.label}</Link>
          ))}
        </section>

        <section className="footer-links">
          <h3>Operations</h3>
          {details.operations.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </section>

        <section className="footer-links">
          <h3>Support</h3>
          {details.support.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </section>

        <section className="footer-summary">
          <div>
            <BarChart3 size={20} />
            <span>{user ? user.name : 'Visitor'}</span>
          </div>
          <div>
            <ClipboardList size={20} />
            <span>{roleStatus[activeRole]}</span>
          </div>
          <div>
            <PackageCheck size={20} />
            <span>ECOMART services</span>
          </div>
        </section>
      </div>
      <div className="footer-bottom">
        <span>ECOMART Local Commerce Platform</span>
        <span>Local shopping | Shop management | Order support | Trusted marketplace</span>
      </div>
    </footer>
  );
};

export default Footer;
