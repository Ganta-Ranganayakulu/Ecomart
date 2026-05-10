import React from 'react';
import { Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard.jsx';
import api from '../services/api.js';

const Catalog = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      setError('');
      try {
        const { data } = await api.get(`/products?search=${search}`);
        setProducts(data);
      } catch (err) {
        setError('Products are not available right now. Please start the backend server and MongoDB.');
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, [search]);

  return (
    <section className="page section">
      <div className="section-heading row-heading">
        <div>
          <span className="eyebrow">Customer catalog</span>
          <h1>Browse local products</h1>
        </div>
        <div className="search-box">
          <Search size={18} />
          <input placeholder="Search products" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
      </div>
      {loading ? <p>Loading products...</p> : null}
      {error ? <p className="alert">{error}</p> : null}
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default Catalog;
