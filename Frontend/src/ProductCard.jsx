import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from './context/CartContext';

const FALLBACK_IMAGE = '/images/product-placeholder.svg';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const [imgSrc, setImgSrc] = useState(product.image);

  useEffect(() => {
    setImgSrc(product.image);
  }, [product.image]);

  const handleAdd = (e) => {
    e.preventDefault();
    addToCart(product);
  };

  const handleImageError = () => {
    setImgSrc(FALLBACK_IMAGE);
  };

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`} className="product-card__image-wrap">
        <img
          src={imgSrc}
          alt={product.name}
          loading="lazy"
          onError={handleImageError}
        />
        {product.badge && (
          <span className={`product-card__badge${product.badge === 'Nouveau' ? ' product-card__badge--new' : ''}`}>
            {product.badge}
          </span>
        )}
        <button
          className="product-card__wishlist"
          aria-label="Ajouter aux favoris"
          onClick={(e) => e.preventDefault()}
        >
          ♡
        </button>
      </Link>
      <div className="product-card__body">
        <p className="product-card__category">{product.category}</p>
        <Link to={`/product/${product.id}`}>
          <h3 className="product-card__name">{product.name}</h3>
        </Link>
        <div className="product-card__rating">
          <span className="product-card__stars">★★★★★</span>
          <span className="product-card__reviews">({product.reviews})</span>
        </div>
        <div className="product-card__footer">
          <div>
            <span className="product-card__price">{product.price} €</span>
            {product.oldPrice && (
              <span className="product-card__price-old">{product.oldPrice} €</span>
            )}
          </div>
          <button className="product-card__add-btn" aria-label="Ajouter au panier" onClick={handleAdd}>
            +
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
