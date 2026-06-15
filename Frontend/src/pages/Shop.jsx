import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../ProductCard';
import { products, categories } from '../data/products';

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState('');

  const activeCategory = searchParams.get('category') || 'Tous';

  useEffect(() => {
    setSearch(searchParams.get('q') || '');
  }, [searchParams]);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchCategory = activeCategory === 'Tous' || p.category === activeCategory;
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [activeCategory, search]);

  const handleCategory = (cat) => {
    const params = new URLSearchParams(searchParams);
    if (cat === 'Tous') {
      params.delete('category');
    } else {
      params.set('category', cat);
    }
    setSearchParams(params);
  };

  return (
    <div className="shop-page">
      <div className="page-hero">
        <div className="container">
          <p className="page-hero__label">Boutique</p>
          <h1 className="page-hero__title">Notre collection</h1>
          <p className="page-hero__desc">
            {filtered.length} produit{filtered.length > 1 ? 's' : ''} disponible{filtered.length > 1 ? 's' : ''}
          </p>
        </div>
      </div>

      <div className="container shop-page__content">
        <div className="shop-filters">
          <div className="shop-filters__categories">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`shop-filters__btn${activeCategory === cat ? ' shop-filters__btn--active' : ''}`}
                onClick={() => handleCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
          <input
            type="search"
            className="shop-filters__search"
            placeholder="Rechercher un produit..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {filtered.length > 0 ? (
          <div className="products-grid">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>Aucun produit trouvé.</p>
            <button className="btn btn--primary" onClick={() => { setSearch(''); handleCategory('Tous'); }}>
              Voir tous les produits
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Shop;
