import React, { useState, useEffect } from 'react';
import Header from './components/Header/Header';
import Filters from './components/Filters/Filters';
import ProductGrid from './components/ProductGrid/ProductGrid';
import Footer from './components/Footer/Footer';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch products from Fake Store API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://fakestoreapi.com/products');
        const data = await response.json();
        
        // Transform the data to match our jewelry store
        const jewelryProducts = data.map(product => ({
          ...product,
          category: product.category.replace("'", "").replace(/\b\w/g, l => l.toUpperCase()),
          price: (product.price * 10).toFixed(2) // Make prices more jewelry-like
        }));
        
        setProducts(jewelryProducts);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="App">
      <Header />
      <main className="main-content">
        <div className="container">
          <div className="content-wrapper">
            <Filters />
            <ProductGrid products={products} loading={loading} />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;