import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useCart } from './context/CartContext';

const Navbar = () => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const { totalItems } = useCart();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate('/shop');
    }
    setSearchOpen(false);
    setSearchQuery('');
  };

  const navClass = ({ isActive }) => (isActive ? 'active' : '');

  return (
    <nav className="navbar">
      <div className="navbar__inner">
        <Link to="/" className="navbar__logo">
          Beauty<span>Lux</span>
        </Link>

        <ul className="navbar__links">
          <li><NavLink to="/" end className={navClass}>Accueil</NavLink></li>
          <li><NavLink to="/shop" className={navClass}>Boutique</NavLink></li>
          <li><NavLink to="/shop?category=Maquillage" className={navClass}>Maquillage</NavLink></li>
          <li><NavLink to="/shop?category=Parfums" className={navClass}>Parfums</NavLink></li>
          <li><NavLink to="/shop?category=Soins" className={navClass}>Soins</NavLink></li>
        </ul>

        <div className="navbar__actions">
          <button
            className="navbar__icon-btn"
            aria-label="Rechercher"
            onClick={() => setSearchOpen(!searchOpen)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
          </button>
          <Link to="/cart" className="navbar__icon-btn" aria-label="Panier">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
            {totalItems > 0 && (
              <span className="navbar__cart-badge">{totalItems}</span>
            )}
          </Link>
          <Link to="/login" className="navbar__cta">Mon compte</Link>
        </div>
      </div>

      {searchOpen && (
        <div className="navbar__search-bar">
          <form onSubmit={handleSearch} className="navbar__search-form">
            <input
              type="search"
              placeholder="Rechercher un produit..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
            />
            <button type="submit" className="btn btn--primary">Rechercher</button>
          </form>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
