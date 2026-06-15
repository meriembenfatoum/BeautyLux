import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getProductById } from '../data/products';
import { useCart } from '../context/CartContext';

const FALLBACK_IMAGE = '/images/product-placeholder.svg';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const product = getProductById(id);
  const [imgSrc, setImgSrc] = useState(FALLBACK_IMAGE);

  useEffect(() => {
    setImgSrc(product?.image || FALLBACK_IMAGE);
  }, [product]);

  if (!product) {
    return (
      <div className="container empty-state" style={{ padding: '120px 24px' }}>
        <h2>Produit introuvable</h2>
        <Link to="/shop" className="btn btn--primary" style={{ marginTop: 24 }}>
          Retour à la boutique
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
    navigate('/cart');
  };

  return (
    <div className="product-detail">
      <div className="container">
        <nav className="breadcrumb">
          <Link to="/">Accueil</Link>
          <span>/</span>
          <Link to="/shop">Boutique</Link>
          <span>/</span>
          <span>{product.name}</span>
        </nav>

        <div className="product-detail__grid">
          <div className="product-detail__image">
            <img
              src={imgSrc}
              alt={product.name}
              onError={() => setImgSrc(FALLBACK_IMAGE)}
            />
            {product.badge && (
              <span className="product-card__badge">{product.badge}</span>
            )}
          </div>

          <div className="product-detail__info">
            <p className="product-card__category">{product.category}</p>
            <h1 className="product-detail__title">{product.name}</h1>
            <div className="product-card__rating">
              <span className="product-card__stars">★★★★★</span>
              <span className="product-card__reviews">({product.reviews} avis)</span>
            </div>
            <div className="product-detail__price">
              <span>{product.price} €</span>
              {product.oldPrice && (
                <span className="product-card__price-old">{product.oldPrice} €</span>
              )}
            </div>
            <p className="product-detail__desc">{product.description}</p>

            <div className="product-detail__actions">
              <button className="btn btn--primary" onClick={handleAddToCart}>
                Ajouter au panier
              </button>
              <Link to="/shop" className="btn btn--outline-dark">
                Continuer mes achats
              </Link>
            </div>

            <div className="product-detail__features">
              <div className="feature">
                <div className="feature__icon">🚚</div>
                <div className="feature__text">
                  <strong>Livraison gratuite</strong>
                  <span>Dès 50 €</span>
                </div>
              </div>
              <div className="feature">
                <div className="feature__icon">↩️</div>
                <div className="feature__text">
                  <strong>Retour gratuit</strong>
                  <span>30 jours</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
