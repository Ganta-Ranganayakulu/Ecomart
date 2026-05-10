import React from 'react';
import { Plus } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <article className="product-card">
      <img src={product.image || '/placeholder.svg'} alt={product.name} />
      <div className="product-body">
        <span className="tag">{product.category}</span>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="product-meta">
          <strong>₹{product.price}</strong>
          <span>{product.countInStock} in stock</span>
        </div>
        <button className="btn primary full" onClick={() => addToCart(product)}>
          <Plus size={18} />
          Add to cart
        </button>
      </div>
    </article>
  );
};

export default ProductCard;
