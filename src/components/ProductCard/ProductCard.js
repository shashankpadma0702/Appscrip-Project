import React from 'react';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <div className="product-image">
        <img 
          src={product.image} 
          alt={product.title}
          loading="lazy"
        />
        <button className="wishlist-btn">♥</button>
      </div>
      <div className="product-info">
        <h3 className="product-title">{product.title}</h3>
        <p className="product-category">{product.category}</p>
        <div className="product-price">${product.price}</div>
        <div className="product-rating">
          {'★'.repeat(Math.floor(product.rating.rate))}
          <span className="rating-count">({product.rating.count})</span>
        </div>
        <button className="add-to-cart-btn">Add to Cart</button>
      </div>
    </div>
  );
};

export default ProductCard;