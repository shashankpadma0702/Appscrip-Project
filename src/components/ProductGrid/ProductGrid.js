import React from 'react';
import ProductCard from '../ProductCard/ProductCard';
import './ProductGrid.css';

const ProductGrid = ({ products, loading }) => {
  if (loading) {
    return (
      <div className="product-grid-container">
        <div className="loading">Loading products...</div>
      </div>
    );
  }

  return (
    <div className="product-grid-container">
      <div className="grid-header">
        <div className="results-count">
          Showing {products.length} products
        </div>
        <div className="sort-options">
          <select className="sort-select">
            <option value="featured">Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="name">Name A-Z</option>
          </select>
        </div>
      </div>
      
      <div className="product-grid">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      
      <div className="pagination">
        <button className="pagination-btn active">1</button>
        <button className="pagination-btn">2</button>
        <button className="pagination-btn">3</button>
        <button className="pagination-btn next">Next</button>
      </div>
    </div>
  );
};

export default ProductGrid;