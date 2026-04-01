import React, { useState, useMemo } from 'react';
import { useSelector } from 'react-redux';
import ProductList from './components/ProductList';
import AboutUs from './components/AboutUs';
import CartItem from './components/CartItem';
import './App.css';

// High-quality SVG Social Icons
const FacebookIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M22 12.061C22 6.505 17.523 2 12 2S2 6.505 2 12.061c0 5.021 3.678 9.189 8.438 9.938v-7.03H7.898v-2.908h2.54V9.845c0-2.507 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12.06h2.773l-.443 2.908h-2.33V22c4.76-.75 8.438-4.917 8.438-9.939z"/>
    </svg>
);

const InstagramIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
    </svg>
);

const TwitterIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.84 4.996 4.904 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
    </svg>
);

function App() {
  const [currentView, setCurrentView] = useState('landing'); // 'landing', 'products', 'cart', 'about'
  const [activeCategory, setActiveCategory] = useState("All");
  const cart = useSelector(state => state.cart.items);
  const totalItems = useMemo(() => cart.reduce((total, item) => total + item.quantity, 0), [cart]);

  const handleNavigation = (view, category = "All") => {
    setCurrentView(view);
    setActiveCategory(category);
  };

  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="logo" onClick={() => handleNavigation('landing')}>🌿 Paradise Nursery</div>
        <ul className="nav-links">
          <li className={`dropdown ${currentView === 'products' ? 'active' : ''}`}>
            <span onClick={() => handleNavigation('products')}>Plants ▾</span>
            <ul className="dropdown-content">
              <li onClick={() => handleNavigation('products', 'All')}>All Categories</li>
              <li onClick={() => handleNavigation('products', 'Air Purifying')}>Air Purifying</li>
              <li onClick={() => handleNavigation('products', 'Aromatic')}>Aromatic</li>
              <li onClick={() => handleNavigation('products', 'Low Light')}>Low Light</li>
            </ul>
          </li>
          <li className={currentView === 'about' ? 'active' : ''} onClick={() => handleNavigation('about')}>About Us</li>
          <li className={currentView === 'cart' ? 'active' : ''} onClick={() => handleNavigation('cart')}>🛒 ({totalItems})</li>
        </ul>
      </nav>

      {currentView === 'landing' && (
        <div className="landing-page">
          <h1>Paradise Nursery</h1>
          <p>Bring Nature Indoors</p>
          <button className="get-started-btn" onClick={() => handleNavigation('products')}>
            Get Started
          </button>
        </div>
      )}

      {currentView === 'products' && <ProductList activeCategory={activeCategory} />}
      {currentView === 'about' && <AboutUs />}
      {currentView === 'cart' && <CartItem onContinueShopping={() => handleNavigation('products')} />}

      <footer className="footer">
        <div className="footer-icons">
            <a href="#" title="Facebook"><FacebookIcon /></a>
            <a href="#" title="Instagram"><InstagramIcon /></a>
            <a href="#" title="Twitter"><TwitterIcon /></a>
        </div>
        <p>&copy; 2026 Calvin Gareth. All rights reserved.</p>
        <p>Bringing nature home since 2026.</p>
      </footer>
    </div>
  );
}

export default App;