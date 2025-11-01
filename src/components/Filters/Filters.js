import React, { useState } from 'react';
import './Filters.css';

const Filters = () => {
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [selectedCategories, setSelectedCategories] = useState([]);

  const categories = [
    'Rings',
    'Necklaces',
    'Earrings',
    'Bracelets',
    'Watches'
  ];

  const handleCategoryChange = (category) => {
    setSelectedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  return (
    <aside className="filters">
      <div className="filters-header">
        <h2>Filters</h2>
        <button className="clear-filters">Clear All</button>
      </div>

      {/* Categories Filter */}
      <div className="filter-section">
        <h3>Product Type</h3>
        <div className="filter-options">
          {categories.map(category => (
            <label key={category} className="filter-option">
              <input
                type="checkbox"
                checked={selectedCategories.includes(category)}
                onChange={() => handleCategoryChange(category)}
              />
              <span>{category}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Filter */}
      <div className="filter-section">
        <h3>Price Range</h3>
        <div className="price-range">
          <div className="price-inputs">
            <input
              type="number"
              value={priceRange[0]}
              onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
              placeholder="Min"
            />
            <span>-</span>
            <input
              type="number"
              value={priceRange[1]}
              onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
              placeholder="Max"
            />
          </div>
        </div>
      </div>

      {/* Brand Filter */}
      <div className="filter-section">
        <h3>Brand</h3>
        <div className="filter-options">
          <label className="filter-option">
            <input type="checkbox" />
            <span>Tiffany & Co.</span>
          </label>
          <label className="filter-option">
            <input type="checkbox" />
            <span>Cartier</span>
          </label>
          <label className="filter-option">
            <input type="checkbox" />
            <span>Pandora</span>
          </label>
        </div>
      </div>

      {/* Material Filter */}
      <div className="filter-section">
        <h3>Material</h3>
        <div className="filter-options">
          <label className="filter-option">
            <input type="checkbox" />
            <span>Gold</span>
          </label>
          <label className="filter-option">
            <input type="checkbox" />
            <span>Silver</span>
          </label>
          <label className="filter-option">
            <input type="checkbox" />
            <span>Platinum</span>
          </label>
        </div>
      </div>
    </aside>
  );
};

export default Filters;