import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>JEWELRY</h3>
          <p>Beautiful jewelry for every occasion. Quality craftsmanship and timeless designs.</p>
        </div>
        
        <div className="footer-section">
          <h4>Shop</h4>
          <ul>
            <li><a href="#rings">Rings</a></li>
            <li><a href="#necklaces">Necklaces</a></li>
            <li><a href="#earrings">Earrings</a></li>
            <li><a href="#bracelets">Bracelets</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4>Customer Service</h4>
          <ul>
            <li><a href="#contact">Contact Us</a></li>
            <li><a href="#shipping">Shipping Info</a></li>
            <li><a href="#returns">Returns</a></li>
            <li><a href="#size-guide">Size Guide</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4>Newsletter</h4>
          <p>Subscribe for updates and special offers</p>
          <div className="newsletter-form">
            <input type="email" placeholder="Enter your email" />
            <button>Subscribe</button>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2024 JEWELRY. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;