import React from "react";
import "./Header.css";

const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <div className="logo">
          <h1>JEWELRY</h1>
        </div>
        <nav className="nav">
          <ul>
            <li>
              <a href="#home">Home</a>
            </li>
            <li>
              <a href="#shop">Shop</a>
            </li>
            <li>
              <a href="#products">Products</a>
            </li>
            <li>
              <a href="#pages">Pages</a>
            </li>
            <li>
              <a href="#about">About</a>
            </li>
          </ul>
        </nav>
        <div className="header-actions">
          <button className="search-btn">
            <i className="search-icon">🔍</i>
          </button>
          <button className="user-btn">
            <i className="user-icon">👤</i>
          </button>
          <button className="cart-btn">
            <i className="cart-icon">🛒</i>
            <span className="cart-count">0</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
